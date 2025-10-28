import { Card } from "@/components/ui/card";
import { CheckCircle2Icon, XCircleIcon, TrophyIcon, AlertCircleIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Scenario {
  type: "clinch" | "eliminate" | "help" | "neutral";
  description: string;
}

interface ClinchingScenariosProps {
  teamName: string;
  magicNumber?: number;
  eliminationNumber?: number;
  scenarios: Scenario[];
  playoffProbability: number;
}

export default function ClinchingScenarios({
  teamName,
  magicNumber,
  eliminationNumber,
  scenarios,
  playoffProbability
}: ClinchingScenariosProps) {
  const getScenarioIcon = (type: string) => {
    switch (type) {
      case "clinch":
        return <CheckCircle2Icon className="w-4 h-4 text-chart-2" />;
      case "eliminate":
        return <XCircleIcon className="w-4 h-4 text-destructive" />;
      case "help":
        return <TrophyIcon className="w-4 h-4 text-chart-4" />;
      default:
        return <AlertCircleIcon className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getScenarioColor = (type: string) => {
    switch (type) {
      case "clinch":
        return "border-l-chart-2";
      case "eliminate":
        return "border-l-destructive";
      case "help":
        return "border-l-chart-4";
      default:
        return "border-l-border";
    }
  };

  return (
    <Card className="p-6" data-testid="card-clinching-scenarios">
      <div className="mb-6">
        <h3 className="text-2xl font-semibold mb-2">{teamName}</h3>
        <div className="flex items-center gap-4 flex-wrap">
          <div>
            <span className="text-sm text-muted-foreground">Playoff Probability: </span>
            <span className="text-lg font-bold font-mono">{playoffProbability.toFixed(1)}%</span>
          </div>
          {magicNumber !== undefined && magicNumber > 0 && (
            <Badge variant="outline" className="bg-chart-2/10 border-chart-2">
              Magic Number: {magicNumber}
            </Badge>
          )}
          {eliminationNumber !== undefined && eliminationNumber > 0 && (
            <Badge variant="outline" className="bg-destructive/10 border-destructive">
              Elimination Number: {eliminationNumber}
            </Badge>
          )}
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-4">
          Playoff Scenarios
        </h4>
        {scenarios.map((scenario, index) => (
          <div
            key={index}
            className={`flex gap-3 p-3 rounded-md border-l-4 bg-muted/20 ${getScenarioColor(scenario.type)}`}
            data-testid={`scenario-${index}`}
          >
            <div className="flex-shrink-0 mt-0.5">
              {getScenarioIcon(scenario.type)}
            </div>
            <p className="text-sm leading-relaxed">{scenario.description}</p>
          </div>
        ))}
      </div>

      {magicNumber === 0 && (
        <div className="mt-6 p-4 bg-chart-2/10 border border-chart-2 rounded-md">
          <div className="flex items-center gap-2 text-chart-2 font-semibold">
            <CheckCircle2Icon className="w-5 h-5" />
            <span>Clinched Playoff Berth!</span>
          </div>
        </div>
      )}

      {eliminationNumber === 0 && (
        <div className="mt-6 p-4 bg-destructive/10 border border-destructive rounded-md">
          <div className="flex items-center gap-2 text-destructive font-semibold">
            <XCircleIcon className="w-5 h-5" />
            <span>Eliminated from Playoff Contention</span>
          </div>
        </div>
      )}
    </Card>
  );
}
