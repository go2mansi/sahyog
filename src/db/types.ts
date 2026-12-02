export type LanguageCode = 'en' | 'hi' | 'garhwali' | 'kumaoni';

/** Exactly three public user roles — NO Admin role */
export type UserRole = 'patient' | 'volunteer' | 'organisation';

export type AuthMode = 'welcome' | 'explore' | 'anonymous' | 'authenticated';

export type ThemeMode = 'light' | 'dark';

export type ImplementationStatus =
  | 'FUNCTIONAL MVP'
  | 'SIMULATED DEMONSTRATION'
  | 'FUTURE SCOPE';

export type ConcernBand = 'low' | 'moderate' | 'high';

export type VolunteerCategory =
  | 'Friend'
  | 'Family Supporter'
  | 'Campus Volunteer'
  | 'Community Volunteer'
  | 'Nasha Mukt Mitra';

export interface IndividualProfile {
  preferredName: string;
  ageGroup: '13-17' | '18-24' | '25-34' | '35-49' | '50+' | 'Prefer not to say';
  state: string;
  district: string;
  preferredLanguage: LanguageCode;
  personalGoals: string[];
  interests: string[];
  remindersEnabled: boolean;
  anonymousAccess: boolean;
}

export interface VolunteerProfile {
  fullName: string;
  email: string;
  state: string;
  district: string;
  institutionOrOrg: string;
  volunteerCategory: VolunteerCategory;
  languages: string[];
  areasOfInterest: string[];
  availability: string;
}

export interface OrganisationProfile {
  organisationName: string;
  organisationCategory:
    | 'Rehabilitation / Treatment Centre'
    | 'Counselling Clinic'
    | 'NGO / Community Trust'
    | 'Educational Institution'
    | 'Youth / Community Group';
  state: string;
  district: string;
  address: string;
  officialContact: string;
  languagesSupported: string[];
  servicesOffered: string[];
  operatingHours: string;
  accessibilityInfo: string;
  verificationDetails: string;
  /** Always marked DEMO / UNVERIFIED until independently verified */
  verificationStatus: 'DEMO / UNVERIFIED';
}

export interface LocalAccountRecord {
  id: string;
  /** Lowercase normalized email; empty string only for anonymous guest-individual local account */
  email: string;
  passwordHash: string;
  passwordSalt: string;
  hashAlgorithm: 'PBKDF2-SHA256-120k' | 'NONE_ANONYMOUS';
  role: UserRole;
  isAnonymous: boolean;
  individualProfile?: IndividualProfile;
  volunteerProfile?: VolunteerProfile;
  organisationProfile?: OrganisationProfile;
  createdAt: string;
  updatedAt: string;
}

export interface AppSettingRecord {
  key: string;
  value: string;
}

export interface SubstanceScore {
  substanceId: string;
  substanceName: string;
  score: number;
  band: ConcernBand;
}

export interface SelfCheckPayload {
  tool: 'assist' | 'audit' | 'demo_walkthrough';
  createdAt: string;
  overallBand: ConcernBand;
  totalScore?: number;
  substanceScores?: SubstanceScore[];
  injectionUse?: boolean;
  isDemoWalkthrough?: boolean;
  answers: Record<string, number | boolean | Record<string, number>>;
}

export interface SelfCheckRecord {
  id: string;
  accountId?: string;
  ownerRole?: UserRole;
  tool: 'assist' | 'audit' | 'demo_walkthrough';
  createdAt: string;
  overallBand: ConcernBand;
  encryptedEnvelope: string;
  storageNotice: string;
}

export type MoodOption = 'calm' | 'hopeful' | 'tired' | 'stressed' | 'overwhelmed' | 'low';

export interface TrackerEntry {
  id?: number;
  accountId?: string;
  ownerRole?: UserRole;
  date: string;
  timeSlot: string;
  hour: number;
  isClearDay: boolean;
  mood: MoodOption;
  cravingIntensity: number;
  triggers: string[];
  nicotineUnits?: number;
  whatHelped: string[];
  note: string;
  isDemoData: boolean;
  createdAt: string;
}

export interface RecoveryGoal {
  id?: number;
  accountId?: string;
  ownerRole?: UserRole;
  title: string;
  category: string;
  completed: boolean;
  createdAt: string;
}

