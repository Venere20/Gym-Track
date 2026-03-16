import { Trash2, Plus } from 'lucide-react';
import type { WorkoutTemplate, ScreenType } from '../types';
import { GlassCard } from '../components/GlassCard';

interface TemplatesScreenProps {
  templates: WorkoutTemplate[];
  setScreen: (screen: ScreenType) => void;
  createTemplate: () => void;
  deleteTemplate: (id: string) => void;
  loadTemplate: (template: WorkoutTemplate) => void;
}

export default function TemplatesScreen({
  templates,
  setScreen,
  createTemplate,
  deleteTemplate,
  loadTemplate,
}: TemplatesScreenProps) {
  return (
    <div className="min-h-screen bg-background text-foreground pb-32">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-gradient-to-b from-background via-background to-transparent pt-12 pb-6 px-5">
        <div className="max-w-md mx-auto">
          <h1 className="text-h2 font-semibold mb-1">Template Salvati</h1>
          <p className="text-small text-muted-foreground">
            {templates.length} template disponibili
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-md mx-auto px-5 space-y-4">
        {/* Create Template Button */}
        <button
          onClick={createTemplate}
          className="w-full bg-primary hover:bg-primary-soft text-background font-semibold py-3 rounded-xl transition active:scale-95 flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Crea Template da Workout
        </button>

        {/* Templates List */}
        {templates.length > 0 ? (
          <div className="space-y-3">
            {templates.map(template => (
              <GlassCard
                key={template.id}
                interactive
                onClick={() => {
                  loadTemplate(template);
                  setScreen('workout');
                }}
                className="flex items-center justify-between group"
              >
                <div className="flex-1">
                  <h3 className="text-body font-semibold text-foreground">
                    {template.name}
                  </h3>
                  <p className="text-small text-muted-foreground mt-1">
                    {template.exercises.length} esercizi
                  </p>
                  {template.exercises.length > 0 && (
                    <p className="text-caption text-muted-foreground mt-2">
                      {template.exercises
                        .slice(0, 3)
                        .map(ex => ex.name)
                        .join(' • ')}
                    </p>
                  )}
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (
                      window.confirm(
                        `Elimina template "${template.name}"?`
                      )
                    ) {
                      deleteTemplate(template.id);
                    }
                  }}
                  className="ml-4 p-2 text-danger hover:bg-danger/10 rounded-lg transition opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </GlassCard>
            ))}
          </div>
        ) : (
          <div className="text-center space-y-4 py-12">
            <p className="text-h3 font-semibold text-muted-foreground">
              Nessun template
            </p>
            <p className="text-body text-muted-foreground">
              Completa un workout e salvalo come template!
            </p>
            <button
              onClick={createTemplate}
              className="mx-auto mt-4 bg-primary hover:bg-primary-soft text-background font-semibold py-2 px-6 rounded-xl transition active:scale-95"
            >
              Crea Primo Template
            </button>
          </div>
        )}
      </div>
    </div>
  );
}