import { useMemo, useState } from 'react';

import { EXERCISE_DB } from '../data/exerciseDb';
import type {
  BodyStats,
  Exercise,
  HistoryEntry,
  ScreenType,
  TimerPreset,
  Workout,
  WorkoutTemplate,
} from '../types';
import { loadFromStorage, saveToStorage } from '../utils/storage';

export default function useGymTracker() {
  const [screen, setScreen] = useState<ScreenType>('home');
  const [workouts, setWorkouts] = useState<Workout[]>(() => loadFromStorage<Workout[]>('workouts', []));
  const [templates, setTemplates] = useState<WorkoutTemplate[]>(() => loadFromStorage<WorkoutTemplate[]>('templates', []));
  const [timerPresets, setTimerPresets] = useState<TimerPreset[]>(() =>
    loadFromStorage<TimerPreset[]>('timerPresets', [
      { id: '1', name: 'Quick Rest', duration: 45 },
      { id: '2', name: 'Standard', duration: 60 },
      { id: '3', name: 'Long Rest', duration: 90 },
    ])
  );
  const [bodyStats, setBodyStats] = useState<BodyStats[]>(() =>
    loadFromStorage<BodyStats[]>('bodyStats', [
      { date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(), weight: 75, chest: 100, arms: 32, waist: 85, legs: 55 },
      { date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), weight: 76, chest: 101, arms: 33, waist: 84, legs: 56 },
      { date: new Date().toISOString(), weight: 77, chest: 102, arms: 34, waist: 83, legs: 57 },
    ])
  );
  const [currentWorkout, setCurrentWorkout] = useState<Workout | null>(null);

  const [selectedCategory, setSelectedCategory] = useState<string>('chest');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterEquipment, setFilterEquipment] = useState<string>('all');

  const [timerOpen, setTimerOpen] = useState<boolean>(false);
  const [timerDuration, setTimerDuration] = useState<number>(60);
  const [calcOpen, setCalcOpen] = useState<boolean>(false);
  const [units, setUnits] = useState<'kg' | 'lbs'>('kg');
  const [templateName, setTemplateName] = useState<string>('');
  const [templateDesc, setTemplateDesc] = useState<string>('');
  const [showSaveTemplate, setShowSaveTemplate] = useState<boolean>(false);
  const [newTimerName, setNewTimerName] = useState<string>('');
  const [newTimerDuration, setNewTimerDuration] = useState<string>('');
  const [showAddTimer, setShowAddTimer] = useState<boolean>(false);

  const saveWorkouts = (updated: Workout[]): void => {
    setWorkouts(updated);
    saveToStorage('workouts', updated);
  };

  const saveTemplates = (updated: WorkoutTemplate[]): void => {
    setTemplates(updated);
    saveToStorage('templates', updated);
  };

  const saveTimerPresets = (updated: TimerPreset[]): void => {
    setTimerPresets(updated);
    saveToStorage('timerPresets', updated);
  };

  const saveBodyStats = (updated: BodyStats[]): void => {
    setBodyStats(updated);
    saveToStorage('bodyStats', updated);
  };

  const addExerciseToWorkout = (exercise: Exercise): void => {
    if (!currentWorkout) return;
    const updated: Workout = {
      ...currentWorkout,
      exercises: [
        ...currentWorkout.exercises,
        { id: Math.random(), exerciseId: exercise.id, name: exercise.name, sets: [] },
      ],
    };
    setCurrentWorkout(updated);
    setScreen('workout');
  };

  const addSetToExercise = (exerciseIndex: number, weight: number, reps: number, notes: string = ''): void => {
    if (!currentWorkout) return;
    const updated: Workout = {
      ...currentWorkout,
      exercises: currentWorkout.exercises.map((ex, idx) =>
        idx === exerciseIndex ? { ...ex, sets: [...ex.sets, { id: Math.random(), weight, reps, notes }] } : ex
      ),
    };
    setCurrentWorkout(updated);

    const history: Record<string, HistoryEntry[]> = loadFromStorage<Record<string, HistoryEntry[]>>('workoutHistory', {});
    const exerciseName = updated.exercises[exerciseIndex].name;
    if (!history[exerciseName]) history[exerciseName] = [];
    history[exerciseName].push({ weight, reps, date: new Date().toISOString() });
    saveToStorage('workoutHistory', history);
  };

  const getLastSetForExercise = (exerciseName: string): { weight?: number; reps?: number } => {
    const history: Record<string, HistoryEntry[]> = loadFromStorage<Record<string, HistoryEntry[]>>('workoutHistory', {});
    const entries = history[exerciseName];
    if (!entries || entries.length === 0) return {};
    return { weight: entries[entries.length - 1].weight, reps: entries[entries.length - 1].reps };
  };

  const saveCurrentWorkoutAsTemplate = (): void => {
    if (!currentWorkout || !templateName.trim()) return;

    const newTemplate: WorkoutTemplate = {
      id: Math.random().toString(),
      name: templateName,
      description: templateDesc,
      exercises: currentWorkout.exercises.map(ex => ({
        exerciseId: ex.exerciseId,
        name: ex.name,
        suggestedSets: ex.sets.length || 3,
        suggestedReps: ex.sets.length > 0 ? Math.round(ex.sets[0].reps) : 8,
      })),
      createdDate: new Date().toISOString(),
    };

    saveTemplates([...templates, newTemplate]);
    setTemplateName('');
    setTemplateDesc('');
    setShowSaveTemplate(false);
  };

  const loadTemplate = (template: WorkoutTemplate): void => {
    const newWorkout: Workout = {
      date: new Date().toISOString(),
      exercises: template.exercises.map(ex => ({
        id: Math.random(),
        exerciseId: ex.exerciseId,
        name: ex.name,
        sets: [],
      })),
    };
    setCurrentWorkout(newWorkout);
    setScreen('workout');
  };

  const deleteTemplate = (templateId: string): void => {
    saveTemplates(templates.filter(t => t.id !== templateId));
  };

  const createTemplate = (): void => {
    setCurrentWorkout({ date: new Date().toISOString(), exercises: [] });
    setShowSaveTemplate(true);
    setScreen('workout');
  };

  const finishWorkout = (): void => {
    if (!currentWorkout) return;
    const finished: Workout = {
      ...currentWorkout,
      id: Math.random(),
      date: new Date().toISOString(),
    };
    saveWorkouts([...workouts, finished]);
    setCurrentWorkout(null);
    setScreen('home');
  };

  const deleteWorkout = (id: number | undefined): void => {
    if (!id) return;
    saveWorkouts(workouts.filter(w => w.id !== id));
  };

  const addTimerPreset = (): void => {
    if (!newTimerName.trim() || !newTimerDuration) return;
    const duration = parseInt(newTimerDuration);
    if (!duration) return;

    const preset: TimerPreset = { id: Math.random().toString(), name: newTimerName, duration };
    saveTimerPresets([...timerPresets, preset]);
    setNewTimerName('');
    setNewTimerDuration('');
    setShowAddTimer(false);
  };

  const deleteTimerPreset = (id: string): void => {
    saveTimerPresets(timerPresets.filter(t => t.id !== id));
  };

  const clearAllData = (): void => {
    saveWorkouts([]);
    saveToStorage('workoutHistory', {});
    saveBodyStats([]);
    saveTemplates([]);
    saveTimerPresets([]);
    setScreen('home');
  };

  const filteredExercises = useMemo(() => {
    let exercises = EXERCISE_DB[selectedCategory as keyof typeof EXERCISE_DB] || [];
    if (searchQuery) {
      exercises = exercises.filter(e => e.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    if (filterEquipment !== 'all') {
      exercises = exercises.filter(e => e.equipment === filterEquipment);
    }
    return exercises;
  }, [selectedCategory, searchQuery, filterEquipment]);

  const getEquipmentOptions = useMemo(() => {
    const allExercises = Object.values(EXERCISE_DB).flat();
    return [...new Set(allExercises.map(e => e.equipment))];
  }, []);

  return {
    screen,
    setScreen,
    workouts,
    templates,
    timerPresets,
    bodyStats,
    currentWorkout,
    selectedCategory,
    searchQuery,
    filterEquipment,
    timerOpen,
    timerDuration,
    calcOpen,
    units,
    templateName,
    setTemplateName,
    templateDesc,
    setTemplateDesc,
    showSaveTemplate,
    setShowSaveTemplate,
    showAddTimer,
    setShowAddTimer,
    newTimerName,
    setNewTimerName,
    newTimerDuration,
    setNewTimerDuration,
    setCurrentWorkout,
    setSelectedCategory,
    setSearchQuery,
    setFilterEquipment,
    setTimerOpen,
    setTimerDuration,
    setCalcOpen,
    setUnits,
    saveWorkouts,
    saveTemplates,
    saveTimerPresets,
    saveBodyStats,
    addExerciseToWorkout,
    addSetToExercise,
    getLastSetForExercise,
    saveCurrentWorkoutAsTemplate,
    loadTemplate,
    deleteTemplate,
    createTemplate,
    finishWorkout,
    deleteWorkout,
    addTimerPreset,
    deleteTimerPreset,
    clearAllData,
    filteredExercises,
    getEquipmentOptions,
  };
}
