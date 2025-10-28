import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import ConnectionPage from "@/components/ConnectionPage";
import LeagueSelector from "@/components/LeagueSelector";
import Dashboard from "@/components/Dashboard";
import { checkAuthStatus } from "@/lib/api";

export default function Home() {
  const [selectedLeague, setSelectedLeague] = useState<string | null>(null);

  const { data: authStatus } = useQuery({
    queryKey: ["/api/auth/status"],
    queryFn: checkAuthStatus,
    refetchInterval: 60000, // Check every minute
  });

  // Check for auth success/error in URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("auth") === "success") {
      // Clear the URL params
      window.history.replaceState({}, "", window.location.pathname);
    }
    if (params.get("error")) {
      console.error("Auth error:", params.get("error"));
      window.history.replaceState({}, "", window.location.pathname);
    }
  }, []);

  if (!authStatus?.authenticated) {
    return <ConnectionPage />;
  }

  if (!selectedLeague) {
    return <LeagueSelector onSelectLeague={setSelectedLeague} />;
  }

  return <Dashboard leagueKey={selectedLeague} />;
}
