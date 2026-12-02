import Dexie, { type Table } from 'dexie';
import type {
  AccessLogRecord,
  AppSettingRecord,
  CareAppointmentRecord,
  DemoTipRecord,
  EngagementActivityRecord,
  JeevanSetuState,
  JournalEntryRecord,
  LearningPathProgressRecord,
  LearnProgressRecord,
  LocalAccountRecord,
  MetricEventRecord,
  MovementLogRecord,
  PledgeRecord,
  RecoveryGoal,
  RelapsePlanRecord,
  SelfCheckRecord,
  SupportPlanRecord,
  TrackerEntry,
  UserRole,
  VolunteerEventRecord,
} from './types';

export class SahyogDatabase extends Dexie {
  accounts!: Table<LocalAccountRecord, string>;
  settings!: Table<AppSettingRecord, string>;
  selfChecks!: Table<SelfCheckRecord, string>;
  trackerEntries!: Table<TrackerEntry, number>;
  recoveryGoals!: Table<RecoveryGoal, number>;
  relapsePlan!: Table<RelapsePlanRecord, string>;
  supportPlan!: Table<SupportPlanRecord, string>;
  jeevanSetu!: Table<JeevanSetuState, string>;
  pledges!: Table<PledgeRecord, number>;
  accessLogs!: Table<AccessLogRecord, number>;
  metricsEvents!: Table<MetricEventRecord, number>;
  learnProgress!: Table<LearnProgressRecord, string>;
  journalEntries!: Table<JournalEntryRecord, number>;
  movementLogs!: Table<MovementLogRecord, number>;
  careAppointments!: Table<CareAppointmentRecord, number>;
  volunteerEvents!: Table<VolunteerEventRecord, number>;
  engagementActivities!: Table<EngagementActivityRecord, number>;
  learningPaths!: Table<LearningPathProgressRecord, string>;
  demoTips!: Table<DemoTipRecord, number>;

  constructor() {
    super('SahyogOfflineDB');
    this.version(1).stores({
      settings: 'key',
      selfChecks: 'id, tool, createdAt',
      trackerEntries: '++id, date, isDemoData, createdAt',
      recoveryGoals: '++id, completed, createdAt',
      relapsePlan: 'id',
      supportPlan: 'facilityId, status, updatedAt',
      jeevanSetu: 'id',
      pledges: '++id, anonymousId, createdAt',
      accessLogs: '++id, role, accessedAt',
      metricsEvents: '++id, eventType, createdAt',
      learnProgress: 'topicSlug, completedAt',
    });

    this.version(2).stores({
      settings: 'key',
      selfChecks: 'id, tool, createdAt',
      trackerEntries: '++id, date, isDemoData, createdAt',
      recoveryGoals: '++id, completed, createdAt',
      relapsePlan: 'id',
      supportPlan: 'facilityId, status, updatedAt',
      jeevanSetu: 'id',
      pledges: '++id, anonymousId, createdAt',
      accessLogs: '++id, role, accessedAt',
      metricsEvents: '++id, eventType, createdAt',
      learnProgress: 'topicSlug, completedAt',
      journalEntries: '++id, encrypted, createdAt',
      movementLogs: '++id, date, createdAt',
      careAppointments: '++id, date, status, createdAt',
      volunteerEvents: '++id, district, status, createdAt',
      engagementActivities: '++id, actionType, createdAt',
      learningPaths: 'pathId, updatedAt',
      demoTips: '++id, district, createdAt',
    });

    this.version(3).stores({
      accounts: 'id, email, role, createdAt',
      settings: 'key',
      selfChecks: 'id, accountId, tool, createdAt',
      trackerEntries: '++id, accountId, date, isDemoData, createdAt',
      recoveryGoals: '++id, accountId, completed, createdAt',
      relapsePlan: 'id, accountId',
      supportPlan: 'facilityId, accountId, status, updatedAt',
      jeevanSetu: 'id, accountId',
      pledges: '++id, accountId, anonymousId, createdAt',
      accessLogs: '++id, accountId, role, accessedAt',
      metricsEvents: '++id, accountId, eventType, createdAt',
      learnProgress: 'topicSlug, accountId, completedAt',
      journalEntries: '++id, accountId, encrypted, createdAt',
      movementLogs: '++id, accountId, date, createdAt',
      careAppointments: '++id, accountId, date, status, createdAt',
      volunteerEvents: '++id, accountId, district, status, createdAt',
      engagementActivities: '++id, accountId, actionType, createdAt',
      learningPaths: 'pathId, accountId, updatedAt',
      demoTips: '++id, accountId, district, createdAt',
    });
  }
}

export const db = new SahyogDatabase();

export async function getSetting(key: string, fallback: string): Promise<string> {
  const row = await db.settings.get(key);
  return row ? row.value : fallback;
}

export async function setSetting(key: string, value: string): Promise<void> {
  await db.settings.put({ key, value });
}

/**
 * Resolve the currently active accountId and role from IndexedDB settings so helper
 * writes always associate records with the active user account and role.
 */
export async function getActiveAccountScope(): Promise<{
  accountId: string;
  role: UserRole;
}> {
  const [acctRow, roleRow] = await Promise.all([
    db.settings.get('activeAccountId'),
    db.settings.get('role'),
  ]);
  const role: UserRole =
    roleRow?.value === 'volunteer' || roleRow?.value === 'organisation'
      ? roleRow.value
      : 'patient';
  const accountId = acctRow?.value || 'anon_local';
  return { accountId, role };
}

