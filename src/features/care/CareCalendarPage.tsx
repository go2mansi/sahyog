import React, { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  HeartHandshake,
  Lock,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { StatusBadge } from '../../components/StatusBadge';
import { useApp } from '../../app/AppContext';
import { db } from '../../db/db';
import { canAccessIndividualPrivateData, getScopedCareAppointments } from '../../db/accountData';
import type { CareAppointmentRecord } from '../../db/types';

export const CareCalendarPage: React.FC = () => {
  const { role, activeAccountId } = useApp();
  const canAccess = canAccessIndividualPrivateData(role, activeAccountId);
  const appointments = useLiveQuery(
    () => getScopedCareAppointments(activeAccountId, role),
    [activeAccountId, role]
  );

  const [title, setTitle] = useState('');
  const [providerName, setProviderName] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [time, setTime] = useState('16:30');
  const [type, setType] = useState<CareAppointmentRecord['type']>('Counselling');
  const [notes, setNotes] = useState('');
  const [rescheduleId, setRescheduleId] = useState<number | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState('');

  if (!canAccess) {
    return (
      <div className="space-y-4">
        <Link to="/care" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F5B45] dark:text-[#8CC9E8]">
          <ArrowLeft className="h-4 w-4" /> Back to Care & Community
        </Link>
        <Card tone="sand" className="space-y-3">
          <div className="flex items-center gap-2 font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            <Lock className="h-4 w-4" />
            {role !== 'patient'
              ? 'Personal Care Calendar is private to Individual accounts'
              : 'Sign in or start anonymously to save appointments'}
          </div>
          <p className="text-sm text-[#3E4E47] dark:text-[#B9CBC2]">
            {role !== 'patient'
              ? 'Volunteer and Organisation roles cannot view personal appointment schedules or missed sessions.'
              : 'Create a free local Individual profile (or continue anonymously) so your care schedule stays private to your session.'}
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

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    await db.careAppointments.add({
      accountId: activeAccountId,
      ownerRole: role,
      title: title.trim(),
      providerName: providerName.trim() || 'Personal / Outpatient Support',
      date,
      time,
      type,
      status: 'upcoming',
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    });
    setTitle('');
    setProviderName('');
    setNotes('');
  };

  const handleStatusChange = async (item: CareAppointmentRecord, next: CareAppointmentRecord['status']) => {
    if (!item.id) return;
    await db.careAppointments.update(item.id, { status: next });
    if (next === 'missed_reschedule') {
      setRescheduleId(item.id);
      const nextWeek = new Date();
      nextWeek.setDate(nextWeek.getDate() + 3);
      setRescheduleDate(nextWeek.toISOString().slice(0, 10));
    }
  };

  const handleConfirmReschedule = async (id: number) => {
    if (!rescheduleDate) return;
    await db.careAppointments.update(id, {
      date: rescheduleDate,
      status: 'upcoming',
    });
    setRescheduleId(null);
  };

  return (
    <div className="space-y-5">
      <Link
        to="/care"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F5B45] hover:underline dark:text-[#8CC9E8]"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Care & Community
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-[#12372A] dark:text-[#ECF3EE]">
            Care Continuity Calendar
          </h1>
          <p className="mt-1 text-sm text-[#4A5B53] dark:text-[#B9CBC2]">
            Keep track of counselling visits, phone check-ins, and personal wellbeing goals offline. Missed appointments trigger gentle self-rescheduling — never institutional alerts.
          </p>
        </div>
        <StatusBadge status="FUNCTIONAL MVP" />
      </div>

      <Card>
        <form onSubmit={handleAdd} className="space-y-3">
          <h2 className="text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            Add appointment or check-in
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">Title</span>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Tele-MANAS follow-up call"
                className="mt-1 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
              />
            </label>
            <label className="block text-sm">
              <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">Provider / Place (optional)</span>
              <input
                type="text"
                value={providerName}
                onChange={(e) => setProviderName(e.target.value)}
                placeholder="e.g., Outpatient Desk / 14416"
                className="mt-1 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
              />
            </label>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <label className="block text-sm">
              <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">Type</span>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as CareAppointmentRecord['type'])}
                className="mt-1 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
              >
                <option value="Counselling">Counselling</option>
                <option value="Doctor Visit">Doctor Visit</option>
                <option value="Support Group">Support Group</option>
                <option value="Personal Goal">Personal Goal</option>
              </select>
            </label>
            <label className="block text-sm">
              <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">Date</span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
              />
            </label>
            <label className="block text-sm">
              <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">Time</span>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="mt-1 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
              />
            </label>
          </div>

          <label className="block text-sm">
            <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">Personal reminder note (optional)</span>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Ask about evening sleep routine"
              className="mt-1 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
            />
          </label>

          <Button type="submit" variant="primary">
            <Plus className="h-4 w-4" /> Save to Local Calendar
          </Button>
        </form>
      </Card>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
          Your Schedule ({appointments?.length ?? 0})
        </h2>

        {!appointments || appointments.length === 0 ? (
          <Card tone="sand">
            <p className="text-sm text-[#3E4E47] dark:text-[#B9CBC2]">
              No appointments added yet. Use the form above to track upcoming counselling or personal care check-ins.
            </p>
          </Card>
        ) : (
          appointments.map((item) => (
            <Card key={item.id} className="space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <Badge tone="indigo">{item.type}</Badge>
                    <Badge
                      tone={
                        item.status === 'attended'
                          ? 'teal'
                          : item.status === 'missed_reschedule'
                          ? 'amber'
                          : 'sand'
                      }
                    >
                      {item.status === 'attended'
                        ? 'Attended'
                        : item.status === 'missed_reschedule'
                        ? 'Needs Reschedule'
                        : 'Upcoming'}
                    </Badge>
                  </div>
                  <h3 className="text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2] mt-0.5 flex items-center gap-1.5">
                    <CalendarClock className="h-3.5 w-3.5" />
                    {item.date} at {item.time} · {item.providerName}
                  </p>
                  {item.notes && (
                    <p className="mt-1 text-xs text-[#3E4E47] dark:text-[#C5D8CE]">{item.notes}</p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => item.id && void db.careAppointments.delete(item.id)}
                  aria-label="Remove appointment"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#5A6B63] hover:bg-[#F4E9D5] dark:text-[#A9BCB3] dark:hover:bg-[#1E352D]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button
                  variant={item.status === 'attended' ? 'calm' : 'outline'}
                  onClick={() => void handleStatusChange(item, 'attended')}
                  className="text-xs min-h-[38px]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Mark Attended
                </Button>
                <Button
                  variant={item.status === 'missed_reschedule' ? 'saffron' : 'outline'}
                  onClick={() => void handleStatusChange(item, 'missed_reschedule')}
                  className="text-xs min-h-[38px]"
                >
                  <RefreshCw className="h-3.5 w-3.5" /> Missed — Gently Reschedule
                </Button>
              </div>

              {(item.status === 'missed_reschedule' || rescheduleId === item.id) && (
                <div className="rounded-xl bg-[#F4E9D5]/80 p-3 space-y-2.5 dark:bg-[#232D26]">
                  <div className="flex items-start gap-2 text-xs text-[#26332E] dark:text-[#D5E3DC]">
                    <HeartHandshake className="h-4 w-4 shrink-0 mt-0.5 text-[#1F5B45] dark:text-[#8CC9E8]" />
                    <span>
                      Missing a session happens — especially during exams or travel. No one is notified. Pick a calmer new date when you are ready.
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="date"
                      value={rescheduleDate || item.date}
                      onChange={(e) => setRescheduleDate(e.target.value)}
                      aria-label="New reschedule date"
                      className="min-h-[40px] rounded-xl border border-[#D5CEBF] bg-white px-2.5 text-xs text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
                    />
                    <Button
                      variant="primary"
                      onClick={() => item.id && void handleConfirmReschedule(item.id)}
                      className="text-xs min-h-[40px]"
                    >
                      Confirm New Date
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          ))
        )}
      </section>
    </div>
  );
};
