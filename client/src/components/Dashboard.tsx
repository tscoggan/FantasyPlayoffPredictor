import { useState } from "react";
import DashboardHeader from "./DashboardHeader";
import TeamProbabilityRow from "./TeamProbabilityRow";
import ProbabilityChart from "./ProbabilityChart";
import StatsTable from "./StatsTable";
import SimulationDetails from "./SimulationDetails";
import ClinchingScenarios from "./ClinchingScenarios";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface TeamScenarioData {
  teamName: string;
  magicNumber?: number;
  eliminationNumber?: number;
  scenarios: Array<{
    type: "clinch" | "eliminate" | "help" | "neutral";
    description: string;
  }>;
  playoffProbability: number;
}

export default function Dashboard() {
  const [selectedTeam, setSelectedTeam] = useState<TeamScenarioData | null>(null);
  const teams = [
    { rank: 1, teamName: "Lightning Bolts", ownerName: "Sarah Chen", wins: 9, losses: 1, probability: 98.7, trend: "up" as const, trendValue: 2.3, pointsFor: 1456.3, pointsAgainst: 1203.7 },
    { rank: 2, teamName: "Thunder Strike", ownerName: "Mike Johnson", wins: 8, losses: 2, probability: 92.4, trend: "stable" as const, trendValue: 0, pointsFor: 1398.5, pointsAgainst: 1245.2 },
    { rank: 3, teamName: "Storm Chasers", ownerName: "Emily Rodriguez", wins: 7, losses: 3, probability: 85.1, trend: "up" as const, trendValue: 4.2, pointsFor: 1389.2, pointsAgainst: 1267.8 },
    { rank: 4, teamName: "Tornado Alley", ownerName: "Chris Williams", wins: 7, losses: 3, probability: 76.3, trend: "down" as const, trendValue: 3.1, pointsFor: 1345.6, pointsAgainst: 1289.4 },
    { rank: 5, teamName: "Hurricane Force", ownerName: "Jessica Taylor", wins: 6, losses: 4, probability: 68.9, trend: "up" as const, trendValue: 5.7, pointsFor: 1334.7, pointsAgainst: 1298.1 },
    { rank: 6, teamName: "Blizzard Boys", ownerName: "Ryan Anderson", wins: 6, losses: 4, probability: 52.4, trend: "down" as const, trendValue: 6.8, pointsFor: 1312.4, pointsAgainst: 1315.6 },
    { rank: 7, teamName: "Comeback Kids", ownerName: "Alex Martinez", wins: 5, losses: 5, probability: 45.2, trend: "down" as const, trendValue: 8.1, pointsFor: 1287.9, pointsAgainst: 1298.3 },
    { rank: 8, teamName: "Dark Horses", ownerName: "Jordan Lee", wins: 4, losses: 6, probability: 32.1, trend: "stable" as const, trendValue: 0, pointsFor: 1265.2, pointsAgainst: 1334.8 },
    { rank: 9, teamName: "Long Shots", ownerName: "Taylor Brown", wins: 3, losses: 7, probability: 15.6, trend: "down" as const, trendValue: 4.3, pointsFor: 1234.5, pointsAgainst: 1356.2 },
    { rank: 10, teamName: "Dream Team", ownerName: "Morgan Davis", wins: 2, losses: 8, probability: 8.3, trend: "down" as const, trendValue: 3.7, pointsFor: 1198.7, pointsAgainst: 1389.4 },
  ];

  const chartData = teams.map(t => ({
    teamName: t.teamName,
    probability: t.probability,
    rank: t.rank
  }));

  const statsData = teams.map(t => ({
    rank: t.rank,
    teamName: t.teamName,
    wins: t.wins,
    losses: t.losses,
    pointsFor: t.pointsFor,
    pointsAgainst: t.pointsAgainst
  }));

  const teamScenarios: Record<string, TeamScenarioData> = {
    "Lightning Bolts": {
      teamName: "Lightning Bolts",
      magicNumber: 1,
      playoffProbability: 98.7,
      scenarios: [
        { type: "clinch", description: "Clinch playoff spot with a win in Week 12" },
        { type: "clinch", description: "Clinch with a tie + Dark Horses loss" },
        { type: "help", description: "Can clinch #1 seed with 2 wins + Thunder Strike loss" }
      ]
    },
    "Thunder Strike": {
      teamName: "Thunder Strike",
      magicNumber: 1,
      playoffProbability: 92.4,
      scenarios: [
        { type: "clinch", description: "Clinch playoff berth with 1 win in final 3 games" },
        { type: "help", description: "Clinch #1 seed with win + Lightning Bolts loss" },
        { type: "neutral", description: "Likely to make playoffs even with 1-2 finish" }
      ]
    },
    "Storm Chasers": {
      teamName: "Storm Chasers",
      magicNumber: 2,
      playoffProbability: 85.1,
      scenarios: [
        { type: "clinch", description: "Clinch with 2 wins in final 3 games" },
        { type: "help", description: "Can clinch with 1 win + Blizzard Boys loss" },
        { type: "neutral", description: "Controls own destiny for playoff spot" }
      ]
    },
    "Tornado Alley": {
      teamName: "Tornado Alley",
      playoffProbability: 76.3,
      scenarios: [
        { type: "help", description: "Win out to secure playoff berth" },
        { type: "eliminate", description: "Eliminated with loss + Hurricane Force win" },
        { type: "neutral", description: "Need to win at least 1 of final 3 games" }
      ]
    },
    "Hurricane Force": {
      teamName: "Hurricane Force",
      playoffProbability: 68.9,
      scenarios: [
        { type: "help", description: "Win final 3 games to secure playoff spot" },
        { type: "help", description: "2-1 finish likely enough with help from others" },
        { type: "eliminate", description: "Eliminated with 0-3 finish" }
      ]
    },
    "Blizzard Boys": {
      teamName: "Blizzard Boys",
      eliminationNumber: 2,
      playoffProbability: 52.4,
      scenarios: [
        { type: "help", description: "Must win out + need help from other teams" },
        { type: "eliminate", description: "Eliminated with any loss" },
        { type: "neutral", description: "Playoff chances depend heavily on other results" }
      ]
    },
    "Comeback Kids": {
      teamName: "Comeback Kids",
      eliminationNumber: 2,
      playoffProbability: 45.2,
      scenarios: [
        { type: "help", description: "Win out to stay alive (3-0 finish required)" },
        { type: "eliminate", description: "Eliminated with loss + Blizzard Boys win" },
        { type: "neutral", description: "Needs help from 3+ teams to make playoffs" }
      ]
    },
    "Dark Horses": {
      teamName: "Dark Horses",
      eliminationNumber: 1,
      playoffProbability: 32.1,
      scenarios: [
        { type: "help", description: "Must win out + need extensive help" },
        { type: "eliminate", description: "Likely eliminated with any loss or tie" },
        { type: "neutral", description: "Longshot playoff chances require perfect storm" }
      ]
    },
    "Long Shots": {
      teamName: "Long Shots",
      eliminationNumber: 0,
      playoffProbability: 15.6,
      scenarios: [
        { type: "eliminate", description: "Mathematically possible but highly unlikely" },
        { type: "eliminate", description: "Would need 3-0 finish + 4 teams to collapse" }
      ]
    },
    "Dream Team": {
      teamName: "Dream Team",
      eliminationNumber: 0,
      playoffProbability: 8.3,
      scenarios: [
        { type: "eliminate", description: "Effectively eliminated from playoff contention" },
        { type: "eliminate", description: "Would require near-impossible combination of results" }
      ]
    }
  };

  const handleViewScenarios = (teamName: string) => {
    setSelectedTeam(teamScenarios[teamName] || null);
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader
        leagueName="Commissioner's League"
        currentWeek={11}
        totalTeams={12}
        weeksRemaining={3}
        lastUpdated="2 hours ago"
      />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Team Playoff Probabilities</h2>
          <div className="space-y-3">
            {teams.map(team => (
              <TeamProbabilityRow
                key={team.rank}
                rank={team.rank}
                teamName={team.teamName}
                ownerName={team.ownerName}
                wins={team.wins}
                losses={team.losses}
                playoffProbability={team.probability}
                trend={team.trend}
                trendValue={team.trendValue}
                onViewScenarios={() => handleViewScenarios(team.teamName)}
              />
            ))}
          </div>
        </section>

        <Dialog open={!!selectedTeam} onOpenChange={() => setSelectedTeam(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Playoff Clinching Scenarios</DialogTitle>
            </DialogHeader>
            {selectedTeam && (
              <ClinchingScenarios
                teamName={selectedTeam.teamName}
                magicNumber={selectedTeam.magicNumber}
                eliminationNumber={selectedTeam.eliminationNumber}
                scenarios={selectedTeam.scenarios}
                playoffProbability={selectedTeam.playoffProbability}
              />
            )}
          </DialogContent>
        </Dialog>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <ProbabilityChart teams={chartData} />
          </div>
          <div>
            <SimulationDetails
              simulationCount={10000}
              methodology="Monte Carlo simulation running 10,000 season outcomes based on current standings, remaining schedules, and historical team performance."
              lastRun="2 hours ago"
            />
          </div>
        </div>

        <div className="mb-8">
          <StatsTable teams={statsData} />
        </div>
      </div>
    </div>
  );
}
