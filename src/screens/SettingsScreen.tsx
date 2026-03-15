import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import type { ScreenType } from '../types';

interface SettingsScreenProps {
  setScreen: (screen: ScreenType) => void;
  clearAllData: () => void;
  units: 'kg' | 'lbs';
  setUnits: (units: 'kg' | 'lbs') => void;
  timerDuration: number;
  setTimerDuration: (duration: number) => void;
}

export default function SettingsScreen({
  setScreen,
  clearAllData,
  units,
  setUnits,
  timerDuration,
  setTimerDuration,
}: SettingsScreenProps) {
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  // ==================== HANDLERS ====================
  const handleClearClick = () => {
    setShowClearConfirm(true);
  };

  const handleConfirmClear = () => {
    clearAllData();
    setShowClearConfirm(false);
  };

  // ==================== RENDER ====================
  return (
    <div className="bg-neutral-950 min-h-screen text-white flex flex-col">
      {/* Header */}
      <div className="pt-6 pb-6 px-4 border-b border-neutral-800 flex items-center justify-between">
        <div>
          <h1 className="text-5xl font-bold mb-2">Settings</h1>
          <p className="text-neutral-500 text-lg">App configuration</p>
        </div>
        <button
          onClick={() => setScreen('home')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-5 rounded-full font-bold shadow-lg"
        >
          Back
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        {/* Units Section */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-5">
          <h3 className="text-lg font-bold mb-4">Weight Units</h3>
          <div className="flex gap-3">
            <button
              onClick={() => setUnits('kg')}
              className={`flex-1 py-3 rounded-lg font-semibold transition text-base ${
                units === 'kg'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white'
              }`}
            >
              Kilograms (kg)
            </button>
            <button
              onClick={() => setUnits('lbs')}
              className={`flex-1 py-3 rounded-lg font-semibold transition text-base ${
                units === 'lbs'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white'
              }`}
            >
              Pounds (lbs)
            </button>
          </div>
        </div>

        {/* Default Timer Section */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-5">
          <h3 className="text-lg font-bold mb-4">Default Rest Timer</h3>
          <div className="space-y-3">
            <input
              type="number"
              min="10"
              max="600"
              value={timerDuration}
              onChange={e => setTimerDuration(parseInt(e.target.value))}
              className="w-full bg-neutral-800 border border-neutral-700 rounded px-4 py-3 text-base text-white placeholder-neutral-500 font-semibold"
            />
            <p className="text-neutral-400 text-sm">Current: {timerDuration} seconds</p>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-5">
          <h3 className="text-lg font-bold mb-4">Notifications</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-neutral-800/50 rounded">
              <div className="flex items-center gap-3">
                <Volume2 className="w-5 h-5 text-indigo-400" />
                <div>
                  <p className="font-semibold">Workout Alerts</p>
                  <p className="text-sm text-neutral-400">Notifications enabled</p>
                </div>
              </div>
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded font-semibold transition text-sm">
                On
              </button>
            </div>
            <div className="flex items-center justify-between p-3 bg-neutral-800/50 rounded">
              <div className="flex items-center gap-3">
                <VolumeX className="w-5 h-5 text-neutral-400" />
                <div>
                  <p className="font-semibold">Timer Sound</p>
                  <p className="text-sm text-neutral-400">Sound on timer complete</p>
                </div>
              </div>
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded font-semibold transition text-sm">
                On
              </button>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-5">
          <h3 className="text-lg font-bold mb-4">About</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <p className="text-neutral-400">App Name</p>
              <p className="font-semibold">Push Gym Tracker</p>
            </div>
            <div className="flex justify-between">
              <p className="text-neutral-400">Version</p>
              <p className="font-semibold">1.0.0</p>
            </div>
            <div className="flex justify-between">
              <p className="text-neutral-400">Developer</p>
              <p className="font-semibold">Your Name</p>
            </div>
          </div>
        </div>

        {/* Clear Data Section */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-5">
          <h3 className="text-lg font-bold mb-4 text-red-400">Danger Zone</h3>
          <button
            onClick={handleClearClick}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-bold transition text-base"
          >
            Clear All Data
          </button>
          <p className="text-neutral-400 text-sm mt-3">Delete all workouts, templates, and stats permanently.</p>
        </div>
      </div>

      {/* Clear All Data Confirmation Dialog */}
      {showClearConfirm && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-neutral-900 rounded-3xl p-6 w-full max-w-sm border border-neutral-800">
            {/* Dialog Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="text-red-400">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold">Delete Everything?</h3>
            </div>

            {/* Dialog Message */}
            <p className="text-neutral-300 mb-6 text-base">
              This will permanently delete all workouts, templates, body stats, and history. This cannot be undone!
            </p>

            {/* Dialog Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 bg-neutral-700 hover:bg-neutral-600 text-white px-4 py-3 rounded font-semibold transition text-base"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmClear}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded font-semibold transition text-base"
              >
                Delete All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}