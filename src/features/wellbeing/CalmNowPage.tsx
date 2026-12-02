import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, LifeBuoy, Sparkles } from 'lucide-react';
import { awardSahyogPoints } from '../../db/db';
import { BreathingGuide } from '../../components/BreathingGuide';
import { OfflineAudioPlayer } from '../../components/OfflineAudioPlayer';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { StatusBadge } from '../../components/StatusBadge';
import { SectionHeader } from '../../components/SectionHeader';

const GROUNDING = [
  { n: '5', text: 'things you can see in the room or outside the window' },
  { n: '4', text: 'sounds you can hear right now (wind, voices, fan, birds)' },
  { n: '3', text: 'things you can physically feel (chair, floor under feet, cloth)' },
  { n: '2', text: 'scents you notice nearby' },
  { n: '1', text: 'slow sip of water or one deep relaxing exhale' },
];

const ROUTINE_IDEAS = [
  'Step outside for a 10-minute walk around campus or your street',
  'Drink a full glass of cool water and stretch your shoulders',
  'Call or text a trusted friend about something ordinary (cricket, music, exams)',
  'Write three honest sentences in your Private Reflection Journal',
];

export const CalmNowPage: React.FC = () => {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [reflection, setReflection] = useState('');
  const [logged, setLogged] = useState(false);

  const handleLogCalmSession = async () => {
    setLogged(true);
    await awardSahyogPoints('calmnow', 'Completed a CalmNow breathing & grounding pause', 15);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-2">
        <Link
          to="/wellbeing"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#1F5B45] hover:underline dark:text-[#8CC9E8]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to My Wellbeing
        </Link>
        <StatusBadge status="FUNCTIONAL MVP" />
      </div>

      <SectionHeader
        title="CalmNow Toolkit"
        subtitle="A gentle wellbeing space for breathing, grounding, and resetting during stressful moments. This is a wellbeing resource — not withdrawal treatment or medical care."
      />

      <BreathingGuide />

      <Card className="space-y-3">
        <h2 className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]">
          5-4-3-2-1 Grounding Reset
        </h2>
        <div className="space-y-2">
          {GROUNDING.map((item) => {
            const done = !!checked[item.n];
            return (
              <button
                key={item.n}
                type="button"
                aria-pressed={done}
                onClick={() => setChecked((p) => ({ ...p, [item.n]: !p[item.n] }))}
                className={`flex w-full min-h-[48px] items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm cursor-pointer ${
                  done
                    ? 'border-[#1F5B45] bg-[#D9EBDD]/70 text-[#12372A] dark:border-[#2E624F] dark:bg-[#1A3B2F] dark:text-[#ECF3EE]'
                    : 'border-[#E2DDD0] bg-[#FAF9F4] text-[#26332E] dark:border-[#27443A] dark:bg-[#101F1A] dark:text-[#D5E3DC]'
                }`}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1F5B45] text-xs font-semibold text-[#FAF9F4] tabular-nums">
                  {item.n}
                </span>
                <span className={done ? 'line-through opacity-75' : ''}>{item.text}</span>
              </button>
            );
          })}
        </div>
      </Card>

      <OfflineAudioPlayer
        title="CalmNow Mountain Wind Tone (Offline)"
        durationLabel="1:00 calm synthesized tone"
        transcript="Drop your shoulders. Let your jaw soften. Most intense waves of stress or urges crest and fade within ten minutes."
      />

      <Card className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#12372A] dark:text-[#FAF9F4]">
          <Sparkles className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" aria-hidden="true" />
          <span>Quick Reflection Prompt &amp; Positive Routines</span>
        </div>
        <label htmlFor="calmnow-prompt" className="block text-xs text-[#4D6159] dark:text-[#A9C2B6]">
          What is one gentle thing that would help you over the next 15 minutes?
        </label>
        <textarea
          id="calmnow-prompt"
          rows={2}
          value={reflection}
          onChange={(e) => setReflection(e.target.value)}
          placeholder="Optional private thought (stays only in memory unless you write in Journal)…"
          className="w-full rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] p-3 text-sm dark:border-[#2C4A3F] dark:bg-[#101F1A]"
        />
        <ul className="list-disc pl-5 space-y-1 text-xs text-[#4D6159] dark:text-[#C5D8CE]">
          {ROUTINE_IDEAS.map((idea) => (
            <li key={idea}>{idea}</li>
          ))}
        </ul>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Button
          variant={logged ? 'calm' : 'primary'}
          size="lg"
          onClick={() => void handleLogCalmSession()}
        >
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          {logged ? 'Calm Breath logged (+15 pts)' : 'Log CalmNow pause (+15 pts)'}
        </Button>

        <Link to="/help" className="block">
          <Button variant="indigo" size="lg" fullWidth>
            <LifeBuoy className="h-4 w-4" aria-hidden="true" />
            Immediate Human Support
          </Button>
        </Link>
      </div>
    </div>
  );
};
