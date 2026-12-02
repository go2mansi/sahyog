import React, { useMemo, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { format, subDays } from 'date-fns';
import { Link } from 'react-router-dom';
import { CheckCircle2, Heart, Lock, Plus, Shield, Trash2 } from 'lucide-react';
import { db } from '../../db/db';
import {
  canAccessIndividualPrivateData,
  getScopedRecoveryGoals,
  getScopedRelapsePlan,
  getScopedTrackerEntries,
} from '../../db/accountData';
import type { MoodOption } from '../../db/types';
import { useApp } from '../../app/AppContext';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { StatCard } from '../../components/StatCard';
import { SectionHeader } from '../../components/SectionHeader';
import { DemoDataBadge } from '../../components/DemoDataBadge';
import { PrivacyNotice } from '../../components/PrivacyNotice';
import { Modal } from '../../components/Modal';

const MOODS: Array<{ id: MoodOption; label: string }> = [
  { id: 'calm', label: 'Calm' },
  { id: 'hopeful', label: 'Hopeful' },
  { id: 'tired', label: 'Tired' },
  { id: 'stressed', label: 'Stressed' },
  { id: 'overwhelmed', label: 'Overwhelmed' },
  { id: 'low', label: 'Low' },
];

const COMMON_TRIGGERS = [
  'Social pressure',
  'Exam stress',
  'Evening routine',
  'Loneliness',
  'Boredom',
  'Study fatigue',
  'Family tension',
];

const HELPFUL_STRATEGIES = [
  'Walking',
  'Breathing exercises',
  'Drinking water',
  'Talking to a friend',
  'Calling family',
  'Sports / movement',
  'Leaving a difficult space',
];

export const TrackerPage: React.FC = () => {
  const { language, role, activeAccountId } = useApp();
  const canAccess = canAccessIndividualPrivateData(role, activeAccountId);
  const entries =
    useLiveQuery(
      () => getScopedTrackerEntries(activeAccountId, role),
      [activeAccountId, role]
    ) ?? [];
  const goals =
    useLiveQuery(
      () => getScopedRecoveryGoals(activeAccountId, role),
      [activeAccountId, role]
    ) ?? [];
  const relapsePlan = useLiveQuery(
    () => getScopedRelapsePlan(activeAccountId, role),
    [activeAccountId, role]
  );

  // Daily check-in form state
  const [mood, setMood] = useState<MoodOption>('calm');
  const [craving, setCraving] = useState(3);
  const [selectedTriggers, setSelectedTriggers] = useState<string[]>([]);
  const [selectedHelped, setSelectedHelped] = useState<string[]>([]);
  const [nicotineUnits, setNicotineUnits] = useState<string>('');
  const [note, setNote] = useState('');
  const [savedFeedback, setSavedFeedback] = useState('');

  // Slip modal state
  const [slipModalOpen, setSlipModalOpen] = useState(false);
  const [slipTriggers, setSlipTriggers] = useState<string[]>(['Social pressure']);
  const [slipHelped, setSlipHelped] = useState<string[]>(['Breathing exercises']);
  const [slipReflection, setSlipReflection] = useState('');

  // Goal input
  const [newGoalTitle, setNewGoalTitle] = useState('');

  // Relapse prevention plan editing
  const [editingPlan, setEditingPlan] = useState(false);
  const [planWarning, setPlanWarning] = useState('');
  const [planSteps, setPlanSteps] = useState('');
  const [planContactName, setPlanContactName] = useState('');
  const [planContactPhone, setPlanContactPhone] = useState('');

  // Compassionate metrics: NEVER resets to zero on a slip!
  const metrics = useMemo(() => {
    const cutoff = format(subDays(new Date(), 30), 'yyyy-MM-dd');
    const last30 = entries.filter((e) => e.date >= cutoff);
    const clearDaysSet = new Set(last30.filter((e) => e.isClearDay).map((e) => e.date));
    const daysClearLast30 = clearDaysSet.size;

    // Longest clear period across all logged dates (sorted ascending)
    const sortedDates = [...entries]
      .sort((a, b) => a.date.localeCompare(b.date));
    let longest = 0;
    let currentRun = 0;
    const seenDates = new Set<string>();
    for (const item of sortedDates) {
      if (seenDates.has(item.date)) continue;
      seenDates.add(item.date);
      if (item.isClearDay) {
        currentRun += 1;
        if (currentRun > longest) longest = currentRun;
      } else {
        currentRun = 0;
      }
    }

    // Total clear days ever recorded -> hours reclaimed
    const allClearDays = new Set(entries.filter((e) => e.isClearDay).map((e) => e.date)).size;
    const hoursReclaimed = allClearDays * 24;

    return {
      daysClearLast30,
      longestClearPeriod: longest,
      allClearDays,
      hoursReclaimed,
    };
  }, [entries]);

  const toggleFromList = (list: string[], value: string, setter: (v: string[]) => void) => {
    setter(list.includes(value) ? list.filter((i) => i !== value) : [...list, value]);
  };

  const handleSaveCheckIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canAccess) return;
    const now = new Date();
    await db.trackerEntries.add({
      accountId: activeAccountId,
      ownerRole: role,
      date: format(now, 'yyyy-MM-dd'),
      timeSlot: format(now, 'HH:mm'),
      hour: now.getHours(),
      isClearDay: true,
      mood,
      cravingIntensity: craving,
      triggers: selectedTriggers,
      nicotineUnits: nicotineUnits !== '' ? Math.max(0, Number(nicotineUnits)) : undefined,
      whatHelped: selectedHelped,
      note: note.trim(),
      isDemoData: false,
      createdAt: now.toISOString(),
    });
    setNote('');
    setNicotineUnits('');
    setSelectedTriggers([]);
    setSelectedHelped([]);
    setSavedFeedback('Check-in saved privately on this device. Every honest check-in counts.');
    window.setTimeout(() => setSavedFeedback(''), 5000);
  };

  const handleLogSlip = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canAccess) return;
    const now = new Date();
    await db.trackerEntries.add({
      accountId: activeAccountId,
      ownerRole: role,
      date: format(now, 'yyyy-MM-dd'),
      timeSlot: format(now, 'HH:mm'),
      hour: now.getHours(),
      isClearDay: false,
      mood: 'overwhelmed',
      cravingIntensity: Math.max(craving, 6),
      triggers: slipTriggers,
      whatHelped: slipHelped,
      note: slipReflection.trim() || 'Logged a slip honestly to learn from the moment.',
      isDemoData: false,
      createdAt: now.toISOString(),
    });
    setSlipReflection('');
    setSlipModalOpen(false);
    setSavedFeedback('A slip is information, not failure. Your progress is still yours.');
    window.setTimeout(() => setSavedFeedback(''), 6000);
  };

  const handleAddGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canAccess || !newGoalTitle.trim()) return;
    await db.recoveryGoals.add({
      accountId: activeAccountId,
      ownerRole: role,
      title: newGoalTitle.trim(),
      category: 'Personal',
      completed: false,
      createdAt: new Date().toISOString(),
    });
    setNewGoalTitle('');
  };

  const openPlanEditor = () => {
    setPlanWarning((relapsePlan?.warningSigns ?? []).join('\n'));
    setPlanSteps((relapsePlan?.copingSteps ?? []).join('\n'));
    setPlanContactName(relapsePlan?.trustedContactName ?? '');
    setPlanContactPhone(relapsePlan?.trustedContactPhone ?? '');
    setEditingPlan(true);
  };

  const saveRelapsePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canAccess) return;
    await db.relapsePlan.put({
      id: `plan_${activeAccountId}`,
      accountId: activeAccountId,
      ownerRole: role,
      warningSigns: planWarning
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      copingSteps: planSteps
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      trustedContactName: planContactName.trim(),
      trustedContactPhone: planContactPhone.trim(),
      safePlaces: relapsePlan?.safePlaces ?? ['Library', 'Quiet walking path'],
      updatedAt: new Date().toISOString(),
    });
    setEditingPlan(false);
  };

  if (!canAccess) {
    return (
      <div className="space-y-4">
        <Card tone="sand" className="space-y-3">
          <div className="flex items-center gap-2 font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            <Lock className="h-4 w-4" />
            {role !== 'patient'
              ? 'Personal Recovery Tracker is private to Individual accounts'
              : 'Sign in or start anonymously to use Recovery Tracker'}
          </div>
          <p className="text-sm text-[#3E4E47] dark:text-[#B9CBC2]">
            {role !== 'patient'
              ? 'Volunteer and Organisation roles strictly cannot access individual recovery check-ins, cravings, or relapse plans.'
              : 'Create a free local Individual profile (or continue anonymously) so your check-ins stay private to your account.'}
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
        title="Recovery & Nicotine Tracker"
        subtitle="Compassionate progress tracking that honours every clear day. A slip never erases what you have already built."
      />

      {/* Compassionate progress metrics */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard
          label="Days clear (last 30 days)"
          value={`${metrics.daysClearLast30} / 30`}
          helper="Never resets to zero on a slip"
        />
        <StatCard
          label="Longest clear period"
          value={`${metrics.longestClearPeriod} days`}
          helper="Your steadiness stays recorded"
        />
        <StatCard
          label="Clear time reclaimed"
          value={`${metrics.allClearDays}d · ${metrics.hoursReclaimed}h`}
          helper="Cumulative clear days & hours"
          className="col-span-2"
        />
      </div>

      {savedFeedback && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-2xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm font-medium text-teal-950 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-100"
        >
          <Heart className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-300" aria-hidden="true" />
          <span>{savedFeedback}</span>
        </div>
      )}

      {/* Daily Check-In + Nicotine Reduction Log */}
      <Card>
        <form onSubmit={(e) => void handleSaveCheckIn(e)} className="space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Daily check-in
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Record mood, craving intensity, triggers, nicotine step-down, and what helped today.
              </p>
            </div>
            <Button variant="outline" onClick={() => setSlipModalOpen(true)}>
              Log a slip
            </Button>
          </div>

          {/* Mood */}
          <div>
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              How is your mood today?
            </p>
            <div className="grid grid-cols-3 gap-2">
              {MOODS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={mood === m.id}
                  onClick={() => setMood(m.id)}
                  className={`min-h-[44px] rounded-xl border px-2 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    mood === m.id
                      ? 'border-teal-700 bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950'
                      : 'border-[#e4ded3] bg-[#faf8f4] text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Craving slider 0-10 */}
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <label htmlFor="craving-range">Craving intensity (0–10)</label>
              <span className="text-sm text-teal-800 dark:text-teal-300 tabular-nums">
                {craving} / 10
              </span>
            </div>
            <input
              id="craving-range"
              type="range"
              min={0}
              max={10}
              value={craving}
              onChange={(e) => setCraving(Number(e.target.value))}
              className="mt-2 w-full accent-teal-700 h-3 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>0 · None</span>
              <span>5 · Noticeable</span>
              <span>10 · Very intense</span>
            </div>
          </div>

          {/* Triggers */}
          <div>
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Trigger log (optional)
            </p>
            <div className="flex flex-wrap gap-2">
              {COMMON_TRIGGERS.map((trigger) => {
                const active = selectedTriggers.includes(trigger);
                return (
                  <button
                    key={trigger}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleFromList(selectedTriggers, trigger, setSelectedTriggers)}
                    className={`min-h-[40px] rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-indigo-700 bg-indigo-700 text-white dark:bg-indigo-500 dark:text-slate-950'
                        : 'border-[#e4ded3] bg-[#faf8f4] text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    {trigger}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Nicotine reduction log */}
          <div>
            <label
              htmlFor="nicotine-units"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Nicotine-reduction log (optional units today: cigarettes, pouches, or vape sessions)
            </label>
            <input
              id="nicotine-units"
              type="number"
              min={0}
              max={100}
              value={nicotineUnits}
              onChange={(e) => setNicotineUnits(e.target.value)}
              placeholder="e.g., 0, 1, 2…"
              className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#d6cec0] bg-[#faf8f4] px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>

          {/* What helped? */}
          <div>
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              What helped today?
            </p>
            <div className="flex flex-wrap gap-2">
              {HELPFUL_STRATEGIES.map((item) => {
                const active = selectedHelped.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleFromList(selectedHelped, item, setSelectedHelped)}
                    className={`min-h-[40px] rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-teal-700 bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950'
                        : 'border-[#e4ded3] bg-[#faf8f4] text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="tracker-note" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Private reflection note (optional)
            </label>
            <textarea
              id="tracker-note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="What felt steady or helpful today?"
              className="mt-1.5 w-full rounded-xl border border-[#d6cec0] bg-[#faf8f4] p-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>

          <Button type="submit" fullWidth size="lg">
            Save clear-day check-in privately
          </Button>
        </form>
      </Card>

      {/* Personal Recovery Goals */}
      <Card className="space-y-3">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          Personal recovery goals
        </h2>
        <form onSubmit={(e) => void handleAddGoal(e)} className="flex gap-2">
          <input
            type="text"
            value={newGoalTitle}
            onChange={(e) => setNewGoalTitle(e.target.value)}
            placeholder="Add a gentle personal goal…"
            aria-label="New recovery goal"
            className="flex-1 min-h-[44px] rounded-xl border border-[#d6cec0] bg-[#faf8f4] px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
          <Button type="submit" variant="calm" aria-label="Add goal">
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add
          </Button>
        </form>

        <ul className="divide-y divide-[#ece6db] dark:divide-[#26373e]">
          {goals.map((goal) => (
            <li key={goal.id} className="flex items-center justify-between gap-2 py-2.5">
              <button
                type="button"
                onClick={() =>
                  goal.id && void db.recoveryGoals.update(goal.id, { completed: !goal.completed })
                }
                className="flex flex-1 min-h-[44px] items-center gap-2.5 text-left text-sm cursor-pointer"
              >
                <CheckCircle2
                  className={`h-5 w-5 shrink-0 ${
                    goal.completed
                      ? 'text-teal-700 dark:text-teal-400'
                      : 'text-slate-300 dark:text-slate-600'
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={
                    goal.completed
                      ? 'line-through text-slate-500 dark:text-slate-400'
                      : 'text-slate-900 dark:text-slate-100'
                  }
                >
                  {goal.title}
                </span>
              </button>
              <button
                type="button"
                onClick={() => goal.id && void db.recoveryGoals.delete(goal.id)}
                aria-label="Delete goal"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </Card>

      {/* Relapse-Prevention Plan */}
      <Card tone="sand" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-teal-800 dark:text-teal-300" aria-hidden="true" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              My relapse-prevention plan
            </h2>
          </div>
          <Button variant="outline" onClick={openPlanEditor}>
            Edit plan
          </Button>
        </div>

        <div className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
          <div>
            <p className="font-semibold text-slate-900 dark:text-slate-100">Early warning signs:</p>
            <ul className="list-disc pl-5 mt-1 space-y-0.5">
              {(relapsePlan?.warningSigns ?? ['Add personal early signs you want to notice']).map(
                (item) => (
                  <li key={item}>{item}</li>
                )
              )}
            </ul>
          </div>
          <div>
            <p className="font-semibold text-slate-900 dark:text-slate-100">Go-to coping steps:</p>
            <ul className="list-disc pl-5 mt-1 space-y-0.5">
              {(relapsePlan?.copingSteps ?? ['Pause for paced breathing and call a support person']).map(
                (item) => (
                  <li key={item}>{item}</li>
                )
              )}
            </ul>
          </div>
          {relapsePlan?.trustedContactName && (
            <p>
              <span className="font-semibold text-slate-900 dark:text-slate-100">Trusted contact: </span>
              {relapsePlan.trustedContactName}{' '}
              {relapsePlan.trustedContactPhone ? `(${relapsePlan.trustedContactPhone})` : ''}
            </p>
          )}
        </div>
      </Card>

      {/* Recent entries list */}
      <section aria-label="Recent check-in log" className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Recent entries ({entries.length})
          </h2>
        </div>

        {entries.length === 0 && (
          <Card tone="sand" className="text-sm text-slate-700 dark:text-slate-300">
            No check-ins saved yet. Log your first daily check-in above whenever you are ready.
          </Card>
        )}

        {entries.slice(0, 7).map((entry) => (
          <Card key={entry.id} className="space-y-1.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                {entry.date} · {entry.timeSlot}
              </span>
              <div className="flex items-center gap-1.5">
                {entry.isDemoData && <DemoDataBadge />}
                <span
                  className={`font-medium ${
                    entry.isClearDay
                      ? 'text-teal-800 dark:text-teal-300'
                      : 'text-indigo-800 dark:text-indigo-300'
                  }`}
                >
                  {entry.isClearDay ? 'Clear day' : 'Slip logged with care'}
                </span>
              </div>
            </div>
            <p className="text-slate-600 dark:text-slate-300">
              Mood: {entry.mood} · Craving: {entry.cravingIntensity}/10
              {entry.nicotineUnits !== undefined ? ` · Nicotine units: ${entry.nicotineUnits}` : ''}
            </p>
            {entry.triggers.length > 0 && (
              <p className="text-slate-600 dark:text-slate-400">
                Triggers: {entry.triggers.join(', ')}
              </p>
            )}
            {entry.whatHelped.length > 0 && (
              <p className="text-teal-800 dark:text-teal-300">
                What helped: {entry.whatHelped.join(', ')}
              </p>
            )}
            {entry.note && <p className="text-slate-700 dark:text-slate-300">{entry.note}</p>}
          </Card>
        ))}
      </section>

      <PrivacyNotice language={language} />

      {/* Compassionate "Log a slip" modal */}
      <Modal
        isOpen={slipModalOpen}
        onClose={() => setSlipModalOpen(false)}
        title="Log a slip with compassion"
      >
        <form onSubmit={(e) => void handleLogSlip(e)} className="space-y-4">
          <div className="rounded-xl bg-teal-50 p-3.5 text-sm text-teal-950 dark:bg-teal-950/50 dark:text-teal-100 leading-relaxed">
            <strong>A slip is information, not failure. Your progress is still yours.</strong> Your clear days over the last 30 days and longest clear period will never reset to zero.
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              What trigger was present?
            </p>
            <div className="flex flex-wrap gap-2">
              {COMMON_TRIGGERS.map((tr) => {
                const active = slipTriggers.includes(tr);
                return (
                  <button
                    key={tr}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleFromList(slipTriggers, tr, setSlipTriggers)}
                    className={`min-h-[40px] rounded-xl border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                      active
                        ? 'border-indigo-700 bg-indigo-700 text-white'
                        : 'border-[#d6cec0] bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    {tr}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              What helped, or could help next time?
            </p>
            <div className="flex flex-wrap gap-2">
              {HELPFUL_STRATEGIES.map((item) => {
                const active = slipHelped.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleFromList(slipHelped, item, setSlipHelped)}
                    className={`min-h-[40px] rounded-xl border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                      active
                        ? 'border-teal-700 bg-teal-700 text-white'
                        : 'border-[#d6cec0] bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="slip-reflection" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              What helped? (Short gentle reflection)
            </label>
            <textarea
              id="slip-reflection"
              rows={2}
              value={slipReflection}
              onChange={(e) => setSlipReflection(e.target.value)}
              placeholder="e.g., Calling a friend or leaving early helped me stop sooner…"
              className="mt-1.5 w-full rounded-xl border border-[#d6cec0] bg-[#faf8f4] p-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>

          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setSlipModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" fullWidth>
              Save reflection without resetting progress
            </Button>
          </div>
        </form>
      </Modal>

      {/* Edit Relapse-Prevention Plan modal */}
      <Modal
        isOpen={editingPlan}
        onClose={() => setEditingPlan(false)}
        title="Edit relapse-prevention plan"
      >
        <form onSubmit={(e) => void saveRelapsePlan(e)} className="space-y-3.5">
          <div>
            <label htmlFor="plan-warnings" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Early warning signs (one per line)
            </label>
            <textarea
              id="plan-warnings"
              rows={3}
              value={planWarning}
              onChange={(e) => setPlanWarning(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#d6cec0] bg-[#faf8f4] p-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
          <div>
            <label htmlFor="plan-steps" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Coping steps (one per line)
            </label>
            <textarea
              id="plan-steps"
              rows={3}
              value={planSteps}
              onChange={(e) => setPlanSteps(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#d6cec0] bg-[#faf8f4] p-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label htmlFor="plan-cname" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Trusted contact name
              </label>
              <input
                id="plan-cname"
                type="text"
                value={planContactName}
                onChange={(e) => setPlanContactName(e.target.value)}
                className="mt-1 w-full min-h-[44px] rounded-xl border border-[#d6cec0] bg-[#faf8f4] px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label htmlFor="plan-cphone" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Optional phone
              </label>
              <input
                id="plan-cphone"
                type="tel"
                value={planContactPhone}
                onChange={(e) => setPlanContactPhone(e.target.value)}
                className="mt-1 w-full min-h-[44px] rounded-xl border border-[#d6cec0] bg-[#faf8f4] px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
          </div>
          <Button type="submit" fullWidth>
            Save plan locally
          </Button>
        </form>
      </Modal>
    </div>
  );
};
