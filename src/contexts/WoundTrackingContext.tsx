import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';

export interface WoundMeasurement {
  id: string;
  date: string;
  size: string;
  healingScore: number;
  photo?: string;
  notes?: string;
  infection_risk?: 'low' | 'moderate' | 'high';
  pain_level?: number;
  temperature?: number;
}

export interface Wound {
  id: string;
  name: string;
  location: string;
  type: string;
  created_date: string;
  measurements: WoundMeasurement[];
  status: 'active' | 'healing' | 'healed';
}

interface WoundTrackingContextType {
  wounds: Wound[];
  activeWound: Wound | null;
  setActiveWound: (wound: Wound | null) => void;
  addWound: (wound: Omit<Wound, 'id' | 'measurements' | 'created_date'>) => void;
  addMeasurement: (woundId: string, measurement: Omit<WoundMeasurement, 'id' | 'date'>) => void;
  updateWound: (woundId: string, updates: Partial<Wound>) => void;
  deleteWound: (woundId: string) => void;
  getWoundStats: (woundId: string) => {
    totalDays: number;
    latestScore: number;
    trend: number;
    averageScore: number;
  };
}

const WoundTrackingContext = createContext<WoundTrackingContextType | undefined>(undefined);

export const useWoundTracking = () => {
  const context = useContext(WoundTrackingContext);
  if (context === undefined) {
    throw new Error('useWoundTracking must be used within a WoundTrackingProvider');
  }
  return context;
};

interface WoundTrackingProviderProps {
  children: ReactNode;
}

export const WoundTrackingProvider: React.FC<WoundTrackingProviderProps> = ({ children }) => {
  const { user } = useAuth();
  const [wounds, setWounds] = useState<Wound[]>([]);
  const [activeWound, setActiveWound] = useState<Wound | null>(null);

  // Load data from localStorage when user changes
  useEffect(() => {
    if (user) {
      const savedData = localStorage.getItem(`wounds_${user.id}`);
      if (savedData) {
        const parsedWounds = JSON.parse(savedData);
        setWounds(parsedWounds);
        if (parsedWounds.length > 0) {
          setActiveWound(parsedWounds[0]);
        }
      } else {
        // Initialize with demo data for new users
        const demoWound: Wound = {
          id: '1',
          name: 'Surgical Wound',
          location: 'Left Knee',
          type: 'Post-surgical',
          created_date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'healing',
          measurements: [
            {
              id: '1',
              date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
              size: '3.2 cm',
              healingScore: 45,
              notes: 'Initial assessment post-surgery',
              infection_risk: 'low',
              pain_level: 6
            },
            {
              id: '2',
              date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
              size: '2.8 cm',
              healingScore: 58,
              notes: 'Good progress, slight reduction in size',
              infection_risk: 'low',
              pain_level: 4
            },
            {
              id: '3',
              date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
              size: '2.4 cm',
              healingScore: 72,
              notes: 'Continued improvement',
              infection_risk: 'low',
              pain_level: 3
            },
            {
              id: '4',
              date: new Date().toISOString(),
              size: '2.0 cm',
              healingScore: 85,
              notes: 'Excellent healing progress',
              infection_risk: 'low',
              pain_level: 2
            }
          ]
        };
        setWounds([demoWound]);
        setActiveWound(demoWound);
      }
    } else {
      setWounds([]);
      setActiveWound(null);
    }
  }, [user]);

  // Save to localStorage whenever wounds change
  useEffect(() => {
    if (user && wounds.length > 0) {
      localStorage.setItem(`wounds_${user.id}`, JSON.stringify(wounds));
    }
  }, [wounds, user]);

  const addWound = (woundData: Omit<Wound, 'id' | 'measurements' | 'created_date'>) => {
    const newWound: Wound = {
      ...woundData,
      id: Date.now().toString(),
      created_date: new Date().toISOString(),
      measurements: []
    };
    setWounds(prev => [...prev, newWound]);
    setActiveWound(newWound);
  };

  const addMeasurement = (woundId: string, measurementData: Omit<WoundMeasurement, 'id' | 'date'>) => {
    const newMeasurement: WoundMeasurement = {
      ...measurementData,
      id: Date.now().toString(),
      date: new Date().toISOString()
    };

    setWounds(prev => prev.map(wound => 
      wound.id === woundId 
        ? { ...wound, measurements: [...wound.measurements, newMeasurement] }
        : wound
    ));

    // Update active wound if it's the one being modified
    if (activeWound?.id === woundId) {
      setActiveWound(prev => prev ? {
        ...prev,
        measurements: [...prev.measurements, newMeasurement]
      } : null);
    }
  };

  const updateWound = (woundId: string, updates: Partial<Wound>) => {
    setWounds(prev => prev.map(wound => 
      wound.id === woundId ? { ...wound, ...updates } : wound
    ));

    if (activeWound?.id === woundId) {
      setActiveWound(prev => prev ? { ...prev, ...updates } : null);
    }
  };

  const deleteWound = (woundId: string) => {
    setWounds(prev => prev.filter(wound => wound.id !== woundId));
    if (activeWound?.id === woundId) {
      setActiveWound(null);
    }
  };

  const getWoundStats = (woundId: string) => {
    const wound = wounds.find(w => w.id === woundId);
    if (!wound || wound.measurements.length === 0) {
      return {
        totalDays: 0,
        latestScore: 0,
        trend: 0,
        averageScore: 0
      };
    }

    const measurements = wound.measurements;
    const latestScore = measurements[measurements.length - 1].healingScore;
    const previousScore = measurements.length > 1 ? measurements[measurements.length - 2].healingScore : latestScore;
    const trend = latestScore - previousScore;
    const averageScore = measurements.reduce((sum, m) => sum + m.healingScore, 0) / measurements.length;
    
    const firstDate = new Date(wound.created_date);
    const lastDate = new Date(measurements[measurements.length - 1].date);
    const totalDays = Math.ceil((lastDate.getTime() - firstDate.getTime()) / (1000 * 60 * 60 * 24));

    return {
      totalDays,
      latestScore,
      trend,
      averageScore: Math.round(averageScore)
    };
  };

  const value: WoundTrackingContextType = {
    wounds,
    activeWound,
    setActiveWound,
    addWound,
    addMeasurement,
    updateWound,
    deleteWound,
    getWoundStats
  };

  return (
    <WoundTrackingContext.Provider value={value}>
      {children}
    </WoundTrackingContext.Provider>
  );
};