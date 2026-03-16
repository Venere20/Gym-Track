import { Calendar, Play } from 'lucide-react';
import type { ScreenType, Workout, WorkoutTemplate } from '../types';
import { GlassCard } from '../components/GlassCard';
import { HeroStats } from '../components/HeroStats';
import { BottomNav } from '../components/BottomNav';

interface HomeScreenDesignProps {
  workouts: Workout[];
  templates: WorkoutTemplate[];
  currentWorkout: Workout | null;  // ← AGGIUNTO!
  setScreen: (screen: ScreenType) => void;
  setCurrentWorkout: (workout: Workout) => void;
  loadTemplate: (template: WorkoutTemplate) => void;
}

export default function HomeScreenDesign({
  workouts,
  templates,
  currentWorkout,  // ← AGGIUNTO!
  setScreen,
  setCurrentWorkout,
  loadTemplate,
}: HomeScreenDesignProps) {
  const handleNewWorkout = () => {
    const newWorkout: Workout = {
      date: new Date().toISOString(),
      exercises: [],
    };
    setCurrentWorkout(newWorkout);
    setScreen('workout');
  };

  const handleContinueWorkout = () => {
    // Se c'è un currentWorkout in corso, vai direttamente alla schermata
    // SENZA chiamare setCurrentWorkout (è già settato!)
    if (currentWorkout) {
      setScreen('workout');
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground pb-32">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-gradient-to-b from-background via-background to-transparent pt-12 pb-6 px-5">
        <div className="max-w-md mx-auto">
          <h1 className="text-hero font-semibold mb-1">Ciao Marco</h1>
          <p className="text-small text-muted-foreground">
            {new Date().toLocaleDateString('it-IT', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
            })}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-md mx-auto px-5 space-y-6">
        {/* Hero Stats */}
        <HeroStats workouts={workouts} />

        {/* Primary CTA - Workout Oggi */}
        {currentWorkout ? (
          <GlassCard
            interactive
            onClick={handleContinueWorkout}
            className="bg-primary/10 border-primary/30 p-5 space-y-3"
          >
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-h3 font-semibold">Continua Workout</h2>
                <p className="text-small text-muted-foreground mt-1">
                  {currentWorkout.exercises.length} esercizi
                </p>
              </div>
              <Play className="w-5 h-5 text-primary mt-1" />
            </div>
            <div className="bg-primary/20 rounded-lg px-3 py-2">
              <p className="text-caption text-muted-foreground">
                In corso:
              </p>
              <p className="text-small font-medium mt-1">
                {currentWorkout.exercises.length > 0
                  ? currentWorkout.exercises
                      .slice(0, 2)
                      .map(e => e.name)
                      .join(' • ')
                  : 'Nessun esercizio ancora'}
              </p>
            </div>
          </GlassCard>
        ) : (
          <GlassCard
            interactive
            onClick={handleNewWorkout}
            className="bg-primary/10 border-primary/30 p-5 text-center space-y-2"
          >
            <h2 className="text-h3 font-semibold">Inizia Workout</h2>
            <p className="text-small text-muted-foreground">
              Registra il tuo allenamento oggi
            </p>
          </GlassCard>
        )}

        {/* Quick Templates */}
        {templates.length > 0 && (
          <div>
            <h3 className="text-h3 font-semibold mb-3">Template Rapidi</h3>
            <div className="space-y-2">
              {templates.slice(0, 2).map(template => (
                <GlassCard
                  key={template.id}
                  interactive
                  onClick={() => {
                    loadTemplate(template);
                    setScreen('workout');
                  }}
                  className="flex items-center justify-between"
                >
                  <div>
                    <p className="text-body font-medium">{template.name}</p>
                    <p className="text-small text-muted-foreground">
                      {template.exercises.length} esercizi
                    </p>
                  </div>
                  <Play className="w-4 h-4 text-primary" />
                </GlassCard>
              ))}
            </div>
          </div>
        )}

        {/* Recent Workouts */}
        {workouts.length > 0 && (
          <div>
            <h3 className="text-h3 font-semibold mb-3">Recenti</h3>
            <div className="space-y-2">
              {workouts
                .slice()
                .reverse()
                .slice(0, 5)
                .map(workout => {
                  const volume = workout.exercises.reduce((sum, ex) => {
                    return sum + ex.sets.reduce((s, set) => s + set.weight * set.reps, 0);
                  }, 0);

                  return (
                    <GlassCard
                      key={workout.id}
                      className="flex items-center justify-between h-20"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <p className="text-small text-muted-foreground">
                            {new Date(workout.date).toLocaleDateString()}
                          </p>
                        </div>
                        <p className="text-body font-medium">
                          {workout.exercises.length > 0
                            ? workout.exercises
                                .slice(0, 2)
                                .map(e => e.name)
                                .join(' • ')
                            : 'Nessun esercizio'}
                        </p>
                        {volume > 0 && (
                          <p className="text-caption text-success mt-1">
                            Volume: {(volume / 1000).toFixed(1)}k kg
                          </p>
                        )}
                      </div>
                    </GlassCard>
                  );
                })}
            </div>
          </div>
        )}

        {/* Empty State */}
        {workouts.length === 0 && (
          <div className="text-center space-y-4 py-12">
            <p className="text-h3 font-semibold text-muted-foreground">
              Nessun workout ancora
            </p>
            <p className="text-body text-muted-foreground">
              Inizia il tuo primo allenamento per ottenere statistiche e progressi!
            </p>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <BottomNav
        currentScreen="home"
        setScreen={setScreen}
        onNewWorkout={handleNewWorkout}
      />
    </div>
  );
}