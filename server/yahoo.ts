import YahooFantasy from "yahoo-fantasy";
import { storage } from "./storage";

// Get redirect URI from environment or construct from Replit domain
const getRedirectUri = () => {
  if (process.env.YAHOO_REDIRECT_URI) {
    return process.env.YAHOO_REDIRECT_URI;
  }
  
  // In Replit, use the REPLIT_DOMAINS environment variable
  if (process.env.REPLIT_DOMAINS) {
    const domain = process.env.REPLIT_DOMAINS.split(',')[0];
    return `https://${domain}/api/auth/yahoo/callback`;
  }
  
  // Fallback to localhost for local development
  return 'http://localhost:5000/api/auth/yahoo/callback';
};

const REDIRECT_URI = getRedirectUri();

let yahooInstance: any = null;

export function getYahooClient(sessionId?: string) {
  if (!process.env.YAHOO_CLIENT_ID || !process.env.YAHOO_CLIENT_SECRET) {
    throw new Error("Yahoo API credentials not configured");
  }

  // Create a new instance for this request
  const yf = new YahooFantasy(
    process.env.YAHOO_CLIENT_ID,
    process.env.YAHOO_CLIENT_SECRET,
    async (error: any, newToken: any) => {
      // Token refresh callback
      if (!error && newToken && sessionId) {
        const expiresAt = new Date(Date.now() + (newToken.expires_in || 3600) * 1000);
        await storage.saveYahooToken(
          sessionId,
          newToken.access_token,
          newToken.refresh_token || null,
          expiresAt
        );
      }
    },
    REDIRECT_URI
  );

  return yf;
}

export async function setUserToken(yf: any, sessionId: string) {
  const tokenData = await storage.getYahooToken(sessionId);
  if (!tokenData) {
    throw new Error("No token found for session");
  }

  // Check if token is expired and attempt refresh
  if (new Date() >= tokenData.expiresAt) {
    if (!tokenData.refreshToken) {
      throw new Error("Token expired, please re-authenticate");
    }

    // Attempt to refresh the token
    try {
      await new Promise((resolve, reject) => {
        yf.refreshToken(tokenData.refreshToken, async (err: any, newToken: any) => {
          if (err) {
            return reject(new Error("Token refresh failed, please re-authenticate"));
          }

          // Save the new token
          const expiresAt = new Date(Date.now() + (newToken.expires_in || 3600) * 1000);
          await storage.saveYahooToken(
            sessionId,
            newToken.access_token,
            newToken.refresh_token || tokenData.refreshToken,
            expiresAt
          );

          yf.setUserToken(newToken.access_token);
          resolve(newToken);
        });
      });
    } catch (refreshError) {
      throw new Error("Token expired, please re-authenticate");
    }
  } else {
    yf.setUserToken(tokenData.accessToken);
  }

  return yf;
}

export interface YahooLeagueData {
  leagueKey: string;
  name: string;
  season: number;
  currentWeek: number;
  numTeams: number;
  playoffTeams: number;
}

export interface YahooTeamData {
  teamKey: string;
  name: string;
  ownerName: string;
  wins: number;
  losses: number;
  ties: number;
  pointsFor: number;
  pointsAgainst: number;
}

export async function fetchLeagueData(yf: any, leagueKey: string): Promise<YahooLeagueData> {
  return new Promise((resolve, reject) => {
    yf.league.meta(leagueKey, (err: any, data: any) => {
      if (err) {
        return reject(err);
      }

      const league = data.league[0];
      const settings = league.settings[0];
      
      // Get actual playoff team count from league settings
      const playoffTeams = settings.num_playoff_teams 
        ? parseInt(settings.num_playoff_teams) 
        : (settings.playoff_start_week ? 6 : 4);
      
      resolve({
        leagueKey: league.league_key,
        name: league.name,
        season: parseInt(league.season),
        currentWeek: parseInt(league.current_week),
        numTeams: parseInt(league.num_teams),
        playoffTeams: playoffTeams,
      });
    });
  });
}

