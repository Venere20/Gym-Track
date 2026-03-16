import { ArrowLeft, Plus, Clock, Copy } from 'lucide-react';

import TimerModal from '../components/TimerModal';
import SetInput from '../components/SetInput';
import type { Workout, ScreenType } from '../types';

interface WorkoutScreenProps {
  currentWorkout: Workout;
  setScreen: (screen: ScreenType) => void;
  addSetToExercise: (exerciseIndex: number, weight: number, reps: number, notes?: string) => void;
  getLastSetForExercise: (exerciseName: string) => { weight?: number; reps?: number };
  finishWorkout: () => void;
  showSaveTemplate: boolean;
  setShowSaveTemplate: (open: boolean) => void;
  templateName: string;
  setTemplateName: (value: string) => void;
  saveCurrentWorkoutAsTemplate: () => void;
  timerOpen: boolean;
  setTimerOpen: (open: boolean) => void;
  timerDuration: number;
}

export default function WorkoutScreen({
  currentWorkout,
  setScreen,
  addSetToExercise,
  getLastSetForExercise,
  finishWorkout,
  showSaveTemplate,
  setShowSaveTemplate,
  templateName,
  setTemplateName,
  saveCurrentWorkoutAsTemplate,
  timerOpen,
  setTimerOpen,
  timerDuration,
}: WorkoutScreenProps) {
  return (
    <div className="bg-neutral-950 min-h-screen text-white flex flex-col">
      <div className="sticky top-0 bg-neutral-950 border-b border-neutral-800 px-4 py-4 flex items-center justify-between z-40">
        <button onClick={() => setScreen('home')} className="text-neutral-400 hover:text-white transition">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <p className="text-base text-neutral-500 font-semibold">{new Date(currentWorkout.date).toLocaleDateString()}</p>
        <button onClick={finishWorkout} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-base font-bold transition">
          Finish
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {currentWorkout.exercises.map((exercise, idx) => {
          const lastSet = getLastSetForExercise(exercise.name);
          return (
            <div key={exercise.id} className="bg-neutral-900 border border-neutral-800 rounded-lg overflow-hidden">
              <div className="bg-neutral-800/50 px-4 py-3 border-b border-neutral-700">
                <h3 className="font-bold text-lg">{exercise.name}</h3>
              </div>
              <div className="p-4 space-y-3">
                {exercise.sets.map(set => (
                  <div key={set.id} className="bg-neutral-800/50 rounded px-4 py-3">
                    <p className="text-neutral-300 font-bold text-base">{set.weight}kg × {set.reps} reps</p>
                    {set.notes && <p className="text-neutral-500 text-sm mt-2">{set.notes}</p>}
                  </div>
                ))}
                <SetInput
                  onAdd={(w, r, n) => addSetToExercise(idx, w, r, n)}
                  suggestedWeight={lastSet.weight}
                  suggestedReps={lastSet.reps}
                />
              </div>
            </div>
          );
        })}

        <div className="space-y-3 pb-4">
          <button
            onClick={() => setScreen('exercises')}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition text-lg"
          >
            <Plus className="w-5 h-5" />
            Add Exercise
          </button>
          <button
            onClick={() => setTimerOpen(true)}
            className="w-full bg-neutral-800 hover:bg-neutral-700 text-white py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition text-lg"
          >
            <Clock className="w-5 h-5" />
            Rest Timer ({timerDuration}s)
          </button>
          <button
            onClick={() => setShowSaveTemplate(true)}
            className="w-full bg-neutral-800 hover:bg-neutral-700 text-white py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition text-lg"
          >
            <Copy className="w-5 h-5" />
            Save as Template
          </button>
        </div>
      </div>

      {showSaveTemplate && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-neutral-900 rounded-3xl p-6 w-full max-w-sm border border-neutral-800">
            <h3 className="text-xl font-bold mb-4">Salva come Template</h3>
            <input
              type="text"
              placeholder="Nome template (es: Upper Push)"
              value={templateName}
              onChange={e => setTemplateName(e.target.value)}
              className="w-full bg-neutral-800 border border-neutral-700 rounded px-4 py-3 text-base text-white mb-4 placeholder-neutral-500 font-semibold"
            />
            <div className="flex gap-3">
              <button
                onClick={saveCurrentWorkoutAsTemplate}
                disabled={!templateName.trim()}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:bg-neutral-600 disabled:opacity-50 text-white px-4 py-3 rounded font-semibold transition text-base"
              >
                Salva
              </button>
              <button
                onClick={() => setShowSaveTemplate(false)}
                className="flex-1 bg-neutral-700 hover:bg-neutral-600 text-white px-4 py-3 rounded font-semibold transition text-base"
              >
                Annulla
              </button>
            </div>
          </div>
        </div>
      )}

      {timerOpen && <TimerModal isOpen={timerOpen} onClose={() => setTimerOpen(false)} />}
    </div>
  );
}