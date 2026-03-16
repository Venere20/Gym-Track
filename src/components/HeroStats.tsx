import type { Workout } from '../types';
import { GlassCard } from './GlassCard';

interface HeroStatsProps {
  workouts: Workout[];
}

export function HeroStats({ workouts }: HeroStatsProps) {
  // Calcola volume oggi
  const today = new Date().toDateString();
  const todayWorkouts = workouts.filter(
    w => new Date(w.date).toDateString() === today
  );

  const volumeToday = todayWorkouts.reduce((sum, w) => {
    return sum + w.exercises.reduce((eSum, ex) => {
      return eSum + ex.sets.reduce((sSum, s) => sSum + s.weight * s.reps, 0);
    }, 0);
  }, 0);

  // Calcola PR settimana (miglior peso in un set)
  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() - weekStart.getDay());

  const prWeek = workouts
    .filter(w => new Date(w.date) >= weekStart)
    .reduce((max, w) => {
      const workoutPR = w.exercises.reduce((wMax, ex) => {
        const exPR = Math.max(...ex.sets.map(s => s.weight), 0);
        return Math.max(wMax, exPR);
      }, 0);
      return Math.max(max, workoutPR);
    }, 0);

  // Conta workout settimana
  const workoutCount = workouts.filter(
    w => new Date(w.date) >= weekStart
  ).length;

  return (
    <div className="grid grid-cols-2 gap-3 mb-6">
      <GlassCard interactive className="text-center">
        <p className="text-small text-muted-foreground mb-2">Volume Oggi</p>
        <p className="text-h2 font-bold text-primary">
          {(volumeToday / 1000).toFixed(1)}k
        </p>
        <p className="text-caption text-muted-foreground mt-1">kg</p>
      </GlassCard>

      <GlassCard interactive className="text-center">
        <p className="text-small text-muted-foreground mb-2">PR Settimana</p>
        <p className="text-h2 font-bold text-success">
          {prWeek}
        </p>
        <p className="text-caption text-muted-foreground mt-1">kg</p>
      </GlassCard>

      <GlassCard interactive className="text-center">
        <p className="text-small text-muted-foreground mb-2">Workout</p>
        <p className="text-h2 font-bold text-primary">
          {workoutCount}
        </p>
        <p className="text-caption text-muted-foreground mt-1">settimana</p>
      </GlassCard>

      <GlassCard interactive className="text-center">
        <p className="text-small text-muted-foreground mb-2">Streak</p>
        <p className="text-h2 font-bold text-warning">
          {todayWorkouts.length > 0 ? '🔥' : '—'}
        </p>
        <p className="text-caption text-muted-foreground mt-1">oggi</p>
      </GlassCard>
    </div>
  );
}
