import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { InfoIcon } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

interface TeamProbabilityRowProps {
  rank: number;
  teamName: string;
  ownerName: string;
  wins: number;
  losses: number;
  playoffProbability: number;
  onViewScenarios?: () => void;
}

export default function TeamProbabilityRow({
  rank,
  teamName,
  ownerName,
  wins,
  losses,
  playoffProbability,
  onViewScenarios
}: TeamProbabilityRowProps) {

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="flex items-center gap-4 p-4 hover-elevate rounded-md border border-card-border bg-card" data-testid={`row-team-${rank}`}>
      <div className="flex-shrink-0 w-8 text-center">
        <span className="text-lg font-bold text-muted-foreground">#{rank}</span>
      </div>

      <Avatar className="flex-shrink-0">
        <AvatarFallback className="bg-primary/10 text-primary font-semibold">
          {getInitials(teamName)}
        </AvatarFallback>
      </Avatar>

      <div className="flex-1 min-w-0">
        <div className="font-semibold text-base truncate" data-testid={`text-team-name-${rank}`}>{teamName}</div>
        <div className="text-sm text-muted-foreground truncate">{ownerName}</div>
      </div>

      <div className="flex-shrink-0 text-center">
        <div className="font-mono font-semibold" data-testid={`text-record-${rank}`}>
          {wins}-{losses}
        </div>
        <div className="text-xs text-muted-foreground">Record</div>
      </div>

      <div className="flex-shrink-0 w-32">
        <Progress value={playoffProbability} className="h-2" />
      </div>

      <div className="flex-shrink-0 text-center min-w-[100px]">
        <div className="text-2xl font-bold font-mono text-primary" data-testid={`text-probability-${rank}`}>
          {playoffProbability.toFixed(1)}%
        </div>
        <div className="text-xs text-muted-foreground">Playoff Odds</div>
      </div>

      {onViewScenarios && (
        <div className="flex-shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={onViewScenarios}
            data-testid={`button-scenarios-${rank}`}
          >
            <InfoIcon className="w-4 h-4 mr-2" />
            Scenarios
          </Button>
        </div>
      )}
    </div>
  );
}
