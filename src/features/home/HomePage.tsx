import React, { useMemo } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  Activity,
  Award,
  BarChart3,
  BookOpen,
  CalendarClock,
  ChevronRight,
  Compass,
  EyeOff,
  FileBadge,
  FileText,
  Footprints,
  Heart,
  HeartHandshake,
  LifeBuoy,
  Map,
  PauseCircle,
  Sparkles,
  UserCog,
  Wind,
} from 'lucide-react';
import {
  getScopedCareAppointments,
  getScopedEngagementActivities,
  getScopedJeevanSetu,
  getScopedJournalEntries,
  getScopedMovementLogs,
  getScopedPledges,
} from '../../db/accountData';
import { useApp } from '../../app/AppContext';
import { SAHYOG_BADGES, SAHYOG_TRAIL_STAGES } from '../../data/innovationData';
import { LEARN_TOPICS } from '../../data/learnTopics';
import { SahyogTrailIllustration } from '../../components/SahyogTrailIllustration';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { PrivacyNotice } from '../../components/PrivacyNotice';
import { PWAInstallButton } from '../../components/PWAInstallButton';

export const HomePage: React.FC = () => {
  const {
    t,
    language,
    authMode,
    activeAccount,
    activeAccountId,
    displayName,
    role,
    selectedDistrict,
    stealthMode,
    pauseWeek,
    setPauseWeek,
  } = useApp();

  const engagementList =
    useLiveQuery(
      () => getScopedEngagementActivities(activeAccountId),
      [activeAccountId]
    ) ?? [];
  const pledges =
    useLiveQuery(() => getScopedPledges(activeAccountId), [activeAccountId]) ?? [];
  const jeevanState = useLiveQuery(
    () => getScopedJeevanSetu(activeAccountId, role),
    [activeAccountId, role]
  );
  const journalEntries =
    useLiveQuery(
      () => getScopedJournalEntries(activeAccountId, role),
      [activeAccountId, role]
    ) ?? [];
  const movementLogs =
    useLiveQuery(
      () => getScopedMovementLogs(activeAccountId, role),
      [activeAccountId, role]
    ) ?? [];
  const appointments =
    useLiveQuery(
      () => getScopedCareAppointments(activeAccountId, role),
      [activeAccountId, role]
    ) ?? [];

  const totalPoints = useMemo(
    () => engagementList.reduce((sum, item) => sum + item.points, 0),
    [engagementList]
  );

  const stageIndex = useMemo(() => {
    const idx = SAHYOG_TRAIL_STAGES.findIndex(
      (s) => totalPoints >= s.minPoints && totalPoints <= s.maxPoints
    );
    return idx === -1 ? SAHYOG_TRAIL_STAGES.length - 1 : idx;
  }, [totalPoints]);

  const currentStage = SAHYOG_TRAIL_STAGES[stageIndex];
  const nextStage = SAHYOG_TRAIL_STAGES[stageIndex + 1];

  const earnedBadgeIds = useMemo(() => {
    const types = new Set(engagementList.map((e) => e.actionType));
    const earned = new Set<string>();
    if (engagementList.length >= 1) earned.add('first-step');
    if (
      types.has('learn') ||
      types.has('myth_fact') ||
      types.has('learning_path') ||
      types.has('naloxone')
    )
      earned.add('curious-mind');
    if (types.has('calmnow')) earned.add('calm-breath');
    if (types.has('movement') || movementLogs.length > 0) earned.add('steady-mover');
    if (types.has('support_plan')) earned.add('support-planner');
    if (types.has('campaign') || types.has('volunteer') || pledges.length > 0)
      earned.add('community-helper');
    return earned;
  }, [engagementList, movementLogs.length, pledges.length]);

  const weeklyActivityCount = useMemo(() => {
    const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    return engagementList.filter((e) => new Date(e.createdAt).getTime() >= weekAgo).length;
  }, [engagementList]);

  // Personalise recommended guides using the user's selected goals & interests
  const recommendedTopics = useMemo(() => {
    const profile = activeAccount?.individualProfile;
    if (!profile) return LEARN_TOPICS.slice(0, 3);
    const goalText = [...profile.personalGoals, ...profile.interests].join(' ').toLowerCase();
    const scored = LEARN_TOPICS.map((topic) => {
      let score = 0;
      if (goalText.includes('tobacco') || goalText.includes('nicotine')) {
        if (topic.slug.includes('tobacco') || topic.slug.includes('nicotine')) score += 3;
      }
      if (goalText.includes('stress') || goalText.includes('calm') || goalText.includes('sleep')) {
        if (topic.slug.includes('alcohol') || topic.slug.includes('cannabis')) score += 2;
      }
      if (goalText.includes('family') || goalText.includes('friend')) {
        if (topic.slug.includes('opioid') || topic.slug.includes('prescription')) score += 2;
      }
      return { topic, score };
    });
    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((s) => s.topic);
  }, [activeAccount]);

  // Routing discipline: never auto-open dashboard for a fresh visitor; route roles to their dashboards
  if (authMode === 'welcome') {
    return <Navigate to="/welcome" replace />;
  }
  if (authMode === 'explore' && !activeAccount) {
    return <Navigate to="/discover" replace />;
  }
  if (activeAccount?.role === 'volunteer') {
    return <Navigate to="/dashboard/volunteer" replace />;
  }
  if (activeAccount?.role === 'organisation') {
    return <Navigate to="/dashboard/organisation" replace />;
  }

  // Stealth Mode neutral Home view
  if (stealthMode) {
    return (
      <div className="space-y-5">
        <Card className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#12372A] dark:text-[#FAF9F4]">
              <EyeOff className="h-4 w-4" aria-hidden="true" />
              <span>Discreet View Active</span>
            </div>
            <Link to="/stealth">
              <Button variant="outline">Settings</Button>
            </Link>
          </div>
          <p className="text-xs text-[#4D6159] dark:text-[#A9C2B6] leading-relaxed">
            Personal details, wellbeing metrics, and sensitive banners are minimised on this home
            screen. All tools remain accessible via navigation.
          </p>
        </Card>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link to="/calmnow" className="block">
            <Card className="hover:border-[#1F5B45] transition-colors">
              <p className="text-sm font-semibold text-[#12372A] dark:text-[#FAF9F4]">
                2-Minute Breathing Pause
              </p>
              <p className="mt-1 text-xs text-[#4D6159] dark:text-[#A9C2B6]">
                Calm pacing &amp; quiet grounding
              </p>
            </Card>
          </Link>
          <Link to="/journal" className="block">
            <Card className="hover:border-[#1F5B45] transition-colors">
              <p className="text-sm font-semibold text-[#12372A] dark:text-[#FAF9F4]">
                Personal Notes
              </p>
              <p className="mt-1 text-xs text-[#4D6159] dark:text-[#A9C2B6]">
                Local notes with optional AES-GCM lock
              </p>
            </Card>
          </Link>
          <Link to="/learn" className="block">
            <Card className="hover:border-[#1F5B45] transition-colors">
              <p className="text-sm font-semibold text-[#12372A] dark:text-[#FAF9F4]">
                Reading Library
              </p>
              <p className="mt-1 text-xs text-[#4D6159] dark:text-[#A9C2B6]">
                Offline guides &amp; quizzes
              </p>
            </Card>
          </Link>
          <Link to="/help" className="block">
            <Card tone="sand" className="hover:border-[#1F5B45] transition-colors">
              <p className="text-sm font-semibold text-[#12372A] dark:text-[#FAF9F4]">
                Emergency &amp; Support Numbers
              </p>
              <p className="mt-1 text-xs text-[#4D6159] dark:text-[#A9C2B6]">
                112 · 14446 · 14416 (always accessible)
              </p>
            </Card>
          </Link>
        </div>
      </div>
    );
  }

  const completedMilestonesCount = Object.values(jeevanState?.milestones ?? {}).filter(
    (s) => s === 'completed'
  ).length;
  const upcomingApptsCount = appointments.filter((a) => a.status === 'upcoming').length;
  const profile = activeAccount?.individualProfile;

  const individualTools = [
    {
      to: '/calmnow',
      title: 'CalmNow Toolkit',
      meta: 'Breathing & grounding',
      icon: Wind,
    },
    {
      to: '/journal',
      title: 'Private Journal',
      meta: `${journalEntries.length} ${journalEntries.length === 1 ? 'entry' : 'entries'} saved`,
      icon: FileText,
    },
    {
      to: '/jeevansetu',
      title: 'Fresh Start Milestones',
      meta: `${completedMilestonesCount}/4 milestones`,
      icon: Sparkles,
    },
    {
      to: '/movement',
      title: 'Movement Tracker',
      meta: `${movementLogs.length} ${movementLogs.length === 1 ? 'session' : 'sessions'} logged`,
      icon: Footprints,
    },
    {
      to: '/support-plan',
      title: 'Personal Support Plan',
      meta: 'Offline safety & coping card',
      icon: HeartHandshake,
    },
    {
      to: '/districts',
      title: 'District Navigator',
      meta: `${selectedDistrict} & 13 districts`,
      icon: Map,
    },
    {
      to: '/passport',
      title: 'Offline Help Passport',
      meta: 'Printable non-clinical card',
      icon: FileBadge,
    },
    {
      to: '/calendar',
      title: 'Care Calendar',
      meta: `${upcomingApptsCount} upcoming`,
      icon: CalendarClock,
    },
  ];

  return (
    <div className="space-y-5">
      {/* Personalised Greeting & Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#1F5B45] dark:text-[#8CC9E8]">
            {t.greeting}, {displayName} · {selectedDistrict}
            {profile?.state ? `, ${profile.state}` : ', Uttarakhand'}
          </p>
          <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-[#12372A] dark:text-[#FAF9F4]">
            Your Sahyog Trail
          </h1>
          <p className="text-xs text-[#4D6159] dark:text-[#A9C2B6]">
            {activeAccount?.isAnonymous
              ? 'Anonymous Individual Session · Local browser storage only'
              : 'Individual Workspace · Private to your account on this browser'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link to="/reports">
            <Button variant="calm">
              <BarChart3 className="h-4 w-4" aria-hidden="true" />
              My Report
            </Button>
          </Link>
          <Link to="/profile">
            <Button variant="outline">
              <UserCog className="h-4 w-4" aria-hidden="true" />
              Profile
            </Button>
          </Link>
        </div>
      </div>

      {/* Personalised Goals Strip (if chosen during registration) */}
      {profile && profile.personalGoals.length > 0 && (
        <Card tone="sand" className="space-y-1.5">
          <p className="text-xs font-semibold text-[#12372A] dark:text-[#FAF9F4]">
            Your chosen focus areas
          </p>
          <p className="text-xs text-[#3E4E47] dark:text-[#D5DFDA]">
            {profile.personalGoals.join(' · ')}
          </p>
        </Card>
      )}

      {/* Signature Sahyog Trail Visual Card */}
      <Card className="space-y-4">
        <SahyogTrailIllustration points={totalPoints} currentStageIndex={stageIndex} />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#4D6159] dark:text-[#A9C2B6]">
              Current stage ({stageIndex + 1} of 5)
            </p>
            <h2 className="text-lg font-semibold text-[#12372A] dark:text-[#FAF9F4]">
              {currentStage.name}
            </h2>
            <p className="text-xs text-[#4D6159] dark:text-[#A9C2B6] mt-0.5 leading-relaxed">
              {currentStage.description}
            </p>
          </div>
          <div className="rounded-2xl bg-[#F4E9D5] px-4 py-2.5 text-right dark:bg-[#24342C]">
            <p className="text-[11px] font-medium text-[#4E3B1F] dark:text-[#F4E9D5]">
              Sahyog Points
            </p>
            <p className="text-2xl font-semibold text-[#12372A] dark:text-[#E6A84A] tabular-nums">
              {totalPoints}
            </p>
            {nextStage && (
              <p className="text-[11px] text-[#4D6159] dark:text-[#A9C2B6] tabular-nums">
                {Math.max(0, nextStage.minPoints - totalPoints)} pts to {nextStage.name}
              </p>
            )}
          </div>
        </div>

        {/* Weekly Rhythm & Pause Week */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#FAF9F4] border border-[#E2DDD0] p-3 dark:bg-[#101F1A] dark:border-[#27443A]">
          <div>
            <p className="text-xs font-semibold text-[#12372A] dark:text-[#FAF9F4]">
              Weekly Rhythm:{' '}
              <span className="tabular-nums text-[#1F5B45] dark:text-[#8CC9E8]">
                {pauseWeek
                  ? 'Paused gently (Pause Week active)'
                  : `${weeklyActivityCount} voluntary ${
                      weeklyActivityCount === 1 ? 'activity' : 'activities'
                    } this week`}
              </span>
            </p>
            <p className="text-[11px] text-[#4D6159] dark:text-[#A9C2B6] mt-0.5">
              Earned strictly from your own voluntary learning, calm, movement &amp; community steps.
            </p>
          </div>
          <Button
            variant={pauseWeek ? 'saffron' : 'outline'}
            onClick={() => void setPauseWeek(!pauseWeek)}
          >
            <PauseCircle className="h-4 w-4" aria-hidden="true" />
            {pauseWeek ? 'Resume rhythm' : 'Pause Week'}
          </Button>
        </div>
      </Card>

      {/* Individual Personalised Quick Tools Grid */}
      <section aria-labelledby="ind-tools-heading" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2
            id="ind-tools-heading"
            className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]"
          >
            Your personal wellbeing &amp; navigation tools
          </h2>
          <Link to="/tracker" className="text-xs font-semibold text-[#1F5B45] underline dark:text-[#8CC9E8]">
            Recovery Tracker →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {individualTools.map(({ to, title, meta, icon: Icon }) => (
            <Link key={to} to={to} className="block group">
              <Card className="h-full flex flex-col justify-between gap-2.5 hover:border-[#1F5B45] transition-colors">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D9EBDD]/80 text-[#12372A] dark:bg-[#1C3D31] dark:text-[#8CC9E8]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <ChevronRight className="h-4 w-4 text-[#4D6159] group-hover:translate-x-0.5 transition-transform" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#12372A] dark:text-[#FAF9F4]">{title}</p>
                  <p className="text-xs text-[#4D6159] dark:text-[#A9C2B6] mt-0.5">{meta}</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Personalised Learning Recommendations + Immediate Support */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#12372A] dark:text-[#FAF9F4]">
              <BookOpen className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" aria-hidden="true" />
              <span>Recommended for Your Goals</span>
            </div>
            <Link to="/learn" className="text-xs font-medium text-[#1F5B45] underline dark:text-[#8CC9E8]">
              All 6
            </Link>
          </div>
          <div className="space-y-2">
            {recommendedTopics.map((topic) => (
              <Link
                key={topic.slug}
                to={`/learn/${topic.slug}`}
                className="flex items-center justify-between gap-2 rounded-xl border border-[#E7E2D6] bg-[#FAF9F4] px-3 py-2.5 text-xs hover:border-[#1F5B45] dark:border-[#243B32] dark:bg-[#101F1A]"
              >
                <span className="font-medium text-[#12372A] dark:text-[#FAF9F4]">{topic.title}</span>
                <span className="text-[#4D6159] dark:text-[#A9C2B6]">{topic.readingTime}</span>
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <Link to="/myth-vs-fact">
              <Button variant="outline" className="text-xs min-h-[38px]">
                <Compass className="h-3.5 w-3.5" /> Myth vs Fact
              </Button>
            </Link>
            <Link to="/learning-paths">
              <Button variant="outline" className="text-xs min-h-[38px]">
                <Award className="h-3.5 w-3.5" /> Learning Paths
              </Button>
            </Link>
          </div>
        </Card>

        <Card tone="pine" className="flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#FAF9F4]">
              <LifeBuoy className="h-4 w-4 text-[#E6A84A]" aria-hidden="true" />
              <span>Human Support Always Within Reach</span>
            </div>
            <p className="text-xs text-[#D9EBDD] leading-relaxed">
              {t.emergencyLine} Free, confidential, and available 24×7 without sharing any personal
              account details.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/help">
              <Button variant="saffron">Open Helplines</Button>
            </Link>
            <Link to="/tracker">
              <Button
                variant="outline"
                className="!bg-white/10 !text-[#FAF9F4] !border-white/25 hover:!bg-white/20"
              >
                <Activity className="h-4 w-4" /> Daily Check-In
              </Button>
            </Link>
          </div>
        </Card>
      </div>

      {/* Earned Positive Badges (6 Badges) */}
      <Card className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]">
            Positive Engagement Badges ({earnedBadgeIds.size}/6)
          </h2>
          <Badge tone="teal">{totalPoints} pts</Badge>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {SAHYOG_BADGES.map((badge) => {
            const unlocked = earnedBadgeIds.has(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-xl border p-3 text-xs transition-colors ${
                  unlocked
                    ? 'border-[#B4D5BC] bg-[#D9EBDD]/60 text-[#12372A] dark:border-[#2E624F] dark:bg-[#193B2F] dark:text-[#ECF3EE]'
                    : 'border-[#E7E2D6] bg-[#FAF9F4] text-[#6B7E76] dark:border-[#243B32] dark:bg-[#101F1A] dark:text-[#7E988C]'
                }`}
              >
                <div className="flex items-center justify-between gap-1 font-semibold">
                  <span>{badge.name}</span>
                  <span>{unlocked ? 'Earned' : 'Open'}</span>
                </div>
                <p className="mt-1 text-[11px] leading-snug opacity-90">{badge.criteriaAction}</p>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Supportive Daily Message */}
      <Card tone="glacier" className="flex items-start gap-3">
        <Heart className="h-5 w-5 shrink-0 mt-0.5 text-[#12372A] dark:text-[#8CC9E8]" aria-hidden="true" />
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#12372A] dark:text-[#8CC9E8]">
            Supportive daily note
          </p>
          <p className="text-sm text-[#26332E] dark:text-[#ECF3EE] leading-relaxed">
            {t.dailySupportMessage}
          </p>
        </div>
      </Card>

      <div className="md:hidden">
        <PWAInstallButton />
      </div>

      <PrivacyNotice language={language} />
    </div>
  );
};
