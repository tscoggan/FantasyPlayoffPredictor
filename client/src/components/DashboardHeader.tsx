import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RefreshCwIcon, SettingsIcon, TrophyIcon } from "lucide-react";
import fieldBg from "@assets/generated_images/Abstract_football_field_background_0a5a6faa.png";

interface DashboardHeaderProps {
  leagueName: string;
  currentWeek: number;
  totalTeams: number;
  weeksRemaining: number;
  lastUpdated: string;
}

export default function DashboardHeader({
  leagueName,
  currentWeek,
  totalTeams,
  weeksRemaining,
  lastUpdated
}: DashboardHeaderProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    console.log("Refresh data triggered");
    setTimeout(() => setIsRefreshing(false), 2000);
  };

  const handleSettings = () => {
    console.log("Settings triggered");
  };

  return (
    <div 
      className="relative bg-card border-b border-card-border overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.85)), url(${fieldBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <TrophyIcon className="w-8 h-8 text-primary" />
            <div>
              <h1 className="text-3xl font-bold text-white">{leagueName}</h1>
              <p className="text-sm text-white/70">Week {currentWeek} • {weeksRemaining} weeks remaining</p>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={handleRefresh}
              disabled={isRefreshing}
              data-testid="button-refresh"
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              <RefreshCwIcon className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={handleSettings}
              data-testid="button-settings"
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              <SettingsIcon className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-md p-4 border border-white/20">
            <div className="text-sm text-white/70 mb-1">Total Teams</div>
            <div className="text-2xl font-bold font-mono text-white">{totalTeams}</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-md p-4 border border-white/20">
            <div className="text-sm text-white/70 mb-1">Playoff Spots</div>
            <div className="text-2xl font-bold font-mono text-white">6</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-md p-4 border border-white/20">
            <div className="text-sm text-white/70 mb-1">Last Updated</div>
            <div className="text-sm font-medium text-white">{lastUpdated}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
