import React, { createContext, useContext, useEffect, useState } from 'react';
import { db, getSetting, setSetting } from '../db/db';
import { seedInitialDemoDataIfNeeded } from '../db/seed';
import type {
  AuthMode,
  IndividualProfile,
  LanguageCode,
  LocalAccountRecord,
  OrganisationProfile,
  ThemeMode,
  UserRole,
  VolunteerProfile,
} from '../db/types';
import { getTranslations, type TranslationStrings } from '../data/i18n';
import { useOnlineStatus } from '../lib/pwa';
import { hashPinLocally } from '../lib/webCrypto';
import {
  authenticateLocalAccount,
  changeLocalAccountPassword,
  createAnonymousIndividualAccount,
  deleteLocalAccount,
  getAccountDisplayName,
  getAccountDistrict,
  registerLocalAccount,
  updateLocalAccountProfile,
  type RegisterAccountInput,
} from '../lib/authService';

interface AppContextValue {
  ready: boolean;
  authMode: AuthMode;
  activeAccount: LocalAccountRecord | null;
  activeAccountId: string;
  displayName: string;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => Promise<void>;
  theme: ThemeMode;
  toggleTheme: () => Promise<void>;
  role: UserRole;
  setRole: (role: UserRole) => Promise<void>;
  selectedDistrict: string;
  setSelectedDistrict: (district: string) => Promise<void>;
  onboardingDone: boolean;
  completeOnboarding: () => Promise<void>;
  registerAccount: (
    input: RegisterAccountInput
  ) => Promise<{ ok: true; account: LocalAccountRecord } | { ok: false; error: string }>;
  loginWithEmail: (
    email: string,
    password: string
  ) => Promise<{ ok: true; account: LocalAccountRecord } | { ok: false; error: string }>;
  startAnonymousIndividual: (profile: IndividualProfile) => Promise<LocalAccountRecord>;
  enterExploreMode: () => Promise<void>;
  logout: () => Promise<void>;
  updateCurrentProfile: (patch: {
    individualProfile?: IndividualProfile;
    volunteerProfile?: VolunteerProfile;
    organisationProfile?: Omit<OrganisationProfile, 'verificationStatus'>;
  }) => Promise<LocalAccountRecord | null>;
  changePassword: (
    currentPassword: string,
    newPassword: string
  ) => Promise<{ ok: true } | { ok: false; error: string }>;
  deleteMyAccount: () => Promise<void>;
  stealthMode: boolean;
  setStealthMode: (enabled: boolean) => Promise<void>;
  appLockEnabled: boolean;
  isLocked: boolean;
  setAppLockPin: (pin: string) => Promise<void>;
  clearAppLockPin: () => Promise<void>;
  unlockWithPin: (pin: string) => Promise<boolean>;
  pauseWeek: boolean;
  setPauseWeek: (paused: boolean) => Promise<void>;
  aiInsightsEnabled: boolean;
  setAiInsightsEnabled: (val: boolean) => Promise<void>;
  remindersEnabled: boolean;
  setRemindersEnabled: (val: boolean) => Promise<void>;
  reminderTime: string;
  setReminderTime: (time: string) => Promise<void>;
  counsellorConsentActive: boolean;
  counsellorConsentExpiresAt: string;
  revokeCounsellorConsent: () => Promise<void>;
  renewCounsellorConsent: () => Promise<void>;
  crisisOpen: boolean;
  openCrisis: () => void;
  closeCrisis: () => void;
  isOnline: boolean;
  t: TranslationStrings;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [ready, setReady] = useState(false);
  const [authMode, setAuthModeState] = useState<AuthMode>('welcome');
  const [activeAccount, setActiveAccount] = useState<LocalAccountRecord | null>(null);
  const [language, setLanguageState] = useState<LanguageCode>('en');
  const [theme, setThemeState] = useState<ThemeMode>('light');
  const [role, setRoleState] = useState<UserRole>('patient');
  const [selectedDistrict, setSelectedDistrictState] = useState('Dehradun');
  const [onboardingDone, setOnboardingDoneState] = useState(false);
  const [stealthMode, setStealthModeState] = useState(false);
  const [appLockHash, setAppLockHash] = useState('');
  const [isLocked, setIsLocked] = useState(false);
  const [pauseWeek, setPauseWeekState] = useState(false);
  const [aiInsightsEnabled, setAiInsightsState] = useState(true);
  const [remindersEnabled, setRemindersState] = useState(true);
  const [reminderTime, setReminderTimeState] = useState('19:45');
  const [counsellorConsentActive, setCounsellorConsentActive] = useState(false);
  const [counsellorConsentExpiresAt, setCounsellorConsentExpiresAt] = useState(
    new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
  );
  const [crisisOpen, setCrisisOpen] = useState(false);
  const isOnline = useOnlineStatus();

