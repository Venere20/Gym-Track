import { useState } from 'react';
import { Calculator } from 'lucide-react';
import type { ScreenType, Workout } from '../types';
import { GlassCard } from '../components/GlassCard';

interface AnalyticsScreenProps {
  workouts: Workout[];
  setScreen: (screen: ScreenType) => void;
  calcOpen: boolean;
  setCalcOpen: (open: boolean) => void;
}

export default function AnalyticsScreen({
  workouts,
  calcOpen,
  setCalcOpen,
}: AnalyticsScreenProps) {
  const [weight, setWeight] = useState('');
  const [reps, setReps] = useState('');
  const [estimated1RM, setEstimated1RM] = useState<number | null>(null);

  const calculate1RM = () => {
    if (!weight || !reps) return;
    const w = parseFloat(weight);
    const r = parseFloat(reps);
    // Epley formula: 1RM = weight × (1 + reps/30)
    const result = w * (1 + r / 30);
    setEstimated1RM(Math.round(result * 10) / 10);
  };

  // Calcoli analytics
  const thisWeek = workouts.filter(w => {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return new Date(w.date) >= weekAgo;
  });

  const totalVolume = thisWeek.reduce((sum, w) => {
    return sum + w.exercises.reduce((eSum, ex) => {
      return eSum + ex.sets.reduce((sSum, s) => sSum + s.weight * s.reps, 0);
    }, 0);
  }, 0);

  const totalExercises = thisWeek.reduce((sum, w) => sum + w.exercises.length, 0);
  const avgVolume = thisWeek.length > 0 ? totalVolume / thisWeek.length : 0;

  return (
    <div className="min-h-screen bg-background text-foreground pb-32">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-gradient-to-b from-background via-background to-transparent pt-12 pb-6 px-5">
        <div className="max-w-md mx-auto">
          <h1 className="text-hero font-semibold mb-1">Analytics</h1>
          <p className="text-small text-muted-foreground">
            Ultime 7 giorni
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-md mx-auto px-5 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <GlassCard interactive className="text-center p-4">
            <p className="text-small text-muted-foreground mb-2">Volume Totale</p>
            <p className="text-h2 font-bold text-primary">
              {(totalVolume / 1000).toFixed(1)}k
            </p>
            <p className="text-caption text-muted-foreground mt-1">kg</p>
          </GlassCard>

          <GlassCard interactive className="text-center p-4">
            <p className="text-small text-muted-foreground mb-2">Esercizi</p>
            <p className="text-h2 font-bold text-success">
              {totalExercises}
            </p>
            <p className="text-caption text-muted-foreground mt-1">totali</p>
          </GlassCard>

          <GlassCard interactive className="text-center p-4">
            <p className="text-small text-muted-foreground mb-2">Workout</p>
            <p className="text-h2 font-bold text-primary">
              {thisWeek.length}
            </p>
            <p className="text-caption text-muted-foreground mt-1">settimana</p>
          </GlassCard>

          <GlassCard interactive className="text-center p-4">
            <p className="text-small text-muted-foreground mb-2">Media</p>
            <p className="text-h2 font-bold text-warning">
              {(avgVolume / 1000).toFixed(1)}k
            </p>
            <p className="text-caption text-muted-foreground mt-1">per workout</p>
          </GlassCard>
        </div>

        {/* Daily breakdown */}
        <div>
          <h3 className="text-h3 font-semibold mb-3">Ultimi 7 giorni</h3>
          <GlassCard className="p-4">
            <div className="space-y-2">
              {Array.from({ length: 7 }, (_, i) => {
                const date = new Date();
                date.setDate(date.getDate() - (6 - i));
                const dayWorkouts = workouts.filter(
                  w => new Date(w.date).toDateString() === date.toDateString()
                );
                const dayVolume = dayWorkouts.reduce((sum, w) => {
                  return sum + w.exercises.reduce((eSum, ex) => {
                    return eSum + ex.sets.reduce((sSum, s) => sSum + s.weight * s.reps, 0);
                  }, 0);
                }, 0);

                return (
                  <div key={i} className="flex items-center gap-2">
                    <p className="text-small text-muted-foreground w-16">
                      {date.toLocaleDateString('it-IT', { weekday: 'short' })}
                    </p>
                    <div className="flex-1 bg-muted/30 rounded h-2">
                      <div
                        className="bg-primary h-full rounded transition-all"
                        style={{
                          width: `${Math.min((dayVolume / 5000) * 100, 100)}%`,
                        }}
                      />
                    </div>
                    <p className="text-small text-muted-foreground w-12 text-right">
                      {dayVolume > 0 ? (dayVolume / 1000).toFixed(1) : '0'}k
                    </p>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </div>

        {/* 1RM Calculator */}
        <div>
          <button
            onClick={() => setCalcOpen(!calcOpen)}
            className="w-full flex items-center justify-center gap-2 bg-primary text-white font-semibold py-3 rounded-xl hover:bg-primary-soft transition-all active:scale-95 mb-2"
          >
            <Calculator className="w-5 h-5" />
            1RM Calculator
          </button>

          {calcOpen && (
            <GlassCard className="p-4 space-y-3">
              <div>
                <label className="text-small text-muted-foreground mb-2 block">
                  Peso (kg)
                </label>
                <input
                  type="number"
                  value={weight}
                  onChange={e => setWeight(e.target.value)}
                  placeholder="100"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="text-small text-muted-foreground mb-2 block">
                  Ripetizioni
                </label>
                <input
                  type="number"
                  value={reps}
                  onChange={e => setReps(e.target.value)}
                  placeholder="8"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-all"
                />
              </div>

              <button
                onClick={calculate1RM}
                className="w-full bg-success text-white font-semibold py-2 rounded-lg hover:opacity-90 transition-all"
              >
                Calcola
              </button>

              {estimated1RM !== null && (
                <div className="bg-success/10 border border-success/30 rounded-lg p-3 text-center">
                  <p className="text-small text-muted-foreground mb-1">
                    Massimale stimato
                  </p>
                  <p className="text-h2 font-bold text-success">
                    {estimated1RM}kg
                  </p>
                </div>
              )}
            </GlassCard>
          )}
        </div>
      </div>

      {/* Spacer per BottomNav */}
      <div className="h-24" />
    </div>
  );
}