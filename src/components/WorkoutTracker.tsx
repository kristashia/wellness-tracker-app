import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Plus, Clock, Trash2 } from 'lucide-react';

interface WorkoutSession {
  id: string;
  startTime: string;
  endTime: string;
  exercises: Exercise[];
}

interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
  isSuperset: boolean;
}

export const WorkoutTracker = () => {
  const [sessions, setSessions] = useState<WorkoutSession[]>([]);
  const [currentSession, setCurrentSession] = useState<Partial<WorkoutSession>>({
    startTime: '',
    endTime: '',
    exercises: []
  });
  const [newExercise, setNewExercise] = useState<Partial<Exercise>>({
    name: '',
    sets: 0,
    reps: 0,
    isSuperset: false
  });

  const calculateDuration = (start: string, end: string): string => {
    if (!start || !end) return '0 min';
    const startTime = new Date(`2000-01-01T${start}`);
    const endTime = new Date(`2000-01-01T${end}`);
    const diff = endTime.getTime() - startTime.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(minutes / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes % 60}m`;
    }
    return `${minutes}m`;
  };

  const addExercise = () => {
    if (!newExercise.name || !newExercise.sets || !newExercise.reps) return;
    
    const exercise: Exercise = {
      id: Date.now().toString(),
      name: newExercise.name,
      sets: newExercise.sets,
      reps: newExercise.reps,
      isSuperset: newExercise.isSuperset || false
    };

    setCurrentSession(prev => ({
      ...prev,
      exercises: [...(prev.exercises || []), exercise]
    }));

    setNewExercise({
      name: '',
      sets: 0,
      reps: 0,
      isSuperset: false
    });
  };

  const saveSession = () => {
    if (!currentSession.startTime || !currentSession.endTime || !currentSession.exercises?.length) return;
    
    const session: WorkoutSession = {
      id: Date.now().toString(),
      startTime: currentSession.startTime,
      endTime: currentSession.endTime,
      exercises: currentSession.exercises
    };

    setSessions(prev => [...prev, session]);
    setCurrentSession({
      startTime: '',
      endTime: '',
      exercises: []
    });
  };

  const removeExercise = (exerciseId: string) => {
    setCurrentSession(prev => ({
      ...prev,
      exercises: prev.exercises?.filter(ex => ex.id !== exerciseId) || []
    }));
  };

  const totalDuration = sessions.reduce((total, session) => {
    const duration = calculateDuration(session.startTime, session.endTime);
    const minutes = parseInt(duration) || 0;
    return total + minutes;
  }, 0);

  return (
    <div className="space-y-4">
      {/* Session Times */}
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <Label htmlFor="start-time" className="text-sm font-medium">Start Time</Label>
          <Input
            id="start-time"
            type="time"
            value={currentSession.startTime}
            onChange={(e) => setCurrentSession(prev => ({ ...prev, startTime: e.target.value }))}
            className="bg-secondary border-wellness-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="end-time" className="text-sm font-medium">End Time</Label>
          <Input
            id="end-time"
            type="time"
            value={currentSession.endTime}
            onChange={(e) => setCurrentSession(prev => ({ ...prev, endTime: e.target.value }))}
            className="bg-secondary border-wellness-border"
          />
        </div>
      </div>

      {/* Duration Display */}
      {currentSession.startTime && currentSession.endTime && (
        <div className="flex items-center space-x-2 p-3 bg-primary/10 rounded-lg border border-primary/20">
          <Clock className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-primary">
            Duration: {calculateDuration(currentSession.startTime, currentSession.endTime)}
          </span>
        </div>
      )}

      {/* Add Exercise */}
      <div className="space-y-3 p-3 bg-secondary/50 rounded-lg border border-wellness-border">
        <Label className="text-sm font-medium">Add Exercise</Label>
        <div className="grid grid-cols-1 gap-2">
          <Input
            placeholder="Exercise name"
            value={newExercise.name}
            onChange={(e) => setNewExercise(prev => ({ ...prev, name: e.target.value }))}
            className="bg-background border-wellness-border"
          />
          <div className="grid grid-cols-3 gap-2">
            <Input
              type="number"
              placeholder="Sets"
              value={newExercise.sets || ''}
              onChange={(e) => setNewExercise(prev => ({ ...prev, sets: parseInt(e.target.value) || 0 }))}
              className="bg-background border-wellness-border"
            />
            <Input
              type="number"
              placeholder="Reps"
              value={newExercise.reps || ''}
              onChange={(e) => setNewExercise(prev => ({ ...prev, reps: parseInt(e.target.value) || 0 }))}
              className="bg-background border-wellness-border"
            />
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="superset"
                checked={newExercise.isSuperset}
                onChange={(e) => setNewExercise(prev => ({ ...prev, isSuperset: e.target.checked }))}
                className="rounded border-wellness-border"
              />
              <Label htmlFor="superset" className="text-xs">Superset</Label>
            </div>
          </div>
        </div>
        <Button onClick={addExercise} size="sm" className="w-full">
          <Plus className="h-4 w-4 mr-1" />
          Add Exercise
        </Button>
      </div>

      {/* Current Session Exercises */}
      {currentSession.exercises && currentSession.exercises.length > 0 && (
        <div className="space-y-2">
          <Label className="text-sm font-medium">Current Session</Label>
          <div className="space-y-2">
            {currentSession.exercises.map((exercise) => (
              <div key={exercise.id} className="flex items-center justify-between p-2 bg-secondary rounded-lg border border-wellness-border">
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-sm">{exercise.name}</span>
                  <Badge variant="outline" className="text-xs">
                    {exercise.sets} × {exercise.reps}
                  </Badge>
                  {exercise.isSuperset && (
                    <Badge variant="secondary" className="text-xs bg-accent/20 text-accent">
                      Superset
                    </Badge>
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeExercise(exercise.id)}
                  className="h-6 w-6 p-0 text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Save Session */}
      {currentSession.exercises && currentSession.exercises.length > 0 && (
        <Button onClick={saveSession} className="w-full">
          Save Workout Session
        </Button>
      )}

      {/* Today's Sessions Summary */}
      {sessions.length > 0 && (
        <div className="space-y-2">
          <Separator />
          <Label className="text-sm font-medium">Today's Sessions ({sessions.length})</Label>
          <div className="text-sm text-muted-foreground">
            Total workout time: {Math.floor(totalDuration / 60)}h {totalDuration % 60}m
          </div>
        </div>
      )}
    </div>
  );
};