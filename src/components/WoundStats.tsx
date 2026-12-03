import { TrendingUp, TrendingDown, Activity, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useWoundTracking } from "@/contexts/WoundTrackingContext";

interface WoundStatsProps {
  woundId: string;
  isUpdating?: boolean;
}

const WoundStats = ({ woundId, isUpdating = false }: WoundStatsProps) => {
  const { getWoundStats, wounds } = useWoundTracking();
  
  const wound = wounds.find(w => w.id === woundId);
  const stats = getWoundStats(woundId);
  
  if (!wound) return null;

  const measurements = wound.measurements;
  const latestMeasurement = measurements[measurements.length - 1];
  const previousMeasurement = measurements[measurements.length - 2];
  
  const progressTrend = latestMeasurement && previousMeasurement 
    ? latestMeasurement.healingScore - previousMeasurement.healingScore
    : 0;

  const sizeProgress = measurements.length >= 2 ? (() => {
    // Simple heuristic: try to extract numerical value from size string
    const getNumericSize = (sizeStr: string) => {
      const match = sizeStr.match(/(\d+\.?\d*)/);
      return match ? parseFloat(match[1]) : 0;
    };
    
    const latestSize = getNumericSize(latestMeasurement.size);
    const previousSize = getNumericSize(previousMeasurement.size);
    
    return previousSize > 0 ? ((previousSize - latestSize) / previousSize) * 100 : 0;
  })() : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Healing Trend */}
      <Card className={`transition-all duration-500 ${isUpdating ? 'ring-2 ring-primary animate-pulse' : ''}`}>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <Activity className="h-4 w-4" />
            Healing Trend
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-foreground">
              {progressTrend > 0 ? '+' : ''}{progressTrend}%
            </span>
            {progressTrend !== 0 && (
              progressTrend > 0 ? (
                <TrendingUp className="h-5 w-5 text-accent" />
              ) : (
                <TrendingDown className="h-5 w-5 text-destructive" />
              )
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Since last measurement
          </p>
        </CardContent>
      </Card>

      {/* Current Score */}
      <Card className={`transition-all duration-500 ${isUpdating ? 'ring-2 ring-primary animate-pulse' : ''}`}>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Current Score
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <span className="text-2xl font-bold text-accent">{stats.latestScore}%</span>
            <Progress value={stats.latestScore} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Size Improvement */}
      <Card className={`transition-all duration-500 ${isUpdating ? 'ring-2 ring-primary animate-pulse' : ''}`}>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Size Change
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-foreground">
              {sizeProgress > 0 ? '-' : '+'}{Math.abs(sizeProgress).toFixed(1)}%
            </span>
            {sizeProgress > 0 && <Badge variant="default" className="text-xs">Shrinking</Badge>}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Size reduction rate
          </p>
        </CardContent>
      </Card>

      {/* Monitoring Days */}
      <Card className={`transition-all duration-500 ${isUpdating ? 'ring-2 ring-primary animate-pulse' : ''}`}>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Monitoring
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-1">
            <span className="text-2xl font-bold text-foreground">{stats.totalDays}</span>
            <p className="text-xs text-muted-foreground">days tracked</p>
            <Badge variant="outline" className="text-xs">
              {measurements.length} measurements
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WoundStats;