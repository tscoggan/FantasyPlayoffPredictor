import { 
  type User, 
  type InsertUser,
  type League,
  type InsertLeague,
  type Team,
  type InsertTeam,
  type Simulation,
  type InsertSimulation
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Yahoo token management
  saveYahooToken(sessionId: string, accessToken: string, refreshToken: string | null, expiresAt: Date): Promise<void>;
  getYahooToken(sessionId: string): Promise<{ accessToken: string; refreshToken: string | null; expiresAt: Date } | undefined>;
  
  // League management
  saveLeague(league: InsertLeague): Promise<League>;
  getLeague(leagueKey: string): Promise<League | undefined>;
  
  // Team management
  saveTeams(teams: InsertTeam[]): Promise<Team[]>;
  getTeamsByLeague(leagueKey: string): Promise<Team[]>;
  
  // Simulation management
  saveSimulation(simulation: InsertSimulation): Promise<Simulation>;
  getLatestSimulation(leagueKey: string): Promise<Simulation | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private tokens: Map<string, { accessToken: string; refreshToken: string | null; expiresAt: Date }>;
  private leagues: Map<string, League>;
  private teams: Map<string, Team>;
  private simulations: Map<string, Simulation[]>;

  constructor() {
    this.users = new Map();
    this.tokens = new Map();
    this.leagues = new Map();
    this.teams = new Map();
    this.simulations = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async saveYahooToken(sessionId: string, accessToken: string, refreshToken: string | null, expiresAt: Date): Promise<void> {
    this.tokens.set(sessionId, { accessToken, refreshToken, expiresAt });
  }

  async getYahooToken(sessionId: string): Promise<{ accessToken: string; refreshToken: string | null; expiresAt: Date } | undefined> {
    return this.tokens.get(sessionId);
  }

  async saveLeague(insertLeague: InsertLeague): Promise<League> {
    const id = randomUUID();
    const league: League = { 
      ...insertLeague, 
      id,
      lastUpdated: insertLeague.lastUpdated || new Date()
    };
    this.leagues.set(league.leagueKey, league);
    return league;
  }

  async getLeague(leagueKey: string): Promise<League | undefined> {
    return this.leagues.get(leagueKey);
  }

  async saveTeams(insertTeams: InsertTeam[]): Promise<Team[]> {
    const teams: Team[] = [];
    for (const insertTeam of insertTeams) {
      const id = randomUUID();
      const team: Team = { 
        ...insertTeam, 
        id,
        wins: insertTeam.wins ?? 0,
        losses: insertTeam.losses ?? 0,
        ties: insertTeam.ties ?? 0,
        pointsFor: insertTeam.pointsFor ?? 0,
        pointsAgainst: insertTeam.pointsAgainst ?? 0
      };
      this.teams.set(team.teamKey, team);
      teams.push(team);
    }
    return teams;
  }

  async getTeamsByLeague(leagueKey: string): Promise<Team[]> {
    return Array.from(this.teams.values()).filter(
      (team) => team.leagueKey === leagueKey,
    );
  }

  async saveSimulation(insertSimulation: InsertSimulation): Promise<Simulation> {
    const id = randomUUID();
    const simulation: Simulation = {
      ...insertSimulation,
      id,
      createdAt: new Date(),
    };
    
    const leagueKey = simulation.leagueKey;
    if (!this.simulations.has(leagueKey)) {
      this.simulations.set(leagueKey, []);
    }
    this.simulations.get(leagueKey)!.push(simulation);
    
    return simulation;
  }

  async getLatestSimulation(leagueKey: string): Promise<Simulation | undefined> {
    const sims = this.simulations.get(leagueKey);
    if (!sims || sims.length === 0) return undefined;
    return sims[sims.length - 1];
  }
}

export const storage = new MemStorage();
