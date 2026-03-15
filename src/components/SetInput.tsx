import { useState } from 'react';

interface SetInputProps {
  onAdd: (weight: number, reps: number, notes: string) => void;
  suggestedWeight?: number;
  suggestedReps?: number;
}

export default function SetInput({ onAdd, suggestedWeight, suggestedReps }: SetInputProps) {
  const [weight, setWeight] = useState<string>(suggestedWeight ? suggestedWeight.toString() : '');
  const [reps, setReps] = useState<string>(suggestedReps ? suggestedReps.toString() : '');
  const [notes, setNotes] = useState<string>('');
  const [open, setOpen] = useState<boolean>(false);
  const [errors, setErrors] = useState<{ weight?: string; reps?: string }>({});

  // ==================== VALIDATION ====================
  const validateForm = (): boolean => {
    const newErrors: { weight?: string; reps?: string } = {};

    // Valida weight
    const weightNum = parseFloat(weight);
    if (!weight || isNaN(weightNum)) {
      newErrors.weight = 'Weight is required';
    } else if (weightNum <= 0) {
      newErrors.weight = 'Weight must be greater than 0';
    } else if (weightNum > 500) {
      newErrors.weight = 'Weight max 500kg';
    }

    // Valida reps
    const repsNum = parseInt(reps);
    if (!reps || isNaN(repsNum)) {
      newErrors.reps = 'Reps is required';
    } else if (repsNum <= 0) {
      newErrors.reps = 'Reps must be at least 1';
    } else if (repsNum > 100) {
      newErrors.reps = 'Reps max 100';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAdd = () => {
    if (validateForm()) {
      onAdd(parseFloat(weight), parseInt(reps), notes);
      setWeight('');
      setReps('');
      setNotes('');
      setErrors({});
      setOpen(false);
    }
  };

  // ==================== CLOSED STATE ====================
  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="w-full border-2 border-dashed border-neutral-700 hover:border-indigo-500 rounded-lg px-4 py-4 text-base text-neutral-400 hover:text-indigo-400 transition font-semibold"
      >
        + Add Set {suggestedWeight && `(Last: ${suggestedWeight}kg × ${suggestedReps})`}
      </button>
    );
  }

  // ==================== OPEN STATE ====================
  return (
    <div className="space-y-3 bg-neutral-800/30 rounded-lg px-4 py-4 border border-neutral-700">
      {/* Weight and Reps Row */}
      <div className="flex gap-3">
        {/* Weight Input */}
        <div className="flex-1">
          <input
            type="number"
            step="0.1"
            placeholder="Weight (kg)"
            value={weight}
            onChange={e => {
              setWeight(e.target.value);
              if (errors.weight) setErrors(prev => ({ ...prev, weight: undefined }));
            }}
            className={`w-full bg-neutral-800 border rounded px-4 py-3 text-base text-white placeholder-neutral-500 transition ${
              errors.weight ? 'border-red-600 focus:border-red-500' : 'border-neutral-700 focus:border-indigo-500'
            }`}
            autoFocus
          />
          {errors.weight && <p className="text-red-400 text-xs mt-1">{errors.weight}</p>}
        </div>

        {/* Reps Input */}
        <div className="w-24">
          <input
            type="number"
            placeholder="Reps"
            value={reps}
            onChange={e => {
              setReps(e.target.value);
              if (errors.reps) setErrors(prev => ({ ...prev, reps: undefined }));
            }}
            className={`w-full bg-neutral-800 border rounded px-4 py-3 text-base text-white placeholder-neutral-500 transition ${
              errors.reps ? 'border-red-600 focus:border-red-500' : 'border-neutral-700 focus:border-indigo-500'
            }`}
          />
          {errors.reps && <p className="text-red-400 text-xs mt-1">{errors.reps}</p>}
        </div>
      </div>

      {/* Notes Input */}
      <input
        type="text"
        placeholder="Notes (optional)"
        value={notes}
        onChange={e => setNotes(e.target.value)}
        className="w-full bg-neutral-800 border border-neutral-700 rounded px-4 py-3 text-base text-white placeholder-neutral-500 transition focus:border-indigo-500"
      />

      {/* Action Buttons */}
      <div className="flex gap-3 pt-2">
        <button
          onClick={handleAdd}
          disabled={!weight || !reps || Object.keys(errors).length > 0}
          className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:bg-neutral-700 disabled:text-neutral-500 disabled:cursor-not-allowed text-white px-4 py-3 rounded font-semibold transition text-base"
        >
          Save
        </button>
        <button
          onClick={() => {
            setOpen(false);
            setErrors({});
          }}
          className="flex-1 bg-neutral-700 hover:bg-neutral-600 text-white px-4 py-3 rounded font-semibold transition text-base"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}