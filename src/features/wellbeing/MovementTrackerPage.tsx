import React, { useMemo, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Link } from 'react-router-dom';
import { Activity, ArrowLeft, CheckCircle2, Footprints, Lock, Plus, Trash2 } from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { StatusBadge } from '../../components/StatusBadge';
import { Badge } from '../../components/Badge';
import { useApp } from '../../app/AppContext';
import { awardSahyogPoints, db } from '../../db/db';
import { canAccessIndividualPrivateData, getScopedMovementLogs } from '../../db/accountData';

const ACTIVITIES = [
  'Brisk walk',
  'Yoga / stretching',
  'Badminton / volleyball / sports',
  'Jogging / cycling',
  'Morning stairs / hill walk',
  'Dance / home mobility',
];

export const MovementTrackerPage: React.FC = () => {
  const { role, activeAccountId } = useApp();
  const canAccess = canAccessIndividualPrivateData(role, activeAccountId);
  const logs = useLiveQuery(
    () => getScopedMovementLogs(activeAccountId, role),
    [activeAccountId, role]
  );

  const [activity, setActivity] = useState(ACTIVITIES[0]);
  const [minutes, setMinutes] = useState(20);
  const [note, setNote] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [savedNotice, setSavedNotice] = useState('');

  const weeklySummary = useMemo(() => {
    const list = logs ?? [];
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const recent = list.filter((item) => new Date(item.date) >= weekAgo);
    const totalMinutes = recent.reduce((acc, item) => acc + item.minutes, 0);
    return {
      sessions: recent.length,
      totalMinutes,
    };
  }, [logs]);

  if (!canAccess) {
    return (
      <div className="space-y-4">
        <Link to="/wellbeing" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F5B45] dark:text-[#8CC9E8]">
          <ArrowLeft className="h-4 w-4" /> Back to My Wellbeing
        </Link>
        <Card tone="sand" className="space-y-3">
          <div className="flex items-center gap-2 font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            <Lock className="h-4 w-4" />
            {role !== 'patient'
              ? 'Personal movement logs are private to Individual accounts'
              : 'Sign in or start anonymously to log movement'}
          </div>
          <p className="text-sm text-[#3E4E47] dark:text-[#B9CBC2]">
            {role !== 'patient'
              ? 'Volunteer and Organisation roles cannot view or edit personal wellbeing logs.'
              : 'Create a free local Individual profile (or continue anonymously) to save your personal movement history.'}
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

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const safeMinutes = Math.max(5, Math.min(300, Number(minutes) || 15));
    await db.movementLogs.add({
      accountId: activeAccountId,
      ownerRole: role,
      date,
      activity,
      minutes: safeMinutes,
      note: note.trim(),
      createdAt: new Date().toISOString(),
    });
    await awardSahyogPoints('movement', `Movement logged: ${activity} (${safeMinutes} min)`, 20);
    setNote('');
    setSavedNotice(`Saved ${safeMinutes} minutes of ${activity}. +20 Sahyog Points awarded!`);
  };

  const handleDelete = async (id?: number) => {
    if (!id) return;
    await db.movementLogs.delete(id);
  };

  return (
    <div className="space-y-5">
      <Link
        to="/wellbeing"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F5B45] hover:underline dark:text-[#8CC9E8]"
      >
        <ArrowLeft className="h-4 w-4" /> Back to My Wellbeing
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-[#12372A] dark:text-[#ECF3EE]">
            Physical Movement Tracker
          </h1>
          <p className="mt-1 text-sm text-[#4A5B53] dark:text-[#B9CBC2]">
            Walking, yoga, sports, and fresh air help lift energy and ease stress naturally. Stored privately in this browser.
          </p>
        </div>
        <StatusBadge status="FUNCTIONAL MVP" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Card tone="teal" className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#12372A]/80 dark:text-[#B9CBC2]">Last 7 days</p>
            <p className="text-2xl font-bold text-[#12372A] dark:text-[#ECF3EE]">
              {weeklySummary.totalMinutes} min
            </p>
            <p className="text-xs text-[#26332E] dark:text-[#C5D8CE]">
              {weeklySummary.sessions} active {weeklySummary.sessions === 1 ? 'session' : 'sessions'} logged
            </p>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/80 text-[#1F5B45] dark:bg-[#12372A] dark:text-[#8CC9E8]">
            <Footprints className="h-5 w-5" />
          </div>
        </Card>

        <Card tone="glacier" className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#12372A]/80 dark:text-[#B9CBC2]">Steady Mover Badge</p>
            <p className="text-sm font-semibold text-[#12372A] dark:text-[#ECF3EE] mt-0.5">
              Every movement log adds +20 Sahyog Points
            </p>
            <p className="text-xs text-[#26332E] dark:text-[#C5D8CE] mt-0.5">
              Even a gentle 10-minute walk counts. Missed days never deduct points.
            </p>
          </div>
          <Activity className="h-6 w-6 shrink-0 text-[#1F5B45] dark:text-[#8CC9E8]" />
        </Card>
      </div>

      <Card>
        <form onSubmit={handleSave} className="space-y-4">
          <h2 className="text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            Log a movement session
          </h2>

          <div className="grid gap-3 sm:grid-cols-3">
            <label className="block text-sm">
              <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">Activity</span>
              <select
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
                className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
              >
                {ACTIVITIES.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-sm">
              <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">Minutes</span>
              <input
                type="number"
                min={5}
                max={300}
                step={5}
                value={minutes}
                onChange={(e) => setMinutes(Number(e.target.value))}
                className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
              />
            </label>

            <label className="block text-sm">
              <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">Date</span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
              />
            </label>
          </div>

          <label className="block text-sm">
            <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">
              How did you feel afterwards? (optional)
            </span>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g., Cleared my head after study session"
              className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
            />
          </label>

          {savedNotice && (
            <div className="flex items-center gap-2 rounded-xl bg-[#D9EBDD] px-3 py-2 text-sm text-[#12372A] dark:bg-[#193A2E] dark:text-[#D9EBDD]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{savedNotice}</span>
            </div>
          )}

          <Button type="submit" variant="primary">
            <Plus className="h-4 w-4" /> Save Movement Log
          </Button>
        </form>
      </Card>

      <section className="space-y-2.5">
        <h2 className="text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
          Recent movement history
        </h2>
        {!logs || logs.length === 0 ? (
          <Card tone="sand">
            <p className="text-sm text-[#3E4E47] dark:text-[#B9CBC2]">
              No movement sessions logged yet. Start with a 10-minute walk whenever it feels comfortable.
            </p>
          </Card>
        ) : (
          <div className="space-y-2">
            {logs.map((item) => (
              <Card key={item.id} className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-sm text-[#12372A] dark:text-[#ECF3EE]">
                      {item.activity}
                    </span>
                    <Badge tone="teal">{item.minutes} min</Badge>
                    <span className="text-xs text-[#54665D] dark:text-[#9DB2A8]">{item.date}</span>
                  </div>
                  {item.note && (
                    <p className="mt-1 text-xs text-[#4A5B53] dark:text-[#B9CBC2]">{item.note}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => void handleDelete(item.id)}
                  aria-label="Delete movement log"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#5A6B63] hover:bg-[#F4E9D5] dark:text-[#A9BCB3] dark:hover:bg-[#1E352D]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
