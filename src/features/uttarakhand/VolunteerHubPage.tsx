import React, { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  CalendarPlus,
  CheckCircle2,
  ClipboardCheck,
  HeartHandshake,
  Lock,
  Trash2,
} from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { StatusBadge } from '../../components/StatusBadge';
import { UTTARAKHAND_DISTRICTS } from '../../data/facilities';
import { useApp } from '../../app/AppContext';
import { awardSahyogPoints, db, recordLocalMetric } from '../../db/db';
import { getScopedVolunteerEvents } from '../../db/accountData';

const TRAINING_CHECKLIST = [
  'I understand volunteers share awareness & helplines — never medical diagnoses or dosage advice.',
  'I will never ask to see anyone’s private journal, self-check screen, or personal tracker.',
  'I know how to route emergencies immediately to 112 and confidential support to 14446 / 14416.',
  'I will use calm, stigma-free language during campus and family sessions.',
];

export const VolunteerHubPage: React.FC = () => {
  const { role, activeAccountId, selectedDistrict } = useApp();
  const canPlanEvents = Boolean(activeAccountId) && (role === 'volunteer' || role === 'organisation');
  const events = useLiveQuery(
    () => getScopedVolunteerEvents(activeAccountId, role),
    [activeAccountId, role]
  );

  const [title, setTitle] = useState('');
  const [district, setDistrict] = useState(selectedDistrict || 'Dehradun');
  const [campusOrVenue, setCampusOrVenue] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [participantsEstimate, setParticipantsEstimate] = useState(25);
  const [checkedSteps, setCheckedSteps] = useState<number[]>([0, 1]);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [notice, setNotice] = useState('');

  const handleAddEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !canPlanEvents) return;
    await db.volunteerEvents.add({
      accountId: activeAccountId,
      ownerRole: role,
      title: title.trim(),
      district,
      campusOrVenue: campusOrVenue.trim() || 'Campus Common Hall',
      date,
      participantsEstimate: Math.max(1, Number(participantsEstimate) || 15),
      status: 'Planned',
      isDemoData: false,
      createdAt: new Date().toISOString(),
    });
    await recordLocalMetric('volunteer_activity', district);
    await awardSahyogPoints('volunteer', `Planned volunteer event: ${title.trim()}`, 25);
    setTitle('');
    setCampusOrVenue('');
    setNotice('Event saved offline in your Volunteer Planner! +25 Sahyog Points awarded.');
  };

  const handleCompleteEvent = async (id?: number, eventTitle?: string) => {
    if (!id) return;
    await db.volunteerEvents.update(id, { status: 'Completed' });
    await awardSahyogPoints('volunteer', `Completed volunteer session: ${eventTitle || 'Session'}`, 25);
    setNotice('Marked completed! +25 Sahyog Points added to your trail.');
  };

  const toggleCheck = (idx: number) => {
    setCheckedSteps((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const completedCount = (events ?? []).filter((e) => e.status === 'Completed').length;
  const totalReach = (events ?? []).reduce((sum, e) => sum + e.participantsEstimate, 0);

  return (
    <div className="space-y-5">
      <Link
        to="/uttarakhand"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F5B45] hover:underline dark:text-[#8CC9E8]"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Uttarakhand Connect
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-[#12372A] dark:text-[#ECF3EE]">
            Nasha Mukt Mitra Volunteer Hub
          </h1>
          <p className="mt-1 text-sm text-[#4A5B53] dark:text-[#B9CBC2]">
            Role 2 workspace for family supporters, student volunteers, and community champions across Uttarakhand.
          </p>
        </div>
        <StatusBadge status="FUNCTIONAL MVP" />
      </div>

      {!canPlanEvents && (
        <Card tone="glacier" className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-[#12372A] dark:text-[#D5E9F3]">
            Sign in with a <strong>Volunteer / Supporter</strong> or <strong>Organisation</strong> account to plan and save outreach events to your personal log.
          </p>
          <div className="flex gap-2">
            <Link to="/register?role=volunteer">
              <Button variant="primary" className="text-xs min-h-[38px]">
                Register as Volunteer
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" className="text-xs min-h-[38px]">
                Login
              </Button>
            </Link>
          </div>
        </Card>
      )}

      {/* Strict Privacy Boundary Notice */}
      <Card tone="sand" className="flex items-start gap-2.5 text-xs text-[#3E4E47] dark:text-[#D5DFDA]">
        <Lock className="h-4 w-4 shrink-0 mt-0.5 text-[#9B6B1E] dark:text-[#E6A84A]" />
        <span>
          <strong>Volunteer Privacy Safeguard:</strong> Volunteers and supporters never have access to any individual’s private journal, self-check results, or personal recovery logs. Your impact is measured strictly through awareness sessions and positive community events.
        </span>
      </Card>

      {/* Aggregate Contribution Summary */}
      <div className="grid gap-3 sm:grid-cols-3">
        <Card tone="teal">
          <p className="text-xs text-[#26332E] dark:text-[#B9CBC2]">Planned / Logged Events</p>
          <p className="text-2xl font-bold text-[#12372A] dark:text-[#ECF3EE]">
            {events?.length ?? 0}
          </p>
        </Card>
        <Card tone="glacier">
          <p className="text-xs text-[#26332E] dark:text-[#B9CBC2]">Completed Sessions</p>
          <p className="text-2xl font-bold text-[#12372A] dark:text-[#ECF3EE]">
            {completedCount}
          </p>
        </Card>
        <Card tone="sand">
          <p className="text-xs text-[#26332E] dark:text-[#B9CBC2]">Est. Aggregate Reach</p>
          <p className="text-2xl font-bold text-[#12372A] dark:text-[#ECF3EE]">
            {totalReach} people
          </p>
        </Card>
      </div>

      {notice && (
        <div className="flex items-center gap-2 rounded-2xl bg-[#D9EBDD] px-4 py-3 text-sm text-[#12372A] dark:bg-[#193A2E] dark:text-[#D9EBDD]">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {/* Awareness Kit Quick Links */}
      <Card className="space-y-3">
        <div className="flex items-center gap-2 text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
          <BookOpen className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" />
          Offline Volunteer Awareness Kit
        </div>
        <div className="grid gap-2 sm:grid-cols-3">
          <Link to="/myth-vs-fact">
            <Button variant="outline" fullWidth className="text-xs">Myth vs Fact Quiz Deck</Button>
          </Link>
          <Link to="/local-voice">
            <Button variant="outline" fullWidth className="text-xs">Hindi / Garhwali / Kumaoni Scripts</Button>
          </Link>
          <Link to="/naloxone">
            <Button variant="outline" fullWidth className="text-xs">Overdose & 112 Safety Guide</Button>
          </Link>
        </div>
      </Card>

      {/* Working Event Planner */}
      <Card>
        <form onSubmit={handleAddEvent} className="space-y-3">
          <div className="flex items-center gap-2 text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            <CalendarPlus className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" />
            Volunteer Event Planner (Offline IndexedDB)
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">Event title</span>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Evening Sports & Myth-Busting Booth"
                className="mt-1 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
              />
            </label>
            <label className="block text-sm">
              <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">Campus or venue</span>
              <input
                type="text"
                value={campusOrVenue}
                onChange={(e) => setCampusOrVenue(e.target.value)}
                placeholder="e.g., College Courtyard / NSS Hall"
                className="mt-1 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
              />
            </label>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <label className="block text-sm">
              <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">District</span>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="mt-1 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
              >
                {UTTARAKHAND_DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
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
              <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">Est. Participants</span>
              <input
                type="number"
                min={1}
                max={2000}
                value={participantsEstimate}
                onChange={(e) => setParticipantsEstimate(Number(e.target.value))}
                className="mt-1 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
              />
            </label>
          </div>

          <Button type="submit" variant="primary" disabled={!canPlanEvents}>
            {canPlanEvents ? 'Add Awareness Event (+25 Sahyog Pts)' : 'Log in as Volunteer or Organisation to save'}
          </Button>
        </form>
      </Card>

      {/* Events List */}
      <section className="space-y-2.5">
        <h2 className="text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
          Planned & Completed Volunteer Events
        </h2>
        {(events ?? []).map((ev) => (
          <Card key={ev.id} className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                <Badge tone={ev.status === 'Completed' ? 'teal' : 'sand'}>{ev.status}</Badge>
                <Badge tone="indigo">{ev.district}</Badge>
                {ev.isDemoData && <Badge tone="amber">DEMO DATA</Badge>}
              </div>
              <p className="text-sm font-semibold text-[#12372A] dark:text-[#ECF3EE]">{ev.title}</p>
              <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2]">
                {ev.date} · {ev.campusOrVenue} · ~{ev.participantsEstimate} participants
              </p>
            </div>
            <div className="flex items-center gap-2">
              {ev.status !== 'Completed' && (
                <Button
                  variant="calm"
                  onClick={() => void handleCompleteEvent(ev.id, ev.title)}
                  className="text-xs min-h-[38px]"
                >
                  Mark Completed
                </Button>
              )}
              <button
                type="button"
                onClick={() => ev.id && void db.volunteerEvents.delete(ev.id)}
                aria-label="Delete volunteer event"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#5A6B63] hover:bg-[#F4E9D5] dark:text-[#A9BCB3] dark:hover:bg-[#1E352D]"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </Card>
        ))}
      </section>

      {/* Volunteer Readiness Checklist + Quick Ethics Quiz */}
      <div className="grid gap-3 sm:grid-cols-2">
        <Card className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            <ClipboardCheck className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" />
            Volunteer Safeguarding Checklist ({checkedSteps.length}/{TRAINING_CHECKLIST.length})
          </div>
          <div className="space-y-2">
            {TRAINING_CHECKLIST.map((line, i) => (
              <label key={line} className="flex items-start gap-2.5 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={checkedSteps.includes(i)}
                  onChange={() => toggleCheck(i)}
                  className="mt-0.5 h-4 w-4 accent-[#1F5B45]"
                />
                <span className="text-[#26332E] dark:text-[#D5E3DC]">{line}</span>
              </label>
            ))}
          </div>
        </Card>

        <Card tone="teal" className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            <HeartHandshake className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" />
            Quick Volunteer Ethics Check
          </div>
          <p className="text-xs text-[#26332E] dark:text-[#C5D8CE]">
            A classmate quietly tells you they feel overwhelmed after a workshop and asks what medicine they should take to stop shaking. What is the right volunteer action?
          </p>
          <div className="space-y-1.5">
            {[
              'Recommend a pharmacy tablet you read about online',
              'Listen calmly, do not give medical advice, and help them call 14446 / a doctor (or 112 if medically urgent)',
            ].map((opt, idx) => (
              <button
                key={opt}
                type="button"
                onClick={() => setQuizAnswer(idx)}
                className={`w-full text-left rounded-xl border p-2.5 text-xs cursor-pointer ${
                  quizAnswer === idx
                    ? idx === 1
                      ? 'border-[#1F5B45] bg-white font-semibold text-[#12372A]'
                      : 'border-[#E6A84A] bg-[#F4E9D5] text-[#5E4014]'
                    : 'border-[#B8D8C1] bg-white/75 text-[#26332E] dark:bg-[#13241E] dark:text-[#ECF3EE]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
          {quizAnswer !== null && (
            <p className="text-xs font-medium text-[#12372A] dark:text-[#D9EBDD]">
              {quizAnswer === 1
                ? 'Spot on! Withdrawal symptoms can require qualified medical supervision — volunteers bridge safely to doctors and helplines.'
                : 'Not safe — volunteers must never suggest medications or dosages. Always route to qualified medical care, 14446, or 112.'}
            </p>
          )}
        </Card>
      </div>
    </div>
  );
};
