import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useWoundTracking } from "@/contexts/WoundTrackingContext";
import { useToast } from "@/hooks/use-toast";
import { Plus, Camera, TrendingUp, AlertTriangle, CheckCircle2 } from "lucide-react";

interface WoundFormProps {
  mode: 'create' | 'measurement';
  woundId?: string;
  onSuccess?: () => void;
}

const WoundForm = ({ mode, woundId, onSuccess }: WoundFormProps) => {
  const { addWound, addMeasurement } = useWoundTracking();
  const { toast } = useToast();
  
  // Wound creation form state
  const [woundName, setWoundName] = useState('');
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');
  
  // Measurement form state
  const [size, setSize] = useState('');
  const [healingScore, setHealingScore] = useState([75]);
  const [notes, setNotes] = useState('');
  const [infectionRisk, setInfectionRisk] = useState<'low' | 'moderate' | 'high'>('low');
  const [painLevel, setPainLevel] = useState([3]);
  const [temperature, setTemperature] = useState('');

  const handleCreateWound = () => {
    if (!woundName || !location || !type) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    addWound({
      name: woundName,
      location,
      type,
      status: 'active'
    });

    toast({
      title: "Wound Created",
      description: `${woundName} has been added to your tracking.`
    });

    setWoundName('');
    setLocation('');
    setType('');
    onSuccess?.();
  };

  const handleAddMeasurement = () => {
    if (!woundId || !size) {
      toast({
        title: "Missing Information",
        description: "Please fill in the wound size.",
        variant: "destructive"
      });
      return;
    }

    addMeasurement(woundId, {
      size,
      healingScore: healingScore[0],
      notes,
      infection_risk: infectionRisk,
      pain_level: painLevel[0],
      temperature: temperature ? parseFloat(temperature) : undefined
    });

    toast({
      title: "Measurement Added",
      description: "New wound measurement has been recorded."
    });

    setSize('');
    setNotes('');
    setHealingScore([75]);
    setPainLevel([3]);
    setTemperature('');
    onSuccess?.();
  };

  if (mode === 'create') {
    return (
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Plus className="h-5 w-5 text-primary" />
            <span>Add New Wound</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="wound-name">Wound Name *</Label>
            <Input
              id="wound-name"
              value={woundName}
              onChange={(e) => setWoundName(e.target.value)}
              placeholder="e.g., Surgical wound, Diabetic ulcer"
            />
          </div>
          
          <div>
            <Label htmlFor="location">Location *</Label>
            <Input
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Left knee, Right ankle"
            />
          </div>
          
          <div>
            <Label htmlFor="type">Wound Type *</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger>
                <SelectValue placeholder="Select wound type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="post-surgical">Post-surgical</SelectItem>
                <SelectItem value="diabetic-ulcer">Diabetic Ulcer</SelectItem>
                <SelectItem value="pressure-sore">Pressure Sore</SelectItem>
                <SelectItem value="burn">Burn</SelectItem>
                <SelectItem value="laceration">Laceration</SelectItem>
                <SelectItem value="venous-ulcer">Venous Ulcer</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <Button onClick={handleCreateWound} className="w-full bg-gradient-primary">
            Create Wound
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Camera className="h-5 w-5 text-primary" />
          <span>Record New Measurement</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <Label htmlFor="size">Wound Size *</Label>
          <Input
            id="size"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            placeholder="e.g., 2.5 cm, 1.2 x 0.8 cm"
          />
        </div>
        
        <div>
          <Label className="flex items-center justify-between">
            <span>Healing Score: {healingScore[0]}%</span>
            <Badge variant={healingScore[0] >= 80 ? "default" : healingScore[0] >= 60 ? "secondary" : "destructive"}>
              {healingScore[0] >= 80 ? <CheckCircle2 className="h-3 w-3 mr-1" /> : 
               healingScore[0] >= 60 ? <TrendingUp className="h-3 w-3 mr-1" /> : 
               <AlertTriangle className="h-3 w-3 mr-1" />}
              {healingScore[0] >= 80 ? "Excellent" : healingScore[0] >= 60 ? "Good" : "Needs Attention"}
            </Badge>
          </Label>
          <Slider
            value={healingScore}
            onValueChange={setHealingScore}
            max={100}
            min={0}
            step={5}
            className="mt-2"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>Poor (0%)</span>
            <span>Excellent (100%)</span>
          </div>
          <Progress value={healingScore[0]} className="mt-2 h-2" />
        </div>
        
        <div>
          <Label className="flex items-center justify-between">
            <span>Pain Level: {painLevel[0]}/10</span>
            <Badge variant={painLevel[0] <= 3 ? "default" : painLevel[0] <= 6 ? "secondary" : "destructive"}>
              {painLevel[0] <= 3 ? "Mild" : painLevel[0] <= 6 ? "Moderate" : "Severe"}
            </Badge>
          </Label>
          <Slider
            value={painLevel}
            onValueChange={setPainLevel}
            max={10}
            min={0}
            step={1}
            className="mt-2"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>No Pain (0)</span>
            <span>Severe (10)</span>
          </div>
          <Progress value={painLevel[0] * 10} className="mt-2 h-2" />
        </div>
        
        <div>
          <Label htmlFor="infection-risk">Infection Risk</Label>
          <Select value={infectionRisk} onValueChange={(value: 'low' | 'moderate' | 'high') => setInfectionRisk(value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="moderate">Moderate</SelectItem>
              <SelectItem value="high">High</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <Label htmlFor="temperature">Temperature (°C)</Label>
          <Input
            id="temperature"
            type="number"
            step="0.1"
            value={temperature}
            onChange={(e) => setTemperature(e.target.value)}
            placeholder="36.5"
          />
        </div>
        
        <div>
          <Label htmlFor="notes">Notes</Label>
          <Textarea
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Additional observations, treatment notes..."
            rows={3}
          />
        </div>
        
        <Button onClick={handleAddMeasurement} className="w-full bg-gradient-primary">
          Add Measurement
        </Button>
      </CardContent>
    </Card>
  );
};

export default WoundForm;