import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  Award,
  BarChart3,
  BookOpen,
  CalendarPlus,
  ChevronRight,
  Clock,
  Flag,
  GraduationCap,
  HeartHandshake,
  History,
  Lock,
  MapPin,
  Mic,
  ShieldCheck,
  UserCog,
} from 'lucide-react';
import { useApp } from '../../app/AppContext';
import {
  getScopedEngagementActivities,
  getScopedLearningPaths,
  getScopedMetricEvents,
  getScopedPledges,
  getScopedVolunteerEvents,
} from '../../db/accountData';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { EmptyState } from '../../components/EmptyState';

export const VolunteerDashboardPage: React.FC = () => {
  const { authMode, activeAccount, activeAccountId, displayName } = useApp();

  const events =
    useLiveQuery(
      () => getScopedVolunteerEvents(activeAccountId, 'volunteer'),
      [activeAccountId]
    ) ?? [];
  const activities =
    useLiveQuery(
      () => getScopedEngagementActivities(activeAccountId),
      [activeAccountId]
    ) ?? [];
  const learningPaths =
    useLiveQuery(
      () => getScopedLearningPaths(activeAccountId),
      [activeAccountId]
    ) ?? [];
  const metrics =
    useLiveQuery(() => getScopedMetricEvents(activeAccountId), [activeAccountId]) ?? [];
  const pledges =
    useLiveQuery(() => getScopedPledges(activeAccountId), [activeAccountId]) ?? [];

  if (authMode === 'welcome') return <Navigate to="/welcome" replace />;
  if (!activeAccount || activeAccount.role !== 'volunteer') {
    return (
      <div className="space-y-4">
        <Card tone="sand" className="space-y-3">
          <h1 className="text-lg font-bold text-[#12372A] dark:text-[#FAF9F4]">
            Volunteer / Supporter Dashboard
          </h1>
          <p className="text-sm text-[#3E4E47] dark:text-[#C5D8CE]">
            Please sign in or register with a Volunteer / Supporter account to access your
            personalised volunteer dashboard.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link to="/register?role=volunteer">
              <Button variant="primary">Register as Volunteer</Button>
            </Link>
            <Link to="/login">
              <Button variant="outline">Log In</Button>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  const profile = activeAccount.volunteerProfile;
  const completedEvents = events.filter((e) => e.status === 'Completed').length;
  const campaignsJoined = metrics.filter((m) => m.eventType === 'campaign_joined').length;
  const completedTrainings = learningPaths.filter((lp) => lp.quizPassed).length;
  const totalPoints = activities.reduce((sum, a) => sum + a.points, 0);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#1F5B45] dark:text-[#8CC9E8]">
            Volunteer / Supporter Dashboard · {profile?.district || 'Uttarakhand'}
          </p>
          <h1 className="mt-0.5 text-2xl font-bold text-[#12372A] dark:text-[#FAF9F4]">
            Welcome, {displayName}
          </h1>
          <p className="text-xs text-[#4D6159] dark:text-[#A9C2B6]">
            {profile?.volunteerCategory || 'Nasha Mukt Mitra'}
            {profile?.institutionOrOrg ? ` · ${profile.institutionOrOrg}` : ''}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to="/reports">
            <Button variant="calm">
              <BarChart3 className="h-4 w-4" aria-hidden="true" />
              Volunteer Report
            </Button>
          </Link>
          <Link to="/profile">
            <Button variant="outline">
              <UserCog className="h-4 w-4" aria-hidden="true" />
              Edit Profile
            </Button>
          </Link>
        </div>
      </div>

      {/* Strict Privacy Boundary Banner */}
      <Card tone="sand" className="flex items-start gap-2.5 text-xs text-[#3E4E47] dark:text-[#D5DFDA]">
        <Lock className="h-4 w-4 shrink-0 mt-0.5 text-[#9B6B1E] dark:text-[#E6A84A]" aria-hidden="true" />
        <span>
          <strong>Role Privacy Safeguard:</strong> Volunteer accounts focus strictly on awareness,
          events, family guidance, and positive campaigns. Volunteers cannot view any individual’s
          private journal, self-check records, or recovery logs.
        </span>
      </Card>

      {/* Volunteer Profile Card */}
      <Card tone="teal" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#12372A] dark:text-[#FAF9F4]">
            <ShieldCheck className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" aria-hidden="true" />
            <span>Your Volunteer Profile</span>
          </div>
          <Badge tone="teal">{profile?.volunteerCategory || 'Volunteer'}</Badge>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-3 text-xs text-[#26332E] dark:text-[#D5E3DC]">
          <div>
            <span className="block text-[#4D6159] dark:text-[#98B2A6]">Location</span>
            <strong className="inline-flex items-center gap-1 mt-0.5">
              <MapPin className="h-3.5 w-3.5" />
              {profile?.district}, {profile?.state}
            </strong>
          </div>
          <div>
            <span className="block text-[#4D6159] dark:text-[#98B2A6]">Availability</span>
            <strong className="inline-flex items-center gap-1 mt-0.5">
              <Clock className="h-3.5 w-3.5" />
              {profile?.availability || 'Not specified'}
            </strong>
          </div>
          <div>
            <span className="block text-[#4D6159] dark:text-[#98B2A6]">Languages</span>
            <strong className="block mt-0.5">{profile?.languages.join(', ') || '—'}</strong>
          </div>
        </div>
        {profile && profile.areasOfInterest.length > 0 && (
          <p className="text-xs text-[#26332E] dark:text-[#C5D8CE]">
            <strong>Focus areas:</strong> {profile.areasOfInterest.join(' · ')}
          </p>
        )}
      </Card>

      {/* Contribution Summary (100% real account-scoped counts — never fabricated!) */}
      <section aria-labelledby="vol-contrib-heading" className="space-y-2.5">
        <h2
          id="vol-contrib-heading"
          className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]"
        >
          Contribution Summary (Your Local Activity)
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Card>
            <p className="text-xs text-[#4D6159] dark:text-[#A9C2B6]">Events Organised</p>
            <p className="mt-1 text-2xl font-bold text-[#12372A] dark:text-[#FAF9F4] tabular-nums">
              {events.length}
            </p>
            <p className="text-[11px] text-[#4D6159] dark:text-[#A9C2B6]">
              {completedEvents} completed
            </p>
          </Card>
          <Card>
            <p className="text-xs text-[#4D6159] dark:text-[#A9C2B6]">Trainings Passed</p>
            <p className="mt-1 text-2xl font-bold text-[#12372A] dark:text-[#FAF9F4] tabular-nums">
              {completedTrainings}
            </p>
            <p className="text-[11px] text-[#4D6159] dark:text-[#A9C2B6]">Learning paths</p>
          </Card>
          <Card>
            <p className="text-xs text-[#4D6159] dark:text-[#A9C2B6]">Campaigns &amp; Pledges</p>
            <p className="mt-1 text-2xl font-bold text-[#12372A] dark:text-[#FAF9F4] tabular-nums">
              {campaignsJoined + pledges.length}
            </p>
            <p className="text-[11px] text-[#4D6159] dark:text-[#A9C2B6]">
              {campaignsJoined} joined · {pledges.length} pledges
            </p>
          </Card>
          <Card>
            <p className="text-xs text-[#4D6159] dark:text-[#A9C2B6]">Community Points</p>
            <p className="mt-1 text-2xl font-bold text-[#1F5B45] dark:text-[#E6A84A] tabular-nums">
              {totalPoints}
            </p>
            <p className="text-[11px] text-[#4D6159] dark:text-[#A9C2B6]">Voluntary actions</p>
          </Card>
        </div>
      </section>

      {/* Campaign Toolkit, Events, Training & Community Engagement */}
      <div className="grid gap-3 sm:grid-cols-2">
        <Card className="space-y-3">
          <div className="flex items-center gap-2 text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]">
            <BookOpen className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" aria-hidden="true" />
            <span>Campaign Toolkit</span>
          </div>
          <p className="text-xs text-[#4D6159] dark:text-[#B9CBC2]">
            Offline educational materials for hostel booths, college workshops, and parent circles.
          </p>
          <div className="grid gap-2">
            <Link
              to="/myth-vs-fact"
              className="flex items-center justify-between rounded-xl border border-[#E2DDD0] bg-[#FAF9F4] px-3 py-2.5 text-xs font-medium hover:border-[#1F5B45] dark:border-[#27443A] dark:bg-[#101F1A]"
            >
              <span>Myth vs Fact Interactive Deck</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
            <Link
              to="/local-voice"
              className="flex items-center justify-between rounded-xl border border-[#E2DDD0] bg-[#FAF9F4] px-3 py-2.5 text-xs font-medium hover:border-[#1F5B45] dark:border-[#27443A] dark:bg-[#101F1A]"
            >
              <span className="inline-flex items-center gap-1.5">
                <Mic className="h-3.5 w-3.5" /> Hindi / Garhwali / Kumaoni Voice Scripts
              </span>
              <ChevronRight className="h-4 w-4" />
            </Link>
            <Link
              to="/naloxone"
              className="flex items-center justify-between rounded-xl border border-[#E2DDD0] bg-[#FAF9F4] px-3 py-2.5 text-xs font-medium hover:border-[#1F5B45] dark:border-[#27443A] dark:bg-[#101F1A]"
            >
              <span>Overdose &amp; 112 Emergency Awareness Guide</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </Card>

        <Card className="space-y-3">
          <div className="flex items-center gap-2 text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]">
            <CalendarPlus className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" aria-hidden="true" />
            <span>Events, Training &amp; Community</span>
          </div>
          <p className="text-xs text-[#4D6159] dark:text-[#B9CBC2]">
            Plan local sessions, complete volunteer ethics training, and participate in #NashaMuktYuva
            drives.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link to="/volunteer">
              <Button variant="primary">
                <CalendarPlus className="h-4 w-4" /> Manage Events ({events.length})
              </Button>
            </Link>
            <Link to="/learning-paths">
              <Button variant="outline">
                <GraduationCap className="h-4 w-4" /> Volunteer Training
              </Button>
            </Link>
            <Link to="/campaigns">
              <Button variant="outline">
                <Flag className="h-4 w-4" /> Campus Campaigns
              </Button>
            </Link>
            <Link to="/family">
              <Button variant="outline">
                <HeartHandshake className="h-4 w-4" /> Family Corner
              </Button>
            </Link>
            <Link to="/pledge">
              <Button variant="outline">
                <Award className="h-4 w-4" /> Digital Pledge
              </Button>
            </Link>
          </div>
        </Card>
      </div>

      {/* Activity History */}
      <section aria-labelledby="vol-history-heading" className="space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" aria-hidden="true" />
            <h2
              id="vol-history-heading"
              className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]"
            >
              Your Recent Volunteer Activity
            </h2>
          </div>
          <Link to="/reports" className="text-xs font-semibold text-[#1F5B45] underline dark:text-[#8CC9E8]">
            Full Report →
          </Link>
        </div>

        {activities.length === 0 ? (
          <EmptyState
            title="No volunteer activities logged yet"
            description="Plan your first awareness session in the Volunteer Event Planner, join a campaign, or complete a training module to build your contribution record."
            action={
              <Link to="/volunteer">
                <Button variant="primary">Plan First Awareness Event</Button>
              </Link>
            }
          />
        ) : (
          <div className="space-y-2">
            {activities.slice(0, 5).map((act) => (
              <Card key={act.id} className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#12372A] dark:text-[#FAF9F4] truncate">
                    {act.label}
                  </p>
                  <p className="text-[11px] text-[#4D6159] dark:text-[#A9C2B6]">
                    {new Date(act.createdAt).toLocaleString()}
                  </p>
                </div>
                <Badge tone="teal">+{act.points} pts</Badge>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
