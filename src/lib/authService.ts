import { db, deleteAccountAndOwnedData } from '../db/db';
import type {
  IndividualProfile,
  LocalAccountRecord,
  OrganisationProfile,
  UserRole,
  VolunteerProfile,
} from '../db/types';
import {
  generateLocalAccountId,
  hashPasswordLocally,
  isWebCryptoAvailable,
  verifyPasswordLocally,
} from './webCrypto';

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function validatePasswordStrength(password: string): string | null {
  if (password.length < 8) {
    return 'Password must be at least 8 characters long.';
  }
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return 'Password must include at least one letter and one number.';
  }
  return null;
}

export interface RegisterAccountInput {
  role: UserRole;
  email: string;
  password: string;
  individualProfile?: IndividualProfile;
  volunteerProfile?: VolunteerProfile;
  organisationProfile?: Omit<OrganisationProfile, 'verificationStatus'>;
}

export async function registerLocalAccount(
  input: RegisterAccountInput
): Promise<{ ok: true; account: LocalAccountRecord } | { ok: false; error: string }> {
  const email = normalizeEmail(input.email);
  if (!EMAIL_REGEX.test(email)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }

  const pwdError = validatePasswordStrength(input.password);
  if (pwdError) {
    return { ok: false, error: pwdError };
  }

  if (!isWebCryptoAvailable()) {
    return {
      ok: false,
      error: 'Secure Web Crypto password hashing is unavailable in this browser context.',
    };
  }

  const existing = await db.accounts.where('email').equals(email).first();
  if (existing) {
    return {
      ok: false,
      error: 'An account with this email already exists on this device. Please log in instead.',
    };
  }

  const { hash, salt, algorithm } = await hashPasswordLocally(input.password);
  const now = new Date().toISOString();
  const id = generateLocalAccountId(input.role);

  const account: LocalAccountRecord = {
    id,
    email,
    passwordHash: hash,
    passwordSalt: salt,
    hashAlgorithm: algorithm,
    role: input.role,
    isAnonymous: false,
    individualProfile: input.role === 'patient' ? input.individualProfile : undefined,
    volunteerProfile:
      input.role === 'volunteer' && input.volunteerProfile
        ? { ...input.volunteerProfile, email }
        : undefined,
    organisationProfile:
      input.role === 'organisation' && input.organisationProfile
        ? { ...input.organisationProfile, verificationStatus: 'DEMO / UNVERIFIED' }
        : undefined,
    createdAt: now,
    updatedAt: now,
  };

  await db.accounts.put(account);
  return { ok: true, account };
}

export async function createAnonymousIndividualAccount(
  profile: IndividualProfile
): Promise<LocalAccountRecord> {
  const now = new Date().toISOString();
  const id = generateLocalAccountId('anon');
  const account: LocalAccountRecord = {
    id,
    email: '',
    passwordHash: '',
    passwordSalt: '',
    hashAlgorithm: 'NONE_ANONYMOUS',
    role: 'patient',
    isAnonymous: true,
    individualProfile: {
      ...profile,
      preferredName: profile.preferredName.trim() || 'Anonymous Friend',
      anonymousAccess: true,
    },
    createdAt: now,
    updatedAt: now,
  };
  await db.accounts.put(account);
  return account;
}

export async function authenticateLocalAccount(
  rawEmail: string,
  password: string
): Promise<{ ok: true; account: LocalAccountRecord } | { ok: false; error: string }> {
  const email = normalizeEmail(rawEmail);
  if (!EMAIL_REGEX.test(email)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  if (!password) {
    return { ok: false, error: 'Please enter your password.' };
  }

  const account = await db.accounts.where('email').equals(email).first();
  if (!account || account.isAnonymous || !account.passwordHash) {
    return {
      ok: false,
      error: 'No matching local account was found on this device. Please check your email or sign up.',
    };
  }

  const valid = await verifyPasswordLocally(password, account.passwordHash, account.passwordSalt);
  if (!valid) {
    return {
      ok: false,
      error: 'Incorrect email or password. Please try again.',
    };
  }

  return { ok: true, account };
}

export async function updateLocalAccountProfile(
  accountId: string,
  patch: {
    individualProfile?: IndividualProfile;
    volunteerProfile?: VolunteerProfile;
    organisationProfile?: Omit<OrganisationProfile, 'verificationStatus'>;
  }
): Promise<LocalAccountRecord | null> {
  const current = await db.accounts.get(accountId);
  if (!current) return null;

  const updated: LocalAccountRecord = {
    ...current,
    individualProfile:
      current.role === 'patient' && patch.individualProfile
        ? patch.individualProfile
        : current.individualProfile,
    volunteerProfile:
      current.role === 'volunteer' && patch.volunteerProfile
        ? { ...patch.volunteerProfile, email: current.email || patch.volunteerProfile.email }
        : current.volunteerProfile,
    organisationProfile:
      current.role === 'organisation' && patch.organisationProfile
        ? { ...patch.organisationProfile, verificationStatus: 'DEMO / UNVERIFIED' }
        : current.organisationProfile,
    updatedAt: new Date().toISOString(),
  };

  await db.accounts.put(updated);
  return updated;
}

export async function changeLocalAccountPassword(
  accountId: string,
  currentPassword: string,
  newPassword: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  const account = await db.accounts.get(accountId);
  if (!account || account.isAnonymous) {
    return { ok: false, error: 'Password changes apply only to registered email accounts.' };
  }

  const matches = await verifyPasswordLocally(
    currentPassword,
    account.passwordHash,
    account.passwordSalt
  );
  if (!matches) {
    return { ok: false, error: 'Current password is incorrect.' };
  }

  const strengthError = validatePasswordStrength(newPassword);
  if (strengthError) {
    return { ok: false, error: strengthError };
  }

  const { hash, salt, algorithm } = await hashPasswordLocally(newPassword);
  await db.accounts.put({
    ...account,
    passwordHash: hash,
    passwordSalt: salt,
    hashAlgorithm: algorithm,
    updatedAt: new Date().toISOString(),
  });
  return { ok: true };
}

export async function deleteLocalAccount(accountId: string): Promise<void> {
  await deleteAccountAndOwnedData(accountId);
}

export function getAccountDisplayName(account: LocalAccountRecord | null): string {
  if (!account) return 'Guest';
  if (account.role === 'patient') {
    return account.individualProfile?.preferredName?.trim() || 'Anonymous Friend';
  }
  if (account.role === 'volunteer') {
    return account.volunteerProfile?.fullName?.trim() || 'Volunteer Supporter';
  }
  return account.organisationProfile?.organisationName?.trim() || 'Partner Organisation';
}

export function getAccountDistrict(account: LocalAccountRecord | null): string | null {
  if (!account) return null;
  if (account.role === 'patient') return account.individualProfile?.district || null;
  if (account.role === 'volunteer') return account.volunteerProfile?.district || null;
  return account.organisationProfile?.district || null;
}

export function getDashboardPathForRole(role: UserRole): string {
  if (role === 'volunteer') return '/dashboard/volunteer';
  if (role === 'organisation') return '/dashboard/organisation';
  return '/dashboard/individual';
}
