export type ScreenType =
  | 'home'
  | 'workout'
  | 'exercises'
  | 'history'
  | 'analytics'
  | 'body-stats'
  | 'settings'
  | 'templates'
  | 'timer-presets';

export interface Exercise {
  id: string;
  name: string;
  equipment: string;
  difficulty: string;
}

export interface WorkoutSet {
  id: number;
  weight: number;
  reps: number;
  notes: string;
}

export interface WorkoutExercise {
  id: number;
  exerciseId: string;
  name: string;
  sets: WorkoutSet[];
}

export interface Workout {
  date: string;
  exercises: WorkoutExercise[];
  id?: number;
}

export interface WorkoutTemplate {
  id: string;
  name: string;
  description: string;
  exercises: {
    exerciseId: string;
    name: string;
    suggestedSets: number;
    suggestedReps: number;
  }[];
  createdDate: string;
}

export interface HistoryEntry {
  weight: number;
  reps: number;
  date: string;
}

export interface BodyStats {
  date: string;
  weight: number;
  chest?: number;
  arms?: number;
  waist?: number;
  legs?: number;
}

export interface TimerPreset {
  id: string;
  name: string;
  duration: number;
}
