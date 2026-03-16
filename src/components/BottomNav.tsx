import { Plus } from 'lucide-react';
import type { ScreenType } from '../types';
import { FAB } from './FAB';

interface BottomNavProps {
  currentScreen: ScreenType;
  setScreen: (screen: ScreenType) => void;
  onNewWorkout: () => void;
}

export function BottomNav({
  currentScreen,
  setScreen,
  onNewWorkout,
}: BottomNavProps) {
  const navItems: { screen: ScreenType; label: string; icon: string }[] = [
    { screen: 'home', label: 'Workouts', icon: '🏋️' },
    { screen: 'templates', label: 'Templates', icon: '📋' },
    { screen: 'analytics', label: 'Analytics', icon: '📊' },
    { screen: 'body-stats', label: 'Stats', icon: '📈' },
    { screen: 'settings', label: 'Settings', icon: '⚙️' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40">
      {/* Glass Nav Bar */}
      <div className="bg-background/80 backdrop-blur-xl border-t border-white/10 px-5 pb-6 pt-4">
        <div className="max-w-md mx-auto flex items-center justify-around gap-2">
          {navItems.map(item => (
            <button
              key={item.screen}
              onClick={() => setScreen(item.screen)}
              className={`
                flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all
                ${
                  currentScreen === item.screen
                    ? 'bg-primary/20 text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }
              `}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* FAB Centrale (posizionato sopra la nav) */}
      <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50">
        <FAB
          icon={<Plus className="w-6 h-6" />}
          onClick={onNewWorkout}
          label="New Workout"
          variant="primary"
        />
      </div>

      {/* Spacer per bottom nav */}
      <div className="h-24" />
    </div>
  );
}
