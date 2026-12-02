import React, { useEffect, useRef, useState } from 'react';
import { Volume2, Square, Play } from 'lucide-react';
import { Button } from './Button';
import { DemoDataBadge } from './DemoDataBadge';

interface OfflineAudioPlayerProps {
  title: string;
  durationLabel: string;
  transcript: string;
}

/**
 * 100% offline synthesized calming chime/tone player using browser Web Audio API.
 * Never loads any external audio file or CDN stream.
 */
export const OfflineAudioPlayer: React.FC<OfflineAudioPlayerProps> = ({
  title,
  durationLabel,
  transcript,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<number | null>(null);

  const stopAudio = () => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (audioCtxRef.current) {
      void audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setIsPlaying(false);
    setProgress(0);
  };

  useEffect(() => {
    return () => stopAudio();
  }, []);

  const startCalmTone = () => {
    try {
      const AudioContextCtor =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioContextCtor();
      audioCtxRef.current = ctx;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(261.63, ctx.currentTime + 2.5);
      osc.frequency.linearRampToValueAtTime(196, ctx.currentTime + 5.5);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.8);
      gain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 5.0);
      gain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 6.5);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 6.6);
    } catch {
      // Fallback gracefully if Web Audio is unavailable
    }

    setIsPlaying(true);
    setProgress(5);
    const start = Date.now();
    const totalMs = 6600;
    intervalRef.current = window.setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / totalMs) * 100));
      setProgress(pct);
      if (elapsed >= totalMs) {
        stopAudio();
      }
    }, 150);
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      startCalmTone();
    }
  };

  return (
    <div className="rounded-2xl border border-[#e4ded3] bg-[#faf7f0] p-4 dark:border-[#293b42] dark:bg-[#19262a]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
          <Volume2 className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
          <span>{title}</span>
        </div>
        <DemoDataBadge label="Audio placeholder — demo only" />
      </div>

      <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
        {durationLabel} · Plays a locally generated calm offline tone (no internet required).
      </p>

      <div className="mt-3 flex items-center gap-3">
        <Button variant="calm" onClick={togglePlay} aria-pressed={isPlaying}>
          {isPlaying ? <Square className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {isPlaying ? 'Stop demo tone' : 'Play offline demo tone'}
        </Button>

        <div className="flex-1 h-2 rounded-full bg-[#e4ded3] dark:bg-slate-700 overflow-hidden" aria-hidden="true">
          <div
            className="h-full bg-teal-700 dark:bg-teal-400 transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
        <span className="font-medium">Spoken summary preview: </span>
        {transcript}
      </p>
    </div>
  );
};
