import { Weight, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { BodyStats, ScreenType } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface BodyStatsScreenProps {
  bodyStats: BodyStats[];
  setScreen: (screen: ScreenType) => void;
  saveBodyStats: (stats: BodyStats[]) => void;
}

export default function BodyStatsScreen({ bodyStats, setScreen, saveBodyStats }: BodyStatsScreenProps) {
  const [newWeight, setNewWeight] = useState<string>('');
  const [newChest, setNewChest] = useState<string>('');
  const [newArms, setNewArms] = useState<string>('');
  const [newWaist, setNewWaist] = useState<string>('');
  const [newLegs, setNewLegs] = useState<string>('');
  const [errors, setErrors] = useState<{
    weight?: string;
    chest?: string;
    arms?: string;
    waist?: string;
    legs?: string;
  }>({});
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // ==================== TOAST ====================
  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // ==================== VALIDATION & SAVE ====================
  const handleAddStats = () => {
    // VALIDAZIONE
    const newErrors: {
      weight?: string;
      chest?: string;
      arms?: string;
      waist?: string;
      legs?: string;
    } = {};

    // Valida peso
    const weightNum = parseFloat(newWeight);
    if (!newWeight || isNaN(weightNum)) {
      newErrors.weight = 'Weight is required';
    } else if (weightNum <= 0) {
      newErrors.weight = 'Weight must be greater than 0';
    } else if (weightNum > 300) {
      newErrors.weight = 'Weight max 300kg';
    }

    // Valida chest (opzionale)
    if (newChest) {
      const chestNum = parseFloat(newChest);
      if (isNaN(chestNum) || chestNum <= 0) {
        newErrors.chest = 'Chest must be greater than 0';
      } else if (chestNum > 300) {
        newErrors.chest = 'Chest max 300cm';
      }
    }

    // Valida arms (opzionale)
    if (newArms) {
      const armsNum = parseFloat(newArms);
      if (isNaN(armsNum) || armsNum <= 0) {
        newErrors.arms = 'Arms must be greater than 0';
      } else if (armsNum > 100) {
        newErrors.arms = 'Arms max 100cm';
      }
    }

    // Valida waist (opzionale)
    if (newWaist) {
      const waistNum = parseFloat(newWaist);
      if (isNaN(waistNum) || waistNum <= 0) {
        newErrors.waist = 'Waist must be greater than 0';
      } else if (waistNum > 200) {
        newErrors.waist = 'Waist max 200cm';
      }
    }

    // Valida legs (opzionale)
    if (newLegs) {
      const legsNum = parseFloat(newLegs);
      if (isNaN(legsNum) || legsNum <= 0) {
        newErrors.legs = 'Legs must be greater than 0';
      } else if (legsNum > 150) {
        newErrors.legs = 'Legs max 150cm';
      }
    }

    // Se ci sono errori, mostrali
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      showToast('Please fix errors', 'error');
      return;
    }

    // Se tutto OK, salva
    if (newWeight) {
      const stat: BodyStats = {
        date: new Date().toISOString(),
        weight: parseFloat(newWeight),
        chest: newChest ? parseFloat(newChest) : undefined,
        arms: newArms ? parseFloat(newArms) : undefined,
        waist: newWaist ? parseFloat(newWaist) : undefined,
        legs: newLegs ? parseFloat(newLegs) : undefined,
      };
      saveBodyStats([...bodyStats, stat]);
      setNewWeight('');
      setNewChest('');
      setNewArms('');
      setNewWaist('');
      setNewLegs('');
      setErrors({});
      showToast('Stats saved! 📊', 'success');
    }
  };

  // ==================== CHART ====================
  const weightData = useMemo(
    () => bodyStats.map(s => ({ date: new Date(s.date).toLocaleDateString(), weight: s.weight })),
    [bodyStats]
  );

  // ==================== RENDER ====================
  return (
    <div className="bg-neutral-950 min-h-screen text-white flex flex-col">
      {/* Header */}
      <div className="sticky top-0 bg-neutral-950 border-b border-neutral-800 px-4 py-4 flex items-center justify-between z-40">
        <h2 className="text-2xl font-bold">Body Stats</h2>
        <button onClick={() => setScreen('settings')} className="text-neutral-400 hover:text-white transition">
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        {/* Form Section */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-5 space-y-4">
          <h3 className="text-lg font-bold">Log Stats</h3>

          {/* Weight Input */}
          <div>
            <input
              type="number"
              step="0.1"
              placeholder="Weight (kg)"
              value={newWeight}
              onChange={e => {
                setNewWeight(e.target.value);
                if (errors.weight) setErrors(prev => ({ ...prev, weight: undefined }));
              }}
              className={`w-full bg-neutral-800 border rounded px-4 py-3 text-base text-white placeholder-neutral-500 font-semibold transition ${
                errors.weight ? 'border-red-600 focus:border-red-500' : 'border-neutral-700 focus:border-indigo-500'
              }`}
            />
            {errors.weight && <p className="text-red-400 text-xs mt-2">{errors.weight}</p>}
          </div>

          {/* Chest Input */}
          <div>
            <input
              type="number"
              step="0.1"
              placeholder="Chest (cm)"
              value={newChest}
              onChange={e => {
                setNewChest(e.target.value);
                if (errors.chest) setErrors(prev => ({ ...prev, chest: undefined }));
              }}
              className={`w-full bg-neutral-800 border rounded px-4 py-3 text-base text-white placeholder-neutral-500 font-semibold transition ${
                errors.chest ? 'border-red-600 focus:border-red-500' : 'border-neutral-700 focus:border-indigo-500'
              }`}
            />
            {errors.chest && <p className="text-red-400 text-xs mt-2">{errors.chest}</p>}
          </div>

          {/* Arms Input */}
          <div>
            <input
              type="number"
              step="0.1"
              placeholder="Arms (cm)"
              value={newArms}
              onChange={e => {
                setNewArms(e.target.value);
                if (errors.arms) setErrors(prev => ({ ...prev, arms: undefined }));
              }}
              className={`w-full bg-neutral-800 border rounded px-4 py-3 text-base text-white placeholder-neutral-500 font-semibold transition ${
                errors.arms ? 'border-red-600 focus:border-red-500' : 'border-neutral-700 focus:border-indigo-500'
              }`}
            />
            {errors.arms && <p className="text-red-400 text-xs mt-2">{errors.arms}</p>}
          </div>

          {/* Waist Input */}
          <div>
            <input
              type="number"
              step="0.1"
              placeholder="Waist (cm)"
              value={newWaist}
              onChange={e => {
                setNewWaist(e.target.value);
                if (errors.waist) setErrors(prev => ({ ...prev, waist: undefined }));
              }}
              className={`w-full bg-neutral-800 border rounded px-4 py-3 text-base text-white placeholder-neutral-500 font-semibold transition ${
                errors.waist ? 'border-red-600 focus:border-red-500' : 'border-neutral-700 focus:border-indigo-500'
              }`}
            />
            {errors.waist && <p className="text-red-400 text-xs mt-2">{errors.waist}</p>}
          </div>

          {/* Legs Input */}
          <div>
            <input
              type="number"
              step="0.1"
              placeholder="Legs (cm)"
              value={newLegs}
              onChange={e => {
                setNewLegs(e.target.value);
                if (errors.legs) setErrors(prev => ({ ...prev, legs: undefined }));
              }}
              className={`w-full bg-neutral-800 border rounded px-4 py-3 text-base text-white placeholder-neutral-500 font-semibold transition ${
                errors.legs ? 'border-red-600 focus:border-red-500' : 'border-neutral-700 focus:border-indigo-500'
              }`}
            />
            {errors.legs && <p className="text-red-400 text-xs mt-2">{errors.legs}</p>}
          </div>

          {/* Save Button */}
          <button
            onClick={handleAddStats}
            disabled={!newWeight || Object.keys(errors).length > 0}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-neutral-700 disabled:text-neutral-500 disabled:cursor-not-allowed text-white py-3 rounded-lg font-bold transition text-base"
          >
            Save Stats
          </button>
        </div>

        {/* Stats Display */}
        {bodyStats.length > 0 && (
          <>
            {/* Latest Stats */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-5 mb-4">
              <h3 className="text-lg font-bold text-white mb-4">Latest Stats</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-neutral-800/50 rounded p-3">
                  <p className="text-sm text-neutral-400 font-semibold">Weight</p>
                  <p className="text-2xl font-bold text-indigo-400 mt-1">{bodyStats[bodyStats.length - 1].weight}kg</p>
                </div>
                {bodyStats[bodyStats.length - 1].chest && (
                  <div className="bg-neutral-800/50 rounded p-3">
                    <p className="text-sm text-neutral-400 font-semibold">Chest</p>
                    <p className="text-2xl font-bold text-green-400 mt-1">{bodyStats[bodyStats.length - 1].chest}cm</p>
                  </div>
                )}
                {bodyStats[bodyStats.length - 1].arms && (
                  <div className="bg-neutral-800/50 rounded p-3">
                    <p className="text-sm text-neutral-400 font-semibold">Arms</p>
                    <p className="text-2xl font-bold text-purple-400 mt-1">{bodyStats[bodyStats.length - 1].arms}cm</p>
                  </div>
                )}
                {bodyStats[bodyStats.length - 1].waist && (
                  <div className="bg-neutral-800/50 rounded p-3">
                    <p className="text-sm text-neutral-400 font-semibold">Waist</p>
                    <p className="text-2xl font-bold text-yellow-400 mt-1">{bodyStats[bodyStats.length - 1].waist}cm</p>
                  </div>
                )}
                {bodyStats[bodyStats.length - 1].legs && (
                  <div className="bg-neutral-800/50 rounded p-3">
                    <p className="text-sm text-neutral-400 font-semibold">Legs</p>
                    <p className="text-2xl font-bold text-cyan-400 mt-1">{bodyStats[bodyStats.length - 1].legs}cm</p>
                  </div>
                )}
              </div>
            </div>

            {/* Weight Chart */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-5">
              <div className="flex items-center gap-2 mb-4">
                <Weight className="w-5 h-5 text-indigo-400" />
                <h3 className="text-lg font-bold text-white">Weight Progress</h3>
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={weightData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="date" stroke="#6b7280" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                  <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px' }} />
                  <Line type="monotone" dataKey="weight" stroke="#6366f1" strokeWidth={2} dot={{ fill: '#6366f1', r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </>
        )}
      </div>

      <div className="h-16" />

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