export async function recordLocalMetric(
  eventType: MetricEventRecord['eventType'],
  detail?: string,
  explicitAccountId?: string,
  explicitRole?: UserRole
): Promise<void> {
  const scope = explicitAccountId
    ? { accountId: explicitAccountId, role: explicitRole ?? 'patient' }
    : await getActiveAccountScope();
  await db.metricsEvents.add({
    accountId: scope.accountId,
    ownerRole: scope.role,
    eventType,
    detail,
    createdAt: new Date().toISOString(),
  });
}

/**
 * Award Sahyog Points ONLY for voluntary positive engagement.
 * Always scoped to the currently active accountId and role.
 * Never deducts points for missed days.
 */
export async function awardSahyogPoints(
  actionType: EngagementActivityRecord['actionType'],
  label: string,
  points: number,
  explicitAccountId?: string,
  explicitRole?: UserRole
): Promise<void> {
  const scope = explicitAccountId
    ? { accountId: explicitAccountId, role: explicitRole ?? 'patient' }
    : await getActiveAccountScope();
  await db.engagementActivities.add({
    accountId: scope.accountId,
    ownerRole: scope.role,
    actionType,
    label,
    points: Math.max(0, points),
    createdAt: new Date().toISOString(),
  });
}

/**
 * Delete a single account and ALL IndexedDB records belonging exclusively to that accountId.
 * Leaves other local accounts on this browser untouched.
 */
export async function deleteAccountAndOwnedData(accountId: string): Promise<void> {
  await db.transaction(
    'rw',
    [
      db.accounts,
      db.selfChecks,
      db.trackerEntries,
      db.recoveryGoals,
      db.relapsePlan,
      db.supportPlan,
      db.jeevanSetu,
      db.pledges,
      db.accessLogs,
      db.metricsEvents,
      db.learnProgress,
      db.journalEntries,
      db.movementLogs,
      db.careAppointments,
      db.volunteerEvents,
      db.engagementActivities,
      db.learningPaths,
      db.demoTips,
    ],
    async () => {
      await db.accounts.delete(accountId);
      await db.selfChecks.where('accountId').equals(accountId).delete();
      await db.trackerEntries.where('accountId').equals(accountId).delete();
      await db.recoveryGoals.where('accountId').equals(accountId).delete();
      await db.relapsePlan.where('accountId').equals(accountId).delete();
      await db.relapsePlan.delete(`plan_${accountId}`);
      await db.supportPlan.where('accountId').equals(accountId).delete();
      await db.jeevanSetu.where('accountId').equals(accountId).delete();
      await db.jeevanSetu.delete(`js_${accountId}`);
      await db.pledges.where('accountId').equals(accountId).delete();
      await db.accessLogs.where('accountId').equals(accountId).delete();
      await db.metricsEvents.where('accountId').equals(accountId).delete();
      await db.learnProgress.where('accountId').equals(accountId).delete();
      await db.journalEntries.where('accountId').equals(accountId).delete();
      await db.movementLogs.where('accountId').equals(accountId).delete();
      await db.careAppointments.where('accountId').equals(accountId).delete();
      await db.volunteerEvents.where('accountId').equals(accountId).delete();
      await db.engagementActivities.where('accountId').equals(accountId).delete();
      await db.learningPaths.where('accountId').equals(accountId).delete();
      await db.demoTips.where('accountId').equals(accountId).delete();
    }
  );
}

export async function deleteAllLocalUserData(): Promise<void> {
  await db.transaction(
    'rw',
    [
      db.accounts,
      db.selfChecks,
      db.trackerEntries,
      db.recoveryGoals,
      db.relapsePlan,
      db.supportPlan,
      db.jeevanSetu,
      db.pledges,
      db.accessLogs,
      db.metricsEvents,
      db.learnProgress,
      db.journalEntries,
      db.movementLogs,
      db.careAppointments,
      db.volunteerEvents,
      db.engagementActivities,
      db.learningPaths,
      db.demoTips,
      db.settings,
    ],
    async () => {
      await Promise.all([
        db.accounts.clear(),
        db.selfChecks.clear(),
        db.trackerEntries.clear(),
        db.recoveryGoals.clear(),
        db.relapsePlan.clear(),
        db.supportPlan.clear(),
        db.jeevanSetu.clear(),
        db.pledges.clear(),
        db.accessLogs.clear(),
        db.metricsEvents.clear(),
        db.learnProgress.clear(),
        db.journalEntries.clear(),
        db.movementLogs.clear(),
        db.careAppointments.clear(),
        db.volunteerEvents.clear(),
        db.engagementActivities.clear(),
        db.learningPaths.clear(),
        db.demoTips.clear(),
      ]);
      await db.settings.put({ key: 'dataClearedByUser', value: 'true' });
      await db.settings.put({ key: 'activeAccountId', value: '' });
      await db.settings.put({ key: 'authMode', value: 'welcome' });
      await db.settings.put({ key: 'onboardingDone', value: 'false' });
      await db.settings.put({ key: 'journalEncryptionEnabled', value: 'false' });
      await db.settings.put({ key: 'stealthMode', value: 'false' });
      await db.settings.put({ key: 'appLockPinHash', value: '' });
    }
  );
  try {
    localStorage.removeItem('sahyog_local_backup');
  } catch {
    // ignore
  }
}
