import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface WeightEntry {
  date: string;
  weight: number;
}

export const WeightTracker = () => {
  const [currentWeight, setCurrentWeight] = useState('');
  const [weightHistory, setWeightHistory] = useState<WeightEntry[]>([
    { date: '2024-01-15', weight: 150 },
    { date: '2024-01-20', weight: 149.5 },
    { date: '2024-01-25', weight: 149 },
  ]);

  const addWeight = () => {
    const weight = parseFloat(currentWeight);
    if (weight > 0) {
      const newEntry: WeightEntry = {
        date: new Date().toISOString().split('T')[0],
        weight: weight
      };
      setWeightHistory(prev => [newEntry, ...prev]);
      setCurrentWeight('');
    }
  };

  const latestWeight = weightHistory[0]?.weight || 0;
  const previousWeight = weightHistory[1]?.weight || 0;
  const weightChange = latestWeight - previousWeight;
  const isGaining = weightChange > 0;

  return (
    <div className="space-y-4">
      {/* Current Weight Display */}
      <div className="text-center space-y-2">
        <div className="text-3xl font-bold">
          {latestWeight}
          <span className="text-lg text-muted-foreground ml-1">lbs</span>
        </div>
        {weightHistory.length > 1 && (
          <div className={`flex items-center justify-center space-x-1 text-sm ${
            isGaining ? 'text-warning' : weightChange < 0 ? 'text-success' : 'text-muted-foreground'
          }`}>
            {isGaining ? (
              <TrendingUp className="h-4 w-4" />
            ) : weightChange < 0 ? (
              <TrendingDown className="h-4 w-4" />
            ) : (
              <Minus className="h-4 w-4" />
            )}
            <span>
              {weightChange > 0 ? '+' : ''}{weightChange.toFixed(1)} lbs
            </span>
          </div>
        )}
      </div>

      {/* Add New Weight */}
      <div className="space-y-2">
        <Label htmlFor="current-weight" className="text-sm font-medium">Log Weight (lbs)</Label>
        <div className="flex space-x-2">
          <Input
            id="current-weight"
            type="number"
            step="0.1"
            placeholder="Enter weight"
            value={currentWeight}
            onChange={(e) => setCurrentWeight(e.target.value)}
            className="bg-secondary border-wellness-border"
            onKeyDown={(e) => e.key === 'Enter' && addWeight()}
          />
          <Button onClick={addWeight} className="px-4">
            Log
          </Button>
        </div>
      </div>

      {/* Recent History */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">Recent Entries</Label>
        <div className="space-y-1 max-h-32 overflow-y-auto">
          {weightHistory.slice(0, 5).map((entry, index) => (
            <div key={index} className="flex justify-between items-center p-2 bg-secondary/50 rounded border border-wellness-border">
              <span className="text-sm text-muted-foreground">
                {new Date(entry.date).toLocaleDateString()}
              </span>
              <span className="font-medium">{entry.weight} lbs</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-2 text-sm">
        <div className="p-2 bg-secondary/50 rounded border border-wellness-border text-center">
          <div className="font-medium">Highest</div>
          <div className="text-muted-foreground">
            {Math.max(...weightHistory.map(w => w.weight)).toFixed(1)} lbs
          </div>
        </div>
        <div className="p-2 bg-secondary/50 rounded border border-wellness-border text-center">
          <div className="font-medium">Lowest</div>
          <div className="text-muted-foreground">
            {Math.min(...weightHistory.map(w => w.weight)).toFixed(1)} lbs
          </div>
        </div>
      </div>
    </div>
  );
};