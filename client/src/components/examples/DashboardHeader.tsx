import DashboardHeader from '../DashboardHeader';

export default function DashboardHeaderExample() {
  return (
    <DashboardHeader
      leagueName="Commissioner's League"
      currentWeek={11}
      totalTeams={12}
      weeksRemaining={3}
      lastUpdated="2 hours ago"
    />
  );
}
