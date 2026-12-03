import { useState } from "react";
import { Camera, TrendingUp, Calendar, AlertTriangle, CheckCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useWoundTracking } from "@/contexts/WoundTrackingContext";

interface HomePageProps {
  onNavigate: (tab: string) => void;
}

const HomePage = ({ onNavigate }: HomePageProps) => {
  const { wounds } = useWoundTracking();
  
  // Mock data for demonstration - replace with real data
  const recentAnalysis = {
    healingScore: 85,
    lastCapture: "2 hours ago",
    nextCapture: "in 22 hours",
    status: "improving"
  };

  const quickStats = {
    totalWounds: wounds.length,
    activeMonitoring: wounds.filter(w => w.status === "active").length,
    averageHealing: 82,
    streakDays: 7
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Quick Actions */}
      <Card className="bg-gradient-primary text-primary-foreground">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Ready for your next capture?</CardTitle>
          <CardDescription className="text-primary-foreground/80">
            Daily monitoring helps track healing progress
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button 
            variant="secondary"
            className="w-full"
            onClick={() => onNavigate("capture")}
          >
            <Camera className="h-4 w-4 mr-2" />
            Take Wound Photo
          </Button>
        </CardContent>
      </Card>

      {/* Current Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-accent" />
            Current Status
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Healing Progress</span>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-accent">{recentAnalysis.healingScore}%</span>
              <Badge variant="outline" className="text-accent border-accent/50">
                <CheckCircle className="h-3 w-3 mr-1" />
                {recentAnalysis.status}
              </Badge>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="text-center p-3 bg-muted/30 rounded-lg">
              <p className="text-sm text-muted-foreground">Last Capture</p>
              <p className="font-semibold">{recentAnalysis.lastCapture}</p>
            </div>
            <div className="text-center p-3 bg-muted/30 rounded-lg">
              <p className="text-sm text-muted-foreground">Next Due</p>
              <p className="font-semibold">{recentAnalysis.nextCapture}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-foreground">{quickStats.totalWounds}</div>
            <p className="text-sm text-muted-foreground">Total Wounds</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-accent">{quickStats.activeMonitoring}</div>
            <p className="text-sm text-muted-foreground">Active Monitoring</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{quickStats.averageHealing}%</div>
            <p className="text-sm text-muted-foreground">Avg. Healing</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-warning">{quickStats.streakDays}</div>
            <p className="text-sm text-muted-foreground">Day Streak</p>
          </CardContent>
        </Card>
      </div>

      {/* Today's Reminders */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Today's Tasks
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
            <div className="flex items-center gap-3">
              <Camera className="h-4 w-4 text-primary" />
              <span className="text-sm">Daily wound photo</span>
            </div>
            <Badge variant="outline">Due now</Badge>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-4 w-4 text-warning" />
              <span className="text-sm">Check wound dressing</span>
            </div>
            <Badge variant="outline">Overdue</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-2 gap-4">
        <Button 
          variant="outline" 
          className="h-20 flex flex-col gap-2"
          onClick={() => onNavigate("dashboard")}
        >
          <TrendingUp className="h-5 w-5" />
          <span className="text-sm">View Progress</span>
        </Button>
        
        <Button 
          variant="outline" 
          className="h-20 flex flex-col gap-2"
          onClick={() => onNavigate("history")}
        >
          <Calendar className="h-5 w-5" />
          <span className="text-sm">View History</span>
        </Button>
      </div>
    </div>
  );
};

export default HomePage;