export interface RelapsePlanRecord {
  id: string;
  accountId?: string;
  ownerRole?: UserRole;
  warningSigns: string[];
  copingSteps: string[];
  trustedContactName: string;
  trustedContactPhone: string;
  safePlaces: string[];
  preferredHelpline?: string;
  personalGoalsNote?: string;
  updatedAt: string;
}

export type ReferralStatus = 'saved' | 'planned' | 'connected' | 'not_yet' | 'need_another';

export interface SupportPlanRecord {
  facilityId: string;
  accountId?: string;
  ownerRole?: UserRole;
  facilityName: string;
  district: string;
  savedAt: string;
  planToContact: boolean;
  reminderEnabled: boolean;
  followUpDueAt?: string;
  status: ReferralStatus;
  updatedAt: string;
}

export type MilestoneStatus = 'completed' | 'in_progress' | 'upcoming';

export interface JeevanSetuState {
  id: string;
  accountId?: string;
  ownerRole?: UserRole;
  capitalAnswers: Record<string, 'strong' | 'building' | 'need_support'>;
  milestones: Record<string, MilestoneStatus>;
  updatedAt: string;
}

export interface PledgeRecord {
  id?: number;
  accountId?: string;
  ownerRole?: UserRole;
  anonymousId: string;
  campusLabel: string;
  district?: string;
  commitment: string;
  createdAt: string;
}

export interface AccessLogRecord {
  id?: number;
  accountId?: string;
  whoAccessed: string;
  role: UserRole;
  category: string;
  accessedAt: string;
  consentStatus: 'Active' | 'Revoked' | 'Expired' | 'Aggregate only';
  expiresAt: string;
}

export interface MetricEventRecord {
  id?: number;
  accountId?: string;
  ownerRole?: UserRole;
  eventType:
    | 'pledge'
    | 'learn_completed'
    | 'self_check_started'
    | 'helpline_opened'
    | 'facility_viewed'
    | 'campaign_joined'
    | 'volunteer_activity';
  detail?: string;
  createdAt: string;
}

export interface LearnProgressRecord {
  topicSlug: string;
  accountId?: string;
  ownerRole?: UserRole;
  completedAt: string;
  quizScore: number;
}

export interface JournalEntryRecord {
  id?: number;
  accountId?: string;
  ownerRole?: UserRole;
  title: string;
  body: string;
  moodTag: string;
  encrypted: boolean;
  /** When encrypted === true, body holds AES-GCM ciphertext */
  iv?: string;
  salt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface MovementLogRecord {
  id?: number;
  accountId?: string;
  ownerRole?: UserRole;
  date: string;
  activity: string;
  minutes: number;
  note: string;
  createdAt: string;
}

export interface CareAppointmentRecord {
  id?: number;
  accountId?: string;
  ownerRole?: UserRole;
  title: string;
  providerName: string;
  date: string;
  time: string;
  type: 'Counselling' | 'Doctor Visit' | 'Support Group' | 'Personal Goal';
  status: 'upcoming' | 'attended' | 'missed_reschedule';
  notes: string;
  createdAt: string;
}

export interface VolunteerEventRecord {
  id?: number;
  accountId?: string;
  ownerRole?: UserRole;
  title: string;
  district: string;
  campusOrVenue: string;
  date: string;
  participantsEstimate: number;
  status: 'Planned' | 'Completed';
  isDemoData: boolean;
  createdAt: string;
}

export interface EngagementActivityRecord {
  id?: number;
  accountId?: string;
  ownerRole?: UserRole;
  actionType:
    | 'learn'
    | 'myth_fact'
    | 'learning_path'
    | 'calmnow'
    | 'journal'
    | 'movement'
    | 'support_plan'
    | 'volunteer'
    | 'campaign'
    | 'naloxone'
    | 'simulator';
  label: string;
  points: number;
  createdAt: string;
}

export interface LearningPathProgressRecord {
  pathId: string;
  accountId?: string;
  ownerRole?: UserRole;
  completedLessons: string[];
  quizPassed: boolean;
  updatedAt: string;
}

export interface DemoTipRecord {
  id?: number;
  accountId?: string;
  ownerRole?: UserRole;
  district: string;
  campusContext: string;
  category: string;
  details: string;
  createdAt: string;
}
