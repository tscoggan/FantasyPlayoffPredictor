import SimulationDetails from '../SimulationDetails';

export default function SimulationDetailsExample() {
  return (
    <div className="p-6">
      <SimulationDetails
        simulationCount={10000}
        methodology="Monte Carlo simulation running 10,000 season outcomes based on current standings, remaining schedules, and historical team performance. Each simulation randomly determines game outcomes weighted by team strength."
        lastRun="2 hours ago"
      />
    </div>
  );
}
