import DashboardHeader from "./DashboardHeader";
import TeamProbabilityRow from "./TeamProbabilityRow";
import ProbabilityChart from "./ProbabilityChart";
import StatsTable from "./StatsTable";
import SimulationDetails from "./SimulationDetails";

export default function Dashboard() {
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
              />
            ))}
          </div>
        </section>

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
