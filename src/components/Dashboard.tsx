import { TrendingUp, Calendar, AlertTriangle, CheckCircle2, Plus, MoreVertical, Camera, Heart, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useState, useEffect } from "react";
import { useWoundTracking } from "@/contexts/WoundTrackingContext";
import { useToast } from "@/hooks/use-toast";
import WoundForm from "./WoundForm";
import WoundStats from "./WoundStats";
import HealingChart from "./HealingChart";

const Dashboard = () => {
  const { wounds, activeWound, setActiveWound, getWoundStats } = useWoundTracking();
  const [showNewWoundForm, setShowNewWoundForm] = useState(false);
  const [showMeasurementForm, setShowMeasurementForm] = useState(false);
  const [recentlyUpdated, setRecentlyUpdated] = useState(false);
  const { toast } = useToast();

  // Real-time update effect
  useEffect(() => {
    if (recentlyUpdated) {
      const timer = setTimeout(() => setRecentlyUpdated(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [recentlyUpdated]);

  // Handle successful form submissions with real-time feedback
  const handleMeasurementSuccess = () => {
    setShowMeasurementForm(false);
    setRecentlyUpdated(true);
    toast({
      title: "Measurement Added Successfully!",
      description: "Your wound progress has been updated in real-time.",
    });
  };

  const handleWoundSuccess = () => {
    setShowNewWoundForm(false);
    setRecentlyUpdated(true);
    toast({
      title: "New Wound Created!",
      description: "Your wound tracking has been set up successfully.",
    });
  };

  if (wounds.length === 0) {
    return (
      <div className="space-y-6">
        <Card className="shadow-card">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <div className="text-center space-y-4">
              <h3 className="text-xl font-semibold text-foreground">No Wounds to Track</h3>
              <p className="text-muted-foreground">Start by adding your first wound to begin monitoring healing progress.</p>
              <Dialog open={showNewWoundForm} onOpenChange={setShowNewWoundForm}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-primary">
                    <Plus className="h-4 w-4 mr-2" />
                    Add First Wound
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create New Wound</DialogTitle>
                  </DialogHeader>
                  <WoundForm 
                    mode="create" 
                    onSuccess={() => setShowNewWoundForm(false)} 
                  />
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!activeWound) {
    return (
      <div className="space-y-6">
        <Card className="shadow-card">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <div className="text-center space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Select a Wound</h3>
              <p className="text-muted-foreground">Choose a wound from your list to view its dashboard.</p>
              <Select onValueChange={(woundId) => {
                const wound = wounds.find(w => w.id === woundId);
                if (wound) setActiveWound(wound);
              }}>
                <SelectTrigger className="w-64">
                  <SelectValue placeholder="Select wound to view" />
                </SelectTrigger>
                <SelectContent>
                  {wounds.map((wound) => (
                    <SelectItem key={wound.id} value={wound.id}>
                      {wound.name} - {wound.location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const stats = getWoundStats(activeWound.id);
  const measurements = activeWound.measurements.sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healed': return 'text-accent';
      case 'healing': return 'text-primary';
      default: return 'text-foreground';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healed': return <CheckCircle2 className="h-8 w-8 text-accent" />;
      case 'healing': return <TrendingUp className="h-8 w-8 text-primary" />;
      default: return <AlertTriangle className="h-8 w-8 text-destructive" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Wound Selection and Actions */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex-1">
          <Select value={activeWound.id} onValueChange={(woundId) => {
            const wound = wounds.find(w => w.id === woundId);
            if (wound) setActiveWound(wound);
          }}>
            <SelectTrigger className="w-full sm:w-80">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {wounds.map((wound) => (
                <SelectItem key={wound.id} value={wound.id}>
                  {wound.name} - {wound.location}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex gap-2">
          <Dialog open={showMeasurementForm} onOpenChange={setShowMeasurementForm}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-primary">
                <Plus className="h-4 w-4 mr-2" />
                Add Measurement
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Record New Measurement</DialogTitle>
              </DialogHeader>
              <WoundForm 
                mode="measurement" 
                woundId={activeWound.id}
                onSuccess={handleMeasurementSuccess} 
              />
            </DialogContent>
          </Dialog>
          
          <Dialog open={showNewWoundForm} onOpenChange={setShowNewWoundForm}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                New Wound
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Wound</DialogTitle>
              </DialogHeader>
              <WoundForm 
                mode="create" 
                onSuccess={handleWoundSuccess} 
              />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Wound Info Card */}
      <Card className="shadow-card">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground">{activeWound.name}</h2>
              <p className="text-muted-foreground">{activeWound.location} • {activeWound.type}</p>
              <p className="text-sm text-muted-foreground mt-1">
                Created: {new Date(activeWound.created_date).toLocaleDateString()}
              </p>
            </div>
            <div className="text-right">
              <Badge variant="outline" className={getStatusColor(activeWound.status)}>
                {activeWound.status.charAt(0).toUpperCase() + activeWound.status.slice(1)}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className={`shadow-card transition-all duration-500 ${recentlyUpdated ? 'ring-2 ring-primary shadow-lg' : ''}`}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Current Healing Score
              {recentlyUpdated && <Badge variant="secondary" className="animate-pulse">Updated!</Badge>}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <span className={`text-3xl font-bold text-accent transition-all duration-500 ${recentlyUpdated ? 'scale-110' : ''}`}>
                {stats.latestScore}%
              </span>
              {stats.trend !== 0 && (
                <Badge className={stats.trend > 0 ? "bg-gradient-healing text-accent-foreground" : "bg-gradient-alert text-destructive-foreground"}>
                  <TrendingUp className={`h-3 w-3 mr-1 ${stats.trend < 0 ? 'rotate-180' : ''}`} />
                  {stats.trend > 0 ? '+' : ''}{stats.trend}%
                </Badge>
              )}
            </div>
            <Progress value={stats.latestScore} className={`mt-3 transition-all duration-700 ${recentlyUpdated ? 'animate-pulse' : ''}`} />
            <div className="mt-2 text-xs text-muted-foreground">
              Real-time tracking • Last updated: {measurements.length > 0 ? 'Just now' : 'No data'}
            </div>
          </CardContent>
        </Card>

        <Card className={`shadow-card transition-all duration-500 ${recentlyUpdated ? 'ring-2 ring-primary shadow-lg' : ''}`}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Days Monitored
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <span className={`text-3xl font-bold text-foreground transition-all duration-500 ${recentlyUpdated ? 'scale-110' : ''}`}>
                {stats.totalDays}
              </span>
              <Calendar className="h-5 w-5 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              Last measurement: {measurements.length > 0 ? (
                recentlyUpdated ? (
                  <span className="text-primary font-medium animate-pulse">Just recorded!</span>
                ) : (
                  new Date(measurements[measurements.length - 1].date).toLocaleDateString()
                )
              ) : 'None'}
            </p>
            <div className="mt-1 text-xs text-muted-foreground">
              Total measurements: {measurements.length}
            </div>
          </CardContent>
        </Card>

        <Card className={`shadow-card transition-all duration-500 ${recentlyUpdated ? 'ring-2 ring-primary shadow-lg' : ''}`}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Heart className="h-4 w-4" />
              Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              {getStatusIcon(activeWound.status)}
              <div>
                <p className={`font-semibold ${getStatusColor(activeWound.status)} transition-all duration-500 ${recentlyUpdated ? 'scale-105' : ''}`}>
                  {activeWound.status === 'healed' ? 'Fully Healed' : 
                   activeWound.status === 'healing' ? 'Healing Well' : 'Needs Attention'}
                </p>
                <p className="text-sm text-muted-foreground">
                  {measurements.length} measurement{measurements.length !== 1 ? 's' : ''} recorded
                  {recentlyUpdated && <span className="text-primary ml-1 animate-pulse">• New data added!</span>}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Real-time Wound Statistics */}
      <WoundStats woundId={activeWound.id} isUpdating={recentlyUpdated} />

      {/* Interactive Healing Chart */}
      <HealingChart woundId={activeWound.id} isUpdating={recentlyUpdated} />

      {/* Progress Timeline */}
      <Card className="shadow-medical">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            <span>Healing Progress Timeline</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {measurements.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No measurements recorded yet.</p>
              <p className="text-sm text-muted-foreground mt-2">Add your first measurement to start tracking progress.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {measurements.slice().reverse().map((measurement, index) => {
                const isLatest = index === 0;
                const isRecent = recentlyUpdated && isLatest;
                return (
                  <div 
                    key={measurement.id} 
                    className={`flex items-center justify-between p-4 bg-muted/30 rounded-lg transition-all duration-500 ${
                      isRecent ? 'ring-2 ring-primary bg-primary/5 scale-105' : ''
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold transition-all duration-500 ${
                        isRecent ? 'scale-110 animate-pulse' : ''
                      }`}>
                        {measurement.healingScore}%
                      </div>
                      <div>
                        <p className="font-semibold text-foreground flex items-center gap-2">
                          {new Date(measurement.date).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric',
                            year: 'numeric'
                          })}
                          {isRecent && <Badge variant="secondary" className="text-xs animate-pulse">New!</Badge>}
                        </p>
                        <p className="text-sm text-muted-foreground">Size: {measurement.size}</p>
                        {measurement.pain_level !== undefined && (
                          <p className="text-xs text-muted-foreground">Pain: {measurement.pain_level}/10</p>
                        )}
                        {measurement.notes && (
                          <p className="text-xs text-muted-foreground italic mt-1">"{measurement.notes}"</p>
                        )}
                      </div>
                    </div>
                    <div className="text-right space-y-2">
                      <Progress value={measurement.healingScore} className="w-32" />
                      <p className="text-xs text-muted-foreground">Healing Score</p>
                      {measurement.infection_risk && (
                        <Badge 
                          variant="outline" 
                          className={
                            measurement.infection_risk === 'high' ? 'text-destructive border-destructive' :
                            measurement.infection_risk === 'moderate' ? 'text-warning border-warning' :
                            'text-accent border-accent'
                          }
                        >
                          {measurement.infection_risk} risk
                        </Badge>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Alerts & Recommendations */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5 text-primary" />
            <span>Care Reminders & Insights</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {/* Dynamic recommendations based on data */}
            {measurements.length > 0 && (
              <>
                {/* Last measurement reminder */}
                <div className="flex items-start space-x-3 p-3 bg-secondary rounded-lg">
                  <Calendar className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-secondary-foreground">Last Measurement</p>
                    <p className="text-sm text-muted-foreground">
                      {(() => {
                        const lastMeasurement = measurements[measurements.length - 1];
                        const daysSince = Math.floor((new Date().getTime() - new Date(lastMeasurement.date).getTime()) / (1000 * 60 * 60 * 24));
                        if (daysSince === 0) return "Measured today";
                        if (daysSince === 1) return "Measured yesterday";
                        return `Measured ${daysSince} days ago`;
                      })()}
                    </p>
                  </div>
                </div>

                {/* Progress insight */}
                {stats.trend > 0 && (
                  <div className="flex items-start space-x-3 p-3 bg-accent/10 rounded-lg">
                    <CheckCircle2 className="h-5 w-5 text-accent mt-0.5" />
                    <div>
                      <p className="font-medium text-accent">Positive Progress</p>
                      <p className="text-sm text-muted-foreground">
                        Healing score improved by {stats.trend}% since last measurement
                      </p>
                    </div>
                  </div>
                )}

                {/* Infection risk warning */}
                {measurements[measurements.length - 1]?.infection_risk === 'high' && (
                  <div className="flex items-start space-x-3 p-3 bg-destructive/10 rounded-lg">
                    <AlertTriangle className="h-5 w-5 text-destructive mt-0.5" />
                    <div>
                      <p className="font-medium text-destructive">High Infection Risk</p>
                      <p className="text-sm text-muted-foreground">
                        Consider consulting with your healthcare provider
                      </p>
                    </div>
                  </div>
                )}

                {/* Pain level concern */}
                {measurements[measurements.length - 1]?.pain_level && measurements[measurements.length - 1].pain_level! > 7 && (
                  <div className="flex items-start space-x-3 p-3 bg-warning/10 rounded-lg">
                    <AlertTriangle className="h-5 w-5 text-warning mt-0.5" />
                    <div>
                      <p className="font-medium text-warning">High Pain Level</p>
                      <p className="text-sm text-muted-foreground">
                        Pain level {measurements[measurements.length - 1].pain_level}/10 reported
                      </p>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* General reminder */}
            <div className="flex items-start space-x-3 p-3 bg-secondary rounded-lg">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <p className="font-medium text-secondary-foreground">Regular Monitoring</p>
                <p className="text-sm text-muted-foreground">
                  Take measurements every 2-3 days for optimal tracking
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;