export async function fetchStandings(yf: any, leagueKey: string): Promise<YahooTeamData[]> {
  return new Promise((resolve, reject) => {
    yf.league.standings(leagueKey, (err: any, data: any) => {
      if (err) {
        return reject(err);
      }

      const standings = data.league[1].standings[0].teams;
      const teams: YahooTeamData[] = [];

      for (let i = 0; i < standings.count; i++) {
        const team = standings[i].team[0];
        const teamStats = standings[i].team[1];
        
        teams.push({
          teamKey: team[0].team_key,
          name: team[2].name,
          ownerName: team[19]?.managers?.[0]?.manager?.nickname || "Unknown",
          wins: parseInt(teamStats.team_standings?.outcome_totals?.wins || "0"),
          losses: parseInt(teamStats.team_standings?.outcome_totals?.losses || "0"),
          ties: parseInt(teamStats.team_standings?.outcome_totals?.ties || "0"),
          pointsFor: parseFloat(teamStats.team_points?.total || "0"),
          pointsAgainst: parseFloat(teamStats.team_standings?.points_against || "0"),
        });
      }

      resolve(teams);
    });
  });
}

export async function fetchUserLeagues(yf: any, season: number = 2024): Promise<any[]> {
  return new Promise((resolve, reject) => {
    yf.user.game_leagues('nfl', season.toString(), (err: any, data: any) => {
      if (err) {
        return reject(err);
      }
      
      const games = data.user[1].games;
      if (!games || games.count === 0) {
        return resolve([]);
      }

      const leagues = [];
      for (let i = 0; i < games.count; i++) {
        const game = games[i].game[1];
        if (game.leagues && game.leagues.count > 0) {
          for (let j = 0; j < game.leagues.count; j++) {
            leagues.push(game.leagues[j].league[0]);
          }
        }
      }

      resolve(leagues);
    });
  });
}

export interface YahooMatchup {
  week: number;
  team1Key: string;
  team2Key: string;
  team1Score?: number;
  team2Score?: number;
  isComplete: boolean;
}

export async function fetchLeagueSchedule(
  yf: any, 
  leagueKey: string, 
  startWeek: number, 
  endWeek: number
): Promise<YahooMatchup[]> {
  const matchups: YahooMatchup[] = [];
  
  // Fetch scoreboard for each week
  for (let week = startWeek; week <= endWeek; week++) {
    try {
      const weekMatchups = await new Promise<YahooMatchup[]>((resolve, reject) => {
        yf.league.scoreboard(leagueKey, week, (err: any, data: any) => {
          if (err) {
            console.error(`Error fetching week ${week} scoreboard:`, err);
            return resolve([]); // Continue even if one week fails
          }

          try {
            const scoreboardData = data.league[1].scoreboard[0];
            const matchupsData = scoreboardData.matchups;
            const weekMatchups: YahooMatchup[] = [];

            if (!matchupsData || matchupsData.count === 0) {
              return resolve([]);
            }

            for (let i = 0; i < matchupsData.count; i++) {
              const matchupData = matchupsData[i].matchup;
              
              if (!matchupData || !Array.isArray(matchupData)) {
                continue;
              }
              
              // Find the node containing matchup metadata (status, week, etc.)
              const metadataNode = matchupData.find(node => node.status);
              
              // Find the node containing teams
              const teamsNode = matchupData.find(node => node.teams);
              
              if (!teamsNode || !teamsNode.teams || teamsNode.teams.count < 2) {
                continue;
              }
              
              const teams = teamsNode.teams;
              const matchupStatus = metadataNode?.status || 'unknown';
              const isComplete = matchupStatus === 'postevent';
              
              // Parse team data following the pattern from fetchStandings
              const team1Data = teams[0].team[0];
              const team1Stats = teams[0].team[1];
              const team2Data = teams[1].team[0];
              const team2Stats = teams[1].team[1];
              
              weekMatchups.push({
                week: week,
                team1Key: team1Data[0]?.team_key || team1Data.team_key,
                team2Key: team2Data[0]?.team_key || team2Data.team_key,
                team1Score: team1Stats?.team_points?.total ? parseFloat(team1Stats.team_points.total) : undefined,
                team2Score: team2Stats?.team_points?.total ? parseFloat(team2Stats.team_points.total) : undefined,
                isComplete: isComplete,
              });
            }

            resolve(weekMatchups);
          } catch (parseError) {
            console.error(`Error parsing week ${week} data:`, parseError);
            resolve([]);
          }
        });
      });

      matchups.push(...weekMatchups);
    } catch (error) {
      console.error(`Failed to fetch week ${week}:`, error);
      // Continue with other weeks
    }
  }

  return matchups;
}
