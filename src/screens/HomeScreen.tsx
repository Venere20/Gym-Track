import { useState } from 'react';
import { Plus, Trash2, Play, Calendar } from 'lucide-react';
import type { ScreenType, Workout, WorkoutTemplate } from '../types';

interface HomeScreenProps {
  workouts: Workout[];
  templates: WorkoutTemplate[];
  setScreen: (screen: ScreenType) => void;
  setCurrentWorkout: (workout: Workout) => void;
  loadTemplate: (template: WorkoutTemplate) => void;
  deleteWorkout: (id: number | undefined) => void;
}

export default function HomeScreen({
  workouts,
  templates,
  setScreen,
  setCurrentWorkout,
  loadTemplate,
  deleteWorkout,
}: HomeScreenProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [workoutToDelete, setWorkoutToDelete] = useState<number | undefined>(undefined);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // ==================== HANDLERS ====================
  const handleNewWorkout = () => {
    const newWorkout: Workout = {
      date: new Date().toISOString(),
      exercises: [],
    };
    setCurrentWorkout(newWorkout);
    setScreen('workout');
  };

  const handleDeleteClick = (workoutId: number | undefined) => {
    setWorkoutToDelete(workoutId);
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = () => {
    deleteWorkout(workoutToDelete);
    setShowDeleteConfirm(false);
    setWorkoutToDelete(undefined);
    showToast('Workout deleted', 'success');
  };

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // ==================== RENDER ====================
  return (
    <div className="bg-neutral-950 min-h-screen text-white flex flex-col">
      {/* Header */}
      <div className="pt-6 pb-6 px-4 border-b border-neutral-800">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-5xl font-bold">Push</h1>
          <button
            onClick={() => setScreen('settings')}
            className="bg-neutral-800 hover:bg-neutral-700 text-white py-2 px-4 rounded-lg font-semibold transition text-base"
          >
            ⚙️
          </button>
        </div>
        <p className="text-neutral-500 text-lg">Gym Tracker</p>
      </div>

      {/* Navigation Tabs */}
      <div className="sticky top-0 bg-neutral-950 border-b border-neutral-800 px-4 py-4 flex gap-2 overflow-x-auto z-30">
        <button
          onClick={() => setScreen('home')}
          className="flex-shrink-0 px-4 py-2 rounded-lg font-semibold transition text-base bg-indigo-600 text-white"
        >
          Workouts
        </button>
        <button
          onClick={() => setScreen('templates')}
          className="flex-shrink-0 px-4 py-2 rounded-lg font-semibold transition text-base bg-neutral-800 hover:bg-neutral-700 text-neutral-400"
        >
          Templates
        </button>
        <button
          onClick={() => setScreen('history')}
          className="flex-shrink-0 px-4 py-2 rounded-lg font-semibold transition text-base bg-neutral-800 hover:bg-neutral-700 text-neutral-400"
        >
          History
        </button>
        <button
          onClick={() => setScreen('analytics')}
          className="flex-shrink-0 px-4 py-2 rounded-lg font-semibold transition text-base bg-neutral-800 hover:bg-neutral-700 text-neutral-400"
        >
          Analytics
        </button>
        <button
          onClick={() => setScreen('body-stats')}
          className="flex-shrink-0 px-4 py-2 rounded-lg font-semibold transition text-base bg-neutral-800 hover:bg-neutral-700 text-neutral-400"
        >
          Stats
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {/* Recent Workouts Section */}
        {workouts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Recent Workouts</h2>
            <div className="space-y-3">
              {workouts
                .slice()
                .reverse()
                .slice(0, 5)
                .map(workout => (
                  <div key={workout.id} className="bg-neutral-900 border border-neutral-800 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-neutral-400" />
                        <p className="text-base font-semibold">{new Date(workout.date).toLocaleDateString()}</p>
                      </div>
                      <p className="text-sm text-neutral-400">{workout.exercises.length} exercises</p>
                    </div>
                    <div className="mb-3 space-y-1">
                      {workout.exercises.slice(0, 3).map((ex, idx) => (
                        <p key={idx} className="text-sm text-neutral-400">
                          • {ex.name} - {ex.sets.length} sets
                        </p>
                      ))}
                      {workout.exercises.length > 3 && (
                        <p className="text-sm text-neutral-500">+ {workout.exercises.length - 3} more</p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setCurrentWorkout(workout);
                          setScreen('workout');
                        }}
                        className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded font-semibold transition text-sm"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleDeleteClick(workout.id)}
                        className="flex-1 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded font-semibold transition text-sm flex items-center justify-center gap-1"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Quick Start Section */}
        {templates.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Quick Start</h2>
            <div className="space-y-3">
              {templates.slice(0, 3).map(template => (
                <div key={template.id} className="bg-neutral-900 border border-neutral-800 rounded-lg p-4">
                  <h3 className="font-bold text-base mb-2">{template.name}</h3>
                  <p className="text-sm text-neutral-400 mb-3">{template.exercises.length} exercises</p>
                  <button
                    onClick={() => {
                      loadTemplate(template);
                      setScreen('workout');
                    }}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded font-semibold transition text-base flex items-center justify-center gap-2"
                  >
                    <Play className="w-4 h-4" />
                    Start
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {workouts.length === 0 && (
          <div className="text-center text-neutral-500 mt-12">
            <p className="text-lg font-semibold mb-4">No workouts yet</p>
            <p className="text-base mb-6">Start your first workout or pick a template</p>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="sticky bottom-0 bg-neutral-950 border-t border-neutral-800 p-4 space-y-3">
        <button
          onClick={handleNewWorkout}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition text-lg"
        >
          <Plus className="w-5 h-5" />
          New Workout
        </button>
      </div>

      {/* Delete Workout Confirmation */}
      {showDeleteConfirm && workoutToDelete !== undefined && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-neutral-900 rounded-3xl p-6 w-full max-w-sm border border-neutral-800">
            {/* Dialog Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="text-red-400">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold">Delete Workout?</h3>
            </div>

            {/* Dialog Message */}
            <p className="text-neutral-300 mb-6 text-base">
              This workout will be permanently deleted. This action cannot be undone.
            </p>

            {/* Dialog Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setWorkoutToDelete(undefined);
                }}
                className="flex-1 bg-neutral-700 hover:bg-neutral-600 text-white px-4 py-3 rounded font-semibold transition text-base"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded font-semibold transition text-base"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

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