  const applyAccountSession = async (account: LocalAccountRecord) => {
    const nextAuthMode: AuthMode = account.isAnonymous ? 'anonymous' : 'authenticated';
    setActiveAccount(account);
    setAuthModeState(nextAuthMode);
    setRoleState(account.role);
    setOnboardingDoneState(true);

    const acctDistrict = getAccountDistrict(account);
    if (acctDistrict) {
      setSelectedDistrictState(acctDistrict);
      await setSetting('selectedDistrict', acctDistrict);
    }

    if (account.role === 'patient' && account.individualProfile?.preferredLanguage) {
      setLanguageState(account.individualProfile.preferredLanguage);
      await setSetting('language', account.individualProfile.preferredLanguage);
    }

    if (account.role === 'patient' && account.individualProfile) {
      setRemindersState(account.individualProfile.remindersEnabled);
      await setSetting('remindersEnabled', String(account.individualProfile.remindersEnabled));
    }

    await db.settings.bulkPut([
      { key: 'activeAccountId', value: account.id },
      { key: 'authMode', value: nextAuthMode },
      { key: 'role', value: account.role },
      { key: 'onboardingDone', value: 'true' },
    ]);
  };

  useEffect(() => {
    let active = true;
    async function init() {
      try {
        await seedInitialDemoDataIfNeeded();
        const [
          savedLang,
          savedTheme,
          savedRole,
          savedDistrict,
          savedOnboard,
          savedAuthMode,
          savedAccountId,
          savedStealth,
          savedPinHash,
          savedPause,
          savedAi,
          savedRem,
          savedRemTime,
          savedConsent,
          savedExp,
        ] = await Promise.all([
          getSetting('language', 'en'),
          getSetting('theme', 'light'),
          getSetting('role', 'patient'),
          getSetting('selectedDistrict', 'Dehradun'),
          getSetting('onboardingDone', 'false'),
          getSetting('authMode', 'welcome'),
          getSetting('activeAccountId', ''),
          getSetting('stealthMode', 'false'),
          getSetting('appLockPinHash', ''),
          getSetting('pauseWeek', 'false'),
          getSetting('aiInsightsEnabled', 'true'),
          getSetting('remindersEnabled', 'true'),
          getSetting('reminderTime', '19:45'),
          getSetting('counsellorConsentActive', 'false'),
          getSetting(
            'counsellorConsentExpiresAt',
            new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
          ),
        ]);

        if (!active) return;

        let restoredAccount: LocalAccountRecord | null = null;
        if (savedAccountId) {
          restoredAccount = (await db.accounts.get(savedAccountId)) ?? null;
        }

        if (!active) return;

        setLanguageState(savedLang as LanguageCode);
        setThemeState(savedTheme as ThemeMode);

        if (restoredAccount) {
          setActiveAccount(restoredAccount);
          setRoleState(restoredAccount.role);
          setAuthModeState(restoredAccount.isAnonymous ? 'anonymous' : 'authenticated');
          setOnboardingDoneState(true);
          const acctDistrict = getAccountDistrict(restoredAccount);
          setSelectedDistrictState(acctDistrict || savedDistrict);
        } else {
          setActiveAccount(null);
          const validRole: UserRole =
            savedRole === 'volunteer' || savedRole === 'organisation' ? savedRole : 'patient';
          setRoleState(validRole);
          const safeAuthMode: AuthMode = savedAuthMode === 'explore' ? 'explore' : 'welcome';
          setAuthModeState(safeAuthMode);
          setOnboardingDoneState(savedOnboard === 'true' && safeAuthMode === 'explore');
          setSelectedDistrictState(savedDistrict);
        }

        setStealthModeState(savedStealth === 'true');
        setAppLockHash(savedPinHash);
        setIsLocked(!!savedPinHash && !!restoredAccount);
        setPauseWeekState(savedPause === 'true');
        setAiInsightsState(savedAi !== 'false');
        setRemindersState(savedRem !== 'false');
        setReminderTimeState(savedRemTime);
        setCounsellorConsentActive(savedConsent === 'true');
        setCounsellorConsentExpiresAt(savedExp);
      } catch {
        // Fallback safely to welcome state
      } finally {
        if (active) setReady(true);
      }
    }
    void init();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  }, [theme]);

