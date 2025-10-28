import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TrophyIcon, ChartBarIcon, CalendarIcon } from "lucide-react";
import { initiateYahooAuth } from "@/lib/api";

export default function ConnectionPage() {
  const handleConnect = () => {
    initiateYahooAuth();
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <TrophyIcon className="w-16 h-16 mx-auto mb-4 text-primary" />
          <h1 className="text-4xl font-bold mb-3">Fantasy Football Playoff Calculator</h1>
          <p className="text-lg text-muted-foreground">
            Calculate playoff probabilities for your Yahoo Fantasy Football league using advanced statistical simulations
          </p>
        </div>

        <Card className="p-8 mb-6">
          <h2 className="text-2xl font-semibold mb-6">Get Started</h2>
          
          <div className="space-y-4 mb-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                  <ChartBarIcon className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Monte Carlo Simulations</h3>
                <p className="text-sm text-muted-foreground">
                  Run thousands of season simulations to calculate precise playoff probabilities for each team
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                  <CalendarIcon className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Remaining Schedule Analysis</h3>
                <p className="text-sm text-muted-foreground">
                  Analyze upcoming matchups and identify key games that will impact playoff chances
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                  <TrophyIcon className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Real-time Probability Tracking</h3>
                <p className="text-sm text-muted-foreground">
                  See how each team's playoff chances evolve week by week throughout the season
                </p>
              </div>
            </div>
          </div>

          <Button 
            onClick={handleConnect}
            className="w-full"
            size="lg"
            data-testid="button-connect-league"
          >
            Connect Your Yahoo League
          </Button>

          <p className="text-xs text-muted-foreground text-center mt-4">
            You'll be redirected to Yahoo to authorize access to your league data
          </p>
        </Card>

        <div className="bg-muted/30 rounded-lg p-6">
          <h3 className="font-semibold mb-3 text-sm">Preview: What You'll See</h3>
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex justify-between py-2 border-b border-border/50">
              <span>Team probability rankings</span>
              <span className="font-mono text-foreground">85.3%</span>
            </div>
            <div className="flex justify-between py-2 border-b border-border/50">
              <span>Current standings & records</span>
              <span className="font-mono text-foreground">8-2</span>
            </div>
            <div className="flex justify-between py-2">
              <span>Playoff clinch scenarios</span>
              <span className="text-foreground">Magic Number: 1</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
