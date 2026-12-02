import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Button } from './Button';

const PHASES = [
  { label: 'Breathe in gently', seconds: 4 },
  { label: 'Hold softly', seconds: 4 },
  { label: 'Breathe out slowly', seconds: 4 },
];

export const BreathingGuide: React.FC = () => {
  const [running, setRunning] = useState(true);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(4);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setPhaseIndex((idx) => (idx + 1) % PHASES.length);
          return 4;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [running]);

  const currentPhase = PHASES[phaseIndex];

  return (
    <div className="rounded-2xl border border-teal-200/80 bg-teal-50/70 p-5 text-center dark:border-teal-800/70 dark:bg-teal-950/35">
      <div className="relative mx-auto flex h-36 w-36 items-center justify-center">
        <div
          aria-hidden="true"
          className={`absolute inset-2 rounded-full bg-teal-600/20 dark:bg-teal-400/20 ${
            running ? 'animate-sahyog-breathe' : ''
          }`}
        />
        <div
          aria-hidden="true"
          className={`absolute inset-6 rounded-full bg-teal-600/30 dark:bg-teal-400/25 ${
            running ? 'animate-sahyog-breathe' : ''
          }`}
        />
        <div className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-white text-teal-900 shadow-xs dark:bg-[#132528] dark:text-teal-100">
          <span className="text-2xl font-semibold tabular-nums" aria-live="polite">
            {secondsLeft}
          </span>
          <span className="text-[11px] text-teal-700 dark:text-teal-300">seconds</span>
        </div>
      </div>

      <p className="mt-3 text-base font-semibold text-teal-950 dark:text-teal-100" aria-live="polite">
        {running ? currentPhase.label : 'Paused — resume when ready'}
      </p>
      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
        4 seconds in · 4 seconds hold · 4 seconds out
      </p>

      <div className="mt-4 flex justify-center">
        <Button variant="outline" onClick={() => setRunning((r) => !r)}>
          {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {running ? 'Pause breathing guide' : 'Resume breathing guide'}
        </Button>
      </div>
    </div>
  );
};
