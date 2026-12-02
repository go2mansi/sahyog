import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Check, Globe, Heart, ShieldCheck, Users } from 'lucide-react';
import { useApp } from '../../app/AppContext';
import { LANGUAGE_OPTIONS } from '../../data/i18n';
import { UTTARAKHAND_13_DISTRICTS } from '../../data/uttarakhandDistricts';
import type { UserRole } from '../../db/types';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { SectionHeader } from '../../components/SectionHeader';

const PUBLIC_ROLES: Array<{
  id: UserRole;
  title: string;
  subtitle: string;
  details: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: 'patient',
    title: '1. Patient / Individual',
    subtitle: 'Anonymous by default · No account required',
    details:
      'Learn, reflect privately, explore helplines & support centres, use CalmNow, Private Journal, Recovery/Nicotine Trackers, Movement Tracker, and Offline Help Passport.',
    icon: Heart,
  },
  {
    id: 'volunteer',
    title: '2. Volunteer / Supporter',
    subtitle: 'Family, friends, campus & Nasha Mukt Mitra volunteers',
    details:
      'Access Family Learning Corner, awareness kits, campaign planning, event management, volunteer training, and aggregate contribution reports. Never accesses individual private records.',
    icon: Users,
  },
  {
    id: 'organisation',
    title: '3. Organisation',
    subtitle: 'Treatment centres, counsellors, NGOs & institutions',
    details:
      'Manage DEMO PROFILE listings, services, operating hours, awareness programmes, Community Prevention Observatory aggregates, and simulated consent-based care collaboration.',
    icon: Building2,
  },
];

export const OnboardingPage: React.FC = () => {
  const {
    language,
    setLanguage,
    role,
    setRole,
    selectedDistrict,
    setSelectedDistrict,
    completeOnboarding,
  } = useApp();
  const navigate = useNavigate();

  const handleStart = async () => {
    await completeOnboarding();
    if (role === 'volunteer') navigate('/volunteer');
    else if (role === 'organisation') navigate('/organisation');
    else navigate('/');
  };

  return (
    <div className="space-y-6">
      {/* Brand Welcome Banner */}
      <Card tone="pine" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <img src="/icon.svg" alt="" aria-hidden="true" className="h-10 w-10 rounded-xl" />
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-[#FAF9F4]">Sahyog</h1>
              <p className="text-xs text-[#DCEFF7]">
                Together Towards a Healthier Tomorrow · साथ मिलकर, नशा-मुक्त जीवन की ओर।
              </p>
            </div>
          </div>
          <Badge tone="sand">#NashaMuktYuva · VMSBUTU</Badge>
        </div>
        <p className="text-sm text-[#D9EBDD] leading-relaxed">
          An offline-first digital support ecosystem for Uttarakhand connecting{' '}
          <strong className="text-[#FAF9F4]">LEARN → REFLECT → CONNECT → REBUILD</strong>. Anonymous by default — no account, no email, and no unnecessary permissions required.
        </p>
      </Card>

      {/* Step 1: Language Selection */}
      <section aria-labelledby="onboard-lang" className="space-y-3">
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" aria-hidden="true" />
          <h2 id="onboard-lang" className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]">
            Step 1: Select your preferred language
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {LANGUAGE_OPTIONS.map((opt) => {
            const active = language === opt.code;
            return (
              <button
                key={opt.code}
                type="button"
                aria-pressed={active}
                onClick={() => void setLanguage(opt.code)}
                className={`flex items-start justify-between gap-2 rounded-2xl border p-3.5 text-left transition-colors min-h-[68px] cursor-pointer ${
                  active
                    ? 'border-[#1F5B45] bg-[#D9EBDD]/70 dark:border-[#8CC9E8] dark:bg-[#193A2E]'
                    : 'border-[#E2DDD0] bg-white hover:bg-[#F7F3EA] dark:border-[#27443A] dark:bg-[#13241E]'
                }`}
              >
                <div>
                  <div className="text-sm font-semibold text-[#12372A] dark:text-[#FAF9F4]">
                    {opt.name} ({opt.nativeName})
                  </div>
                  <div className="mt-1 text-[11px] text-[#4D6159] dark:text-[#A9C2B6]">
                    {opt.status}
                  </div>
                </div>
                {active && (
                  <Check className="h-4 w-4 shrink-0 text-[#1F5B45] dark:text-[#8CC9E8]" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Step 2: Three Public Roles Selection */}
      <section aria-labelledby="onboard-role" className="space-y-3">
        <SectionHeader
          title="Step 2: Choose how you are using Sahyog"
          subtitle="Exactly three public roles with strict privacy boundaries. You can preview other roles anytime in Settings."
        />

        <div className="space-y-2.5">
          {PUBLIC_ROLES.map(({ id, title, subtitle, details, icon: Icon }) => {
            const active = role === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => void setRole(id)}
                className={`w-full rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-[#1F5B45] bg-[#D9EBDD]/70 dark:border-[#8CC9E8] dark:bg-[#193A2E]'
                    : 'border-[#E2DDD0] bg-white hover:bg-[#F7F3EA] dark:border-[#27443A] dark:bg-[#13241E]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#12372A] text-[#FAF9F4] dark:bg-[#2F7D60]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#12372A] dark:text-[#FAF9F4]">
                        {title}
                      </span>
                      {active && <Badge tone="teal">Selected</Badge>}
                    </div>
                    <p className="text-xs font-medium text-[#1F5B45] dark:text-[#8CC9E8] mt-0.5">
                      {subtitle}
                    </p>
                    <p className="mt-1.5 text-xs text-[#4D6159] dark:text-[#A9C2B6] leading-relaxed">
                      {details}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Step 3: Manual District Selection (No GPS permission requested) */}
      <Card tone="sand" className="space-y-3">
        <label
          htmlFor="onboard-district"
          className="block text-sm font-semibold text-[#12372A] dark:text-[#FAF9F4]"
        >
          Step 3: Choose your Uttarakhand district (manual — no GPS required)
        </label>
        <select
          id="onboard-district"
          value={selectedDistrict}
          onChange={(e) => void setSelectedDistrict(e.target.value)}
          className="w-full min-h-[46px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#13241E] dark:text-[#ECF3EE]"
        >
          {UTTARAKHAND_13_DISTRICTS.map((d) => (
            <option key={d.name} value={d.name}>
              {d.name} ({d.region})
            </option>
          ))}
        </select>
        <p className="text-xs text-[#4D6159] dark:text-[#A9C2B6]">
          Used locally to highlight district resources and Uttarakhand Connect context. Never requests GPS or background location.
        </p>
      </Card>

      <Card className="flex items-start gap-2.5 text-xs text-[#4D6159] dark:text-[#A9C2B6]">
        <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5 text-[#1F5B45] dark:text-[#8CC9E8]" aria-hidden="true" />
        <p className="leading-relaxed">
          In an emergency, call <strong>112</strong>. For support, call <strong>14446</strong> or{' '}
          <strong>14416</strong>. Sahyog provides educational and self-help support, never medical diagnosis.
        </p>
      </Card>

      <Button size="lg" fullWidth onClick={() => void handleStart()}>
        Begin on the Sahyog Trail
      </Button>
    </div>
  );
};
