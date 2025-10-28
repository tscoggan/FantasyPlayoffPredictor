import type { Express } from "express";
import { createServer, type Server } from "http";
import session from "express-session";
import { storage } from "./storage";
import { getYahooClient, setUserToken, fetchLeagueData, fetchStandings, fetchUserLeagues, fetchLeagueSchedule } from "./yahoo";
import { runPlayoffSimulation } from "./simulation";

declare module "express-session" {
  interface SessionData {
    yahooAuth?: boolean;
    sessionId?: string;
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Session middleware
  app.use(
    session({
      secret: process.env.SESSION_SECRET || "fantasy-playoff-secret-key-change-in-production",
      resave: false,
      saveUninitialized: false,
      cookie: {
        secure: process.env.NODE_ENV === "production",
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
      },
    })
  );

  // Helper endpoint to show OAuth setup info
  app.get("/api/auth/setup-info", (req, res) => {
    const redirectUri = process.env.YAHOO_REDIRECT_URI || 
      (process.env.REPLIT_DOMAINS 
        ? `https://${process.env.REPLIT_DOMAINS.split(',')[0]}/api/auth/yahoo/callback`
        : 'http://localhost:5000/api/auth/yahoo/callback');
    
    res.json({
      redirectUri,
      hasClientId: !!process.env.YAHOO_CLIENT_ID,
      hasClientSecret: !!process.env.YAHOO_CLIENT_SECRET,
      isConfigured: !!(process.env.YAHOO_CLIENT_ID && process.env.YAHOO_CLIENT_SECRET),
      setupInstructions: {
        step1: "Go to https://developer.yahoo.com/apps/",
        step2: "Create a new app or select existing app",
        step3: `Add this redirect URI: ${redirectUri}`,
        step4: "Copy Client ID and Client Secret",
        step5: "Set YAHOO_CLIENT_ID and YAHOO_CLIENT_SECRET environment variables in Replit Secrets"
      }
    });
  });

  // Yahoo OAuth routes
  app.get("/api/auth/yahoo", (req, res) => {
    try {
      if (!process.env.YAHOO_CLIENT_ID || !process.env.YAHOO_CLIENT_SECRET) {
        return res.status(500).json({ 
          error: "Yahoo OAuth not configured",
          message: "Please set YAHOO_CLIENT_ID and YAHOO_CLIENT_SECRET environment variables. Visit /api/auth/setup-info for instructions."
        });
      }
      
      const yf = getYahooClient();
      console.log("[OAuth] Initiating Yahoo OAuth flow");
      yf.auth(res);
    } catch (error: any) {
      console.error("[OAuth] Error initiating auth:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/auth/yahoo/callback", async (req, res) => {
    const yf = getYahooClient();
    
    yf.authCallback(req, async (error: any) => {
      if (error) {
        console.error("Yahoo auth error:", error);
        return res.redirect("/?error=auth_failed");
      }

      try {
        // Generate session ID if not exists
        if (!req.session.sessionId) {
          req.session.sessionId = `session_${Date.now()}_${Math.random().toString(36)}`;
        }

        // Get the token from yf instance
        const token = yf.token;
        if (!token) {
          throw new Error("No token received from Yahoo");
        }

        const expiresAt = new Date(Date.now() + (token.expires_in || 3600) * 1000);
        
        await storage.saveYahooToken(
          req.session.sessionId,
          token.access_token,
          token.refresh_token || null,
          expiresAt
        );

        req.session.yahooAuth = true;
        
        res.redirect("/?auth=success");
      } catch (err: any) {
        console.error("Token save error:", err);
        res.redirect("/?error=token_save_failed");
      }
    });
  });

  // Check auth status
  app.get("/api/auth/status", (req, res) => {
    res.json({
      authenticated: !!req.session.yahooAuth,
    });
  });

  // Logout
  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: "Logout failed" });
      }
      res.json({ success: true });
    });
  });

  // Get user's leagues
  app.get("/api/leagues", async (req, res) => {
    if (!req.session.yahooAuth || !req.session.sessionId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      const yf = getYahooClient(req.session.sessionId);
      await setUserToken(yf, req.session.sessionId);
      
      const season = parseInt(req.query.season as string) || new Date().getFullYear();
      const leagues = await fetchUserLeagues(yf, season);
      
      res.json({ leagues });
    } catch (error: any) {
      console.error("Error fetching leagues:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Get league data and run simulation
  app.get("/api/league/:leagueKey", async (req, res) => {
    if (!req.session.yahooAuth || !req.session.sessionId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const { leagueKey } = req.params;

    try {
      const yf = getYahooClient(req.session.sessionId);
      await setUserToken(yf, req.session.sessionId);

      // Fetch league data
      const leagueData = await fetchLeagueData(yf, leagueKey);
      await storage.saveLeague({
        leagueKey: leagueData.leagueKey,
        name: leagueData.name,
        season: leagueData.season,
        currentWeek: leagueData.currentWeek,
        numTeams: leagueData.numTeams,
        playoffTeams: leagueData.playoffTeams,
        lastUpdated: new Date(),
      });

      // Fetch standings
      const standings = await fetchStandings(yf, leagueKey);
      const teams = await storage.saveTeams(
        standings.map(team => ({
          leagueKey: leagueData.leagueKey,
          teamKey: team.teamKey,
          name: team.name,
          ownerName: team.ownerName,
          wins: team.wins,
          losses: team.losses,
          ties: team.ties,
          pointsFor: team.pointsFor,
          pointsAgainst: team.pointsAgainst,
        }))
      );

      // Fetch schedule for remaining weeks
      console.log(`[Simulation] Fetching schedule from week ${leagueData.currentWeek + 1} to week 14`);
      const schedule = await fetchLeagueSchedule(
        yf, 
        leagueKey, 
        leagueData.currentWeek + 1, 
        14 // Regular season end
      );
      console.log(`[Simulation] Found ${schedule.length} total matchups, ${schedule.filter(m => !m.isComplete).length} remaining`);

      // Run simulation with actual schedule
      const simulationResult = runPlayoffSimulation(
        teams,
        leagueData.currentWeek,
        schedule, // Pass actual remaining matchups
        14, // Regular season weeks
        leagueData.playoffTeams
      );

      // Save simulation
      await storage.saveSimulation({
        leagueKey: leagueData.leagueKey,
        simulationCount: 10000,
        results: simulationResult.probabilities as any,
        scenarios: simulationResult.scenarios as any,
      });

      res.json({
        league: leagueData,
        teams: teams,
        probabilities: simulationResult.probabilities,
        scenarios: simulationResult.scenarios,
      });
    } catch (error: any) {
      console.error("Error fetching league:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Get cached simulation
  app.get("/api/simulation/:leagueKey", async (req, res) => {
    const { leagueKey } = req.params;

    try {
      const simulation = await storage.getLatestSimulation(leagueKey);
      if (!simulation) {
        return res.status(404).json({ error: "No simulation found" });
      }

      const league = await storage.getLeague(leagueKey);
      const teams = await storage.getTeamsByLeague(leagueKey);

      res.json({
        league,
        teams,
        probabilities: simulation.results,
        scenarios: simulation.scenarios,
        lastUpdated: simulation.createdAt,
      });
    } catch (error: any) {
      console.error("Error fetching simulation:", error);
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
