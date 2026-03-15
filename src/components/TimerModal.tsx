import { useEffect, useState } from 'react';

interface TimerModalProps {
  isOpen: boolean;
  onClose: () => void;
  duration?: number;
}

export default function TimerModal({ isOpen, onClose, duration = 60 }: TimerModalProps) {
  const [timeLeft, setTimeLeft] = useState<number>(duration);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      try {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        const osc = audioContext.createOscillator();
        osc.connect(audioContext.destination);
        osc.start();
        setTimeout(() => osc.stop(), 100);
      } catch (e) {
        console.log('Audio not available');
      }
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timeLeft, duration]);

  if (!isOpen) return null;

  const progress = ((duration - timeLeft) / duration) * 100;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-neutral-900 rounded-3xl p-8 w-full max-w-sm text-center border border-neutral-800">
        <div className="relative w-48 h-48 mx-auto mb-8">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="96" cy="96" r="90" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
            <circle
              cx="96"
              cy="96"
              r="90"
              fill="none"
              stroke="#6366f1"
              strokeWidth="4"
              strokeDasharray={`${(progress / 100) * 565} 565`}
              className="transition-all duration-300"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-6xl font-bold text-white">{timeLeft}</div>
            <div className="text-sm text-neutral-400 mt-2">sec</div>
          </div>
        </div>
        <div className="flex gap-3 justify-center mb-6">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded-lg font-semibold transition text-base"
          >
            {isRunning ? 'Pause' : 'Start'}
          </button>
          <button
            onClick={() => setTimeLeft(duration)}
            className="flex-1 bg-neutral-800 hover:bg-neutral-700 text-white px-4 py-3 rounded-lg font-semibold transition text-base"
          >
            Reset
          </button>
        </div>
        <button onClick={onClose} className="w-full text-neutral-400 hover:text-white py-3 text-base font-semibold">
          Close
        </button>
      </div>
    </div>
  );
}
