import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  Eye,
  EyeOff,
  Heart,
  Lock,
  ShieldAlert,
  ShieldCheck,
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
  UserRole,
  VolunteerCategory,
} from '../../db/types';
import { EMAIL_REGEX, validatePasswordStrength } from '../../lib/authService';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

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
  'Teleconsultation / phone support',
];

const SPOKEN_LANGUAGES = ['English', 'Hindi', 'Garhwali', 'Kumaoni', 'Punjabi'];

export const RegisterPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { registerAccount, startAnonymousIndividual } = useApp();

  const initialRoleParam = searchParams.get('role');
  const initialRole: UserRole =
    initialRoleParam === 'volunteer' || initialRoleParam === 'organisation'
      ? initialRoleParam
      : 'patient';

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedRole, setSelectedRole] = useState<UserRole>(initialRole);

  // Step 2: Account & Credentials
  const [anonymousIndividual, setAnonymousIndividual] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Step 3A: Individual fields
  const [preferredName, setPreferredName] = useState('');
  const [ageGroup, setAgeGroup] = useState<IndividualProfile['ageGroup']>('18-24');
  const [indState, setIndState] = useState('Uttarakhand');
  const [indDistrict, setIndDistrict] = useState('Dehradun');
  const [preferredLanguage, setPreferredLanguage] = useState<LanguageCode>('en');
  const [personalGoals, setPersonalGoals] = useState<string[]>([INDIVIDUAL_GOALS[0]]);
  const [interests, setInterests] = useState<string[]>([INDIVIDUAL_INTERESTS[0]]);
  const [remindersEnabled, setRemindersEnabled] = useState(true);

  // Step 3B: Volunteer fields
  const [volFullName, setVolFullName] = useState('');
  const [volState, setVolState] = useState('Uttarakhand');
  const [volDistrict, setVolDistrict] = useState('Dehradun');
  const [volInstitution, setVolInstitution] = useState('');
  const [volCategory, setVolCategory] = useState<VolunteerCategory>('Nasha Mukt Mitra');
  const [volLanguages, setVolLanguages] = useState<string[]>(['English', 'Hindi']);
  const [volAreas, setVolAreas] = useState<string[]>([VOLUNTEER_INTERESTS[0]]);
  const [volAvailability, setVolAvailability] = useState('Weekends & campus evenings');

  // Step 3C: Organisation fields
  const [orgName, setOrgName] = useState('');
  const [orgCategory, setOrgCategory] = useState<OrganisationProfile['organisationCategory']>(
    'Counselling Clinic'
  );
  const [orgState, setOrgState] = useState('Uttarakhand');
  const [orgDistrict, setOrgDistrict] = useState('Dehradun');
  const [orgAddress, setOrgAddress] = useState('');
  const [orgContact, setOrgContact] = useState('');
  const [orgLanguages, setOrgLanguages] = useState<string[]>(['English', 'Hindi']);
  const [orgServices, setOrgServices] = useState<string[]>([ORG_SERVICES[0]]);
  const [orgHours, setOrgHours] = useState('Mon–Sat, 9:30 AM – 6:00 PM');
  const [orgAccessibility, setOrgAccessibility] = useState(
    'Ground-floor intake desk, private waiting area'
  );
  const [orgVerificationDetails, setOrgVerificationDetails] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const toggleMulti = (list: string[], value: string, setter: (next: string[]) => void) => {
    if (list.includes(value)) setter(list.filter((item) => item !== value));
    else setter([...list, value]);
  };

  const validateStep2 = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (selectedRole === 'patient' && anonymousIndividual) {
      setErrors({});
      return true;
    }

    if (!email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const pwdErr = validatePasswordStrength(password);
    if (!password) {
      nextErrors.password = 'Password is required.';
    } else if (pwdErr) {
      nextErrors.password = pwdErr;
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = 'Please confirm your password.';
    } else if (password !== confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateStep3 = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (selectedRole === 'patient') {
      if (!anonymousIndividual && !preferredName.trim()) {
        nextErrors.preferredName = 'Please enter a preferred name or nickname (or enable Anonymous Access).';
      }
      if (!indDistrict.trim()) {
        nextErrors.indDistrict = 'Please select your district.';
      }
    } else if (selectedRole === 'volunteer') {
      if (!volFullName.trim()) nextErrors.volFullName = 'Full name is required.';
      if (!volDistrict.trim()) nextErrors.volDistrict = 'District is required.';
      if (volLanguages.length === 0) nextErrors.volLanguages = 'Select at least one language.';
      if (volAreas.length === 0) nextErrors.volAreas = 'Select at least one area of interest.';
      if (!volAvailability.trim()) nextErrors.volAvailability = 'Please share your general availability.';
    } else {
      if (!orgName.trim()) nextErrors.orgName = 'Organisation name is required.';
      if (!orgDistrict.trim()) nextErrors.orgDistrict = 'District is required.';
      if (!orgAddress.trim()) nextErrors.orgAddress = 'Address or locality is required.';
      if (!orgContact.trim()) nextErrors.orgContact = 'Official contact phone or email is required.';
      if (orgLanguages.length === 0) nextErrors.orgLanguages = 'Select at least one supported language.';
      if (orgServices.length === 0) nextErrors.orgServices = 'Select at least one service offered.';
      if (!orgHours.trim()) nextErrors.orgHours = 'Operating hours are required.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNextFromStep1 = () => {
    setErrors({});
    if (selectedRole !== 'patient') {
      setAnonymousIndividual(false);
    }
    setStep(2);
  };

  const handleNextFromStep2 = () => {
    if (validateStep2()) {
      setStep(3);
    }
  };

  const handleCompleteRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    if (!validateStep3()) return;

    setSubmitting(true);
    try {
      if (selectedRole === 'patient' && anonymousIndividual) {
        await startAnonymousIndividual({
          preferredName: preferredName.trim() || 'Anonymous Friend',
          ageGroup,
          state: indState,
          district: indDistrict,
          preferredLanguage,
          personalGoals,
          interests,
          remindersEnabled,
          anonymousAccess: true,
        });
        navigate('/register/success', { replace: true });
        return;
      }

      const result = await registerAccount({
        role: selectedRole,
        email,
        password,
        individualProfile:
          selectedRole === 'patient'
            ? {
                preferredName: preferredName.trim(),
                ageGroup,
                state: indState,
                district: indDistrict,
                preferredLanguage,
                personalGoals,
                interests,
                remindersEnabled,
                anonymousAccess: false,
              }
            : undefined,
        volunteerProfile:
          selectedRole === 'volunteer'
            ? {
                fullName: volFullName.trim(),
                email: email.trim().toLowerCase(),
                state: volState,
                district: volDistrict,
                institutionOrOrg: volInstitution.trim(),
                volunteerCategory: volCategory,
                languages: volLanguages,
                areasOfInterest: volAreas,
                availability: volAvailability.trim(),
              }
            : undefined,
        organisationProfile:
          selectedRole === 'organisation'
            ? {
                organisationName: orgName.trim(),
                organisationCategory: orgCategory,
                state: orgState,
                district: orgDistrict,
                address: orgAddress.trim(),
                officialContact: orgContact.trim(),
                languagesSupported: orgLanguages,
                servicesOffered: orgServices,
                operatingHours: orgHours.trim(),
                accessibilityInfo: orgAccessibility.trim(),
                verificationDetails:
                  orgVerificationDetails.trim() ||
                  'Self-submitted in prototype — pending independent authority verification',
              }
            : undefined,
      });

      if (!result.ok) {
        setSubmitError(result.error);
        return;
      }

      navigate('/register/success', { replace: true });
    } finally {
      setSubmitting(false);
    }
  };

  const roleOptions: Array<{
    id: UserRole;
    title: string;
    subtitle: string;
    desc: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    {
      id: 'patient',
      title: 'Individual',
      subtitle: 'Anonymous option available · Private personal tools',
      desc: 'Personal Sahyog Trail, learning guides, CalmNow, encrypted journal, trackers, care calendar, and Help Passport.',
      icon: Heart,
    },
    {
      id: 'volunteer',
      title: 'Volunteer / Supporter',
      subtitle: 'Friends, families, campus & Nasha Mukt Mitra volunteers',
      desc: 'Campaign toolkits, awareness events, training checklist, activity history, and contribution reports. Zero access to individual private records.',
      icon: Users,
    },
    {
      id: 'organisation',
      title: 'Organisation',
      subtitle: 'Rehab centres, clinics, NGOs & institutions (DEMO / UNVERIFIED)',
      desc: 'Publish services, hours & accessibility, coordinate campaigns, view <5 suppressed aggregates, and explore consent-based collaboration.',
      icon: Building2,
    },
  ];

  return (
    <div className="mx-auto max-w-2xl space-y-5 py-2">
      <div className="flex items-center justify-between gap-2">
        <Link
          to="/welcome"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#1F5B45] hover:underline dark:text-[#8CC9E8]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Welcome
        </Link>
        <Link
          to="/login"
          className="text-xs font-semibold text-[#1F5B45] hover:underline dark:text-[#8CC9E8]"
        >
          Already registered? Log in
        </Link>
      </div>

      {/* Onboarding Step Progress Indicator */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold text-[#12372A] dark:text-[#ECF3EE]">
          <span>
            Step {step} of 3:{' '}
            {step === 1
              ? 'Choose Your Role'
              : step === 2
              ? 'Account & Local Security'
              : 'Personalise Your Profile'}
          </span>
          <span className="tabular-nums text-[#4D6159] dark:text-[#A9C2B6]">
            {Math.round((step / 3) * 100)}%
          </span>
        </div>
        <div
          className="grid grid-cols-3 gap-2"
          role="progressbar"
          aria-valuenow={step}
          aria-valuemin={1}
          aria-valuemax={3}
          aria-label="Registration progress"
        >
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className={`h-2 rounded-full transition-colors ${
                n <= step
                  ? 'bg-[#1F5B45] dark:bg-[#8CC9E8]'
                  : 'bg-[#E2DDD0] dark:bg-[#243E35]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* STEP 1: Role Selection */}
      {step === 1 && (
        <div className="space-y-4">
          <div>
            <h1 className="text-2xl font-bold text-[#12372A] dark:text-[#FAF9F4]">
              Choose how you are joining Sahyog
            </h1>
            <p className="mt-1 text-sm text-[#4D6159] dark:text-[#A9C2B6]">
              Sahyog supports exactly three public roles with strict local privacy boundaries.
            </p>
          </div>

          <div className="space-y-3">
            {roleOptions.map(({ id, title, subtitle, desc, icon: Icon }) => {
              const active = selectedRole === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedRole(id)}
                  className={`w-full rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-[#1F5B45] bg-[#D9EBDD]/70 dark:border-[#8CC9E8] dark:bg-[#193A2E]'
                      : 'border-[#E2DDD0] bg-white hover:bg-[#F7F3EA] dark:border-[#27443A] dark:bg-[#13241E]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#12372A] text-[#FAF9F4] dark:bg-[#2F7D60]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-base font-bold text-[#12372A] dark:text-[#FAF9F4]">
                          {title}
                        </span>
                        {active && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1F5B45] dark:text-[#8CC9E8]">
                            <Check className="h-4 w-4" /> Selected
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-medium text-[#1F5B45] dark:text-[#8CC9E8] mt-0.5">
                        {subtitle}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#4D6159] dark:text-[#B9CBC2]">
                        {desc}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex justify-end pt-1">
            <Button size="lg" onClick={handleNextFromStep1}>
              Continue <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      )}

      {/* STEP 2: Account Credentials or Anonymous Access */}
      {step === 2 && (
        <div className="space-y-4">
          <div>
            <h1 className="text-2xl font-bold text-[#12372A] dark:text-[#FAF9F4]">
              {selectedRole === 'patient'
                ? 'Account setup (or stay anonymous)'
                : selectedRole === 'volunteer'
                ? 'Create your Volunteer / Supporter login'
                : 'Create your Organisation login'}
            </h1>
            <p className="mt-1 text-sm text-[#4D6159] dark:text-[#A9C2B6]">
              Credentials are hashed locally with PBKDF2-SHA256 in IndexedDB and never leave this
              browser.
            </p>
          </div>

          {selectedRole === 'patient' && (
            <Card tone={anonymousIndividual ? 'teal' : 'glacier'} className="space-y-2.5">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={anonymousIndividual}
                  onChange={(e) => {
                    setAnonymousIndividual(e.target.checked);
                    setErrors({});
                  }}
                  className="mt-1 h-5 w-5 accent-[#1F5B45]"
                />
                <div className="space-y-0.5">
                  <span className="text-sm font-semibold text-[#12372A] dark:text-[#FAF9F4]">
                    Continue anonymously without email or password
                  </span>
                  <p className="text-xs text-[#26332E] dark:text-[#C5D8CE]">
                    Creates an isolated local Individual profile immediately without any email
                    address. You can still set a nickname, district, goals, and optional PIN lock.
                  </p>
                </div>
              </label>
            </Card>
          )}

          {!(selectedRole === 'patient' && anonymousIndividual) && (
            <Card className="space-y-4">
              <div>
                <label
                  htmlFor="reg-email"
                  className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]"
                >
                  Email address <span className="text-[#9B6B1E] dark:text-[#E6A84A]">*</span>
                </label>
                <input
                  id="reg-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="mt-1.5 w-full min-h-[46px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3.5 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
                />
                {errors.email && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#8A4F08] dark:text-[#F6D59B]">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="reg-password"
                  className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]"
                >
                  Password <span className="text-[#9B6B1E] dark:text-[#E6A84A]">*</span>
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 8 characters with letters & numbers"
                    aria-invalid={Boolean(errors.password)}
                    className="w-full min-h-[46px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] pl-3.5 pr-12 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-lg text-[#4D6159] hover:bg-[#EFE9DC] dark:text-[#A9C2B6] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#8A4F08] dark:text-[#F6D59B]">
                    {errors.password}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="reg-confirm-password"
                  className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]"
                >
                  Confirm password <span className="text-[#9B6B1E] dark:text-[#E6A84A]">*</span>
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="reg-confirm-password"
                    type={showConfirm ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    aria-invalid={Boolean(errors.confirmPassword)}
                    className="w-full min-h-[46px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] pl-3.5 pr-12 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((v) => !v)}
                    aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-lg text-[#4D6159] hover:bg-[#EFE9DC] dark:text-[#A9C2B6] cursor-pointer"
                  >
                    {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#8A4F08] dark:text-[#F6D59B]">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>

              <div className="flex items-start gap-2 rounded-xl bg-[#F4E9D5]/70 p-3 text-xs text-[#3E4E47] dark:bg-[#1D2B24] dark:text-[#C5D8CE]">
                <Lock className="h-4 w-4 shrink-0 mt-0.5 text-[#1F5B45] dark:text-[#8CC9E8]" />
                <span>
                  Local-only prototype security: your password is salted and hashed with PBKDF2-SHA256
                  (120,000 iterations) in this browser. No data is uploaded to any server.
                </span>
              </div>
            </Card>
          )}

          <div className="flex items-center justify-between gap-3 pt-1">
            <Button variant="outline" onClick={() => setStep(1)}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
            </Button>
            <Button size="lg" onClick={handleNextFromStep2}>
              Next: Profile Details <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      )}

      {/* STEP 3: Role-Specific Profile Details */}
      {step === 3 && (
        <form onSubmit={(e) => void handleCompleteRegistration(e)} noValidate className="space-y-4">
          <div>
            <h1 className="text-2xl font-bold text-[#12372A] dark:text-[#FAF9F4]">
              {selectedRole === 'patient'
                ? 'Personalise your Individual profile'
                : selectedRole === 'volunteer'
                ? 'Complete your Volunteer / Supporter profile'
                : 'Complete your Organisation profile'}
            </h1>
            <p className="mt-1 text-sm text-[#4D6159] dark:text-[#A9C2B6]">
              Everything stays locally on this browser and can be edited or deleted anytime.
            </p>
          </div>

          {/* 3A: INDIVIDUAL FORM */}
          {selectedRole === 'patient' && (
            <Card className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="ind-name" className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                    Preferred name / nickname {!anonymousIndividual && <span className="text-[#9B6B1E]">*</span>}
                  </label>
                  <input
                    id="ind-name"
                    type="text"
                    value={preferredName}
                    onChange={(e) => setPreferredName(e.target.value)}
                    placeholder={anonymousIndividual ? 'Optional nickname (e.g., Cedar)' : 'What should Sahyog call you?'}
                    className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#0D1A15]"
                  />
                  {errors.preferredName && (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#8A4F08] dark:text-[#F6D59B]">
                      {errors.preferredName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="ind-age" className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                    Age group
                  </label>
                  <select
                    id="ind-age"
                    value={ageGroup}
                    onChange={(e) => setAgeGroup(e.target.value as IndividualProfile['ageGroup'])}
                    className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#0D1A15]"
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

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label htmlFor="ind-state" className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                    State
                  </label>
                  <select
                    id="ind-state"
                    value={indState}
                    onChange={(e) => setIndState(e.target.value)}
                    className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#0D1A15]"
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="ind-district" className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                    District <span className="text-[#9B6B1E]">*</span>
                  </label>
                  {indState === 'Uttarakhand' ? (
                    <select
                      id="ind-district"
                      value={indDistrict}
                      onChange={(e) => setIndDistrict(e.target.value)}
                      className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#0D1A15]"
                    >
                      {UTTARAKHAND_13_DISTRICTS.map((d) => (
                        <option key={d.name} value={d.name}>
                          {d.name}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id="ind-district"
                      type="text"
                      value={indDistrict}
                      onChange={(e) => setIndDistrict(e.target.value)}
                      placeholder="Enter district"
                      className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#0D1A15]"
                    />
                  )}
                </div>

                <div>
                  <label htmlFor="ind-lang" className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                    Preferred language
                  </label>
                  <select
                    id="ind-lang"
                    value={preferredLanguage}
                    onChange={(e) => setPreferredLanguage(e.target.value as LanguageCode)}
                    className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#0D1A15]"
                  >
                    {LANGUAGE_OPTIONS.map((opt) => (
                      <option key={opt.code} value={opt.code}>
                        {opt.name} ({opt.nativeName})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <fieldset className="space-y-2">
                <legend className="text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                  Personal goals (select any that resonate)
                </legend>
                <div className="flex flex-wrap gap-2">
                  {INDIVIDUAL_GOALS.map((g) => {
                    const active = personalGoals.includes(g);
                    return (
                      <button
                        key={g}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleMulti(personalGoals, g, setPersonalGoals)}
                        className={`min-h-[38px] rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'border-[#1F5B45] bg-[#1F5B45] text-[#FAF9F4]'
                            : 'border-[#D5CEBF] bg-[#FAF9F4] text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#D5E3DC]'
                        }`}
                      >
                        {g}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset className="space-y-2">
                <legend className="text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                  Healthy interests
                </legend>
                <div className="flex flex-wrap gap-2">
                  {INDIVIDUAL_INTERESTS.map((item) => {
                    const active = interests.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleMulti(interests, item, setInterests)}
                        className={`min-h-[38px] rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'border-[#1F5B45] bg-[#D9EBDD] text-[#12372A] dark:bg-[#1E4436] dark:text-[#ECF3EE]'
                            : 'border-[#D5CEBF] bg-[#FAF9F4] text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#D5E3DC]'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <label className="flex items-center gap-2.5 text-sm text-[#12372A] dark:text-[#ECF3EE] cursor-pointer">
                <input
                  type="checkbox"
                  checked={remindersEnabled}
                  onChange={(e) => setRemindersEnabled(e.target.checked)}
                  className="h-4 w-4 accent-[#1F5B45]"
                />
                Enable optional gentle in-app check-in reminders
              </label>
            </Card>
          )}

          {/* 3B: VOLUNTEER / SUPPORTER FORM */}
          {selectedRole === 'volunteer' && (
            <Card className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="vol-name" className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                    Full name <span className="text-[#9B6B1E]">*</span>
                  </label>
                  <input
                    id="vol-name"
                    type="text"
                    value={volFullName}
                    onChange={(e) => setVolFullName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#0D1A15]"
                  />
                  {errors.volFullName && (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#8A4F08] dark:text-[#F6D59B]">
                      {errors.volFullName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="vol-cat" className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                    Volunteer category <span className="text-[#9B6B1E]">*</span>
                  </label>
                  <select
                    id="vol-cat"
                    value={volCategory}
                    onChange={(e) => setVolCategory(e.target.value as VolunteerCategory)}
                    className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#0D1A15]"
                  >
                    {VOLUNTEER_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label htmlFor="vol-state" className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                    State
                  </label>
                  <select
                    id="vol-state"
                    value={volState}
                    onChange={(e) => setVolState(e.target.value)}
                    className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#0D1A15]"
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="vol-district" className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                    District <span className="text-[#9B6B1E]">*</span>
                  </label>
                  {volState === 'Uttarakhand' ? (
                    <select
                      id="vol-district"
                      value={volDistrict}
                      onChange={(e) => setVolDistrict(e.target.value)}
                      className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#0D1A15]"
                    >
                      {UTTARAKHAND_13_DISTRICTS.map((d) => (
                        <option key={d.name} value={d.name}>
                          {d.name}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id="vol-district"
                      type="text"
                      value={volDistrict}
                      onChange={(e) => setVolDistrict(e.target.value)}
                      placeholder="District"
                      className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#0D1A15]"
                    />
                  )}
                </div>
                <div>
                  <label htmlFor="vol-inst" className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                    Institution / org (optional)
                  </label>
                  <input
                    id="vol-inst"
                    type="text"
                    value={volInstitution}
                    onChange={(e) => setVolInstitution(e.target.value)}
                    placeholder="e.g., VMSBUTU NSS Unit"
                    className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#0D1A15]"
                  />
                </div>
              </div>

              <fieldset className="space-y-2">
                <legend className="text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                  Languages spoken <span className="text-[#9B6B1E]">*</span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {SPOKEN_LANGUAGES.map((lang) => {
                    const active = volLanguages.includes(lang);
                    return (
                      <button
                        key={lang}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleMulti(volLanguages, lang, setVolLanguages)}
                        className={`min-h-[38px] rounded-xl border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                          active
                            ? 'border-[#1F5B45] bg-[#1F5B45] text-[#FAF9F4]'
                            : 'border-[#D5CEBF] bg-[#FAF9F4] text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#D5E3DC]'
                        }`}
                      >
                        {lang}
                      </button>
                    );
                  })}
                </div>
                {errors.volLanguages && (
                  <p role="alert" className="text-xs font-medium text-[#8A4F08] dark:text-[#F6D59B]">
                    {errors.volLanguages}
                  </p>
                )}
              </fieldset>

              <fieldset className="space-y-2">
                <legend className="text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                  Areas of interest <span className="text-[#9B6B1E]">*</span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {VOLUNTEER_INTERESTS.map((area) => {
                    const active = volAreas.includes(area);
                    return (
                      <button
                        key={area}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleMulti(volAreas, area, setVolAreas)}
                        className={`min-h-[38px] rounded-xl border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                          active
                            ? 'border-[#1F5B45] bg-[#D9EBDD] text-[#12372A] dark:bg-[#1E4436] dark:text-[#ECF3EE]'
                            : 'border-[#D5CEBF] bg-[#FAF9F4] text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#D5E3DC]'
                        }`}
                      >
                        {area}
                      </button>
                    );
                  })}
                </div>
                {errors.volAreas && (
                  <p role="alert" className="text-xs font-medium text-[#8A4F08] dark:text-[#F6D59B]">
                    {errors.volAreas}
                  </p>
                )}
              </fieldset>

              <div>
                <label htmlFor="vol-avail" className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                  Availability <span className="text-[#9B6B1E]">*</span>
                </label>
                <input
                  id="vol-avail"
                  type="text"
                  value={volAvailability}
                  onChange={(e) => setVolAvailability(e.target.value)}
                  placeholder="e.g., Weekends, 2–4 hours per week"
                  className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#0D1A15]"
                />
                {errors.volAvailability && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#8A4F08] dark:text-[#F6D59B]">
                    {errors.volAvailability}
                  </p>
                )}
              </div>
            </Card>
          )}

          {/* 3C: ORGANISATION FORM */}
          {selectedRole === 'organisation' && (
            <Card className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FDF1DC] border border-[#E6A84A] p-3 text-xs text-[#5E4014] dark:bg-[#332713] dark:border-[#7B5A23] dark:text-[#F6D59B]">
                <div className="flex items-center gap-2 font-semibold">
                  <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>All registered organisation profiles are automatically marked DEMO / UNVERIFIED</span>
                </div>
                <Badge tone="amber">DEMO / UNVERIFIED</Badge>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="org-name" className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                    Organisation name <span className="text-[#9B6B1E]">*</span>
                  </label>
                  <input
                    id="org-name"
                    type="text"
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="e.g., Himalayan Wellness & Counselling Unit"
                    className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#0D1A15]"
                  />
                  {errors.orgName && (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#8A4F08] dark:text-[#F6D59B]">
                      {errors.orgName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="org-cat" className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                    Organisation category <span className="text-[#9B6B1E]">*</span>
                  </label>
                  <select
                    id="org-cat"
                    value={orgCategory}
                    onChange={(e) =>
                      setOrgCategory(e.target.value as OrganisationProfile['organisationCategory'])
                    }
                    className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#0D1A15]"
                  >
                    {ORG_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label htmlFor="org-state" className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                    State
                  </label>
                  <select
                    id="org-state"
                    value={orgState}
                    onChange={(e) => setOrgState(e.target.value)}
                    className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#0D1A15]"
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="org-district" className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                    District <span className="text-[#9B6B1E]">*</span>
                  </label>
                  {orgState === 'Uttarakhand' ? (
                    <select
                      id="org-district"
                      value={orgDistrict}
                      onChange={(e) => setOrgDistrict(e.target.value)}
                      className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#0D1A15]"
                    >
                      {UTTARAKHAND_13_DISTRICTS.map((d) => (
                        <option key={d.name} value={d.name}>
                          {d.name}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id="org-district"
                      type="text"
                      value={orgDistrict}
                      onChange={(e) => setOrgDistrict(e.target.value)}
                      className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#0D1A15]"
                    />
                  )}
                </div>
                <div>
                  <label htmlFor="org-contact" className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                    Official contact <span className="text-[#9B6B1E]">*</span>
                  </label>
                  <input
                    id="org-contact"
                    type="text"
                    value={orgContact}
                    onChange={(e) => setOrgContact(e.target.value)}
                    placeholder="Phone or desk email"
                    className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#0D1A15]"
                  />
                  {errors.orgContact && (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#8A4F08] dark:text-[#F6D59B]">
                      {errors.orgContact}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="org-address" className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                  Address / locality <span className="text-[#9B6B1E]">*</span>
                </label>
                <input
                  id="org-address"
                  type="text"
                  value={orgAddress}
                  onChange={(e) => setOrgAddress(e.target.value)}
                  placeholder="Street, town, landmark"
                  className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#0D1A15]"
                />
                {errors.orgAddress && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#8A4F08] dark:text-[#F6D59B]">
                    {errors.orgAddress}
                  </p>
                )}
              </div>

              <fieldset className="space-y-2">
                <legend className="text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                  Languages supported <span className="text-[#9B6B1E]">*</span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {SPOKEN_LANGUAGES.map((lang) => {
                    const active = orgLanguages.includes(lang);
                    return (
                      <button
                        key={lang}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleMulti(orgLanguages, lang, setOrgLanguages)}
                        className={`min-h-[38px] rounded-xl border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                          active
                            ? 'border-[#1F5B45] bg-[#1F5B45] text-[#FAF9F4]'
                            : 'border-[#D5CEBF] bg-[#FAF9F4] text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#D5E3DC]'
                        }`}
                      >
                        {lang}
                      </button>
                    );
                  })}
                </div>
                {errors.orgLanguages && (
                  <p role="alert" className="text-xs font-medium text-[#8A4F08] dark:text-[#F6D59B]">
                    {errors.orgLanguages}
                  </p>
                )}
              </fieldset>

              <fieldset className="space-y-2">
                <legend className="text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                  Services offered <span className="text-[#9B6B1E]">*</span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {ORG_SERVICES.map((svc) => {
                    const active = orgServices.includes(svc);
                    return (
                      <button
                        key={svc}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleMulti(orgServices, svc, setOrgServices)}
                        className={`min-h-[38px] rounded-xl border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                          active
                            ? 'border-[#1F5B45] bg-[#D9EBDD] text-[#12372A] dark:bg-[#1E4436] dark:text-[#ECF3EE]'
                            : 'border-[#D5CEBF] bg-[#FAF9F4] text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#D5E3DC]'
                        }`}
                      >
                        {svc}
                      </button>
                    );
                  })}
                </div>
                {errors.orgServices && (
                  <p role="alert" className="text-xs font-medium text-[#8A4F08] dark:text-[#F6D59B]">
                    {errors.orgServices}
                  </p>
                )}
              </fieldset>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="org-hours" className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                    Operating hours <span className="text-[#9B6B1E]">*</span>
                  </label>
                  <input
                    id="org-hours"
                    type="text"
                    value={orgHours}
                    onChange={(e) => setOrgHours(e.target.value)}
                    placeholder="Mon–Sat, 9:00 AM – 6:00 PM"
                    className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#0D1A15]"
                  />
                  {errors.orgHours && (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#8A4F08] dark:text-[#F6D59B]">
                      {errors.orgHours}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="org-access" className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                    Accessibility information
                  </label>
                  <input
                    id="org-access"
                    type="text"
                    value={orgAccessibility}
                    onChange={(e) => setOrgAccessibility(e.target.value)}
                    placeholder="Ramp, ground-floor OPD, quiet waiting area"
                    className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#0D1A15]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="org-verify" className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
                  Verification details (registration / nodal reference, if applicable)
                </label>
                <input
                  id="org-verify"
                  type="text"
                  value={orgVerificationDetails}
                  onChange={(e) => setOrgVerificationDetails(e.target.value)}
                  placeholder="Optional reference note (profile stays DEMO / UNVERIFIED until independently audited)"
                  className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#0D1A15]"
                />
              </div>
            </Card>
          )}

          {submitError && (
            <div
              role="alert"
              className="rounded-xl border border-[#E6A84A] bg-[#FDF1DC] px-3.5 py-2.5 text-xs font-medium text-[#5E4014] dark:border-[#7B5A23] dark:bg-[#332713] dark:text-[#F6D59B]"
            >
              {submitError}
            </div>
          )}

          <div className="flex items-center justify-between gap-3 pt-1">
            <Button type="button" variant="outline" onClick={() => setStep(2)}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
            </Button>
            <Button type="submit" size="lg" disabled={submitting}>
              <UserCheck className="h-4 w-4" aria-hidden="true" />
              {submitting
                ? 'Saving locally…'
                : selectedRole === 'patient' && anonymousIndividual
                ? 'Start Anonymous Session'
                : 'Complete Registration'}
            </Button>
          </div>
        </form>
      )}

      <div className="flex items-center justify-center gap-1.5 text-xs text-[#4D6159] dark:text-[#98B2A6]">
        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Stored locally in IndexedDB · Zero cloud sync · Edit or delete your profile anytime.</span>
      </div>
    </div>
  );
};
