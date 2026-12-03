import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp } from "lucide-react";
import { useWoundTracking } from "@/contexts/WoundTrackingContext";

interface HealingChartProps {
  woundId: string;
  isUpdating?: boolean;
}

const HealingChart = ({ woundId, isUpdating = false }: HealingChartProps) => {
  const { wounds } = useWoundTracking();
  
  const wound = wounds.find(w => w.id === woundId);
  
  if (!wound || wound.measurements.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            <span>Healing Progress Chart</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-muted-foreground">No measurements available yet.</p>
            <p className="text-sm text-muted-foreground mt-2">Add measurements to see your progress chart.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Prepare chart data
  const chartData = wound.measurements
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map((measurement, index) => ({
      day: index + 1,
      date: new Date(measurement.date).toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      }),
      healingScore: measurement.healingScore,
      painLevel: measurement.pain_level || 0,
      fullDate: measurement.date
    }));

  const latestScore = chartData[chartData.length - 1]?.healingScore || 0;
  const firstScore = chartData[0]?.healingScore || 0;
  const totalImprovement = latestScore - firstScore;

  return (
    <Card className={`transition-all duration-500 ${isUpdating ? 'ring-2 ring-primary animate-pulse' : ''}`}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            <span>Healing Progress Chart</span>
          </div>
          <div className="flex items-center space-x-2">
            {totalImprovement > 0 && (
              <Badge className="bg-gradient-healing text-accent-foreground">
                <TrendingUp className="h-3 w-3 mr-1" />
                +{totalImprovement}% total
              </Badge>
            )}
            {isUpdating && (
              <Badge variant="secondary" className="animate-pulse">
                Updating...
              </Badge>
            )}
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="healingGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 12 }}
                tickLine={{ stroke: 'hsl(var(--muted-foreground))' }}
              />
              <YAxis 
                domain={[0, 100]}
                tick={{ fontSize: 12 }}
                tickLine={{ stroke: 'hsl(var(--muted-foreground))' }}
                label={{ value: 'Healing Score (%)', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip 
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-background border rounded-lg p-3 shadow-lg">
                        <p className="font-medium">{label}</p>
                        <p className="text-primary">
                          Healing Score: {payload[0].value}%
                        </p>
                        {data.painLevel > 0 && (
                          <p className="text-muted-foreground text-sm">
                            Pain Level: {data.painLevel}/10
                          </p>
                        )}
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area
                type="monotone"
                dataKey="healingScore"
                stroke="hsl(var(--primary))"
                fillOpacity={1}
                fill="url(#healingGradient)"
                strokeWidth={3}
                dot={{ 
                  fill: 'hsl(var(--primary))', 
                  strokeWidth: 2, 
                  stroke: 'hsl(var(--background))',
                  r: 4 
                }}
                activeDot={{ 
                  r: 6, 
                  stroke: 'hsl(var(--primary))',
                  strokeWidth: 2,
                  fill: 'hsl(var(--background))'
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        
        <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
          <span>Day 1: {firstScore}%</span>
          <span className="flex items-center gap-1">
            Current: <span className="font-semibold text-foreground">{latestScore}%</span>
          </span>
        </div>
      </CardContent>
    </Card>
  );
};

export default HealingChart;