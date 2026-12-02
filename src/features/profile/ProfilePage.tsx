import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  Building2,
  Check,
  Eye,
  EyeOff,
  Heart,
  KeyRound,
  LogOut,
  ShieldCheck,
  Trash2,
  UserCheck,
  Users,
} from 'lucide-react';
import { useApp } from '../../app/AppContext';
import { UTTARAKHAND_13_DISTRICTS } from '../../data/uttarakhandDistricts';
import { LANGUAGE_OPTIONS } from '../../data/i18n';
import type {
  IndividualProfile,
  LanguageCode,
  OrganisationProfile,
  VolunteerCategory,
  VolunteerProfile,
} from '../../db/types';
import { getDashboardPathForRole, validatePasswordStrength } from '../../lib/authService';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { EmptyState } from '../../components/EmptyState';

const INDIAN_STATES = [
  'Uttarakhand',
  'Himachal Pradesh',
  'Uttar Pradesh',
  'Delhi',
  'Haryana',
  'Punjab',
  'Other State / UT',
];

const INDIVIDUAL_GOALS = [
  'Stay informed & substance-free',
  'Manage exam or work stress calmly',
  'Cut down or quit tobacco / nicotine',
  'Build healthier evening & sleep routines',
  'Prepare a personal support plan',
  'Support a friend or family member',
];

const INDIVIDUAL_INTERESTS = [
  'Sports & outdoor walks',
  'Breathing & calm focus',
  'Campus clubs & music',
  'Peer-pressure confidence',
  'Family communication',
  'Reading & skill growth',
];

const VOLUNTEER_CATEGORIES: VolunteerCategory[] = [
  'Friend',
  'Family Supporter',
  'Campus Volunteer',
  'Community Volunteer',
  'Nasha Mukt Mitra',
];

const VOLUNTEER_INTERESTS = [
  'Campus awareness workshops',
  'Youth sports & cultural evenings',
  'Family listening & stigma reduction',
  'Multilingual Garhwali / Kumaoni outreach',
  'Peer helpline awareness drives',
  'Digital pledge campaigns',
];

const ORG_CATEGORIES: OrganisationProfile['organisationCategory'][] = [
  'Rehabilitation / Treatment Centre',
  'Counselling Clinic',
  'NGO / Community Trust',
  'Educational Institution',
  'Youth / Community Group',
];

const ORG_SERVICES = [
  'Outpatient counselling',
  'Inpatient rehabilitation',
  'Family orientation sessions',
  'Tobacco / nicotine cessation support',
  'Youth & campus awareness drives',
  'Tele-counselling & referral guidance',
];

const SPOKEN_LANGUAGES = ['English', 'Hindi', 'Garhwali', 'Kumaoni'];

