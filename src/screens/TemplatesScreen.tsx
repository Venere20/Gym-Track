import { useState } from 'react';
import { Plus, Play } from 'lucide-react';
import type { ScreenType, WorkoutTemplate } from '../types';

interface TemplatesScreenProps {
  templates: WorkoutTemplate[];
  setScreen: (screen: ScreenType) => void;
  createTemplate: () => void;
  deleteTemplate: (templateId: string) => void;
  loadTemplate: (template: WorkoutTemplate) => void;
}

export default function TemplatesScreen({
  templates,
  setScreen,
  createTemplate,
  deleteTemplate,
  loadTemplate,
}: TemplatesScreenProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [templateToDelete, setTemplateToDelete] = useState<string | null>(null);

  // ==================== HANDLERS ====================
  const handleDeleteClick = (templateId: string) => {
    setTemplateToDelete(templateId);
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = () => {
    if (templateToDelete) {
      deleteTemplate(templateToDelete);
      setShowDeleteConfirm(false);
      setTemplateToDelete(null);
    }
  };

  // ==================== RENDER ====================
  return (
    <div className="bg-neutral-950 min-h-screen text-white flex flex-col">
      {/* Header */}
      <div className="pt-6 pb-6 px-4 border-b border-neutral-800 flex items-center justify-between">
        <div>
          <h1 className="text-5xl font-bold mb-2">Templates</h1>
          <p className="text-neutral-500 text-lg">Saved workout routines</p>
        </div>
        <button
          onClick={() => setScreen('home')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-5 rounded-full font-bold shadow-lg"
        >
          Back
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {templates.length === 0 ? (
          <div className="text-center text-neutral-500 mt-12">
            <p className="text-lg font-semibold mb-4">No templates yet</p>
            <p className="text-base mb-6">Create a template from a completed workout to reuse it later</p>
            <button
              onClick={() => {
                createTemplate();
                setScreen('workout');
              }}
              className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-6 rounded-lg font-bold transition text-base"
            >
              Create First Template
            </button>
          </div>
        ) : (
          <>
            {templates.map(template => (
              <div key={template.id} className="bg-neutral-900 border border-neutral-800 rounded-lg p-5">
                <div className="mb-3">
                  <h3 className="text-lg font-bold">{template.name}</h3>
                  {template.description && <p className="text-sm text-neutral-400 mt-1">{template.description}</p>}
                  <p className="text-xs text-neutral-500 mt-2">{template.exercises.length} exercises</p>
                </div>

                <div className="space-y-2 mb-4">
                  {template.exercises.map((ex, idx) => (
                    <div key={idx} className="bg-neutral-800/50 rounded px-3 py-2 text-sm">
                      <p className="text-neutral-300">
                        {ex.name} <span className="text-neutral-500">- {ex.suggestedSets}×{ex.suggestedReps}</span>
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      loadTemplate(template);
                      setScreen('workout');
                    }}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded font-semibold transition text-base flex items-center justify-center gap-2"
                  >
                    <Play className="w-4 h-4" />
                    Start
                  </button>
                  <button
                    onClick={() => handleDeleteClick(template.id)}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded font-semibold transition text-base"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </>
        )}
      </div>

      {/* Add Template Button */}
      {templates.length > 0 && (
        <div className="sticky bottom-0 bg-neutral-950 border-t border-neutral-800 p-4">
          <button
            onClick={() => {
              createTemplate();
              setScreen('workout');
            }}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition text-lg"
          >
            <Plus className="w-5 h-5" />
            New Template
          </button>
        </div>
      )}

      {/* Delete Template Confirmation */}
      {showDeleteConfirm && templateToDelete && (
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
              <h3 className="text-xl font-bold">Delete Template?</h3>
            </div>

            {/* Dialog Message */}
            <p className="text-neutral-300 mb-6 text-base">
              This template will be permanently deleted. You cannot undo this action.
            </p>

            {/* Dialog Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setTemplateToDelete(null);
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
    </div>
  );
}