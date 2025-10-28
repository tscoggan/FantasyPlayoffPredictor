import ProbabilityChart from '../ProbabilityChart';

export default function ProbabilityChartExample() {
  const mockTeams = [
    { teamName: "Lightning Bolts", probability: 98.7, rank: 1 },
    { teamName: "Thunder Strike", probability: 92.4, rank: 2 },
    { teamName: "Storm Chasers", probability: 85.1, rank: 3 },
    { teamName: "Tornado Alley", probability: 76.3, rank: 4 },
    { teamName: "Hurricane Force", probability: 68.9, rank: 5 },
    { teamName: "Blizzard Boys", probability: 52.4, rank: 6 },
    { teamName: "Comeback Kids", probability: 45.2, rank: 7 },
    { teamName: "Dark Horses", probability: 32.1, rank: 8 },
    { teamName: "Long Shots", probability: 15.6, rank: 9 },
    { teamName: "Dream Team", probability: 8.3, rank: 10 },
  ];

  return (
    <div className="p-6">
      <ProbabilityChart teams={mockTeams} />
    </div>
  );
}
