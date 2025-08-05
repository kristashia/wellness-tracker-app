import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { TrendingUp, TrendingDown, Plus } from 'lucide-react';

export const CalorieTracker = () => {
  const [caloriesConsumed, setCaloriesConsumed] = useState(0);
  const [caloriesBurned, setCaloriesBurned] = useState(0);
  const [inputConsumed, setInputConsumed] = useState('');
  const [inputBurned, setInputBurned] = useState('');
  
  const dailyGoal = 2000; // Example daily calorie goal

  const addConsumed = () => {
    const amount = parseFloat(inputConsumed);
    if (amount > 0) {
      setCaloriesConsumed(prev => prev + amount);
      setInputConsumed('');
    }
  };

  const addBurned = () => {
    const amount = parseFloat(inputBurned);
    if (amount > 0) {
      setCaloriesBurned(prev => prev + amount);
      setInputBurned('');
    }
  };

  const netCalories = caloriesConsumed - caloriesBurned;
  const progressPercentage = Math.min((caloriesConsumed / dailyGoal) * 100, 100);

  return (
    <div className="space-y-4">
      {/* Calorie Balance */}
      <div className="text-center space-y-2">
        <div className="text-2xl font-bold">
          {netCalories > 0 ? '+' : ''}{netCalories}
        </div>
        <p className="text-sm text-muted-foreground">Net Calories</p>
        <Progress 
          value={progressPercentage} 
          className="h-2 bg-progress-bg"
        />
      </div>

      {/* Consumed Calories */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium flex items-center">
            <TrendingUp className="h-4 w-4 mr-1 text-warning" />
            Consumed
          </Label>
          <span className="font-bold text-warning">{caloriesConsumed}</span>
        </div>
        <div className="flex space-x-2">
          <Input
            type="number"
            placeholder="Add calories"
            value={inputConsumed}
            onChange={(e) => setInputConsumed(e.target.value)}
            className="bg-secondary border-wellness-border text-sm"
            onKeyDown={(e) => e.key === 'Enter' && addConsumed()}
          />
          <Button onClick={addConsumed} size="sm" className="px-3">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Burned Calories */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium flex items-center">
            <TrendingDown className="h-4 w-4 mr-1 text-success" />
            Burned
          </Label>
          <span className="font-bold text-success">{caloriesBurned}</span>
        </div>
        <div className="flex space-x-2">
          <Input
            type="number"
            placeholder="Add calories"
            value={inputBurned}
            onChange={(e) => setInputBurned(e.target.value)}
            className="bg-secondary border-wellness-border text-sm"
            onKeyDown={(e) => e.key === 'Enter' && addBurned()}
          />
          <Button onClick={addBurned} size="sm" className="px-3">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Status */}
      <div className="p-3 bg-secondary/50 rounded-lg border border-wellness-border">
        <div className="text-sm space-y-1">
          <div className="flex justify-between">
            <span>Goal:</span>
            <span className="font-medium">{dailyGoal} cal</span>
          </div>
          <div className="flex justify-between">
            <span>Remaining:</span>
            <span className={`font-medium ${
              dailyGoal - caloriesConsumed > 0 ? 'text-success' : 'text-warning'
            }`}>
              {Math.max(0, dailyGoal - caloriesConsumed)} cal
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};