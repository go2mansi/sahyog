import { db } from './db';
import type {
  CareAppointmentRecord,
  EngagementActivityRecord,
  JeevanSetuState,
  JournalEntryRecord,
  LearningPathProgressRecord,
  LearnProgressRecord,
  MetricEventRecord,
  MovementLogRecord,
  PledgeRecord,
  RecoveryGoal,
  RelapsePlanRecord,
  SupportPlanRecord,
  TrackerEntry,
  UserRole,
  VolunteerEventRecord,
} from './types';

/**
 * Strict role + account-scoped data-access layer.
 * Enforces in code (not just UI navigation) that Volunteers and Organisations
 * can NEVER read an Individual's private wellbeing, journal, tracker, or care records,
 * and that no account can read another account's private records.
 */

export function canAccessIndividualPrivateData(role: UserRole, accountId: string): boolean {
  return role === 'patient' && Boolean(accountId);
}

export async function getScopedJournalEntries(
  accountId: string,
  role: UserRole
): Promise<JournalEntryRecord[]> {
  if (!canAccessIndividualPrivateData(role, accountId)) return [];
  const rows = await db.journalEntries.where('accountId').equals(accountId).toArray();
  return rows.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getScopedTrackerEntries(
  accountId: string,
  role: UserRole
): Promise<TrackerEntry[]> {
  if (!canAccessIndividualPrivateData(role, accountId)) return [];
  const rows = await db.trackerEntries.where('accountId').equals(accountId).toArray();
  return rows.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getScopedMovementLogs(
  accountId: string,
  role: UserRole
): Promise<MovementLogRecord[]> {
  if (!canAccessIndividualPrivateData(role, accountId)) return [];
  const rows = await db.movementLogs.where('accountId').equals(accountId).toArray();
  return rows.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getScopedCareAppointments(
  accountId: string,
  role: UserRole
): Promise<CareAppointmentRecord[]> {
  if (!canAccessIndividualPrivateData(role, accountId)) return [];
  const rows = await db.careAppointments.where('accountId').equals(accountId).toArray();
  return rows.sort((a, b) => a.date.localeCompare(b.date));
}

export async function getScopedRecoveryGoals(
  accountId: string,
  role: UserRole
): Promise<RecoveryGoal[]> {
  if (!canAccessIndividualPrivateData(role, accountId)) return [];
  return db.recoveryGoals.where('accountId').equals(accountId).toArray();
}

export async function getScopedRelapsePlan(
  accountId: string,
  role: UserRole
): Promise<RelapsePlanRecord | undefined> {
  if (!canAccessIndividualPrivateData(role, accountId)) return undefined;
  return db.relapsePlan.get(`plan_${accountId}`);
}

export async function getScopedJeevanSetu(
  accountId: string,
  role: UserRole
): Promise<JeevanSetuState | undefined> {
  if (!canAccessIndividualPrivateData(role, accountId)) return undefined;
  return db.jeevanSetu.get(`js_${accountId}`);
}

export async function getScopedSupportPlans(
  accountId: string
): Promise<SupportPlanRecord[]> {
  if (!accountId) return [];
  return db.supportPlan.where('accountId').equals(accountId).toArray();
}

export async function getScopedEngagementActivities(
  accountId: string
): Promise<EngagementActivityRecord[]> {
  if (!accountId) return [];
  const rows = await db.engagementActivities.where('accountId').equals(accountId).toArray();
  return rows.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getScopedLearnProgress(
  accountId: string
): Promise<LearnProgressRecord[]> {
  if (!accountId) return [];
  return db.learnProgress.where('accountId').equals(accountId).toArray();
}

export async function getScopedLearningPaths(
  accountId: string
): Promise<LearningPathProgressRecord[]> {
  if (!accountId) return [];
  return db.learningPaths.where('accountId').equals(accountId).toArray();
}

export async function getScopedPledges(accountId: string): Promise<PledgeRecord[]> {
  if (!accountId) return [];
  const rows = await db.pledges.where('accountId').equals(accountId).toArray();
  return rows.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getScopedVolunteerEvents(
  accountId: string,
  role: UserRole
): Promise<VolunteerEventRecord[]> {
  if (!accountId || (role !== 'volunteer' && role !== 'organisation')) return [];
  const rows = await db.volunteerEvents.where('accountId').equals(accountId).toArray();
  return rows.sort((a, b) => a.date.localeCompare(b.date));
}

export async function getScopedMetricEvents(
  accountId: string
): Promise<MetricEventRecord[]> {
  if (!accountId) return [];
  return db.metricsEvents.where('accountId').equals(accountId).toArray();
}
