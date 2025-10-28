import { Card } from "@/components/ui/card";
import { InfoIcon } from "lucide-react";

interface SimulationDetailsProps {
  simulationCount: number;
  methodology: string;
  lastRun: string;
}

export default function SimulationDetails({
  simulationCount,
  methodology,
  lastRun
}: SimulationDetailsProps) {
  return (
    <Card className="p-6" data-testid="card-simulation-details">
      <div className="flex items-start gap-3 mb-4">
        <InfoIcon className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
        <div>
          <h2 className="text-2xl font-semibold">Simulation Details</h2>
        </div>
      </div>
      
      <div className="space-y-4">
        <div>
          <div className="text-sm text-muted-foreground mb-1">Simulations Run</div>
          <div className="text-3xl font-bold font-mono" data-testid="text-simulation-count">
            {simulationCount.toLocaleString()}
          </div>
        </div>

        <div className="border-t border-border pt-4">
          <div className="text-sm text-muted-foreground mb-2">Methodology</div>
          <p className="text-sm leading-relaxed">{methodology}</p>
        </div>

        <div className="border-t border-border pt-4">
          <div className="text-sm text-muted-foreground mb-1">Last Updated</div>
          <div className="text-sm font-medium" data-testid="text-last-run">{lastRun}</div>
        </div>

        <div className="border-t border-border pt-4">
          <div className="text-sm text-muted-foreground mb-2">Confidence Level</div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-chart-2">95%</span>
            <span className="text-xs text-muted-foreground">confidence interval</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
