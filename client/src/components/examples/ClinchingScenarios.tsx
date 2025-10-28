import ClinchingScenarios from '../ClinchingScenarios';

export default function ClinchingScenariosExample() {
  const scenarios1 = [
    {
      type: "clinch" as const,
      description: "Clinch playoff spot with a win in Week 12"
    },
    {
      type: "clinch" as const,
      description: "Clinch with a tie + Dark Horses loss"
    },
    {
      type: "help" as const,
      description: "Can clinch #1 seed with 2 wins + Thunder Strike loss"
    }
  ];

  const scenarios2 = [
    {
      type: "help" as const,
      description: "Win out to maintain playoff position"
    },
    {
      type: "eliminate" as const,
      description: "Eliminated with a loss + Blizzard Boys win"
    },
    {
      type: "neutral" as const,
      description: "Needs help from other teams to secure playoff spot"
    }
  ];

  return (
    <div className="p-6 space-y-6">
      <ClinchingScenarios
        teamName="Lightning Bolts"
        magicNumber={1}
        playoffProbability={98.7}
        scenarios={scenarios1}
      />
      
      <ClinchingScenarios
        teamName="Comeback Kids"
        eliminationNumber={2}
        playoffProbability={45.2}
        scenarios={scenarios2}
      />
    </div>
  );
}
