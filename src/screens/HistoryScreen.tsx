import { Trash2 } from 'lucide-react';
import type { Workout, ScreenType } from '../types';

interface HistoryScreenProps {
  workouts: Workout[];
  setScreen: (screen: ScreenType) => void;
  deleteWorkout: (id: number | undefined) => void;
}

export default function HistoryScreen({ workouts, setScreen, deleteWorkout }: HistoryScreenProps) {
  return (
    <div className="bg-neutral-950 min-h-screen text-white flex flex-col">
      <div className="pt-6 pb-6 px-4 border-b border-neutral-800 flex items-center justify-between">
        <div>
          <h1 className="text-5xl font-bold mb-2">History</h1>
          <p className="text-neutral-500 text-lg">Past workouts</p>
        </div>
        <button
          onClick={() => setScreen('home')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-5 rounded-full font-bold shadow-lg"
        >
          Back
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {workouts.length === 0 ? (
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6 text-center">
            <p className="text-neutral-400">No workout history yet. Start one to track your progress.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {workouts.map(workout => (
              <div key={workout.id} className="bg-neutral-900 border border-neutral-800 rounded-lg p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-lg font-semibold">{new Date(workout.date).toLocaleDateString()}</p>
                    <p className="text-sm text-neutral-500 mt-1">{workout.exercises.length} exercises</p>
                  </div>
                  <button onClick={() => deleteWorkout(workout.id)} className="text-neutral-600 hover:text-red-400 transition">
                    <Trash2 className="w-6 h-6" />
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-4">
                  {workout.exercises.slice(0, 4).map(ex => (
                    <div key={ex.id} className="bg-neutral-950 border border-neutral-800 rounded-lg p-3">
                      <p className="text-sm font-semibold">{ex.name}</p>
                      <p className="text-xs text-neutral-400 mt-1">{ex.sets.length} sets</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-neutral-950 border-t border-neutral-800 px-4 py-3 grid grid-cols-5 gap-2">
        <button onClick={() => setScreen('home')} className="bg-neutral-900 hover:bg-neutral-800 text-neutral-300 py-3 rounded-lg text-sm font-bold transition">Workout</button>
        <button onClick={() => setScreen('templates')} className="bg-neutral-900 hover:bg-neutral-800 text-neutral-300 py-3 rounded-lg text-sm font-bold transition">Templates</button>
        <button onClick={() => setScreen('history')} className="bg-indigo-600 text-white py-3 rounded-lg text-sm font-bold">History</button>
        <button onClick={() => setScreen('analytics')} className="bg-neutral-900 hover:bg-neutral-800 text-neutral-300 py-3 rounded-lg text-sm font-bold transition">Analytics</button>
        <button onClick={() => setScreen('settings')} className="bg-neutral-900 hover:bg-neutral-800 text-neutral-300 py-3 rounded-lg text-sm font-bold transition">More</button>
      </div>
    </div>
  );
}
