import { Card } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

interface TeamData {
  teamName: string;
  probability: number;
  rank: number;
}

interface ProbabilityChartProps {
  teams: TeamData[];
}

export default function ProbabilityChart({ teams }: ProbabilityChartProps) {
  const getBarColor = (probability: number) => {
    if (probability >= 80) return "hsl(var(--chart-2))";
    if (probability >= 50) return "hsl(var(--chart-1))";
    if (probability >= 20) return "hsl(var(--chart-4))";
    return "hsl(var(--muted))";
  };

  return (
    <Card className="p-6" data-testid="card-probability-chart">
      <h2 className="text-2xl font-semibold mb-6">Playoff Probability Rankings</h2>
      
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={teams} layout="vertical" margin={{ top: 5, right: 30, left: 100, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis 
            type="number" 
            domain={[0, 100]}
            tickFormatter={(value) => `${value}%`}
            stroke="hsl(var(--muted-foreground))"
          />
          <YAxis 
            type="category" 
            dataKey="teamName" 
            width={90}
            stroke="hsl(var(--muted-foreground))"
            style={{ fontSize: '12px' }}
          />
          <Tooltip
            formatter={(value: number) => [`${value.toFixed(1)}%`, "Playoff Chance"]}
            contentStyle={{
              backgroundColor: 'hsl(var(--popover))',
              border: '1px solid hsl(var(--popover-border))',
              borderRadius: '6px',
              color: 'hsl(var(--popover-foreground))'
            }}
          />
          <Bar dataKey="probability" radius={[0, 4, 4, 0]}>
            {teams.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getBarColor(entry.probability)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-4 flex gap-4 text-xs text-muted-foreground justify-center flex-wrap">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: "hsl(var(--chart-2))" }} />
          <span>Very Likely (80%+)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: "hsl(var(--chart-1))" }} />
          <span>Likely (50-79%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: "hsl(var(--chart-4))" }} />
          <span>Possible (20-49%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: "hsl(var(--muted))" }} />
          <span>Unlikely (&lt;20%)</span>
        </div>
      </div>
    </Card>
  );
}
