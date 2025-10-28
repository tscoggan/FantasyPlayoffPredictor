import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import DashboardHeader from "./DashboardHeader";
import TeamProbabilityRow from "./TeamProbabilityRow";
import ProbabilityChart from "./ProbabilityChart";
import StatsTable from "./StatsTable";
import SimulationDetails from "./SimulationDetails";
import ClinchingScenarios from "./ClinchingScenarios";
import { Loader2Icon } from "lucide-react";
import { getLeagueData } from "@/lib/api";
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

interface DashboardProps {
  leagueKey: string;
}

export default function Dashboard({ leagueKey }: DashboardProps) {
  const [selectedTeam, setSelectedTeam] = useState<TeamScenarioData | null>(null);

  const { data, isLoading, error } = useQuery({
    queryKey: ["/api/league", leagueKey],
    queryFn: () => getLeagueData(leagueKey),
    refetchInterval: 5 * 60 * 1000, // Refresh every 5 minutes
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2Icon className="w-12 h-12 mx-auto mb-4 animate-spin text-primary" />
          <p className="text-lg text-muted-foreground">Running playoff simulations...</p>
          <p className="text-sm text-muted-foreground mt-2">This may take a moment</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="text-center max-w-md">
          <h2 className="text-2xl font-semibold mb-4 text-destructive">Error Loading League</h2>
          <p className="text-muted-foreground mb-4">
            {error ? (error as Error).message : "Failed to load league data"}
          </p>
        </div>
      </div>
    );
  }

  const { league, teams: rawTeams, probabilities, scenarios } = data;

  // Merge team data with probabilities for display
  const teams = probabilities.map(prob => {
    const team = rawTeams.find(t => t.teamKey === prob.teamKey);
    return {
      rank: prob.rank,
      teamName: prob.teamName,
      ownerName: team?.ownerName || "Unknown",
      wins: prob.wins,
      losses: prob.losses,
      probability: prob.playoffProbability,
      trend: "stable" as const, //todo: remove mock functionality - calculate from historical data
      trendValue: 0, //todo: remove mock functionality
      pointsFor: prob.pointsFor,
      pointsAgainst: prob.pointsAgainst,
      teamKey: prob.teamKey,
    };
  });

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

  const handleViewScenarios = (teamKey: string) => {
    const scenario = scenarios[teamKey];
    if (scenario) {
      setSelectedTeam({
        teamName: scenario.teamName,
        magicNumber: scenario.magicNumber,
        eliminationNumber: scenario.eliminationNumber,
        scenarios: scenario.scenarios,
        playoffProbability: scenario.playoffProbability,
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader
        leagueName={league.name}
        currentWeek={league.currentWeek}
        totalTeams={league.numTeams}
        weeksRemaining={14 - league.currentWeek}
        lastUpdated="Just now"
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
                onViewScenarios={() => handleViewScenarios(team.teamKey)}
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
