import { useState } from "react";
import { Calendar, Camera, TrendingUp, Search, Filter } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useWoundTracking } from "@/contexts/WoundTrackingContext";

const HistoryPage = () => {
  const { wounds } = useWoundTracking();
  const [searchQuery, setSearchQuery] = useState("");

  // Mock history data - replace with real data
  const historyEntries = [
    {
      id: 1,
      date: "2024-01-15",
      time: "09:30 AM",
      healingScore: 87,
      size: "2.1 × 1.8 cm",
      status: "improving",
      notes: "Good progress, reduced redness",
      imageUrl: null
    },
    {
      id: 2,
      date: "2024-01-14",
      time: "10:15 AM", 
      healingScore: 82,
      size: "2.3 × 1.9 cm",
      status: "stable",
      notes: "Maintaining current treatment",
      imageUrl: null
    },
    {
      id: 3,
      date: "2024-01-13",
      time: "08:45 AM",
      healingScore: 78,
      size: "2.4 × 2.0 cm", 
      status: "slow progress",
      notes: "Minor improvement observed",
      imageUrl: null
    },
    {
      id: 4,
      date: "2024-01-12",
      time: "09:00 AM",
      healingScore: 75,
      size: "2.5 × 2.1 cm",
      status: "stable",
      notes: "Initial assessment",
      imageUrl: null
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "improving":
        return "bg-accent text-accent-foreground";
      case "stable":
        return "bg-primary text-primary-foreground";
      case "slow progress":
        return "bg-warning text-warning-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-accent";
    if (score >= 70) return "text-primary";
    return "text-warning";
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Search and Filter */}
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search history..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-xl font-bold text-foreground">{historyEntries.length}</div>
            <p className="text-xs text-muted-foreground">Total Photos</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-xl font-bold text-accent">4</div>
            <p className="text-xs text-muted-foreground">This Week</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-xl font-bold text-primary">+12%</div>
            <p className="text-xs text-muted-foreground">Progress</p>
          </CardContent>
        </Card>
      </div>

      {/* History Timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Capture History
          </CardTitle>
          <CardDescription>
            Track your wound healing progress over time
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {historyEntries.map((entry, index) => (
            <div key={entry.id} className="flex items-start gap-4 p-4 border border-border rounded-lg">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Camera className="h-4 w-4 text-primary" />
                </div>
                {index < historyEntries.length - 1 && (
                  <div className="w-px h-8 bg-border mt-2" />
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-medium text-foreground">{entry.date}</p>
                    <p className="text-sm text-muted-foreground">{entry.time}</p>
                  </div>
                  <Badge className={getStatusColor(entry.status)}>
                    {entry.status}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-3">
                  <div>
                    <p className="text-xs text-muted-foreground">Healing Score</p>
                    <p className={`text-lg font-bold ${getScoreColor(entry.healingScore)}`}>
                      {entry.healingScore}%
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Size</p>
                    <p className="text-sm font-medium">{entry.size}</p>
                  </div>
                </div>
                
                {entry.notes && (
                  <p className="text-sm text-muted-foreground bg-muted/30 p-2 rounded">
                    {entry.notes}
                  </p>
                )}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Trend Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-accent" />
            Healing Trend
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center space-y-2">
            <p className="text-2xl font-bold text-accent">+12% improvement</p>
            <p className="text-sm text-muted-foreground">over the last 4 days</p>
            <div className="bg-muted/30 p-3 rounded-lg mt-4">
              <p className="text-sm text-muted-foreground">
                Your wound is showing consistent improvement. Keep following your current treatment plan.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default HistoryPage;