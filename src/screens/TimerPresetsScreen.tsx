import { Plus, Trash2 } from 'lucide-react';
import type { ScreenType, TimerPreset } from '../types';

interface TimerPresetsScreenProps {
  timerPresets: TimerPreset[];
  setScreen: (screen: ScreenType) => void;
  setTimerDuration: (duration: number) => void;
  deleteTimerPreset: (id: string) => void;
  addTimerPreset: () => void;
  showAddTimer: boolean;
  setShowAddTimer: (open: boolean) => void;
  newTimerName: string;
  setNewTimerName: (value: string) => void;
  newTimerDuration: string;
  setNewTimerDuration: (value: string) => void;
}

export default function TimerPresetsScreen({
  timerPresets,
  setScreen,
  setTimerDuration,
  deleteTimerPreset,
  addTimerPreset,
  showAddTimer,
  setShowAddTimer,
  newTimerName,
  setNewTimerName,
  newTimerDuration,
  setNewTimerDuration,
}: TimerPresetsScreenProps) {
  return (
    <div className="bg-neutral-950 min-h-screen text-white flex flex-col">
      <div className="sticky top-0 bg-neutral-950 border-b border-neutral-800 px-4 py-4 flex items-center justify-between z-40">
        <h2 className="text-2xl font-bold">Timer Presets</h2>
        <button onClick={() => setScreen('settings')} className="text-neutral-400 hover:text-white transition">
          <Trash2 className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {timerPresets.map(preset => (
          <div key={preset.id} className="bg-neutral-900 border border-neutral-800 rounded-lg p-4 flex items-center justify-between">
            <div>
              <p className="font-semibold text-lg">{preset.name}</p>
              <p className="text-base text-neutral-400 mt-1">{preset.duration} seconds</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setTimerDuration(preset.duration);
                  setScreen('settings');
                }}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded text-sm font-semibold transition"
              >
                Use
              </button>
              <button onClick={() => deleteTimerPreset(preset.id)} className="text-neutral-600 hover:text-red-400 transition">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}

        {showAddTimer && (
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-4 space-y-3">
            <input
              type="text"
              placeholder="Timer name (e.g., Warm up)"
              value={newTimerName}
              onChange={e => setNewTimerName(e.target.value)}
              className="w-full bg-neutral-800 border border-neutral-700 rounded px-4 py-3 text-base text-white placeholder-neutral-500 font-semibold"
            />
            <input
              type="number"
              placeholder="Duration (seconds)"
              value={newTimerDuration}
              onChange={e => setNewTimerDuration(e.target.value)}
              className="w-full bg-neutral-800 border border-neutral-700 rounded px-4 py-3 text-base text-white placeholder-neutral-500 font-semibold"
            />
            <div className="flex gap-3">
              <button
                onClick={() => addTimerPreset()}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded font-semibold transition text-base"
              >
                Save
              </button>
              <button
                onClick={() => setShowAddTimer(false)}
                className="flex-1 bg-neutral-700 hover:bg-neutral-600 text-white px-4 py-3 rounded font-semibold transition text-base"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {!showAddTimer && (
          <button
            onClick={() => setShowAddTimer(true)}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition text-lg"
          >
            <Plus className="w-5 h-5" />
            Add Timer Preset
          </button>
        )}
      </div>

      <div className="h-16" />
    </div>
  );
}
