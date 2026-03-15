import { useState } from 'react';
import { X } from 'lucide-react';

interface OneRMCalculatorProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function OneRMCalculator({ isOpen, onClose }: OneRMCalculatorProps) {
  const [weight, setWeight] = useState<string>('');
  const [reps, setReps] = useState<string>('');
  const [oneRM, setOneRM] = useState<number | null>(null);

  const calculate = () => {
    if (weight && reps) {
      const w = parseFloat(weight);
      const r = parseInt(reps);
      const estimated = w * (36 / (37 - r));
      setOneRM(Math.round(estimated * 10) / 10);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-neutral-900 rounded-3xl p-6 w-full max-w-sm border border-neutral-800">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold">1RM Calculator</h3>
          <button onClick={onClose} className="text-neutral-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-base text-neutral-400 mb-2 block font-semibold">Weight (kg)</label>
            <input
              type="number"
              value={weight}
              onChange={e => setWeight(e.target.value)}
              className="w-full bg-neutral-800 border border-neutral-700 rounded px-4 py-3 text-base text-white"
            />
          </div>
          <div>
            <label className="text-base text-neutral-400 mb-2 block font-semibold">Reps</label>
            <input
              type="number"
              value={reps}
              onChange={e => setReps(e.target.value)}
              className="w-full bg-neutral-800 border border-neutral-700 rounded px-4 py-3 text-base text-white"
            />
          </div>
          <button
            onClick={calculate}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition text-base"
          >
            Calculate
          </button>
          {oneRM && (
            <div className="bg-neutral-800 rounded-lg p-4 text-center border border-indigo-500/30">
              <p className="text-neutral-400 text-base mb-2 font-semibold">Estimated 1RM</p>
              <p className="text-4xl font-bold text-indigo-400">{oneRM}kg</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
