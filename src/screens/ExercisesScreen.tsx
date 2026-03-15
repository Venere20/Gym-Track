import { ArrowLeft, Search } from 'lucide-react';
import type { Exercise, ScreenType } from '../types';

interface ExercisesScreenProps {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filterEquipment: string;
  setFilterEquipment: (value: string) => void;
  filteredExercises: Exercise[];
  equipmentOptions: string[];
  setScreen: (screen: ScreenType) => void;
  addExerciseToWorkout: (exercise: Exercise) => void;
}

export default function ExercisesScreen({
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  filterEquipment,
  setFilterEquipment,
  filteredExercises,
  equipmentOptions,
  setScreen,
  addExerciseToWorkout,
}: ExercisesScreenProps) {
  const categories = ['chest', 'back', 'legs', 'shoulders', 'arms', 'core'];

  return (
    <div className="bg-neutral-950 min-h-screen text-white flex flex-col">
      <div className="sticky top-0 bg-neutral-950 border-b border-neutral-800 px-4 py-4 flex items-center gap-3 z-40">
        <button onClick={() => setScreen('workout')} className="text-neutral-400 hover:text-white transition">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="text-2xl font-bold">Add Exercise</h2>
      </div>

      <div className="bg-neutral-950 border-b border-neutral-800 px-4 py-4 space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
          <input
            type="text"
            placeholder="Search exercises..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-neutral-800 border border-neutral-700 rounded-lg pl-12 pr-4 py-3 text-base text-white placeholder-neutral-500 font-semibold"
          />
        </div>

        <select
          value={filterEquipment}
          onChange={e => setFilterEquipment(e.target.value)}
          className="w-full bg-neutral-800 border border-neutral-700 rounded px-4 py-3 text-base text-white font-semibold"
        >
          <option value="all">All Equipment</option>
          {equipmentOptions.map(eq => (
            <option key={eq} value={eq}>
              {eq.charAt(0).toUpperCase() + eq.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-neutral-950 px-4 py-3 flex gap-2 overflow-x-auto border-b border-neutral-800">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition ${
              selectedCategory === cat ? 'bg-indigo-600 text-white' : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
            }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-6 pt-4 space-y-3">
        {filteredExercises.length === 0 ? (
          <div className="text-center text-neutral-500 text-lg mt-8 font-semibold">No exercises found</div>
        ) : (
          filteredExercises.map((exercise: Exercise) => (
            <button
              key={exercise.id}
              onClick={() => addExerciseToWorkout(exercise)}
              className="w-full text-left bg-neutral-900 border border-neutral-800 hover:border-indigo-500 hover:bg-neutral-800/50 rounded-lg p-5 transition group"
            >
              <p className="font-bold text-lg group-hover:text-indigo-400 transition">{exercise.name}</p>
              <p className="text-base text-neutral-500 mt-2">{exercise.equipment} • {exercise.difficulty}</p>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
