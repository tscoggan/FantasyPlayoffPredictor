import type { Team } from "@shared/schema";
import type { TeamProbability, TeamScenarios } from "@shared/schema";
import type { YahooMatchup } from "./yahoo";

interface SimulationResult {
  probabilities: TeamProbability[];
  scenarios: Record<string, TeamScenarios>;
}

export function runPlayoffSimulation(
  teams: Team[],
  currentWeek: number,
  remainingMatchups: YahooMatchup[],
  totalWeeks: number = 14,
  playoffSpots: number = 6,
  numSimulations: number = 10000
): SimulationResult {
  const remainingWeeks = totalWeeks - currentWeek;
  const playoffCounts: Record<string, number> = {};
  
  // Initialize counts
  teams.forEach(team => {
    playoffCounts[team.teamKey] = 0;
  });

  // Calculate team strength based on current performance
  const teamStrength: Record<string, number> = {};
  teams.forEach(team => {
    const totalGames = team.wins + team.losses;
    if (totalGames === 0) {
      teamStrength[team.teamKey] = 0.5; // 50% for teams with no games
    } else {
      // Base strength on win percentage, adjusted by points differential
      const winPct = team.wins / totalGames;
      const avgPointsFor = team.pointsFor / totalGames;
      const avgPointsAgainst = team.pointsAgainst / totalGames;
      const pointsDiff = avgPointsFor - avgPointsAgainst;
      
      // Adjust win percentage by points differential (±15 points = ±10% strength)
      const strengthAdjustment = (pointsDiff / 150);
      teamStrength[team.teamKey] = Math.max(0.1, Math.min(0.9, winPct + strengthAdjustment));
    }
  });

  // Run Monte Carlo simulations
  for (let sim = 0; sim < numSimulations; sim++) {
    const simTeams = teams.map(t => ({
      ...t,
      simWins: t.wins,
      simLosses: t.losses,
      simPointsFor: t.pointsFor,
    }));

    // Simulate remaining games using actual schedule matchups
    for (const matchup of remainingMatchups) {
      // Skip completed matchups
      if (matchup.isComplete) {
        continue;
      }

      // Find the teams in this matchup
      const team1 = simTeams.find(t => t.teamKey === matchup.team1Key);
      const team2 = simTeams.find(t => t.teamKey === matchup.team2Key);

      if (!team1 || !team2) {
        console.warn(`Could not find teams for matchup: ${matchup.team1Key} vs ${matchup.team2Key}`);
        continue;
      }

      // Calculate win probability based on relative team strength
      const strength1 = teamStrength[team1.teamKey];
      const strength2 = teamStrength[team2.teamKey];
      const team1WinProb = strength1 / (strength1 + strength2);

      // Determine winner probabilistically
      const team1Wins = Math.random() < team1WinProb;

      if (team1Wins) {
        team1.simWins++;
        team2.simLosses++;
        team1.simPointsFor += team1.pointsFor / (team1.wins + team1.losses || 1);
        team2.simPointsFor += (team2.pointsFor / (team2.wins + team2.losses || 1)) * 0.9;
      } else {
        team2.simWins++;
        team1.simLosses++;
        team2.simPointsFor += team2.pointsFor / (team2.wins + team2.losses || 1);
        team1.simPointsFor += (team1.pointsFor / (team1.wins + team1.losses || 1)) * 0.9;
      }
    }

    // Sort by wins, then points for (tiebreaker)
    simTeams.sort((a, b) => {
      if (b.simWins !== a.simWins) {
        return b.simWins - a.simWins;
      }
      return b.simPointsFor - a.simPointsFor;
    });

    // Count playoff teams
    for (let i = 0; i < Math.min(playoffSpots, simTeams.length); i++) {
      playoffCounts[simTeams[i].teamKey]++;
    }
  }

  // Calculate probabilities
  const probabilities: TeamProbability[] = teams.map(team => ({
    teamKey: team.teamKey,
    teamName: team.name,
    playoffProbability: (playoffCounts[team.teamKey] / numSimulations) * 100,
    rank: 0, // Will be set below
    wins: team.wins,
    losses: team.losses,
    pointsFor: team.pointsFor,
    pointsAgainst: team.pointsAgainst,
  }));

  // Sort by probability and assign ranks
  probabilities.sort((a, b) => b.playoffProbability - a.playoffProbability);
  probabilities.forEach((p, i) => p.rank = i + 1);

  // Generate clinching scenarios
  const scenarios: Record<string, TeamScenarios> = {};
  
  probabilities.forEach((prob, index) => {
    const team = teams.find(t => t.teamKey === prob.teamKey)!;
    const teamScenarios: TeamScenarios = {
      teamKey: team.teamKey,
      teamName: team.name,
      playoffProbability: prob.playoffProbability,
      scenarios: [],
    };

    // Calculate magic number (simplified)
    const gamesRemaining = remainingWeeks;
    const currentWins = team.wins;
    const teamsAhead = probabilities.filter(p => p.rank < prob.rank).length;
    
    if (prob.playoffProbability >= 99) {
      teamScenarios.magicNumber = 0;
      teamScenarios.scenarios.push({
        type: "clinch",
        description: "Clinched playoff berth!",
      });
    } else if (prob.playoffProbability >= 80) {
      const winsNeeded = Math.max(1, playoffSpots - teamsAhead);
      teamScenarios.magicNumber = winsNeeded;
      teamScenarios.scenarios.push({
        type: "clinch",
        description: `Clinch playoff spot with ${winsNeeded} win${winsNeeded > 1 ? 's' : ''} in final ${gamesRemaining} games`,
      });
    } else if (prob.playoffProbability >= 50) {
      teamScenarios.scenarios.push({
        type: "help",
        description: `Win out to maximize playoff chances`,
      });
      teamScenarios.scenarios.push({
        type: "neutral",
        description: `Needs ${Math.ceil(gamesRemaining / 2)} wins in final ${gamesRemaining} games`,
      });
    } else if (prob.playoffProbability >= 20) {
      const elimNumber = Math.max(1, gamesRemaining - 1);
      teamScenarios.eliminationNumber = elimNumber;
      teamScenarios.scenarios.push({
        type: "help",
        description: `Must win out + need help from other teams`,
      });
      teamScenarios.scenarios.push({
        type: "eliminate",
        description: `Eliminated with any loss`,
      });
    } else if (prob.playoffProbability >= 1) {
      teamScenarios.eliminationNumber = 1;
      teamScenarios.scenarios.push({
        type: "eliminate",
        description: `Mathematically possible but highly unlikely`,
      });
      teamScenarios.scenarios.push({
        type: "eliminate",
        description: `Would need perfect storm of results`,
      });
    } else {
      teamScenarios.eliminationNumber = 0;
      teamScenarios.scenarios.push({
        type: "eliminate",
        description: `Eliminated from playoff contention`,
      });
    }

    scenarios[team.teamKey] = teamScenarios;
  });

  return { probabilities, scenarios };
}
