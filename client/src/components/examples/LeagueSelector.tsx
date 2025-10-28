import LeagueSelector from '../LeagueSelector';

export default function LeagueSelectorExample() {
  const handleSelectLeague = (leagueKey: string) => {
    console.log("Selected league:", leagueKey);
  };

  return <LeagueSelector onSelectLeague={handleSelectLeague} />;
}
