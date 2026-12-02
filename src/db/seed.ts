import { db } from './db';

/**
 * Initialise minimal app settings cleanly on first visit.
 * - New visitors always start at authMode = 'welcome' (never auto-opening a dashboard).
 * - Never fabricates personal user activity records or statistics for newly registered accounts.
 */
export async function seedInitialDemoDataIfNeeded(): Promise<void> {
  const alreadyInitV3 = await db.settings.get('appInitV3');
  if (alreadyInitV3?.value === 'true') {
    const currentRole = await db.settings.get('role');
    if (
      currentRole &&
      !['patient', 'volunteer', 'organisation'].includes(currentRole.value)
    ) {
      await db.settings.put({ key: 'role', value: 'patient' });
    }
    return;
  }

  const now = new Date();
  const consentExpiry = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString();

  await db.transaction('rw', [db.settings, db.accessLogs], async () => {
    const existingAuthMode = await db.settings.get('authMode');
    const existingAccountId = await db.settings.get('activeAccountId');

    await db.settings.bulkPut([
      { key: 'language', value: (await db.settings.get('language'))?.value || 'en' },
      { key: 'theme', value: (await db.settings.get('theme'))?.value || 'light' },
      { key: 'role', value: 'patient' },
      { key: 'selectedDistrict', value: (await db.settings.get('selectedDistrict'))?.value || 'Dehradun' },
      { key: 'authMode', value: existingAuthMode?.value || 'welcome' },
      { key: 'activeAccountId', value: existingAccountId?.value || '' },
      { key: 'onboardingDone', value: existingAccountId?.value ? 'true' : 'false' },
      { key: 'stealthMode', value: 'false' },
      { key: 'pauseWeek', value: 'false' },
      { key: 'journalEncryptionEnabled', value: 'false' },
      { key: 'aiInsightsEnabled', value: 'true' },
      { key: 'remindersEnabled', value: 'true' },
      { key: 'reminderTime', value: '19:45' },
      { key: 'counsellorConsentActive', value: 'false' },
      { key: 'counsellorConsentExpiresAt', value: consentExpiry },
      { key: 'appInitV3', value: 'true' },
    ]);
  });
}
