import TeamProbabilityRow from '../TeamProbabilityRow';

export default function TeamProbabilityRowExample() {
  const handleViewScenarios = () => {
    console.log("View scenarios clicked");
  };

  return (
    <div className="p-6 space-y-3">
      <TeamProbabilityRow
        rank={1}
        teamName="Lightning Bolts"
        ownerName="Sarah Chen"
        wins={9}
        losses={1}
        playoffProbability={98.7}
        trend="up"
        trendValue={2.3}
        onViewScenarios={handleViewScenarios}
      />
      <TeamProbabilityRow
        rank={2}
        teamName="Thunder Strikers"
        ownerName="Mike Johnson"
        wins={8}
        losses={2}
        playoffProbability={92.4}
        trend="stable"
        trendValue={0}
        onViewScenarios={handleViewScenarios}
      />
      <TeamProbabilityRow
        rank={7}
        teamName="Comeback Kids"
        ownerName="Alex Martinez"
        wins={5}
        losses={5}
        playoffProbability={45.2}
        trend="down"
        trendValue={8.1}
        onViewScenarios={handleViewScenarios}
      />
    </div>
  );
}
