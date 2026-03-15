import { useState } from 'react';
import { Plus, Clock, Copy, ArrowLeft } from 'lucide-react';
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
  templateDesc: string;
  setTemplateDesc: (value: string) => void;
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
  templateDesc,
  setTemplateDesc,
  saveCurrentWorkoutAsTemplate,
  timerOpen,
  setTimerOpen,
  timerDuration,
}: WorkoutScreenProps) {
  // ==================== STATE ====================
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [showFinishConfirm, setShowFinishConfirm] = useState(false);
  const [templateError, setTemplateError] = useState('');

  // ==================== FUNCTIONS ====================
  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleAddSet = (exerciseIndex: number, weight: number, reps: number, notes: string) => {
    try {
      addSetToExercise(exerciseIndex, weight, reps, notes);
      showToast(`Set added: ${weight}kg × ${reps}`, 'success');
    } catch (error) {
      showToast('Error adding set', 'error');
    }
  };

  const validateWorkout = () => {
    if (currentWorkout.exercises.length === 0) {
      showToast('Add at least 1 exercise', 'error');
      return false;
    }

    const hasEmptyExercises = currentWorkout.exercises.some(ex => !ex.sets || ex.sets.length === 0);
    if (hasEmptyExercises) {
      showToast('All exercises must have at least 1 set', 'error');
      return false;
    }

    return true;
  };

  const handleFinishClick = () => {
    if (validateWorkout()) {
      setShowFinishConfirm(true);
    }
  };

  const handleConfirmFinish = () => {
    finishWorkout();
    showToast('Workout saved! 💪', 'success');
    setShowFinishConfirm(false);
  };

  const handleSaveTemplate = () => {
    if (!templateName.trim()) {
      setTemplateError('Template name cannot be empty');
      return;
    }

    if (templateName.length > 50) {
      setTemplateError('Template name max 50 characters');
      return;
    }

    try {
      saveCurrentWorkoutAsTemplate();
      showToast(`Template "${templateName}" saved!`, 'success');
      setTemplateError('');
    } catch (error) {
      showToast('Error saving template', 'error');
    }
  };

  // ==================== RENDER ====================
  return (
    <div className="bg-neutral-950 min-h-screen text-white flex flex-col">
      {/* Header */}
      <div className="sticky top-0 bg-neutral-950 border-b border-neutral-800 px-4 py-4 flex items-center justify-between z-40">
        <button onClick={() => setScreen('home')} className="text-neutral-400 hover:text-white transition">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <p className="text-base text-neutral-500 font-semibold">{new Date(currentWorkout.date).toLocaleDateString()}</p>
        <button
          onClick={handleFinishClick}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-base font-bold transition"
        >
          Finish
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {currentWorkout.exercises.length === 0 ? (
          <div className="text-center text-neutral-500 mt-8">
            <p className="text-base font-semibold">No exercises yet</p>
            <button
              onClick={() => setScreen('exercises')}
              className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded text-base font-semibold transition"
            >
              Add Exercise
            </button>
          </div>
        ) : (
          currentWorkout.exercises.map((exercise, idx) => {
            const lastSet = getLastSetForExercise(exercise.name);
            return (
              <div key={exercise.id} className="bg-neutral-900 border border-neutral-800 rounded-lg overflow-hidden">
                {/* Exercise Header */}
                <div className="bg-neutral-800/50 px-4 py-3 border-b border-neutral-700">
                  <h3 className="font-bold text-lg">{exercise.name}</h3>
                  <p className="text-sm text-neutral-400 mt-1">{exercise.sets.length} set(s)</p>
                </div>

                {/* Exercise Sets */}
                <div className="p-4 space-y-3">
                  {exercise.sets.map(set => (
                    <div key={set.id} className="bg-neutral-800/50 rounded px-4 py-3">
                      <p className="text-neutral-300 font-bold text-base">
                        {set.weight}kg × {set.reps} reps
                      </p>
                      {set.notes && <p className="text-neutral-500 text-sm mt-2">📝 {set.notes}</p>}
                    </div>
                  ))}

                  {/* Add Set Input */}
                  <SetInput
                    onAdd={(w, r, n) => handleAddSet(idx, w, r, n)}
                    suggestedWeight={lastSet.weight}
                    suggestedReps={lastSet.reps}
                  />
                </div>
              </div>
            );
          })
        )}

        {/* Action Buttons */}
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

      {/* Save Template Modal */}
      {showSaveTemplate && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-neutral-900 rounded-3xl p-6 w-full max-w-sm border border-neutral-800">
            <h3 className="text-xl font-bold mb-4">Save as Template</h3>

            {/* Template Name Input */}
            <div className="mb-4">
              <input
                type="text"
                placeholder="Template name (e.g., Push Day)"
                value={templateName}
                onChange={e => {
                  setTemplateName(e.target.value);
                  setTemplateError('');
                }}
                className={`w-full bg-neutral-800 border rounded px-4 py-3 text-base text-white placeholder-neutral-500 font-semibold transition ${
                  templateError ? 'border-red-600 focus:border-red-500' : 'border-neutral-700 focus:border-indigo-500'
                }`}
                autoFocus
              />
              {templateError && <p className="text-red-400 text-xs mt-2">{templateError}</p>}
            </div>

            {/* Description Input */}
            <input
              type="text"
              placeholder="Description (optional)"
              value={templateDesc}
              onChange={e => setTemplateDesc(e.target.value)}
              className="w-full bg-neutral-800 border border-neutral-700 rounded px-4 py-3 text-base text-white mb-4 placeholder-neutral-500 font-semibold transition focus:border-indigo-500"
            />

            {/* Modal Buttons */}
            <div className="flex gap-3">
              <button
                onClick={handleSaveTemplate}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded font-semibold transition text-base"
              >
                Save
              </button>
              <button
                onClick={() => {
                  setShowSaveTemplate(false);
                  setTemplateError('');
                }}
                className="flex-1 bg-neutral-700 hover:bg-neutral-600 text-white px-4 py-3 rounded font-semibold transition text-base"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Finish Workout Confirmation Dialog */}
      {showFinishConfirm && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-neutral-900 rounded-3xl p-6 w-full max-w-sm border border-neutral-800">
            {/* Dialog Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="text-blue-400">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold">Finish Workout?</h3>
            </div>

            {/* Dialog Message */}
            <p className="text-neutral-300 mb-6 text-base">
              Save this workout with {currentWorkout.exercises.length} exercise(s)?
            </p>

            {/* Dialog Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowFinishConfirm(false)}
                className="flex-1 bg-neutral-700 hover:bg-neutral-600 text-white px-4 py-3 rounded font-semibold transition text-base"
              >
                Keep Training
              </button>
              <button
                onClick={handleConfirmFinish}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded font-semibold transition text-base"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Timer Modal */}
      <TimerModal isOpen={timerOpen} onClose={() => setTimerOpen(false)} duration={timerDuration} />

      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed top-4 right-4 border rounded-lg p-4 flex items-center gap-3 shadow-lg max-w-sm z-50 ${
            toast.type === 'success' ? 'bg-green-900/90 border-green-700' : 'bg-red-900/90 border-red-700'
          }`}
        >
          <p
            className={`${
              toast.type === 'success' ? 'text-green-100' : 'text-red-100'
            } font-semibold text-sm flex-1`}
          >
            {toast.message}
          </p>
          <button onClick={() => setToast(null)} className="text-neutral-400 hover:text-neutral-200 transition">
            ✕
          </button>
        </div>
      )}
    </div>
  );
}