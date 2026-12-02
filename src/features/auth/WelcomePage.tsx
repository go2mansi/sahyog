import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Compass,
  Heart,
  LifeBuoy,
  Lock,
  LogIn,
  ShieldCheck,
  UserPlus,
  Users,
  WifiOff,
} from 'lucide-react';
import { useApp } from '../../app/AppContext';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { getDashboardPathForRole } from '../../lib/authService';

const ROLE_CARDS = [
  {
    id: 'patient' as const,
    title: 'Individual',
    subtitle: 'Personal wellbeing, learning & private support',
    description:
      'Access the Sahyog Trail, offline Learn Hub, CalmNow breathing, private encrypted journal, movement tracker, care calendar, and Offline Help Passport — with optional anonymous access.',
    cta: 'Start as Individual',
    icon: Heart,
  },
  {
    id: 'volunteer' as const,
    title: 'Volunteer / Supporter',
    subtitle: 'Family, friends, campus & Nasha Mukt Mitra champions',
    description:
      'Use campaign toolkits, plan campus and community awareness events, track volunteer training, and review your contribution report. Strictly blocked from private individual records.',
    cta: 'Join as Volunteer',
    icon: Users,
  },
  {
    id: 'organisation' as const,
    title: 'Organisation',
    subtitle: 'Treatment centres, counsellors, NGOs & institutions',
    description:
      'Maintain a DEMO / UNVERIFIED resource profile, list services and hours, coordinate awareness campaigns, view <5 suppressed aggregate reports, and explore consent-based collaboration.',
    cta: 'Register Organisation',
    icon: Building2,
  },
];

