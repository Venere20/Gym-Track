import { BarChart2, Calculator } from 'lucide-react';
import { BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import type { Workout, ScreenType } from '../types';
import OneRMCalculator from '../components/OneRMCalculator';

interface AnalyticsScreenProps {
  workouts: Workout[];
  setScreen: (screen: ScreenType) => void;
  calcOpen: boolean;
  setCalcOpen: (open: boolean) => void;
}

function getWeeklyCounts(workouts: Workout[]) {
  const counts = new Array(7).fill(0);
  const today = new Date();

  workouts.forEach(w => {
    const date = new Date(w.date);
    const diff = Math.floor((today.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    if (diff >= 0 && diff < 7) counts[6 - diff] += 1;
  });

  return counts;
}

export default function AnalyticsScreen({ workouts, setScreen, calcOpen, setCalcOpen }: AnalyticsScreenProps) {
  const weeklyCounts = getWeeklyCounts(workouts);

  // History is stored in localStorage, but this component can compute it on demand.
  const history: Record<string, { weight: number; reps: number; date: string }[]> = JSON.parse(
    window.localStorage.getItem('workoutHistory') || '{}'
  );
  const exercises = Object.keys(history);

  const topExercises = exercises
    .map(name => ({ name, pr: Math.max(...history[name].map(d => d.weight)) }))
    .sort((a, b) => b.pr - a.pr)
    .slice(0, 5);

  const totalVolume = exercises.reduce((sum, name) => sum + history[name].reduce((s, d) => s + d.weight * d.reps, 0), 0);

  return (
    <div className="bg-neutral-950 min-h-screen text-white flex flex-col">
      <div className="pt-6 pb-6 px-4 border-b border-neutral-800 flex items-center justify-between">
        <div>
          <h1 className="text-5xl font-bold mb-2">Analytics</h1>
          <p className="text-neutral-500 text-lg">Weekly workout trends</p>
        </div>
        <button
          onClick={() => setScreen('home')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-5 rounded-full font-bold shadow-lg"
        >
          Back
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <BarChart2 className="w-6 h-6 text-indigo-400" />
            <h2 className="text-xl font-semibold">Workouts last 7 days</h2>
          </div>
          <div className="grid grid-cols-7 gap-2 text-center mt-4">
            {weeklyCounts.map((count, index) => (
              <div key={index} className="bg-neutral-950 border border-neutral-800 rounded-lg p-3">
                <p className="text-xl font-bold text-indigo-300">{count}</p>
                <p className="text-xs text-neutral-400">Day {index + 1}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-5 text-center">
            <p className="text-neutral-400 text-base mb-2 font-semibold">Total Volume</p>
            <p className="text-3xl font-bold text-indigo-400">{Math.round(totalVolume)}</p>
            <p className="text-sm text-neutral-500 mt-2">kg</p>
          </div>
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-5 text-center">
            <p className="text-neutral-400 text-base mb-2 font-semibold">Exercises</p>
            <p className="text-3xl font-bold text-green-400">{exercises.length}</p>
          </div>
        </div>

        {topExercises.length > 0 && (
          <div>
            <h3 className="text-lg font-bold text-neutral-300 mb-4 uppercase">Top Lifts</h3>
            <div style={{ width: '100%', height: 300 }}>
              <BarChart data={topExercises}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="#6b7280" style={{ fontSize: '12px' }} />
                <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px' }} />
                <Bar dataKey="pr" fill="#6366f1" />
              </BarChart>
            </div>
          </div>
        )}

        <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-5">
          <h3 className="text-lg font-bold text-white mb-3">Workout Frequency</h3>
          <p className="text-3xl font-bold text-purple-400">{workouts.length}</p>
          <p className="text-base text-neutral-500 mt-2 font-semibold">Total Workouts</p>
        </div>

        <button
          onClick={() => setCalcOpen(true)}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition text-lg"
        >
          <Calculator className="w-5 h-5" />
          1RM Calculator
        </button>
      </div>

      <div className="h-16" />

      <OneRMCalculator isOpen={calcOpen} onClose={() => setCalcOpen(false)} />
    </div>
  );
}
