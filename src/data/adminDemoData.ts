export interface AdminBaselineMetrics {
  pledges: number;
  learnModulesCompleted: number;
  selfChecksStarted: number;
  helplineButtonsOpened: number;
  demoFacilitiesViewed: number;
  languageUsage: Array<{ label: string; count: number }>;
  districtResourceGaps: Array<{
    district: string;
    eveningOpdCount: number;
    teleconsultCount: number;
    gapSummary: string;
  }>;
  contentItemsNeedingReview: Array<{
    item: string;
    language: string;
    status: string;
  }>;
}

export const ADMIN_DEMO_BASELINE: AdminBaselineMetrics = {
  pledges: 142,
  learnModulesCompleted: 89,
  selfChecksStarted: 64,
  helplineButtonsOpened: 27,
  demoFacilitiesViewed: 118,
  languageUsage: [
    { label: 'English (Live)', count: 96 },
    { label: 'Hindi (Live)', count: 78 },
    { label: 'Garhwali (Fallback preview)', count: 3 }, // Deliberately < 5 to demonstrate small-count suppression
    { label: 'Kumaoni (Fallback preview)', count: 2 }, // Deliberately < 5 to demonstrate small-count suppression
  ],
  districtResourceGaps: [
    {
      district: 'Dehradun',
      eveningOpdCount: 2,
      teleconsultCount: 2,
      gapSummary: 'Moderate outpatient coverage; youth rural outreach needed (DEMO DATA)',
    },
    {
      district: 'Pauri Garhwal',
      eveningOpdCount: 1,
      teleconsultCount: 2,
      gapSummary: 'Limited evening inpatient/detox options in upper hill blocks (DEMO DATA)',
    },
    {
      district: 'Almora',
      eveningOpdCount: 1,
      teleconsultCount: 2,
      gapSummary: 'Public transport gaps after 6 PM; teleconsultation priority (DEMO DATA)',
    },
    {
      district: 'Udham Singh Nagar',
      eveningOpdCount: 2,
      teleconsultCount: 1,
      gapSummary: 'Additional youth-friendly teleconsultation slots suggested (DEMO DATA)',
    },
  ],
  contentItemsNeedingReview: [
    {
      item: 'Garhwali language pack (all modules)',
      language: 'Garhwali',
      status: 'Awaiting native-speaker review',
    },
    {
      item: 'Kumaoni language pack (all modules)',
      language: 'Kumaoni',
      status: 'Awaiting native-speaker review',
    },
    {
      item: 'Opioids & Prescription Pills clinical review',
      language: 'English / Hindi',
      status: 'Illustrative demo copy — clinical sign-off required',
    },
    {
      item: 'Uttarakhand Facility Directory (13 sample entries)',
      language: 'All',
      status: 'Demo records — verify with state directory before deployment',
    },
  ],
};

export const SMALL_COUNT_THRESHOLD = 5;

export function formatSuppressedCount(count: number): string {
  if (count < SMALL_COUNT_THRESHOLD) {
    return 'Too few responses to display';
  }
  return count.toLocaleString('en-IN');
}
