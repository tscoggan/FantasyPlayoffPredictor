import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2Icon, TrophyIcon } from "lucide-react";
import { getUserLeagues } from "@/lib/api";

interface LeagueSelectorProps {
  onSelectLeague: (leagueKey: string) => void;
}

export default function LeagueSelector({ onSelectLeague }: LeagueSelectorProps) {
  const currentYear = new Date().getFullYear();
  const [selectedSeason] = useState(currentYear);

  const { data, isLoading, error } = useQuery({
    queryKey: ["/api/leagues", selectedSeason],
    queryFn: () => getUserLeagues(selectedSeason),
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2Icon className="w-12 h-12 mx-auto mb-4 animate-spin text-primary" />
          <p className="text-lg text-muted-foreground">Loading your leagues...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <Card className="p-8 max-w-md">
          <h2 className="text-2xl font-semibold mb-4 text-destructive">Error Loading Leagues</h2>
          <p className="text-muted-foreground mb-4">{(error as Error).message}</p>
          <Button onClick={() => window.location.reload()} data-testid="button-retry">
            Try Again
          </Button>
        </Card>
      </div>
    );
  }

  const leagues = data?.leagues || [];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <TrophyIcon className="w-16 h-16 mx-auto mb-4 text-primary" />
          <h1 className="text-4xl font-bold mb-3">Select Your League</h1>
          <p className="text-lg text-muted-foreground">
            Choose a league to calculate playoff probabilities
          </p>
        </div>

        {leagues.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground mb-4">
              No fantasy football leagues found for {selectedSeason}.
            </p>
            <p className="text-sm text-muted-foreground">
              Make sure you're in at least one Yahoo Fantasy Football league.
            </p>
          </Card>
        ) : (
          <div className="grid gap-4">
            {leagues.map((league) => (
              <Card
                key={league.league_key}
                className="p-6 hover-elevate cursor-pointer"
                onClick={() => onSelectLeague(league.league_key)}
                data-testid={`card-league-${league.league_key}`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold mb-1">{league.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      Season {league.season} • NFL
                    </p>
                  </div>
                  <Button variant="outline" data-testid={`button-select-${league.league_key}`}>
                    View Analysis
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
