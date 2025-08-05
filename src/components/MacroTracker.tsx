import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Plus } from 'lucide-react';

interface MacroGoals {
  protein: number;
  carbs: number;
  fats: number;
}

interface MacroIntake {
  protein: number;
  carbs: number;
  fats: number;
}

export const MacroTracker = () => {
  const [goals] = useState<MacroGoals>({
    protein: 150, // grams
    carbs: 200,
    fats: 80
  });

  const [intake, setIntake] = useState<MacroIntake>({
    protein: 0,
    carbs: 0,
    fats: 0
  });

  const [inputs, setInputs] = useState({
    protein: '',
    carbs: '',
    fats: ''
  });

  const addMacro = (type: keyof MacroIntake) => {
    const amount = parseFloat(inputs[type]);
    if (amount > 0) {
      setIntake(prev => ({
        ...prev,
        [type]: prev[type] + amount
      }));
      setInputs(prev => ({
        ...prev,
        [type]: ''
      }));
    }
  };

  const getProgressPercentage = (current: number, goal: number) => {
    return Math.min((current / goal) * 100, 100);
  };

  const getProgressColor = (current: number, goal: number) => {
    const percentage = (current / goal) * 100;
    if (percentage >= 90) return 'bg-success';
    if (percentage >= 70) return 'bg-warning';
    return 'bg-primary';
  };

  return (
    <div className="space-y-4">
      {/* Protein */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium">Protein</Label>
          <span className="text-sm font-bold">
            {intake.protein}g / {goals.protein}g
          </span>
        </div>
        <Progress 
          value={getProgressPercentage(intake.protein, goals.protein)} 
          className="h-2 bg-progress-bg"
        />
        <div className="flex space-x-2">
          <Input
            type="number"
            placeholder="Add protein (g)"
            value={inputs.protein}
            onChange={(e) => setInputs(prev => ({ ...prev, protein: e.target.value }))}
            className="bg-secondary border-wellness-border text-sm"
            onKeyDown={(e) => e.key === 'Enter' && addMacro('protein')}
          />
          <Button onClick={() => addMacro('protein')} size="sm" className="px-3">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Carbs */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium">Carbs</Label>
          <span className="text-sm font-bold">
            {intake.carbs}g / {goals.carbs}g
          </span>
        </div>
        <Progress 
          value={getProgressPercentage(intake.carbs, goals.carbs)} 
          className="h-2 bg-progress-bg"
        />
        <div className="flex space-x-2">
          <Input
            type="number"
            placeholder="Add carbs (g)"
            value={inputs.carbs}
            onChange={(e) => setInputs(prev => ({ ...prev, carbs: e.target.value }))}
            className="bg-secondary border-wellness-border text-sm"
            onKeyDown={(e) => e.key === 'Enter' && addMacro('carbs')}
          />
          <Button onClick={() => addMacro('carbs')} size="sm" className="px-3">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Fats */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium">Fats</Label>
          <span className="text-sm font-bold">
            {intake.fats}g / {goals.fats}g
          </span>
        </div>
        <Progress 
          value={getProgressPercentage(intake.fats, goals.fats)} 
          className="h-2 bg-progress-bg"
        />
        <div className="flex space-x-2">
          <Input
            type="number"
            placeholder="Add fats (g)"
            value={inputs.fats}
            onChange={(e) => setInputs(prev => ({ ...prev, fats: e.target.value }))}
            className="bg-secondary border-wellness-border text-sm"
            onKeyDown={(e) => e.key === 'Enter' && addMacro('fats')}
          />
          <Button onClick={() => addMacro('fats')} size="sm" className="px-3">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Summary */}
      <div className="p-3 bg-secondary/50 rounded-lg border border-wellness-border space-y-2">
        <Label className="text-sm font-medium">Daily Summary</Label>
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="text-center">
            <div className="font-medium text-success">Protein</div>
            <div className="text-muted-foreground">
              {Math.round(getProgressPercentage(intake.protein, goals.protein))}%
            </div>
          </div>
          <div className="text-center">
            <div className="font-medium text-warning">Carbs</div>
            <div className="text-muted-foreground">
              {Math.round(getProgressPercentage(intake.carbs, goals.carbs))}%
            </div>
          </div>
          <div className="text-center">
            <div className="font-medium text-info">Fats</div>
            <div className="text-muted-foreground">
              {Math.round(getProgressPercentage(intake.fats, goals.fats))}%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};