import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface TeamStats {
  rank: number;
  teamName: string;
  wins: number;
  losses: number;
  pointsFor: number;
  pointsAgainst: number;
}

interface StatsTableProps {
  teams: TeamStats[];
}

export default function StatsTable({ teams }: StatsTableProps) {
  return (
    <Card className="p-6" data-testid="card-stats-table">
      <h2 className="text-2xl font-semibold mb-6">Current Standings</h2>
      
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12 sticky top-0 bg-card">Rank</TableHead>
              <TableHead className="sticky top-0 bg-card">Team</TableHead>
              <TableHead className="text-right sticky top-0 bg-card">W</TableHead>
              <TableHead className="text-right sticky top-0 bg-card">L</TableHead>
              <TableHead className="text-right sticky top-0 bg-card">PF</TableHead>
              <TableHead className="text-right sticky top-0 bg-card">PA</TableHead>
              <TableHead className="text-right sticky top-0 bg-card">Diff</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {teams.map((team, index) => (
              <TableRow key={team.rank} className={index % 2 === 0 ? "bg-muted/20" : ""} data-testid={`row-standings-${team.rank}`}>
                <TableCell className="font-medium text-muted-foreground">#{team.rank}</TableCell>
                <TableCell className="font-medium">{team.teamName}</TableCell>
                <TableCell className="text-right font-mono">{team.wins}</TableCell>
                <TableCell className="text-right font-mono">{team.losses}</TableCell>
                <TableCell className="text-right font-mono">{team.pointsFor.toFixed(1)}</TableCell>
                <TableCell className="text-right font-mono">{team.pointsAgainst.toFixed(1)}</TableCell>
                <TableCell className={`text-right font-mono ${(team.pointsFor - team.pointsAgainst) > 0 ? 'text-chart-2' : 'text-destructive'}`}>
                  {(team.pointsFor - team.pointsAgainst) > 0 ? '+' : ''}{(team.pointsFor - team.pointsAgainst).toFixed(1)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="mt-4 text-xs text-muted-foreground">
        PF = Points For, PA = Points Against, Diff = Point Differential
      </div>
    </Card>
  );
}