  const setLanguage = async (lang: LanguageCode) => {
    setLanguageState(lang);
    await setSetting('language', lang);
  };

  const toggleTheme = async () => {
    const next: ThemeMode = theme === 'light' ? 'dark' : 'light';
    setThemeState(next);
    await setSetting('theme', next);
  };

  const setRole = async (nextRole: UserRole) => {
    setRoleState(nextRole);
    await setSetting('role', nextRole);
  };

  const setSelectedDistrict = async (district: string) => {
    setSelectedDistrictState(district);
    await setSetting('selectedDistrict', district);
  };

  const completeOnboarding = async () => {
    setOnboardingDoneState(true);
    await setSetting('onboardingDone', 'true');
  };

  const registerAccount = async (input: RegisterAccountInput) => {
    const result = await registerLocalAccount(input);
    if (result.ok) {
      await applyAccountSession(result.account);
    }
    return result;
  };

  const loginWithEmail = async (email: string, password: string) => {
    const result = await authenticateLocalAccount(email, password);
    if (result.ok) {
      await applyAccountSession(result.account);
    }
    return result;
  };

  const startAnonymousIndividual = async (profile: IndividualProfile) => {
    const account = await createAnonymousIndividualAccount(profile);
    await applyAccountSession(account);
    return account;
  };

  const enterExploreMode = async () => {
    setActiveAccount(null);
    setAuthModeState('explore');
    setRoleState('patient');
    setOnboardingDoneState(true);
    await db.settings.bulkPut([
      { key: 'activeAccountId', value: '' },
      { key: 'authMode', value: 'explore' },
      { key: 'role', value: 'patient' },
      { key: 'onboardingDone', value: 'true' },
    ]);
  };

  const logout = async () => {
    setActiveAccount(null);
    setAuthModeState('welcome');
    setRoleState('patient');
    setOnboardingDoneState(false);
    setIsLocked(false);
    setStealthModeState(false);
    await db.settings.bulkPut([
      { key: 'activeAccountId', value: '' },
      { key: 'authMode', value: 'welcome' },
      { key: 'role', value: 'patient' },
      { key: 'onboardingDone', value: 'false' },
      { key: 'stealthMode', value: 'false' },
    ]);
  };

  const updateCurrentProfile = async (patch: {
    individualProfile?: IndividualProfile;
    volunteerProfile?: VolunteerProfile;
    organisationProfile?: Omit<OrganisationProfile, 'verificationStatus'>;
  }) => {
    if (!activeAccount) return null;
    const updated = await updateLocalAccountProfile(activeAccount.id, patch);
    if (updated) {
      await applyAccountSession(updated);
    }
    return updated;
  };

  const changePassword = async (currentPassword: string, newPassword: string) => {
    if (!activeAccount) {
      return { ok: false as const, error: 'You must be logged in to change your password.' };
    }
    return changeLocalAccountPassword(activeAccount.id, currentPassword, newPassword);
  };

