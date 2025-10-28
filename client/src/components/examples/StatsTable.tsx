import StatsTable from '../StatsTable';

export default function StatsTableExample() {
  const mockTeams = [
    { rank: 1, teamName: "Lightning Bolts", wins: 9, losses: 1, pointsFor: 1456.3, pointsAgainst: 1203.7 },
    { rank: 2, teamName: "Thunder Strike", wins: 8, losses: 2, pointsFor: 1398.5, pointsAgainst: 1245.2 },
    { rank: 3, teamName: "Storm Chasers", wins: 7, losses: 3, pointsFor: 1389.2, pointsAgainst: 1267.8 },
    { rank: 4, teamName: "Tornado Alley", wins: 7, losses: 3, pointsFor: 1345.6, pointsAgainst: 1289.4 },
    { rank: 5, teamName: "Hurricane Force", wins: 6, losses: 4, pointsFor: 1334.7, pointsAgainst: 1298.1 },
    { rank: 6, teamName: "Blizzard Boys", wins: 6, losses: 4, pointsFor: 1312.4, pointsAgainst: 1315.6 },
    { rank: 7, teamName: "Comeback Kids", wins: 5, losses: 5, pointsFor: 1287.9, pointsAgainst: 1298.3 },
    { rank: 8, teamName: "Dark Horses", wins: 4, losses: 6, pointsFor: 1265.2, pointsAgainst: 1334.8 },
  ];

  return (
    <div className="p-6">
      <StatsTable teams={mockTeams} />
    </div>
  );
}