export const WelcomePage: React.FC = () => {
  const { activeAccount, displayName, enterExploreMode, t } = useApp();
  const navigate = useNavigate();

  const handleExplore = async () => {
    await enterExploreMode();
    navigate('/discover');
  };

  return (
    <div className="space-y-8 py-2">
      {/* If user already has an active session and visits /welcome, offer a direct return link */}
      {activeAccount && (
        <Card tone="teal" className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-[#12372A] dark:text-[#ECF3EE]">
            Signed in locally as <strong>{displayName}</strong> (
            {activeAccount.role === 'patient'
              ? activeAccount.isAnonymous
                ? 'Individual · Anonymous'
                : 'Individual'
              : activeAccount.role === 'volunteer'
              ? 'Volunteer / Supporter'
              : 'Organisation'}
            )
          </div>
          <Button
            variant="primary"
            onClick={() => navigate(getDashboardPathForRole(activeAccount.role))}
          >
            Return to My Dashboard <ArrowRight className="h-4 w-4" />
          </Button>
        </Card>
      )}

      {/* Hero Banner with Himalayan Sunrise SVG Backdrop */}
      <section className="relative overflow-hidden rounded-3xl bg-[#12372A] text-[#FAF9F4] border border-[#1F5B45] p-6 sm:p-10">
        <svg
          viewBox="0 0 900 320"
          preserveAspectRatio="xMidYMax slice"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        >
          <circle cx="720" cy="84" r="52" fill="#E6A84A" />
          <path
            d="M0 260 L150 150 L280 225 L430 108 L595 210 L740 132 L900 225 L900 320 L0 320 Z"
            fill="#1F5B45"
          />
          <path
            d="M0 295 L190 215 L360 268 L525 184 L695 256 L900 198 L900 320 L0 320 Z"
            fill="#8CC9E8"
            opacity="0.45"
          />
        </svg>

        <div className="relative z-10 grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/icon.svg"
                alt="Sahyog emblem"
                className="h-12 w-12 rounded-2xl border border-white/20 bg-white/10 p-1"
              />
              <div>
                <p className="text-xs font-medium text-[#8CC9E8]">
                  VMSBUTU Dehradun · #NashaMuktYuva · Uttarakhand
                </p>
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#FAF9F4] text-balance">
                  Sahyog
                </h1>
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-lg sm:text-xl font-semibold text-[#F4E9D5] text-balance">
                {t.tagline}
              </p>
              <p className="text-sm font-medium text-[#D9EBDD]">{t.hindiTagline}</p>
            </div>

            <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#D9EBDD]">
              A calm, offline-first digital companion for substance-use prevention, trustworthy
              multilingual education, private personal wellbeing, and community action across all
              13 districts of Uttarakhand.
            </p>

            {/* Primary Three Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link to="/register">
                <Button variant="saffron" size="lg">
                  <UserPlus className="h-4 w-4" aria-hidden="true" />
                  Get Started
                </Button>
              </Link>
              <Link to="/login">
                <Button
                  variant="outline"
                  size="lg"
                  className="!bg-white/10 !text-[#FAF9F4] !border-white/25 hover:!bg-white/20"
                >
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  Login
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="lg"
                onClick={() => void handleExplore()}
                className="!text-[#DCEFF7] hover:!bg-white/10"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                Explore Sahyog (No Account)
              </Button>
            </div>
          </div>

          {/* Right Trust Summary Panel */}
          <div className="lg:col-span-4 rounded-2xl bg-[#0D281E]/85 border border-white/15 p-5 space-y-3.5 text-xs text-[#D9EBDD]">
            <p className="text-sm font-semibold text-[#FAF9F4]">Built for dignity & privacy</p>
            <div className="space-y-2.5">
              <div className="flex items-start gap-2.5">
                <WifiOff className="h-4 w-4 shrink-0 mt-0.5 text-[#8CC9E8]" aria-hidden="true" />
                <span>Works offline after first load. Zero trackers, zero ads, zero hidden uploads.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Lock className="h-4 w-4 shrink-0 mt-0.5 text-[#E6A84A]" aria-hidden="true" />
                <span>
                  Local PBKDF2 password hashing &amp; optional AES-GCM encrypted journal stored strictly
                  in this browser.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5 text-[#D9EBDD]" aria-hidden="true" />
                <span>
                  Anonymous access for individuals — you are never forced to create an account to learn
                  or get help.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Public Roles Section */}
      <section aria-labelledby="welcome-roles-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2
              id="welcome-roles-heading"
              className="text-xl font-bold text-[#12372A] dark:text-[#FAF9F4]"
            >
              Three public roles, strictly separated by privacy
            </h2>
            <p className="mt-1 text-sm text-[#4D6159] dark:text-[#A9C2B6]">
              Choose the space designed for your journey. Every role keeps individual personal records
              strictly private.
            </p>
          </div>
          <span className="text-xs text-[#4D6159] dark:text-[#A9C2B6]">
            Individual · Volunteer / Supporter · Organisation
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {ROLE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Card
                key={card.id}
                className="flex flex-col justify-between gap-4 hover:border-[#1F5B45] transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D9EBDD] text-[#12372A] dark:bg-[#1B3C30] dark:text-[#8CC9E8]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#12372A] dark:text-[#FAF9F4]">
                      {card.title}
                    </h3>
                    <p className="text-xs font-medium text-[#1F5B45] dark:text-[#8CC9E8] mt-0.5">
                      {card.subtitle}
                    </p>
                  </div>
                  <p className="text-xs leading-relaxed text-[#4D6159] dark:text-[#B9CBC2]">
                    {card.description}
                  </p>
                </div>

                <Link to={`/register?role=${card.id}`} className="block">
                  <Button variant="outline" fullWidth>
                    {card.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </Link>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Explore Without Account & Persistent Helpline Strip */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card tone="glacier" className="flex flex-col justify-between gap-3">
          <div className="space-y-1.5">
            <h2 className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]">
              Just browsing awareness guides?
            </h2>
            <p className="text-xs leading-relaxed text-[#26332E] dark:text-[#C5D8CE]">
              Explore our offline Learn Hub, Myth vs Fact quiz, Naloxone safety guide, 13-district
              Uttarakhand navigator, and treatment centre directory without creating an account.
            </p>
          </div>
          <div>
            <Button variant="primary" onClick={() => void handleExplore()}>
              <Compass className="h-4 w-4" aria-hidden="true" />
              Explore General Awareness
            </Button>
          </div>
        </Card>

        <Card tone="sand" className="flex flex-col justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]">
              <LifeBuoy className="h-4 w-4 text-[#1F5B45] dark:text-[#E6A84A]" aria-hidden="true" />
              <span>Need human support right now?</span>
            </div>
            <p className="text-xs leading-relaxed text-[#3E4E47] dark:text-[#D5DFDA]">
              <strong>{t.emergencyLine}</strong> Confidential, free, and accessible anytime without
              signing in.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/help">
              <Button variant="saffron">Open Helplines (112 · 14446 · 14416)</Button>
            </Link>
          </div>
        </Card>
      </div>

      {/* Local Storage Honesty Footer */}
      <p className="text-center text-xs text-[#4D6159] dark:text-[#98B2A6]">
        Local offline prototype · Accounts, profiles, and activity records are stored strictly in this
        browser’s IndexedDB and do not synchronise across devices.
      </p>
    </div>
  );
};