function toggleInList(list: string[], item: string): string[] {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
}

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const {
    activeAccount,
    role,
    displayName,
    updateCurrentProfile,
    changePassword,
    logout,
    deleteMyAccount,
  } = useApp();

  // Editable states per role
  const [ind, setInd] = useState<IndividualProfile | null>(null);
  const [vol, setVol] = useState<VolunteerProfile | null>(null);
  const [org, setOrg] = useState<Omit<OrganisationProfile, 'verificationStatus'> | null>(null);

  const [profileError, setProfileError] = useState('');
  const [profileSaved, setProfileSaved] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  // Password change state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);
  const [pwError, setPwError] = useState('');
  const [pwSuccess, setPwSuccess] = useState('');
  const [savingPw, setSavingPw] = useState(false);

  // Delete confirmation state
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!activeAccount) return;
    if (activeAccount.role === 'patient' && activeAccount.individualProfile) {
      setInd({ ...activeAccount.individualProfile });
    }
    if (activeAccount.role === 'volunteer' && activeAccount.volunteerProfile) {
      setVol({ ...activeAccount.volunteerProfile });
    }
    if (activeAccount.role === 'organisation' && activeAccount.organisationProfile) {
      const { verificationStatus: _ignored, ...rest } = activeAccount.organisationProfile;
      setOrg({ ...rest });
    }
  }, [activeAccount]);

  if (!activeAccount) {
    return (
      <div className="space-y-5 pb-6">
        <EmptyState
          title="No active profile in this session"
          description="Create a local Sahyog account, start anonymously as an Individual, or log in to view and manage your profile."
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

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError('');
    setProfileSaved('');

    if (role === 'patient' && ind) {
      if (!ind.preferredName.trim() && !ind.anonymousAccess) {
        setProfileError('Please enter a preferred name or enable anonymous access.');
        return;
      }
      if (!ind.district.trim()) {
        setProfileError('Please select your district.');
        return;
      }
      setSavingProfile(true);
      await updateCurrentProfile({
        individualProfile: {
          ...ind,
          preferredName: ind.preferredName.trim() || 'Anonymous Friend',
        },
      });
      setSavingProfile(false);
      setProfileSaved('Your Individual profile changes have been saved locally.');
    } else if (role === 'volunteer' && vol) {
      if (!vol.fullName.trim()) {
        setProfileError('Please enter your full name.');
        return;
      }
      if (!vol.district.trim()) {
        setProfileError('Please select your district.');
        return;
      }
      if (vol.languages.length === 0) {
        setProfileError('Please select at least one language.');
        return;
      }
      setSavingProfile(true);
      await updateCurrentProfile({
        volunteerProfile: {
          ...vol,
          fullName: vol.fullName.trim(),
          institutionOrOrg: vol.institutionOrOrg.trim(),
          availability: vol.availability.trim(),
        },
      });
      setSavingProfile(false);
      setProfileSaved('Your Volunteer profile changes have been saved locally.');
    } else if (role === 'organisation' && org) {
      if (!org.organisationName.trim()) {
        setProfileError('Organisation name is required.');
        return;
      }
      if (!org.address.trim() || !org.officialContact.trim()) {
        setProfileError('Address and official contact information are required.');
        return;
      }
      if (org.servicesOffered.length === 0) {
        setProfileError('Please select at least one service offered.');
        return;
      }
      setSavingProfile(true);
      await updateCurrentProfile({
        organisationProfile: {
          ...org,
          organisationName: org.organisationName.trim(),
          address: org.address.trim(),
          officialContact: org.officialContact.trim(),
          operatingHours: org.operatingHours.trim(),
          accessibilityInfo: org.accessibilityInfo.trim(),
          verificationDetails: org.verificationDetails.trim(),
        },
      });
      setSavingProfile(false);
      setProfileSaved(
        'Your Organisation profile changes have been saved locally (remains marked DEMO / UNVERIFIED).'
      );
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwError('');
    setPwSuccess('');

    if (!currentPassword) {
      setPwError('Please enter your current password.');
      return;
    }
    const strengthErr = validatePasswordStrength(newPassword);
    if (strengthErr) {
      setPwError(strengthErr);
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setPwError('New password and confirmation do not match.');
      return;
    }

    setSavingPw(true);
    const res = await changePassword(currentPassword, newPassword);
    setSavingPw(false);
    if (!res.ok) {
      setPwError(res.error);
      return;
    }
    setCurrentPassword('');
    setNewPassword('');
    setConfirmNewPassword('');
    setPwSuccess('Your local password has been updated with a fresh salted PBKDF2 hash.');
  };

  const handleLogout = async () => {
    await logout();
    navigate('/welcome');
  };

  const handleDeleteAccount = async () => {
    setDeleting(true);
    await deleteMyAccount();
    setDeleting(false);
    navigate('/welcome');
  };

  const RoleIcon =
    role === 'patient' ? Heart : role === 'volunteer' ? Users : Building2;

  return (
    <div className="space-y-5 pb-8 max-w-3xl mx-auto">
      {/* Header Summary Card */}
      <Card tone="pine" className="border-none">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center text-[#FAF9F4] shrink-0">
              <RoleIcon className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="indigo">
                  {role === 'patient'
                    ? 'Individual'
                    : role === 'volunteer'
                    ? 'Volunteer / Supporter'
                    : 'Organisation'}
                </Badge>
                {activeAccount.isAnonymous ? (
                  <Badge tone="neutral">Anonymous Local Profile</Badge>
                ) : (
                  <Badge tone="neutral">Local PBKDF2 Account</Badge>
                )}
                {role === 'organisation' && (
                  <Badge tone="amber">DEMO / UNVERIFIED</Badge>
                )}
              </div>
              <h1 className="mt-2 text-2xl font-bold text-[#FAF9F4]">{displayName}</h1>
              <p className="text-xs text-[#DCEFF7]/90 mt-0.5">
                {activeAccount.email
                  ? `Signed in as ${activeAccount.email}`
                  : 'Anonymous local session — no email stored'}
                {' · '}Member since {new Date(activeAccount.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link to={getDashboardPathForRole(role)}>
              <Button
                variant="outline"
                className="bg-white/10 text-white border-white/25 hover:bg-white/20"
              >
                Dashboard
              </Button>
            </Link>
            <Button variant="saffron" onClick={handleLogout}>
              <LogOut className="w-4 h-4" />
              Log Out
            </Button>
          </div>
        </div>
      </Card>

      {/* Local Storage Honesty Disclosure */}
      <div className="rounded-xl border border-[#DCE8E0] bg-[#FAF9F4] dark:border-[#243F35] dark:bg-[#13241E] p-3.5 text-xs text-[#4A5A53] dark:text-[#BFD1C8] flex items-start gap-2.5">
        <ShieldCheck className="w-4 h-4 text-[#1F5B45] dark:text-[#8CC9E8] shrink-0 mt-0.5" />
        <span>
          <strong>Local Prototype Storage:</strong> Your profile and activity records are saved only
          in this browser&apos;s IndexedDB. They do not synchronise to a remote server or across
          devices, and no analytics or third-party trackers are used.
        </span>
      </div>

      {/* Role-Specific Edit Profile Form */}
      <Card>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-lg font-bold text-[#12372A] dark:text-[#FAF9F4]">
              Edit Profile Details
            </h2>
            <p className="text-xs text-[#556961] dark:text-[#A9BEB5] mt-0.5">
              Update your preferences anytime. Changes take effect immediately across your dashboard.
            </p>
          </div>
          <UserCheck className="w-5 h-5 text-[#1F5B45] dark:text-[#8CC9E8] shrink-0" />
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-4">
          {profileError && (
            <div
              role="alert"
              className="rounded-xl border border-[#D8A559] bg-[#FFF8EB] dark:bg-[#2B200E] px-3.5 py-2.5 text-sm text-[#7A4F0B] dark:text-[#F6D79A]"
            >
              {profileError}
            </div>
          )}
          {profileSaved && (
            <div
              role="status"
              className="rounded-xl border border-[#9ECBB1] bg-[#EDF8F1] dark:bg-[#143025] px-3.5 py-2.5 text-sm text-[#12372A] dark:text-[#D9EBDD] flex items-center gap-2"
            >
              <Check className="w-4 h-4 shrink-0" />
              {profileSaved}
            </div>
          )}

          {/* INDIVIDUAL EDIT FIELDS */}
          {role === 'patient' && ind && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="prof-ind-name"
                    className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-1"
                  >
                    Preferred Name / Nickname
                  </label>
                  <input
                    id="prof-ind-name"
                    type="text"
                    value={ind.preferredName}
                    onChange={(e) => setInd({ ...ind, preferredName: e.target.value })}
                    className="w-full min-h-[44px] rounded-xl border border-[#D5CEBF] dark:border-[#2C4A3F] bg-white dark:bg-[#0F1E18] px-3.5 text-sm text-[#12372A] dark:text-[#FAF9F4]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="prof-ind-age"
                    className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-1"
                  >
                    Age Group
                  </label>
                  <select
                    id="prof-ind-age"
                    value={ind.ageGroup}
                    onChange={(e) =>
                      setInd({ ...ind, ageGroup: e.target.value as IndividualProfile['ageGroup'] })
                    }
                    className="w-full min-h-[44px] rounded-xl border border-[#D5CEBF] dark:border-[#2C4A3F] bg-white dark:bg-[#0F1E18] px-3.5 text-sm text-[#12372A] dark:text-[#FAF9F4]"
                  >
                    {(['13-17', '18-24', '25-34', '35-49', '50+', 'Prefer not to say'] as const).map(
                      (ag) => (
                        <option key={ag} value={ag}>
                          {ag}
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label
                    htmlFor="prof-ind-state"
                    className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-1"
                  >
                    State
                  </label>
                  <select
                    id="prof-ind-state"
                    value={ind.state}
                    onChange={(e) => setInd({ ...ind, state: e.target.value })}
                    className="w-full min-h-[44px] rounded-xl border border-[#D5CEBF] dark:border-[#2C4A3F] bg-white dark:bg-[#0F1E18] px-3.5 text-sm text-[#12372A] dark:text-[#FAF9F4]"
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="prof-ind-district"
                    className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-1"
                  >
                    District
                  </label>
                  <select
                    id="prof-ind-district"
                    value={ind.district}
                    onChange={(e) => setInd({ ...ind, district: e.target.value })}
                    className="w-full min-h-[44px] rounded-xl border border-[#D5CEBF] dark:border-[#2C4A3F] bg-white dark:bg-[#0F1E18] px-3.5 text-sm text-[#12372A] dark:text-[#FAF9F4]"
                  >
                    {UTTARAKHAND_13_DISTRICTS.map((d) => (
                      <option key={d.name} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                    <option value="Other District">Other District</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="prof-ind-lang"
                    className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-1"
                  >
                    Preferred Language
                  </label>
                  <select
                    id="prof-ind-lang"
                    value={ind.preferredLanguage}
                    onChange={(e) =>
                      setInd({ ...ind, preferredLanguage: e.target.value as LanguageCode })
                    }
                    className="w-full min-h-[44px] rounded-xl border border-[#D5CEBF] dark:border-[#2C4A3F] bg-white dark:bg-[#0F1E18] px-3.5 text-sm text-[#12372A] dark:text-[#FAF9F4]"
                  >
                    {LANGUAGE_OPTIONS.map((l) => (
                      <option key={l.code} value={l.code}>
                        {l.name} ({l.nativeName})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-2">
                  Personal Goals
                </p>
                <div className="flex flex-wrap gap-2">
                  {INDIVIDUAL_GOALS.map((goal) => {
                    const selected = ind.personalGoals.includes(goal);
                    return (
                      <button
                        type="button"
                        key={goal}
                        onClick={() =>
                          setInd({ ...ind, personalGoals: toggleInList(ind.personalGoals, goal) })
                        }
                        aria-pressed={selected}
                        className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#1F5B45] text-[#FAF9F4] border-[#1F5B45]'
                            : 'bg-[#FAF9F4] text-[#26332E] border-[#D5CEBF] dark:bg-[#0F1E18] dark:text-[#D5E3DC] dark:border-[#2C4A3F]'
                        }`}
                      >
                        {goal}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-2">
                  Interests
                </p>
                <div className="flex flex-wrap gap-2">
                  {INDIVIDUAL_INTERESTS.map((item) => {
                    const selected = ind.interests.includes(item);
                    return (
                      <button
                        type="button"
                        key={item}
                        onClick={() =>
                          setInd({ ...ind, interests: toggleInList(ind.interests, item) })
                        }
                        aria-pressed={selected}
                        className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#12372A] text-[#FAF9F4] border-[#12372A] dark:bg-[#8CC9E8] dark:text-[#12372A]'
                            : 'bg-[#FAF9F4] text-[#26332E] border-[#D5CEBF] dark:bg-[#0F1E18] dark:text-[#D5E3DC] dark:border-[#2C4A3F]'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="flex items-center gap-3 rounded-xl border border-[#E5DEC9] dark:border-[#243F35] p-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={ind.remindersEnabled}
                  onChange={(e) => setInd({ ...ind, remindersEnabled: e.target.checked })}
                  className="w-5 h-5 accent-[#1F5B45]"
                />
                <span className="text-sm text-[#12372A] dark:text-[#ECF3EE]">
                  Enable gentle local check-in reminders (stays on this device)
                </span>
              </label>
            </>
          )}

          {/* VOLUNTEER EDIT FIELDS */}
          {role === 'volunteer' && vol && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="prof-vol-name"
                    className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    id="prof-vol-name"
                    type="text"
                    required
                    value={vol.fullName}
                    onChange={(e) => setVol({ ...vol, fullName: e.target.value })}
                    className="w-full min-h-[44px] rounded-xl border border-[#D5CEBF] dark:border-[#2C4A3F] bg-white dark:bg-[#0F1E18] px-3.5 text-sm text-[#12372A] dark:text-[#FAF9F4]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="prof-vol-cat"
                    className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-1"
                  >
                    Volunteer Category
                  </label>
                  <select
                    id="prof-vol-cat"
                    value={vol.volunteerCategory}
                    onChange={(e) =>
                      setVol({ ...vol, volunteerCategory: e.target.value as VolunteerCategory })
                    }
                    className="w-full min-h-[44px] rounded-xl border border-[#D5CEBF] dark:border-[#2C4A3F] bg-white dark:bg-[#0F1E18] px-3.5 text-sm text-[#12372A] dark:text-[#FAF9F4]"
                  >
                    {VOLUNTEER_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="prof-vol-state"
                    className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-1"
                  >
                    State
                  </label>
                  <select
                    id="prof-vol-state"
                    value={vol.state}
                    onChange={(e) => setVol({ ...vol, state: e.target.value })}
                    className="w-full min-h-[44px] rounded-xl border border-[#D5CEBF] dark:border-[#2C4A3F] bg-white dark:bg-[#0F1E18] px-3.5 text-sm text-[#12372A] dark:text-[#FAF9F4]"
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="prof-vol-dist"
                    className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-1"
                  >
                    District
                  </label>
                  <select
                    id="prof-vol-dist"
                    value={vol.district}
                    onChange={(e) => setVol({ ...vol, district: e.target.value })}
                    className="w-full min-h-[44px] rounded-xl border border-[#D5CEBF] dark:border-[#2C4A3F] bg-white dark:bg-[#0F1E18] px-3.5 text-sm text-[#12372A] dark:text-[#FAF9F4]"
                  >
                    {UTTARAKHAND_13_DISTRICTS.map((d) => (
                      <option key={d.name} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                    <option value="Other District">Other District</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="prof-vol-inst"
                    className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-1"
                  >
                    Institution or Organisation (Optional)
                  </label>
                  <input
                    id="prof-vol-inst"
                    type="text"
                    value={vol.institutionOrOrg}
                    onChange={(e) => setVol({ ...vol, institutionOrOrg: e.target.value })}
                    className="w-full min-h-[44px] rounded-xl border border-[#D5CEBF] dark:border-[#2C4A3F] bg-white dark:bg-[#0F1E18] px-3.5 text-sm text-[#12372A] dark:text-[#FAF9F4]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="prof-vol-avail"
                    className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-1"
                  >
                    Availability
                  </label>
                  <input
                    id="prof-vol-avail"
                    type="text"
                    value={vol.availability}
                    onChange={(e) => setVol({ ...vol, availability: e.target.value })}
                    placeholder="e.g., Weekends, 2–4 hrs/week"
                    className="w-full min-h-[44px] rounded-xl border border-[#D5CEBF] dark:border-[#2C4A3F] bg-white dark:bg-[#0F1E18] px-3.5 text-sm text-[#12372A] dark:text-[#FAF9F4]"
                  />
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-2">
                  Languages Spoken
                </p>
                <div className="flex flex-wrap gap-2">
                  {SPOKEN_LANGUAGES.map((lang) => {
                    const selected = vol.languages.includes(lang);
                    return (
                      <button
                        type="button"
                        key={lang}
                        onClick={() =>
                          setVol({ ...vol, languages: toggleInList(vol.languages, lang) })
                        }
                        aria-pressed={selected}
                        className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
                          selected
                            ? 'bg-[#1F5B45] text-[#FAF9F4] border-[#1F5B45]'
                            : 'bg-[#FAF9F4] text-[#26332E] border-[#D5CEBF] dark:bg-[#0F1E18] dark:text-[#D5E3DC] dark:border-[#2C4A3F]'
                        }`}
                      >
                        {lang}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-2">
                  Areas of Interest
                </p>
                <div className="flex flex-wrap gap-2">
                  {VOLUNTEER_INTERESTS.map((area) => {
                    const selected = vol.areasOfInterest.includes(area);
                    return (
                      <button
                        type="button"
                        key={area}
                        onClick={() =>
                          setVol({
                            ...vol,
                            areasOfInterest: toggleInList(vol.areasOfInterest, area),
                          })
                        }
                        aria-pressed={selected}
                        className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
                          selected
                            ? 'bg-[#12372A] text-[#FAF9F4] border-[#12372A] dark:bg-[#8CC9E8] dark:text-[#12372A]'
                            : 'bg-[#FAF9F4] text-[#26332E] border-[#D5CEBF] dark:bg-[#0F1E18] dark:text-[#D5E3DC] dark:border-[#2C4A3F]'
                        }`}
                      >
                        {area}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {/* ORGANISATION EDIT FIELDS */}
          {role === 'organisation' && org && (
            <>
              <div className="rounded-xl border border-[#E6A84A]/50 bg-[#FFF8EB] dark:bg-[#231B0C] p-3 text-xs text-[#6B480C] dark:text-[#F6D79A]">
                Verification Status: <strong>DEMO / UNVERIFIED</strong> — Organisation listings
                remain marked DEMO / UNVERIFIED until independently verified outside this offline
                prototype.
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="prof-org-name"
                    className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-1"
                  >
                    Organisation Name
                  </label>
                  <input
                    id="prof-org-name"
                    type="text"
                    required
                    value={org.organisationName}
                    onChange={(e) => setOrg({ ...org, organisationName: e.target.value })}
                    className="w-full min-h-[44px] rounded-xl border border-[#D5CEBF] dark:border-[#2C4A3F] bg-white dark:bg-[#0F1E18] px-3.5 text-sm text-[#12372A] dark:text-[#FAF9F4]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="prof-org-cat"
                    className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-1"
                  >
                    Organisation Category
                  </label>
                  <select
                    id="prof-org-cat"
                    value={org.organisationCategory}
                    onChange={(e) =>
                      setOrg({
                        ...org,
                        organisationCategory: e.target
                          .value as OrganisationProfile['organisationCategory'],
                      })
                    }
                    className="w-full min-h-[44px] rounded-xl border border-[#D5CEBF] dark:border-[#2C4A3F] bg-white dark:bg-[#0F1E18] px-3.5 text-sm text-[#12372A] dark:text-[#FAF9F4]"
                  >
                    {ORG_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="prof-org-dist"
                    className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-1"
                  >
                    District
                  </label>
                  <select
                    id="prof-org-dist"
                    value={org.district}
                    onChange={(e) => setOrg({ ...org, district: e.target.value })}
                    className="w-full min-h-[44px] rounded-xl border border-[#D5CEBF] dark:border-[#2C4A3F] bg-white dark:bg-[#0F1E18] px-3.5 text-sm text-[#12372A] dark:text-[#FAF9F4]"
                  >
                    {UTTARAKHAND_13_DISTRICTS.map((d) => (
                      <option key={d.name} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                    <option value="Other District">Other District</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="prof-org-contact"
                    className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-1"
                  >
                    Official Contact Information
                  </label>
                  <input
                    id="prof-org-contact"
                    type="text"
                    required
                    value={org.officialContact}
                    onChange={(e) => setOrg({ ...org, officialContact: e.target.value })}
                    className="w-full min-h-[44px] rounded-xl border border-[#D5CEBF] dark:border-[#2C4A3F] bg-white dark:bg-[#0F1E18] px-3.5 text-sm text-[#12372A] dark:text-[#FAF9F4]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="prof-org-addr"
                  className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-1"
                >
                  Address
                </label>
                <input
                  id="prof-org-addr"
                  type="text"
                  required
                  value={org.address}
                  onChange={(e) => setOrg({ ...org, address: e.target.value })}
                  className="w-full min-h-[44px] rounded-xl border border-[#D5CEBF] dark:border-[#2C4A3F] bg-white dark:bg-[#0F1E18] px-3.5 text-sm text-[#12372A] dark:text-[#FAF9F4]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="prof-org-hours"
                    className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-1"
                  >
                    Operating Hours
                  </label>
                  <input
                    id="prof-org-hours"
                    type="text"
                    value={org.operatingHours}
                    onChange={(e) => setOrg({ ...org, operatingHours: e.target.value })}
                    className="w-full min-h-[44px] rounded-xl border border-[#D5CEBF] dark:border-[#2C4A3F] bg-white dark:bg-[#0F1E18] px-3.5 text-sm text-[#12372A] dark:text-[#FAF9F4]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="prof-org-access"
                    className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-1"
                  >
                    Accessibility Information
                  </label>
                  <input
                    id="prof-org-access"
                    type="text"
                    value={org.accessibilityInfo}
                    onChange={(e) => setOrg({ ...org, accessibilityInfo: e.target.value })}
                    className="w-full min-h-[44px] rounded-xl border border-[#D5CEBF] dark:border-[#2C4A3F] bg-white dark:bg-[#0F1E18] px-3.5 text-sm text-[#12372A] dark:text-[#FAF9F4]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="prof-org-verif"
                  className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-1"
                >
                  Verification Details (Registration ID / Nodal Reference)
                </label>
                <input
                  id="prof-org-verif"
                  type="text"
                  value={org.verificationDetails}
                  onChange={(e) => setOrg({ ...org, verificationDetails: e.target.value })}
                  className="w-full min-h-[44px] rounded-xl border border-[#D5CEBF] dark:border-[#2C4A3F] bg-white dark:bg-[#0F1E18] px-3.5 text-sm text-[#12372A] dark:text-[#FAF9F4]"
                />
              </div>

              <div>
                <p className="text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-2">
                  Languages Supported
                </p>
                <div className="flex flex-wrap gap-2">
                  {SPOKEN_LANGUAGES.map((lang) => {
                    const selected = org.languagesSupported.includes(lang);
                    return (
                      <button
                        type="button"
                        key={lang}
                        onClick={() =>
                          setOrg({
                            ...org,
                            languagesSupported: toggleInList(org.languagesSupported, lang),
                          })
                        }
                        aria-pressed={selected}
                        className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
                          selected
                            ? 'bg-[#1F5B45] text-[#FAF9F4] border-[#1F5B45]'
                            : 'bg-[#FAF9F4] text-[#26332E] border-[#D5CEBF] dark:bg-[#0F1E18] dark:text-[#D5E3DC] dark:border-[#2C4A3F]'
                        }`}
                      >
                        {lang}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-2">
                  Services Offered
                </p>
                <div className="flex flex-wrap gap-2">
                  {ORG_SERVICES.map((srv) => {
                    const selected = org.servicesOffered.includes(srv);
                    return (
                      <button
                        type="button"
                        key={srv}
                        onClick={() =>
                          setOrg({
                            ...org,
                            servicesOffered: toggleInList(org.servicesOffered, srv),
                          })
                        }
                        aria-pressed={selected}
                        className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
                          selected
                            ? 'bg-[#12372A] text-[#FAF9F4] border-[#12372A] dark:bg-[#8CC9E8] dark:text-[#12372A]'
                            : 'bg-[#FAF9F4] text-[#26332E] border-[#D5CEBF] dark:bg-[#0F1E18] dark:text-[#D5E3DC] dark:border-[#2C4A3F]'
                        }`}
                      >
                        {srv}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          <div className="pt-2">
            <Button type="submit" variant="primary" disabled={savingProfile}>
              {savingProfile ? 'Saving Changes…' : 'Save Profile Changes'}
            </Button>
          </div>
        </form>
      </Card>

      {/* Change Password Card (Only for Email-Registered Accounts) */}
      {!activeAccount.isAnonymous && (
        <Card>
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-[#1F5B45] dark:text-[#8CC9E8]" />
              <h2 className="text-lg font-bold text-[#12372A] dark:text-[#FAF9F4]">
                Change Local Password
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setShowPasswords((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F5B45] dark:text-[#8CC9E8] min-h-[36px] px-2 cursor-pointer"
            >
              {showPasswords ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              {showPasswords ? 'Hide' : 'Show'}
            </button>
          </div>

          <form onSubmit={handlePasswordSubmit} className="space-y-3.5">
            {pwError && (
              <div
                role="alert"
                className="rounded-xl border border-[#D8A559] bg-[#FFF8EB] dark:bg-[#2B200E] px-3.5 py-2.5 text-sm text-[#7A4F0B] dark:text-[#F6D79A]"
              >
                {pwError}
              </div>
            )}
            {pwSuccess && (
              <div
                role="status"
                className="rounded-xl border border-[#9ECBB1] bg-[#EDF8F1] dark:bg-[#143025] px-3.5 py-2.5 text-sm text-[#12372A] dark:text-[#D9EBDD]"
              >
                {pwSuccess}
              </div>
            )}

            <div>
              <label
                htmlFor="pw-current"
                className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-1"
              >
                Current Password
              </label>
              <input
                id="pw-current"
                type={showPasswords ? 'text' : 'password'}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                autoComplete="current-password"
                className="w-full min-h-[44px] rounded-xl border border-[#D5CEBF] dark:border-[#2C4A3F] bg-white dark:bg-[#0F1E18] px-3.5 text-sm text-[#12372A] dark:text-[#FAF9F4]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor="pw-new"
                  className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-1"
                >
                  New Password (min 8 chars, letters + number)
                </label>
                <input
                  id="pw-new"
                  type={showPasswords ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  autoComplete="new-password"
                  className="w-full min-h-[44px] rounded-xl border border-[#D5CEBF] dark:border-[#2C4A3F] bg-white dark:bg-[#0F1E18] px-3.5 text-sm text-[#12372A] dark:text-[#FAF9F4]"
                />
              </div>
              <div>
                <label
                  htmlFor="pw-confirm"
                  className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE] mb-1"
                >
                  Confirm New Password
                </label>
                <input
                  id="pw-confirm"
                  type={showPasswords ? 'text' : 'password'}
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  autoComplete="new-password"
                  className="w-full min-h-[44px] rounded-xl border border-[#D5CEBF] dark:border-[#2C4A3F] bg-white dark:bg-[#0F1E18] px-3.5 text-sm text-[#12372A] dark:text-[#FAF9F4]"
                />
              </div>
            </div>

            <Button type="submit" variant="outline" disabled={savingPw}>
              {savingPw ? 'Updating Password…' : 'Update Password'}
            </Button>
          </form>
        </Card>
      )}

      {/* Session & Account Deletion Card */}
      <Card tone="sand">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-[#8A5A12] dark:text-[#F6D79A] shrink-0 mt-0.5" />
          <div className="flex-1">
            <h2 className="text-base font-bold text-[#12372A] dark:text-[#FAF9F4]">
              Log Out or Delete Local Profile
            </h2>
            <p className="text-xs text-[#4A5A53] dark:text-[#BFD1C8] mt-1 leading-relaxed">
              <strong>Log Out</strong> ends your current session while keeping your hashed account
              safe for later sign-in. <strong>Delete My Profile & Local Data</strong> permanently
              erases this account and all records owned by it from this browser.
            </p>

            {!confirmDeleteOpen ? (
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Button variant="outline" onClick={handleLogout}>
                  <LogOut className="w-4 h-4" />
                  Log Out
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => setConfirmDeleteOpen(true)}
                  className="text-[#8B3A2B] hover:bg-[#F5E1DC] dark:text-[#F2A699] dark:hover:bg-[#3A1E19]"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete My Profile & Local Data
                </Button>
              </div>
            ) : (
              <div className="mt-4 rounded-xl border border-[#D8A559] bg-white dark:bg-[#14201C] p-4 space-y-3">
                <p className="text-sm font-semibold text-[#12372A] dark:text-[#FAF9F4]">
                  Are you sure you want to permanently delete this profile?
                </p>
                <p className="text-xs text-[#4A5A53] dark:text-[#BFD1C8]">
                  This will remove your profile, learning progress, activity logs, and any private
                  records linked to <strong>{displayName}</strong> from this browser. Other accounts
                  on this browser are not affected.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="saffron"
                    onClick={handleDeleteAccount}
                    disabled={deleting}
                  >
                    <Trash2 className="w-4 h-4" />
                    {deleting ? 'Deleting…' : 'Yes, Permanently Delete'}
                  </Button>
                  <Button variant="outline" onClick={() => setConfirmDeleteOpen(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
};
