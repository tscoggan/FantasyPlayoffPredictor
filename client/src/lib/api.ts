import { apiRequest } from "@/lib/queryClient";

export interface AuthStatus {
  authenticated: boolean;
}

export interface LeagueInfo {
  league_key: string;
  name: string;
  season: string;
}

export interface LeagueData {
  league: {
    leagueKey: string;
    name: string;
    season: number;
    currentWeek: number;
    numTeams: number;
    playoffTeams: number;
  };
  teams: Array<{
    teamKey: string;
    name: string;
    ownerName: string;
    wins: number;
    losses: number;
    ties: number;
    pointsFor: number;
    pointsAgainst: number;
  }>;
  probabilities: Array<{
    teamKey: string;
    teamName: string;
    playoffProbability: number;
    rank: number;
    wins: number;
    losses: number;
    pointsFor: number;
    pointsAgainst: number;
  }>;
  scenarios: Record<string, {
    teamKey: string;
    teamName: string;
    magicNumber?: number;
    eliminationNumber?: number;
    scenarios: Array<{
      type: "clinch" | "eliminate" | "help" | "neutral";
      description: string;
    }>;
    playoffProbability: number;
  }>;
}

export async function checkAuthStatus(): Promise<AuthStatus> {
  const response = await fetch("/api/auth/status");
  if (!response.ok) {
    throw new Error("Failed to check auth status");
  }
  return response.json();
}

export async function getUserLeagues(season?: number): Promise<{ leagues: LeagueInfo[] }> {
  const url = season ? `/api/leagues?season=${season}` : "/api/leagues";
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to fetch leagues");
  }
  return response.json();
}

export async function getLeagueData(leagueKey: string): Promise<LeagueData> {
  const response = await fetch(`/api/league/${encodeURIComponent(leagueKey)}`);
  if (!response.ok) {
    throw new Error("Failed to fetch league data");
  }
  return response.json();
}

export async function logout(): Promise<void> {
  await apiRequest("/api/auth/logout", {
    method: "POST",
  });
}

export function initiateYahooAuth(): void {
  window.location.href = "/api/auth/yahoo";
}
