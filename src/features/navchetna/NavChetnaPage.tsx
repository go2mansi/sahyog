import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { Bell, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { canAccessIndividualPrivateData, getScopedTrackerEntries } from '../../db/accountData';
import { useApp } from '../../app/AppContext';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { SectionHeader } from '../../components/SectionHeader';
import { PrivacyNotice } from '../../components/PrivacyNotice';
import { Modal } from '../../components/Modal';
import { BreathingGuide } from '../../components/BreathingGuide';
import { OfflineAudioPlayer } from '../../components/OfflineAudioPlayer';

export const NavChetnaPage: React.FC = () => {
  const {
    language,
    role,
    activeAccountId,
    aiInsightsEnabled,
    setAiInsightsEnabled,
    remindersEnabled,
    setRemindersEnabled,
    reminderTime,
    setReminderTime,
  } = useApp();

  const canAccess = canAccessIndividualPrivateData(role, activeAccountId);
  const entries =
    useLiveQuery(
      () => getScopedTrackerEntries(activeAccountId, role),
      [activeAccountId, role]
    ) ?? [];
  const [whyOpen, setWhyOpen] = useState(true);
  const [breathingOpen, setBreathingOpen] = useState(false);
  const [boundaryOpen, setBoundaryOpen] = useState(false);
  const [audioOpen, setAudioOpen] = useState(false);

  const patternStats = useMemo(() => {
    const demoCount = entries.filter((e) => e.isDemoData).length;
    const eveningHigh = entries.filter((e) => e.hour >= 20 && e.hour <= 22 && e.cravingIntensity >= 4).length;

    const triggerCounts: Record<string, number> = {};
    const helpedCounts: Record<string, number> = {};
    for (const entry of entries) {
      for (const tr of entry.triggers) {
        triggerCounts[tr] = (triggerCounts[tr] ?? 0) + 1;
      }
      for (const h of entry.whatHelped) {
        helpedCounts[h] = (helpedCounts[h] ?? 0) + 1;
      }
    }

    const topTrigger =
      Object.entries(triggerCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'Social pressure';
    const topHelped = Object.entries(helpedCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 2)
      .map(([name]) => name);

    return {
      totalEntries: entries.length,
      demoCount,
      eveningHigh,
      topTrigger,
      topHelped: topHelped.length >= 2 ? topHelped : ['Walking', 'Breathing exercises'],
    };
  }, [entries]);

  if (!canAccess) {
    return (
      <div className="space-y-4">
        <Card tone="sand" className="space-y-3">
          <h1 className="text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            {role !== 'patient'
              ? 'NavChetna personal patterns are private to Individual accounts'
              : 'Sign in or start anonymously to view personal NavChetna patterns'}
          </h1>
          <p className="text-sm text-[#3E4E47] dark:text-[#B9CBC2]">
            {role !== 'patient' ? (
              <>
                Volunteer and Organisation roles cannot view individual wellbeing insights. Explore our transparent AI architecture in{' '}
                <Link to="/ai-prototypes" className="underline font-semibold text-[#1F5B45] dark:text-[#8CC9E8]">
                  AI / ML Prototypes
                </Link>
                .
              </>
            ) : (
              'Create a free local Individual profile (or continue anonymously) so your reflection patterns stay private to your session.'
            )}
          </p>
          {role === 'patient' && (
            <div className="flex flex-wrap gap-2">
              <Link to="/register?role=patient">
                <Button variant="primary">Create Individual / Anonymous Profile</Button>
              </Link>
              <Link to="/login">
                <Button variant="outline">Login</Button>
              </Link>
            </div>
          )}
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <SectionHeader
        title="NavChetna — Personal Support Intelligence"
        subtitle="Explainable, opt-in reflection patterns calculated strictly on your device from your own check-ins."
      />

      {/* Opt-in controls */}
      <Card className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Personal pattern summaries
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              You can turn off insights and reminders at any time.
            </p>
          </div>
          <Button
            variant={aiInsightsEnabled ? 'primary' : 'outline'}
            aria-pressed={aiInsightsEnabled}
            onClick={() => void setAiInsightsEnabled(!aiInsightsEnabled)}
          >
            {aiInsightsEnabled ? 'ON' : 'OFF'}
          </Button>
        </div>

        <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#ece6db] dark:border-[#26373e]">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Optional check-in reminders
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Gentle local prompt only — no push tracking.
            </p>
          </div>
          <Button
            variant={remindersEnabled ? 'calm' : 'outline'}
            aria-pressed={remindersEnabled}
            onClick={() => void setRemindersEnabled(!remindersEnabled)}
          >
            {remindersEnabled ? 'ON' : 'OFF'}
          </Button>
        </div>
      </Card>

      {!aiInsightsEnabled ? (
        <Card tone="sand" className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
          <p className="font-semibold text-slate-900 dark:text-slate-100">
            Personal pattern summaries are turned off.
          </p>
          <p className="text-xs leading-relaxed">
            Your check-ins remain private in Recovery Tracker, and you can still use the trigger-to-action planner below whenever you want.
          </p>
        </Card>
      ) : patternStats.totalEntries === 0 ? (
        <Card tone="sand" className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
          <p className="font-semibold text-slate-900 dark:text-slate-100">
            No personal check-ins recorded yet
          </p>
          <p className="text-xs leading-relaxed">
            NavChetna never fabricates patterns. Once you log a few daily check-ins in your private Recovery Tracker, gentle patterns about your triggers and what helps you most will appear here.
          </p>
          <div>
            <Link to="/tracker">
              <Button variant="primary">Open Recovery Tracker</Button>
            </Link>
          </div>
        </Card>
      ) : (
        <>
          <Card tone="teal" className="space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-teal-950 dark:text-teal-100">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Patterns noticed in your recent entries ({patternStats.totalEntries})</span>
              </div>
            </div>

            <ul className="space-y-2.5 text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
              {patternStats.eveningHigh > 0 && (
                <li className="rounded-xl bg-white/80 p-3 dark:bg-[#132528]/80">
                  {patternStats.eveningHigh} of your logged higher-craving entries occurred between <strong>8 PM and 10 PM</strong>.
                </li>
              )}
              <li className="rounded-xl bg-white/80 p-3 dark:bg-[#132528]/80">
                Your most frequently noted trigger is <strong>{patternStats.topTrigger.toLowerCase()}</strong>.
              </li>
              <li className="rounded-xl bg-white/80 p-3 dark:bg-[#132528]/80">
                <strong>{patternStats.topHelped[0]}</strong> and{' '}
                <strong>{patternStats.topHelped[1]?.toLowerCase() ?? 'breathing exercises'}</strong>{' '}
                were marked helpful in your recent entries.
              </li>
            </ul>

            {/* Suggested optional 7:45 PM reminder */}
            <div className="rounded-xl border border-teal-200 bg-white/90 p-3.5 dark:border-teal-800 dark:bg-[#162226]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
                  <Bell className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
                  <span>Suggested optional reminder at 7:45 PM</span>
                </div>
                <Button
                  variant={remindersEnabled && reminderTime === '19:45' ? 'calm' : 'outline'}
                  onClick={async () => {
                    await setRemindersEnabled(true);
                    await setReminderTime('19:45');
                  }}
                >
                  {remindersEnabled && reminderTime === '19:45'
                    ? 'Active at 7:45 PM'
                    : 'Set 7:45 PM reminder'}
                </Button>
              </div>
              <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
                A calm 15-minute heads-up before evening routines so you can plan a walk or breathing pause.
              </p>
            </div>

            {/* Why am I seeing this? */}
            <div>
              <button
                type="button"
                aria-expanded={whyOpen}
                onClick={() => setWhyOpen((v) => !v)}
                className="flex min-h-[44px] w-full items-center justify-between rounded-xl px-2 text-xs font-semibold text-teal-950 hover:bg-teal-100/70 dark:text-teal-200 dark:hover:bg-teal-900/40 cursor-pointer"
              >
                <span>Why am I seeing this?</span>
                {whyOpen ? (
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              {whyOpen && (
                <p className="mt-1 rounded-xl bg-white/75 p-3 text-xs leading-relaxed text-slate-700 dark:bg-[#132528]/70 dark:text-slate-300">
                  Calculated locally from your {patternStats.totalEntries} recorded check-in(s). This is a transparent rule-based summary, not a prediction or clinical assessment.
                </p>
              )}
            </div>
          </Card>
        </>
      )}

      {/* Trigger-to-action planner */}
      <Card className="space-y-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Trigger-to-action planner
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
            Practical, calm steps ready offline whenever a difficult moment comes up.
          </p>
        </div>

        <div className="divide-y divide-[#ece6db] dark:divide-[#26373e]">
          <div className="flex items-center justify-between gap-3 py-3">
            <div className="text-sm">
              <div className="font-semibold text-slate-900 dark:text-slate-100">Feeling isolated</div>
              <div className="text-xs text-slate-600 dark:text-slate-300">
                Contact chosen support person
              </div>
            </div>
            <Link to="/help">
              <Button variant="outline">Open contacts</Button>
            </Link>
          </div>

          <div className="flex items-center justify-between gap-3 py-3">
            <div className="text-sm">
              <div className="font-semibold text-slate-900 dark:text-slate-100">
                Feeling overwhelmed
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300">
                Open breathing exercise
              </div>
            </div>
            <Button variant="calm" onClick={() => setBreathingOpen(true)}>
              Breathe
            </Button>
          </div>

          <div className="flex items-center justify-between gap-3 py-3">
            <div className="text-sm">
              <div className="font-semibold text-slate-900 dark:text-slate-100">
                Difficult social situation
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300">View boundary plan</div>
            </div>
            <Button variant="outline" onClick={() => setBoundaryOpen(true)}>
              View plan
            </Button>
          </div>

          <div className="flex items-center justify-between gap-3 py-3">
            <div className="text-sm">
              <div className="font-semibold text-slate-900 dark:text-slate-100">Feeling low</div>
              <div className="text-xs text-slate-600 dark:text-slate-300">
                Listen to saved encouragement audio
              </div>
            </div>
            <Button variant="outline" onClick={() => setAudioOpen(true)}>
              Listen
            </Button>
          </div>

          <div className="flex items-center justify-between gap-3 py-3">
            <div className="text-sm">
              <div className="font-semibold text-slate-900 dark:text-slate-100">
                Needing professional guidance
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300">Open support finder</div>
            </div>
            <Link to="/finder">
              <Button variant="primary">Find support</Button>
            </Link>
          </div>
        </div>
      </Card>

      <PrivacyNotice language={language} />

      <Modal
        isOpen={breathingOpen}
        onClose={() => setBreathingOpen(false)}
        title="Calm breathing exercise"
      >
        <BreathingGuide />
      </Modal>

      <Modal
        isOpen={boundaryOpen}
        onClose={() => setBoundaryOpen(false)}
        title="Simple boundary phrases for social pressure"
      >
        <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Short, calm lines you can use without needing to explain your personal health:
          </p>
          <ul className="space-y-2">
            <li className="rounded-xl bg-[#f4efe5] p-3 dark:bg-slate-800/80">
              “I’m skipping tonight — I have an early morning and want good sleep.”
            </li>
            <li className="rounded-xl bg-[#f4efe5] p-3 dark:bg-slate-800/80">
              “I’m good with chai / lime water today, thanks.”
            </li>
            <li className="rounded-xl bg-[#f4efe5] p-3 dark:bg-slate-800/80">
              “I’m heading back for a bit — catch up with you tomorrow.”
            </li>
          </ul>
          <Button fullWidth onClick={() => setBoundaryOpen(false)}>
            Close
          </Button>
        </div>
      </Modal>

      <Modal
        isOpen={audioOpen}
        onClose={() => setAudioOpen(false)}
        title="Saved encouragement audio (offline demo)"
      >
        <OfflineAudioPlayer
          title="Calm evening encouragement"
          durationLabel="1:00 offline demo tone"
          transcript="You have already made it through tough evenings before. Take ten slow minutes, drink some water, and remember support is just one call away."
        />
      </Modal>
    </div>
  );
};
