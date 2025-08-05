import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { WorkoutTracker } from './WorkoutTracker';
import { HydrationTracker } from './HydrationTracker';
import { CalorieTracker } from './CalorieTracker';
import { WeightTracker } from './WeightTracker';
import { MacroTracker } from './MacroTracker';
import { NotesSection } from './NotesSection';
import { Activity, Droplets, Zap, Weight, Target, FileText } from 'lucide-react';

const WellnessDashboard = () => {
  const [currentDate] = useState(new Date());

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2 animate-slide-up">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            My Wellness
            <span className="text-primary ml-2">Tracker</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            by: Kristashia
          </p>
          <p className="text-muted-foreground text-sm">
            {formatDate(currentDate)}
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {/* Workout Tracker */}
          <Card className="md:col-span-2 xl:col-span-1 border-wellness-border bg-card/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center space-y-0 pb-2">
              <div className="flex items-center space-x-2">
                <Activity className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Workout Tracker</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <WorkoutTracker />
            </CardContent>
          </Card>

          {/* Hydration Tracker */}
          <Card className="border-wellness-border bg-card/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center space-y-0 pb-2">
              <div className="flex items-center space-x-2">
                <Droplets className="h-5 w-5 text-info" />
                <CardTitle className="text-lg">Hydration</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <HydrationTracker />
            </CardContent>
          </Card>

          {/* Calorie Tracker */}
          <Card className="border-wellness-border bg-card/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center space-y-0 pb-2">
              <div className="flex items-center space-x-2">
                <Zap className="h-5 w-5 text-warning" />
                <CardTitle className="text-lg">Calories</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CalorieTracker />
            </CardContent>
          </Card>

          {/* Weight Tracker */}
          <Card className="border-wellness-border bg-card/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center space-y-0 pb-2">
              <div className="flex items-center space-x-2">
                <Weight className="h-5 w-5 text-accent" />
                <CardTitle className="text-lg">Weight</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <WeightTracker />
            </CardContent>
          </Card>

          {/* Macro Tracker */}
          <Card className="border-wellness-border bg-card/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center space-y-0 pb-2">
              <div className="flex items-center space-x-2">
                <Target className="h-5 w-5 text-success" />
                <CardTitle className="text-lg">Macros & Protein</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <MacroTracker />
            </CardContent>
          </Card>

          {/* Notes Section */}
          <Card className="md:col-span-2 xl:col-span-1 border-wellness-border bg-card/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center space-y-0 pb-2">
              <div className="flex items-center space-x-2">
                <FileText className="h-5 w-5 text-muted-foreground" />
                <CardTitle className="text-lg">Notes & Photos</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <NotesSection />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default WellnessDashboard;