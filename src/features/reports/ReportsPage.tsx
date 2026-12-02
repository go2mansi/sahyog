import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  Download,
  Lock,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { useApp } from '../../app/AppContext';
import {
  getScopedEngagementActivities,
  getScopedJeevanSetu,
  getScopedJournalEntries,
  getScopedLearningPaths,
  getScopedLearnProgress,
  getScopedMetricEvents,
  getScopedMovementLogs,
  getScopedPledges,
  getScopedRecoveryGoals,
  getScopedTrackerEntries,
  getScopedVolunteerEvents,
} from '../../db/accountData';
import type {
  EngagementActivityRecord,
  JeevanSetuState,
  JournalEntryRecord,
  LearningPathProgressRecord,
  LearnProgressRecord,
  MetricEventRecord,
  MovementLogRecord,
  PledgeRecord,
  RecoveryGoal,
  TrackerEntry,
  VolunteerEventRecord,
} from '../../db/types';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { EmptyState } from '../../components/EmptyState';
import { StatCard } from '../../components/StatCard';
import { PrivacyNotice } from '../../components/PrivacyNotice';
import { getDashboardPathForRole } from '../../lib/authService';

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

export const ReportsPage: React.FC = () => {
  const { activeAccount, activeAccountId, role, displayName, language } = useApp();

  const [loading, setLoading] = useState(true);
  const [showWellbeingHistory, setShowWellbeingHistory] = useState(false);

  const [learnProgress, setLearnProgress] = useState<LearnProgressRecord[]>([]);
  const [learningPaths, setLearningPaths] = useState<LearningPathProgressRecord[]>([]);
  const [activities, setActivities] = useState<EngagementActivityRecord[]>([]);
  const [metrics, setMetrics] = useState<MetricEventRecord[]>([]);
  const [pledges, setPledges] = useState<PledgeRecord[]>([]);

  // Individual-only scoped records (always empty for Volunteer / Organisation)
  const [trackerEntries, setTrackerEntries] = useState<TrackerEntry[]>([]);
  const [movementLogs, setMovementLogs] = useState<MovementLogRecord[]>([]);
  const [journalEntries, setJournalEntries] = useState<JournalEntryRecord[]>([]);
  const [recoveryGoals, setRecoveryGoals] = useState<RecoveryGoal[]>([]);
  const [jeevanSetu, setJeevanSetu] = useState<JeevanSetuState | undefined>(undefined);

  // Volunteer & Organisation scoped records
  const [volunteerEvents, setVolunteerEvents] = useState<VolunteerEventRecord[]>([]);

  useEffect(() => {
    let active = true;
    async function load() {
      if (!activeAccount || !activeAccountId) {
        if (active) setLoading(false);
        return;
      }
      setLoading(true);
      const [
        lp,
        paths,
        eng,
        met,
        plg,
        trk,
        mov,
        jrn,
        goals,
        js,
        vEv,
      ] = await Promise.all([
        getScopedLearnProgress(activeAccountId),
        getScopedLearningPaths(activeAccountId),
        getScopedEngagementActivities(activeAccountId),
        getScopedMetricEvents(activeAccountId),
        getScopedPledges(activeAccountId),
        getScopedTrackerEntries(activeAccountId, role),
        getScopedMovementLogs(activeAccountId, role),
        getScopedJournalEntries(activeAccountId, role),
        getScopedRecoveryGoals(activeAccountId, role),
        getScopedJeevanSetu(activeAccountId, role),
        getScopedVolunteerEvents(activeAccountId, role),
      ]);
      if (!active) return;
      setLearnProgress(lp);
      setLearningPaths(paths);
      setActivities(eng);
      setMetrics(met);
      setPledges(plg);
      setTrackerEntries(trk);
      setMovementLogs(mov);
      setJournalEntries(jrn);
      setRecoveryGoals(goals);
      setJeevanSetu(js);
      setVolunteerEvents(vEv);
      setLoading(false);
    }
    void load();
    return () => {
      active = false;
    };
  }, [activeAccount, activeAccountId, role]);

  const weeklyActivities = useMemo(() => {
    const cutoff = Date.now() - SEVEN_DAYS_MS;
    return activities.filter((a) => new Date(a.createdAt).getTime() >= cutoff);
  }, [activities]);

  const weeklyMovementMinutes = useMemo(() => {
    const cutoff = Date.now() - SEVEN_DAYS_MS;
    return movementLogs
      .filter((m) => new Date(m.createdAt).getTime() >= cutoff)
      .reduce((sum, m) => sum + (Number(m.minutes) || 0), 0);
  }, [movementLogs]);

  const quizStats = useMemo(() => {
    const scoredTopics = learnProgress.filter((l) => typeof l.quizScore === 'number' && l.quizScore > 0);
    const mythCount = activities.filter((a) => a.actionType === 'myth_fact').length;
    const passedPaths = learningPaths.filter((p) => p.quizPassed).length;
    const avgScore =
      scoredTopics.length > 0
        ? Math.round(scoredTopics.reduce((s, x) => s + x.quizScore, 0) / scoredTopics.length)
        : null;
    return {
      totalQuizzes: scoredTopics.length + mythCount + passedPaths,
      avgScore,
      passedPaths,
      mythCount,
    };
  }, [learnProgress, activities, learningPaths]);

  const completedMilestonesCount = useMemo(() => {
    const jsCompleted = jeevanSetu
      ? Object.values(jeevanSetu.milestones || {}).filter((st) => st === 'completed').length
      : 0;
    const goalsCompleted = recoveryGoals.filter((g) => g.completed).length;
    return jsCompleted + goalsCompleted;
  }, [jeevanSetu, recoveryGoals]);

  const orgCompleteness = useMemo(() => {
    const org = activeAccount?.organisationProfile;
    if (!org) return { percent: 0, filled: 0, total: 10, missing: [] as string[] };
    const checks: Array<{ label: string; ok: boolean }> = [
      { label: 'Organisation name', ok: Boolean(org.organisationName?.trim()) },
      { label: 'Organisation category', ok: Boolean(org.organisationCategory?.trim()) },
      { label: 'State & district', ok: Boolean(org.state?.trim() && org.district?.trim()) },
      { label: 'Street / locality address', ok: Boolean(org.address?.trim()) },
      { label: 'Official contact information', ok: Boolean(org.officialContact?.trim()) },
      { label: 'Languages supported', ok: (org.languagesSupported?.length || 0) > 0 },
      { label: 'Services offered', ok: (org.servicesOffered?.length || 0) > 0 },
      { label: 'Operating hours', ok: Boolean(org.operatingHours?.trim()) },
      { label: 'Accessibility information', ok: Boolean(org.accessibilityInfo?.trim()) },
      { label: 'Verification details', ok: Boolean(org.verificationDetails?.trim()) },
    ];
    const filled = checks.filter((c) => c.ok).length;
    const missing = checks.filter((c) => !c.ok).map((c) => c.label);
    return {
      percent: Math.round((filled / checks.length) * 100),
      filled,
      total: checks.length,
      missing,
    };
  }, [activeAccount]);

  const handleDownloadSummary = () => {
    if (!activeAccount) return;
    const reportPayload: Record<string, unknown> = {
      app: 'Sahyog (Local Offline Prototype)',
      generatedAt: new Date().toISOString(),
      role: activeAccount.role,
      displayName,
      note: 'Generated strictly from this local account in your browser. Private journal bodies are never included.',
    };

    if (role === 'patient') {
      reportPayload.individualSummary = {
        topicsCompleted: learnProgress.length,
        learningPathsPassed: quizStats.passedPaths,
        quizzesParticipated: quizStats.totalQuizzes,
        averageTopicQuizScore: quizStats.avgScore,
        weeklyActivitiesCount: weeklyActivities.length,
        weeklyMovementMinutes,
        completedMilestones: completedMilestonesCount,
        totalCheckIns: trackerEntries.length,
        privateJournalEntriesCount: journalEntries.length,
      };
    } else if (role === 'volunteer') {
      reportPayload.volunteerSummary = {
        eventsOrganised: volunteerEvents.length,
        eventsCompleted: volunteerEvents.filter((e) => e.status === 'Completed').length,
        trainingModulesCompleted: learnProgress.length + quizStats.passedPaths,
        campaignsJoined: metrics.filter((m) => m.eventType === 'campaign_joined').length,
        pledgesRecorded: pledges.length,
        totalContributions: activities.length,
      };
    } else if (role === 'organisation') {
      const totalEstimatedReach = volunteerEvents.reduce(
        (sum, ev) => sum + (Number(ev.participantsEstimate) || 0),
        0
      );
      reportPayload.organisationSummary = {
        verificationStatus: 'DEMO / UNVERIFIED',
        profileCompletenessPercent: orgCompleteness.percent,
        campaignsJoined: metrics.filter((m) => m.eventType === 'campaign_joined').length,
        eventsScheduled: volunteerEvents.length,
        aggregateParticipation:
          totalEstimatedReach < 5
            ? 'Too few responses to display.'
            : `${totalEstimatedReach} estimated attendees (local prototype log)`,
      };
    }

    const blob = new Blob([JSON.stringify(reportPayload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sahyog-${role}-report-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!activeAccount) {
    return (
      <div className="space-y-5 pb-6">
        <Card tone="sand">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#1F5B45] dark:text-[#8CC9E8]">
            <BarChart3 className="w-4 h-4" />
            Personalised Report
          </div>
          <h1 className="mt-2 text-2xl font-bold text-[#12372A] dark:text-[#FAF9F4]">
            Your Sahyog Progress & Activity Report
          </h1>
          <p className="mt-1.5 text-sm text-[#4A5A53] dark:text-[#BFD1C8]">
            Reports are generated strictly from your own local account records — we never fabricate
            statistics or mix data between users.
          </p>
        </Card>

        <EmptyState
          title="Sign in or create a local profile to view your report"
          description="You are currently browsing in Explore mode without a personal account. Create a role profile (or start anonymously as an Individual) to track your learning, milestones, or volunteer contributions locally."
          action={
            <div className="flex flex-wrap justify-center gap-2.5">
              <Link to="/register">
                <Button variant="primary">Get Started</Button>
              </Link>
              <Link to="/login">
                <Button variant="outline">Login</Button>
              </Link>
            </div>
          }
        />
      </div>
    );
  }

  const campaignJoinedCount = metrics.filter((m) => m.eventType === 'campaign_joined').length;
  const completedEventsCount = volunteerEvents.filter((e) => e.status === 'Completed').length;
  const totalEstimatedParticipants = volunteerEvents.reduce(
    (sum, ev) => sum + (Number(ev.participantsEstimate) || 0),
    0
  );

  return (
    <div className="space-y-5 pb-6">
      {/* Header Banner */}
      <Card tone="pine" className="border-none">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="indigo">
                {role === 'patient'
                  ? 'Individual Report'
                  : role === 'volunteer'
                  ? 'Volunteer Report'
                  : 'Organisation Report'}
              </Badge>
              {role === 'organisation' && (
                <Badge tone="amber">DEMO / UNVERIFIED</Badge>
              )}
              <Badge tone="neutral">Local Browser Only</Badge>
            </div>
            <h1 className="mt-2.5 text-2xl sm:text-3xl font-bold text-[#FAF9F4]">
              {displayName}&apos;s Personalised Report
            </h1>
            <p className="mt-1.5 text-sm text-[#DCEFF7]/90 max-w-2xl">
              Calculated strictly from your own locally stored IndexedDB records on this device.
              Nothing here is fabricated or shared without your explicit action.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="saffron" onClick={handleDownloadSummary}>
              <Download className="w-4 h-4" />
              Export JSON
            </Button>
            <Link to={getDashboardPathForRole(role)}>
              <Button
                variant="outline"
                className="bg-white/10 text-white border-white/25 hover:bg-white/20"
              >
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </Card>

      {loading ? (
        <Card>
          <p className="text-sm text-[#4A5A53] dark:text-[#BFD1C8]">Loading your local records…</p>
        </Card>
      ) : null}

      {/* ============================================================
          1. INDIVIDUAL REPORT
         ============================================================ */}
      {!loading && role === 'patient' && (
        <>
          <PrivacyNotice language={language} />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <StatCard
              label="Topics Completed"
              value={learnProgress.length}
              helper={`${quizStats.passedPaths} learning path${quizStats.passedPaths === 1 ? '' : 's'} passed`}
            />
            <StatCard
              label="Quiz Participation"
              value={quizStats.totalQuizzes}
              helper={
                quizStats.avgScore !== null
                  ? `Avg topic score: ${quizStats.avgScore}%`
                  : 'No quiz completed yet'
              }
            />
            <StatCard
              label="Last 7 Days Activity"
              value={weeklyActivities.length}
              helper={`${weeklyMovementMinutes} min movement logged`}
            />
            <StatCard
              label="Personal Milestones"
              value={completedMilestonesCount}
              helper="Fresh Start & recovery goals"
            />
          </div>

          {/* Learning & Quiz Breakdown */}
          <Card>
            <div className="flex items-center justify-between gap-2 mb-3">
              <h2 className="text-lg font-bold text-[#12372A] dark:text-[#FAF9F4]">
                Learning Progress & Quiz Participation
              </h2>
              <Link
                to="/learn"
                className="text-xs font-semibold text-[#1F5B45] dark:text-[#8CC9E8] hover:underline"
              >
                Open Learn Hub →
              </Link>
            </div>
            {learnProgress.length === 0 && learningPaths.length === 0 ? (
              <EmptyState
                title="No learning topics completed yet"
                description="Explore Sahyog's calm educational modules or take a short Myth vs Fact reflection. Your completed topics and quiz scores will appear here."
                action={
                  <Link to="/learn">
                    <Button variant="calm">Explore Learning Modules</Button>
                  </Link>
                }
              />
            ) : (
              <div className="space-y-2.5">
                {learnProgress.map((item) => {
                  const cleanSlug = item.topicSlug.includes('::')
                    ? item.topicSlug.split('::').slice(1).join('::')
                    : item.topicSlug;
                  return (
                    <div
                      key={item.topicSlug}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E5DEC9] dark:border-[#243F35] p-3 bg-[#FAF9F4] dark:bg-[#0F1E18]"
                    >
                      <div>
                        <p className="text-sm font-semibold capitalize text-[#12372A] dark:text-[#FAF9F4]">
                          {cleanSlug.replace(/-/g, ' ')}
                        </p>
                        <p className="text-xs text-[#556961] dark:text-[#A9BEB5]">
                          Completed on {new Date(item.completedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <Badge tone="teal">Quiz score: {item.quizScore}%</Badge>
                    </div>
                  );
                })}
                {learningPaths.map((lp) => {
                  const cleanId = lp.pathId.includes('::')
                    ? lp.pathId.split('::').slice(1).join('::')
                    : lp.pathId;
                  return (
                    <div
                      key={lp.pathId}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E5DEC9] dark:border-[#243F35] p-3 bg-[#FAF9F4] dark:bg-[#0F1E18]"
                    >
                      <div>
                        <p className="text-sm font-semibold capitalize text-[#12372A] dark:text-[#FAF9F4]">
                          Learning Path: {cleanId.replace(/-/g, ' ')}
                        </p>
                        <p className="text-xs text-[#556961] dark:text-[#A9BEB5]">
                          {lp.completedLessons.length} lesson(s) completed
                        </p>
                      </div>
                      <Badge tone={lp.quizPassed ? 'teal' : 'neutral'}>
                        {lp.quizPassed ? 'Path Quiz Passed' : 'In Progress'}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>

          {/* Weekly Activity Summary */}
          <Card>
            <h2 className="text-lg font-bold text-[#12372A] dark:text-[#FAF9F4] mb-3">
              Weekly Activity Summary (Past 7 Days)
            </h2>
            {weeklyActivities.length === 0 ? (
              <EmptyState
                title="Your weekly trail starts whenever you're ready"
                description="No activities logged in the past 7 days yet. A 2-minute CalmNow breathing reset, a short walk, or reading one topic all count as meaningful steps."
                action={
                  <div className="flex flex-wrap justify-center gap-2">
                    <Link to="/calmnow">
                      <Button variant="calm">Try CalmNow</Button>
                    </Link>
                    <Link to="/movement">
                      <Button variant="outline">Log Movement</Button>
                    </Link>
                  </div>
                }
              />
            ) : (
              <ul className="space-y-2">
                {weeklyActivities.slice(0, 12).map((act) => (
                  <li
                    key={act.id ?? `${act.createdAt}-${act.label}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#E5DEC9] dark:border-[#243F35] px-3.5 py-2.5 text-sm"
                  >
                    <span className="text-[#12372A] dark:text-[#FAF9F4] font-medium">
                      {act.label}
                    </span>
                    <span className="text-xs text-[#556961] dark:text-[#A9BEB5] shrink-0">
                      {new Date(act.createdAt).toLocaleDateString()}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          {/* Optional Wellbeing Activity History (Opt-in Toggle) */}
          <Card tone="sand">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#1F5B45] dark:text-[#8CC9E8]" />
                  <h2 className="text-base font-bold text-[#12372A] dark:text-[#FAF9F4]">
                    Optional Wellbeing Activity History (Private)
                  </h2>
                </div>
                <p className="text-xs text-[#4A5A53] dark:text-[#BFD1C8] mt-1">
                  Hidden by default for shoulder-surfing privacy. Journal entry text is never shown
                  here — only your own activity counts and movement logs.
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => setShowWellbeingHistory((prev) => !prev)}
                aria-expanded={showWellbeingHistory}
              >
                {showWellbeingHistory ? 'Hide History' : 'Show My Wellbeing Summary'}
              </Button>
            </div>

            {showWellbeingHistory && (
              <div className="mt-4 pt-4 border-t border-[#DFD5C0] dark:border-[#2C473C] space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-xl bg-white dark:bg-[#13241E] p-3 border border-[#E5DEC9] dark:border-[#243F35]">
                    <p className="text-xs text-[#556961] dark:text-[#A9BEB5]">
                      Recovery / Nicotine Check-ins
                    </p>
                    <p className="text-2xl font-bold text-[#12372A] dark:text-[#FAF9F4] mt-1">
                      {trackerEntries.length}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-[#13241E] p-3 border border-[#E5DEC9] dark:border-[#243F35]">
                    <p className="text-xs text-[#556961] dark:text-[#A9BEB5]">
                      Movement Sessions Logged
                    </p>
                    <p className="text-2xl font-bold text-[#12372A] dark:text-[#FAF9F4] mt-1">
                      {movementLogs.length}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-[#13241E] p-3 border border-[#E5DEC9] dark:border-[#243F35]">
                    <p className="text-xs text-[#556961] dark:text-[#A9BEB5]">
                      Private Journal Entries (Title/Body Hidden)
                    </p>
                    <p className="text-2xl font-bold text-[#12372A] dark:text-[#FAF9F4] mt-1">
                      {journalEntries.length}
                    </p>
                  </div>
                </div>

                {movementLogs.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#4A5A53] dark:text-[#A9BEB5]">
                      Recent Movement Logs
                    </p>
                    {movementLogs.slice(0, 5).map((m) => (
                      <div
                        key={m.id ?? `${m.date}-${m.activity}`}
                        className="flex items-center justify-between text-sm rounded-lg bg-white dark:bg-[#13241E] px-3 py-2 border border-[#E5DEC9] dark:border-[#243F35]"
                      >
                        <span className="font-medium text-[#12372A] dark:text-[#FAF9F4]">
                          {m.activity} — {m.minutes} min
                        </span>
                        <span className="text-xs text-[#556961] dark:text-[#A9BEB5]">{m.date}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </Card>
        </>
      )}

      {/* ============================================================
          2. VOLUNTEER / SUPPORTER REPORT
         ============================================================ */}
      {!loading && role === 'volunteer' && (
        <>
          <div className="rounded-xl border border-[#DCE8E0] bg-[#FAF9F4] dark:border-[#243F35] dark:bg-[#13241E] p-3.5 text-xs text-[#4A5A53] dark:text-[#BFD1C8] flex items-start gap-2.5">
            <Lock className="w-4 h-4 text-[#1F5B45] dark:text-[#8CC9E8] shrink-0 mt-0.5" />
            <span>
              Privacy boundary: Volunteer reports reflect only your own outreach events, training
              progress, and campaign contributions. Individual private wellbeing records are never
              accessible to Volunteers.
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <StatCard
              label="Events Organised"
              value={volunteerEvents.length}
              helper={`${completedEventsCount} marked completed`}
            />
            <StatCard
              label="Training Completed"
              value={learnProgress.length + quizStats.passedPaths}
              helper={`${learnProgress.length} modules · ${quizStats.passedPaths} paths`}
            />
            <StatCard
              label="Campaign Participation"
              value={campaignJoinedCount + pledges.length}
              helper={`${campaignJoinedCount} campaigns · ${pledges.length} pledges`}
            />
            <StatCard
              label="Logged Contributions"
              value={activities.length}
              helper="Saved locally to your profile"
            />
          </div>

          <Card>
            <div className="flex items-center justify-between gap-2 mb-3">
              <h2 className="text-lg font-bold text-[#12372A] dark:text-[#FAF9F4]">
                Events Organised by You
              </h2>
              <Link
                to="/volunteer"
                className="text-xs font-semibold text-[#1F5B45] dark:text-[#8CC9E8] hover:underline"
              >
                Open Volunteer Hub →
              </Link>
            </div>
            {volunteerEvents.length === 0 ? (
              <EmptyState
                title="No volunteer events logged yet"
                description="When you plan a campus orientation, youth sports evening, or family awareness workshop in the Volunteer Hub, your events will appear here."
                action={
                  <Link to="/volunteer">
                    <Button variant="primary">Log Your First Event</Button>
                  </Link>
                }
              />
            ) : (
              <div className="space-y-2.5">
                {volunteerEvents.map((ev) => (
                  <div
                    key={ev.id ?? `${ev.title}-${ev.date}`}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E5DEC9] dark:border-[#243F35] p-3 bg-[#FAF9F4] dark:bg-[#0F1E18]"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#12372A] dark:text-[#FAF9F4]">
                        {ev.title}
                      </p>
                      <p className="text-xs text-[#556961] dark:text-[#A9BEB5]">
                        {ev.campusOrVenue} · {ev.district} · {ev.date}
                      </p>
                    </div>
                    <Badge tone={ev.status === 'Completed' ? 'teal' : 'neutral'}>
                      {ev.status}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </Card>

          <Card>
            <h2 className="text-lg font-bold text-[#12372A] dark:text-[#FAF9F4] mb-3">
              Contribution History
            </h2>
            {activities.length === 0 ? (
              <EmptyState
                title="No contributions recorded yet"
                description="Complete a training module, join a #NashaMuktYuva campaign, take a pledge, or log an outreach event to start building your contribution history."
                action={
                  <div className="flex flex-wrap justify-center gap-2">
                    <Link to="/campaigns">
                      <Button variant="calm">Join a Campaign</Button>
                    </Link>
                    <Link to="/learning-paths">
                      <Button variant="outline">Start Training</Button>
                    </Link>
                  </div>
                }
              />
            ) : (
              <ul className="space-y-2">
                {activities.slice(0, 15).map((act) => (
                  <li
                    key={act.id ?? `${act.createdAt}-${act.label}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#E5DEC9] dark:border-[#243F35] px-3.5 py-2.5 text-sm"
                  >
                    <span className="font-medium text-[#12372A] dark:text-[#FAF9F4]">
                      {act.label}
                    </span>
                    <span className="text-xs text-[#556961] dark:text-[#A9BEB5] shrink-0">
                      {new Date(act.createdAt).toLocaleDateString()}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </>
      )}

      {/* ============================================================
          3. ORGANISATION REPORT
         ============================================================ */}
      {!loading && role === 'organisation' && (
        <>
          <div className="rounded-xl border border-[#E6A84A]/50 bg-[#FFF8EB] dark:border-[#6A4C18] dark:bg-[#231B0C] p-3.5 text-xs text-[#5F4110] dark:text-[#F6D79A] flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              <strong>DEMO / UNVERIFIED Organisation Profile:</strong> Aggregate participation groups
              with fewer than 5 responses are automatically suppressed (&ldquo;Too few responses to
              display.&rdquo;) to protect individual privacy. Organisations cannot view Individual
              private records.
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <StatCard
              label="Resource Profile Completeness"
              value={`${orgCompleteness.percent}%`}
              helper={`${orgCompleteness.filled} of ${orgCompleteness.total} directory fields completed`}
            />
            <StatCard
              label="Campaign Engagement"
              value={campaignJoinedCount}
              helper="Local awareness campaigns joined"
            />
            <StatCard
              label="Scheduled Programmes"
              value={volunteerEvents.length}
              helper={`${completedEventsCount} completed`}
            />
          </div>

          {/* Profile Completeness Detail */}
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="text-lg font-bold text-[#12372A] dark:text-[#FAF9F4]">
                Resource Profile Completeness
              </h2>
              <Link to="/profile">
                <Button variant="outline">Update Organisation Profile</Button>
              </Link>
            </div>
            <div className="w-full h-3 rounded-full bg-[#E8E2D2] dark:bg-[#1E352D] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#1F5B45] dark:bg-[#8CC9E8] transition-all"
                style={{ width: `${orgCompleteness.percent}%` }}
              />
            </div>
            <p className="mt-2.5 text-sm text-[#4A5A53] dark:text-[#BFD1C8]">
              {orgCompleteness.missing.length === 0
                ? 'All 10 recommended resource profile details are filled in (still marked DEMO / UNVERIFIED until independently verified).'
                : `Missing details to improve directory clarity: ${orgCompleteness.missing.join(', ')}.`}
            </p>
          </Card>

          {/* Aggregate Programme Participation with < 5 Suppression */}
          <Card>
            <h2 className="text-lg font-bold text-[#12372A] dark:text-[#FAF9F4] mb-2">
              Aggregate Programme Participation
            </h2>
            <p className="text-xs text-[#556961] dark:text-[#A9BEB5] mb-4">
              Strict privacy threshold: any aggregate count below 5 is suppressed as &ldquo;Too few
              responses to display.&rdquo;
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#E5DEC9] dark:border-[#243F35] p-4 bg-[#FAF9F4] dark:bg-[#0F1E18]">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#556961] dark:text-[#A9BEB5]">
                  Estimated Programme Attendees
                </p>
                {totalEstimatedParticipants < 5 ? (
                  <p className="mt-2 text-sm font-semibold text-[#6E5623] dark:text-[#F6D79A]">
                    Too few responses to display.
                  </p>
                ) : (
                  <p className="mt-2 text-2xl font-bold text-[#12372A] dark:text-[#FAF9F4]">
                    {totalEstimatedParticipants} attendees
                  </p>
                )}
                <p className="mt-1 text-xs text-[#556961] dark:text-[#A9BEB5]">
                  Based on {volunteerEvents.length} logged awareness/programme event(s).
                </p>
              </div>

              <div className="rounded-xl border border-[#E5DEC9] dark:border-[#243F35] p-4 bg-[#FAF9F4] dark:bg-[#0F1E18]">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#556961] dark:text-[#A9BEB5]">
                  Campaign Pledges & Activations
                </p>
                {campaignJoinedCount + pledges.length < 5 ? (
                  <p className="mt-2 text-sm font-semibold text-[#6E5623] dark:text-[#F6D79A]">
                    Too few responses to display.
                  </p>
                ) : (
                  <p className="mt-2 text-2xl font-bold text-[#12372A] dark:text-[#FAF9F4]">
                    {campaignJoinedCount + pledges.length} activations
                  </p>
                )}
                <p className="mt-1 text-xs text-[#556961] dark:text-[#A9BEB5]">
                  Aggregate local campaign & pledge interactions for your organisation.
                </p>
              </div>
            </div>

            {volunteerEvents.length === 0 && (
              <div className="mt-4">
                <EmptyState
                  title="No organisation programmes logged yet"
                  description="Schedule a community awareness session or volunteer orientation to start tracking aggregate programme participation locally."
                  action={
                    <Link to="/volunteer">
                      <Button variant="primary">Coordinate an Awareness Event</Button>
                    </Link>
                  }
                />
              </div>
            )}
          </Card>

          <Card tone="sand">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#12372A] dark:text-[#FAF9F4]">
              <UserCheck className="w-4 h-4 text-[#1F5B45] dark:text-[#8CC9E8]" />
              Zero Individual Surveillance Guarantee
            </div>
            <p className="mt-1 text-xs text-[#4A5A53] dark:text-[#BFD1C8]">
              Sahyog enforces role isolation in both navigation and local data queries. Organisations
              never see private individual journals, craving logs, or self-check responses.
            </p>
          </Card>
        </>
      )}
    </div>
  );
};
