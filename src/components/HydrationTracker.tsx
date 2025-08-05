import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Droplets, Plus } from 'lucide-react';

export const HydrationTracker = () => {
  const [waterIntake, setWaterIntake] = useState(0);
  const [inputAmount, setInputAmount] = useState('');
  const dailyGoal = 64; // 64 oz daily goal

  const addWater = () => {
    const amount = parseFloat(inputAmount);
    if (amount > 0) {
      setWaterIntake(prev => prev + amount);
      setInputAmount('');
    }
  };

  const progressPercentage = Math.min((waterIntake / dailyGoal) * 100, 100);

  return (
    <div className="space-y-4">
      {/* Current Progress */}
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center space-x-2">
          <Droplets className="h-5 w-5 text-info" />
          <span className="text-2xl font-bold">
            {waterIntake} / {dailyGoal} oz
          </span>
        </div>
        <Progress 
          value={progressPercentage} 
          className="h-3 bg-progress-bg"
        />
        <p className="text-sm text-muted-foreground">
          {Math.round(progressPercentage)}% of daily goal
        </p>
      </div>

      {/* Add Water */}
      <div className="space-y-3">
        <Label htmlFor="water-amount" className="text-sm font-medium">Add Water (oz)</Label>
        <div className="flex space-x-2">
          <Input
            id="water-amount"
            type="number"
            placeholder="Enter amount"
            value={inputAmount}
            onChange={(e) => setInputAmount(e.target.value)}
            className="bg-secondary border-wellness-border"
            onKeyDown={(e) => e.key === 'Enter' && addWater()}
          />
          <Button onClick={addWater} size="sm" className="px-3">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Quick Add Buttons */}
      <div className="grid grid-cols-3 gap-2">
        {[8, 16, 24].map((amount) => (
          <Button
            key={amount}
            variant="outline"
            size="sm"
            onClick={() => {
              setWaterIntake(prev => prev + amount);
            }}
            className="text-xs border-wellness-border hover:border-info hover:text-info"
          >
            +{amount} oz
          </Button>
        ))}
      </div>

      {/* Hydration Status */}
      <div className="p-3 bg-secondary/50 rounded-lg border border-wellness-border">
        <div className="text-sm">
          <span className="font-medium">Status: </span>
          <span className={`${
            progressPercentage >= 100 ? 'text-success' :
            progressPercentage >= 75 ? 'text-warning' :
            'text-muted-foreground'
          }`}>
            {progressPercentage >= 100 ? 'Goal Achieved!' :
             progressPercentage >= 75 ? 'Almost There' :
             progressPercentage >= 50 ? 'Good Progress' :
             'Keep Going'}
          </span>
        </div>
      </div>
    </div>
  );
};