  const deleteMyAccount = async () => {
    if (!activeAccount) return;
    await deleteLocalAccount(activeAccount.id);
    await logout();
  };

  const setStealthMode = async (enabled: boolean) => {
    setStealthModeState(enabled);
    await setSetting('stealthMode', String(enabled));
  };

  const setAppLockPin = async (pin: string) => {
    const hashed = await hashPinLocally(pin);
    setAppLockHash(hashed);
    await setSetting('appLockPinHash', hashed);
  };

  const clearAppLockPin = async () => {
    setAppLockHash('');
    setIsLocked(false);
    await setSetting('appLockPinHash', '');
  };

  const unlockWithPin = async (pin: string): Promise<boolean> => {
    if (!appLockHash) {
      setIsLocked(false);
      return true;
    }
    const candidate = await hashPinLocally(pin);
    if (candidate === appLockHash) {
      setIsLocked(false);
      return true;
    }
    return false;
  };

  const setPauseWeek = async (paused: boolean) => {
    setPauseWeekState(paused);
    await setSetting('pauseWeek', String(paused));
  };

  const setAiInsightsEnabled = async (val: boolean) => {
    setAiInsightsState(val);
    await setSetting('aiInsightsEnabled', String(val));
  };

  const setRemindersEnabled = async (val: boolean) => {
    setRemindersState(val);
    await setSetting('remindersEnabled', String(val));
  };

  const setReminderTime = async (time: string) => {
    setReminderTimeState(time);
    await setSetting('reminderTime', time);
  };

  const revokeCounsellorConsent = async () => {
    setCounsellorConsentActive(false);
    await setSetting('counsellorConsentActive', 'false');
    await db.accessLogs.add({
      accountId: activeAccount?.id || '',
      whoAccessed: 'Individual (self)',
      role: 'patient',
      category: 'Simulated Doctor Collaboration summary access revoked',
      accessedAt: new Date().toISOString(),
      consentStatus: 'Revoked',
      expiresAt: 'Ended immediately',
    });
  };

  const renewCounsellorConsent = async () => {
    const nextExpiry = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
    setCounsellorConsentActive(true);
    setCounsellorConsentExpiresAt(nextExpiry);
    await setSetting('counsellorConsentActive', 'true');
    await setSetting('counsellorConsentExpiresAt', nextExpiry);
    await db.accessLogs.add({
      accountId: activeAccount?.id || '',
      whoAccessed: 'Doon Valley Support Clinic — Demo Counsellor',
      role: 'organisation',
      category: 'Simulated consent renewed for selective summary (7 days)',
      accessedAt: new Date().toISOString(),
      consentStatus: 'Active',
      expiresAt: nextExpiry,
    });
  };

  return (
    <AppContext.Provider
      value={{
        ready,
        authMode,
        activeAccount,
        activeAccountId: activeAccount?.id || '',
        displayName: getAccountDisplayName(activeAccount),
        language,
        setLanguage,
        theme,
        toggleTheme,
        role,
        setRole,
        selectedDistrict,
        setSelectedDistrict,
        onboardingDone,
        completeOnboarding,
        registerAccount,
        loginWithEmail,
        startAnonymousIndividual,
        enterExploreMode,
        logout,
        updateCurrentProfile,
        changePassword,
        deleteMyAccount,
        stealthMode,
        setStealthMode,
        appLockEnabled: !!appLockHash,
        isLocked,
        setAppLockPin,
        clearAppLockPin,
        unlockWithPin,
        pauseWeek,
        setPauseWeek,
        aiInsightsEnabled,
        setAiInsightsEnabled,
        remindersEnabled,
        setRemindersEnabled,
        reminderTime,
        setReminderTime,
        counsellorConsentActive,
        counsellorConsentExpiresAt,
        revokeCounsellorConsent,
        renewCounsellorConsent,
        crisisOpen,
        openCrisis: () => setCrisisOpen(true),
        closeCrisis: () => setCrisisOpen(false),
        isOnline,
        t: getTranslations(language),
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
