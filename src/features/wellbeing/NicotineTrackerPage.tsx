import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { format } from 'date-fns';
import { ArrowLeft, CigaretteOff, Clock, Lock, Plus } from 'lucide-react';
import { db } from '../../db/db';
import { canAccessIndividualPrivateData, getScopedTrackerEntries } from '../../db/accountData';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { StatCard } from '../../components/StatCard';
import { StatusBadge } from '../../components/StatusBadge';
import { SectionHeader } from '../../components/SectionHeader';
import { PrivacyNotice } from '../../components/PrivacyNotice';
import { useApp } from '../../app/AppContext';

export const NicotineTrackerPage: React.FC = () => {
  const { language, role, activeAccountId } = useApp();
  const canAccess = canAccessIndividualPrivateData(role, activeAccountId);
  const entries =
    useLiveQuery(
      () => getScopedTrackerEntries(activeAccountId, role),
      [activeAccountId, role]
    ) ?? [];

  const [units, setUnits] = useState(1);
  const [formType, setFormType] = useState('Cigarette / Bidi');
  const [delaySeconds, setDelaySeconds] = useState<number | null>(null);
  const [savedNotice, setSavedNotice] = useState('');

  useEffect(() => {
    if (delaySeconds === null || delaySeconds <= 0) return;
    const t = window.setInterval(() => {
      setDelaySeconds((s) => (s !== null && s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [delaySeconds]);

  const nicotineLogs = useMemo(
    () => entries.filter((e) => e.nicotineUnits !== undefined).slice(0, 14),
    [entries]
  );

  const avgRecent = useMemo(() => {
    if (nicotineLogs.length === 0) return 0;
    const total = nicotineLogs.reduce((acc, e) => acc + (e.nicotineUnits ?? 0), 0);
    return (total / nicotineLogs.length).toFixed(1);
  }, [nicotineLogs]);

  const handleLogNicotine = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canAccess) return;
    const now = new Date();
    await db.trackerEntries.add({
      accountId: activeAccountId,
      ownerRole: role,
      date: format(now, 'yyyy-MM-dd'),
      timeSlot: format(now, 'HH:mm'),
      hour: now.getHours(),
      isClearDay: units === 0,
      mood: 'calm',
      cravingIntensity: units === 0 ? 2 : 4,
      triggers: [],
      nicotineUnits: Math.max(0, units),
      whatHelped: delaySeconds !== null ? ['10-minute urge delay'] : [],
      note: `Nicotine log (${formType}): ${units} unit(s)`,
      isDemoData: false,
      createdAt: now.toISOString(),
    });
    setSavedNotice('Nicotine reduction entry saved privately on this device.');
    window.setTimeout(() => setSavedNotice(''), 4000);
  };

  if (!canAccess) {
    return (
      <div className="space-y-4">
        <Link
          to="/wellbeing"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#1F5B45] hover:underline dark:text-[#8CC9E8]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to My Wellbeing
        </Link>
        <Card tone="sand" className="space-y-3">
          <div className="flex items-center gap-2 font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            <Lock className="h-4 w-4" />
            {role !== 'patient'
              ? 'Nicotine reduction logs are private to Individual accounts'
              : 'Sign in or start anonymously to track nicotine reduction'}
          </div>
          <p className="text-sm text-[#3E4E47] dark:text-[#B9CBC2]">
            {role !== 'patient'
              ? 'Volunteers and Organisations cannot view or modify an Individual’s nicotine tracker.'
              : 'Create a free local Individual profile (or continue anonymously) to save your private logs.'}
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
        title="Nicotine Reduction Tracker"
        subtitle="Gradual, stigma-free tracking for cigarettes, bidis, gutkha, khaini, or vapes. Every delayed urge counts."
      />

      <div className="grid grid-cols-2 gap-3">
        <StatCard
          label="Recent daily average"
          value={`${avgRecent} units`}
          helper="Across last 14 logged entries"
        />
        <StatCard
          label="Latest logged day"
          value={`${nicotineLogs[0]?.nicotineUnits ?? 0} units`}
          helper="Self-reported privately"
        />
      </div>

      {/* 10-minute urge delay timer */}
      <Card tone="teal" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#12372A] dark:text-[#FAF9F4]">
            <Clock className="h-4 w-4" aria-hidden="true" />
            <span>10-Minute Urge Delay Timer</span>
          </div>
          {delaySeconds !== null && (
            <span className="text-lg font-semibold tabular-nums text-[#12372A] dark:text-[#E6A84A]">
              {Math.floor(delaySeconds / 60)}:{String(delaySeconds % 60).padStart(2, '0')}
            </span>
          )}
        </div>
        <p className="text-xs text-[#26332E] dark:text-[#D5E3DC] leading-relaxed">
          Most intense nicotine urges peak and fade within 5 to 10 minutes. Start a gentle countdown, drink cool water, or walk around.
        </p>
        <div className="flex gap-2">
          <Button
            variant="primary"
            onClick={() => setDelaySeconds(600)}
          >
            Start 10-min pause
          </Button>
          {delaySeconds !== null && (
            <Button variant="outline" onClick={() => setDelaySeconds(null)}>
              Reset timer
            </Button>
          )}
        </div>
      </Card>

      {/* Log today's nicotine count */}
      <Card>
        <form onSubmit={(e) => void handleLogNicotine(e)} className="space-y-3.5">
          <div className="flex items-center gap-2">
            <CigaretteOff className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" aria-hidden="true" />
            <h2 className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]">
              Log nicotine units
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="nic-type" className="block text-xs font-semibold text-[#26332E] dark:text-[#D5E3DC]">
                Product type
              </label>
              <select
                id="nic-type"
                value={formType}
                onChange={(e) => setFormType(e.target.value)}
                className="mt-1 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#101F1A]"
              >
                <option value="Cigarette / Bidi">Cigarette / Bidi</option>
                <option value="Gutkha / Khaini / Smokeless">Gutkha / Khaini / Smokeless</option>
                <option value="Vape / E-cigarette session">Vape / E-cigarette session</option>
                <option value="Zero today (Nicotine-free)">Zero today (Nicotine-free)</option>
              </select>
            </div>

            <div>
              <label htmlFor="nic-count" className="block text-xs font-semibold text-[#26332E] dark:text-[#D5E3DC]">
                Units count (0 or more)
              </label>
              <input
                id="nic-count"
                type="number"
                min={0}
                max={60}
                value={units}
                onChange={(e) => setUnits(Number(e.target.value))}
                className="mt-1 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#101F1A]"
              />
            </div>
          </div>

          {savedNotice && (
            <p role="status" className="text-xs font-medium text-[#1F5B45] dark:text-[#8CC9E8]">
              {savedNotice}
            </p>
          )}

          <Button type="submit" fullWidth>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Save nicotine log privately
          </Button>
        </form>
      </Card>

      {/* Simple visual trend bars */}
      {nicotineLogs.length > 0 && (
        <Card className="space-y-3">
          <h2 className="text-sm font-semibold text-[#12372A] dark:text-[#FAF9F4]">
            Your recent step-down trend
          </h2>
          <div className="space-y-2">
            {nicotineLogs.slice(0, 8).map((item) => {
              const count = item.nicotineUnits ?? 0;
              const widthPct = Math.min(100, Math.max(6, count * 14));
              return (
                <div key={item.id} className="flex items-center gap-3 text-xs">
                  <span className="w-24 shrink-0 text-[#4D6159] dark:text-[#A9C2B6] tabular-nums">
                    {item.date}
                  </span>
                  <div className="flex-1 h-4 rounded-lg bg-[#F1EDE2] dark:bg-[#1B3129] overflow-hidden">
                    <div
                      className="h-full rounded-lg bg-[#1F5B45] dark:bg-[#8CC9E8]"
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                  <span className="w-14 text-right font-semibold tabular-nums text-[#12372A] dark:text-[#FAF9F4]">
                    {count} {count === 1 ? 'unit' : 'units'}
                  </span>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      <PrivacyNotice language={language} />
    </div>
  );
};
