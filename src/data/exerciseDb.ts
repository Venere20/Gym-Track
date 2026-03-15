import type { Exercise } from '../types';

// Lista delle categorie di esercizi e relative proprietà (attrezzi, difficoltà).
// Usata dalla schermata "Aggiungi Esercizio" per filtrare e selezionare gli esercizi.
export const EXERCISE_DB: Record<string, Exercise[]> = {
  chest: [
    { id: 'bench-press', name: 'Bench Press', equipment: 'barbell', difficulty: 'intermediate' },
    { id: 'incline-bench', name: 'Incline Bench Press', equipment: 'barbell', difficulty: 'intermediate' },
    { id: 'dumbbell-press', name: 'Dumbbell Press', equipment: 'dumbbell', difficulty: 'beginner' },
    { id: 'dumbbell-fly', name: 'Dumbbell Fly', equipment: 'dumbbell', difficulty: 'intermediate' },
    { id: 'cable-fly', name: 'Cable Fly', equipment: 'cable', difficulty: 'intermediate' },
    { id: 'push-up', name: 'Push Up', equipment: 'bodyweight', difficulty: 'beginner' },
    { id: 'machine-press', name: 'Machine Chest Press', equipment: 'machine', difficulty: 'beginner' },
  ],
  back: [
    { id: 'deadlift', name: 'Deadlift', equipment: 'barbell', difficulty: 'advanced' },
    { id: 'barbell-row', name: 'Barbell Row', equipment: 'barbell', difficulty: 'intermediate' },
    { id: 'pullup', name: 'Pull Up', equipment: 'bodyweight', difficulty: 'intermediate' },
    { id: 'lat-pulldown', name: 'Lat Pulldown', equipment: 'cable', difficulty: 'beginner' },
    { id: 'cable-row', name: 'Cable Row', equipment: 'cable', difficulty: 'beginner' },
    { id: 'dumbbell-row', name: 'Dumbbell Row', equipment: 'dumbbell', difficulty: 'intermediate' },
    { id: 't-bar-row', name: 'T-Bar Row', equipment: 'barbell', difficulty: 'intermediate' },
  ],
  legs: [
    { id: 'squat', name: 'Squat', equipment: 'barbell', difficulty: 'intermediate' },
    { id: 'leg-press', name: 'Leg Press', equipment: 'machine', difficulty: 'beginner' },
    { id: 'leg-curl', name: 'Leg Curl', equipment: 'machine', difficulty: 'beginner' },
    { id: 'leg-extension', name: 'Leg Extension', equipment: 'machine', difficulty: 'beginner' },
    { id: 'lunges', name: 'Lunges', equipment: 'dumbbell', difficulty: 'beginner' },
    { id: 'hack-squat', name: 'Hack Squat', equipment: 'machine', difficulty: 'intermediate' },
    { id: 'bulgarian-split', name: 'Bulgarian Split Squat', equipment: 'dumbbell', difficulty: 'intermediate' },
  ],
  shoulders: [
    { id: 'military-press', name: 'Military Press', equipment: 'barbell', difficulty: 'intermediate' },
    { id: 'shoulder-press', name: 'Shoulder Press', equipment: 'dumbbell', difficulty: 'beginner' },
    { id: 'lateral-raise', name: 'Lateral Raise', equipment: 'dumbbell', difficulty: 'beginner' },
    { id: 'front-raise', name: 'Front Raise', equipment: 'dumbbell', difficulty: 'beginner' },
    { id: 'machine-shoulder-press', name: 'Machine Shoulder Press', equipment: 'machine', difficulty: 'beginner' },
    { id: 'upright-row', name: 'Upright Row', equipment: 'barbell', difficulty: 'intermediate' },
  ],
  arms: [
    { id: 'barbell-curl', name: 'Barbell Curl', equipment: 'barbell', difficulty: 'beginner' },
    { id: 'dumbbell-curl', name: 'Dumbbell Curl', equipment: 'dumbbell', difficulty: 'beginner' },
    { id: 'tricep-dips', name: 'Tricep Dips', equipment: 'bodyweight', difficulty: 'intermediate' },
    { id: 'tricep-pushdown', name: 'Tricep Pushdown', equipment: 'cable', difficulty: 'beginner' },
    { id: 'hammer-curl', name: 'Hammer Curl', equipment: 'dumbbell', difficulty: 'beginner' },
    { id: 'cable-curl', name: 'Cable Curl', equipment: 'cable', difficulty: 'beginner' },
    { id: 'skull-crusher', name: 'Skull Crusher', equipment: 'dumbbell', difficulty: 'intermediate' },
  ],
  core: [
    { id: 'crunches', name: 'Crunches', equipment: 'bodyweight', difficulty: 'beginner' },
    { id: 'plank', name: 'Plank', equipment: 'bodyweight', difficulty: 'beginner' },
    { id: 'leg-raises', name: 'Leg Raises', equipment: 'bodyweight', difficulty: 'intermediate' },
    { id: 'russian-twist', name: 'Russian Twist', equipment: 'dumbbell', difficulty: 'beginner' },
    { id: 'cable-crunch', name: 'Cable Crunch', equipment: 'cable', difficulty: 'beginner' },
    { id: 'ab-wheel', name: 'Ab Wheel Rollout', equipment: 'other', difficulty: 'advanced' },
  ],
};
