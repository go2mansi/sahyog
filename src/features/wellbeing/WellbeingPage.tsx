import React from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  Award,
  BookMarked,
  ChevronRight,
  CigaretteOff,
  ClipboardCheck,
  EyeOff,
  FileHeart,
  Footprints,
  Heart,
  Lock,
  Sparkles,
  Wind,
} from 'lucide-react';
import { useApp } from '../../app/AppContext';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { StatusBadge } from '../../components/StatusBadge';
import { SectionHeader } from '../../components/SectionHeader';
import { PrivacyNotice } from '../../components/PrivacyNotice';
import type { ImplementationStatus } from '../../db/types';

export const WellbeingPage: React.FC = () => {
  const { role, activeAccount, language } = useApp();

  // Strict privacy isolation: Volunteers and Organisations NEVER view individual wellbeing records
  if (role !== 'patient') {
    return (
      <div className="space-y-5">
        <SectionHeader
          title="My Wellbeing — Private Individual Space"
          subtitle="Strict role-based privacy boundary active."
        />
        <Card tone="sand" className="space-y-3">
          <div className="flex items-start gap-2.5">
            <Lock className="h-5 w-5 shrink-0 mt-0.5 text-[#12372A] dark:text-[#E6A84A]" aria-hidden="true" />
            <div className="space-y-2 text-sm text-[#26332E] dark:text-[#ECF3EE]">
              <p className="font-semibold">
                Private wellbeing records are inaccessible in the{' '}
                {role === 'volunteer' ? 'Volunteer / Supporter' : 'Organisation'} role.
              </p>
              <p className="text-xs leading-relaxed text-[#4D6159] dark:text-[#C5D8CE]">
                By design, volunteers and organisations can never access an individual’s private journal, self-check information, mood/craving records, nicotine tracker, or personal support plan. To use personal wellbeing tools for yourself, log out and sign into a separate Individual account.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <Link to={role === 'volunteer' ? '/dashboard/volunteer' : '/dashboard/organisation'}>
              <Button variant="primary">
                Return to {role === 'volunteer' ? 'Volunteer Dashboard' : 'Organisation Dashboard'}
              </Button>
            </Link>
            <Link to="/profile">
              <Button variant="outline">Account & Log Out</Button>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  if (!activeAccount) {
    return (
      <div className="space-y-5">
        <SectionHeader
          title="My Wellbeing — Private Individual Space"
          subtitle="Start an anonymous or email-based Individual profile to save private reflections and trackers locally."
        />
        <Card tone="sand" className="space-y-3">
          <p className="text-sm text-[#26332E] dark:text-[#ECF3EE]">
            You are currently exploring Sahyog without a profile. You can use <strong>CalmNow</strong> right away, or start an anonymous local profile so your private journal, movement logs, and milestones stay safely separated on this device.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link to="/register?role=patient">
              <Button variant="primary">Create Individual / Anonymous Profile</Button>
            </Link>
            <Link to="/login">
              <Button variant="outline">Login</Button>
            </Link>
            <Link to="/calmnow">
              <Button variant="calm">Open CalmNow Breathing</Button>
            </Link>
          </div>
        </Card>
        <PrivacyNotice language={language} />
      </div>
    );
  }

  const tools: Array<{
    to: string;
    title: string;
    desc: string;
    status: ImplementationStatus;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    {
      to: '/check',
      title: 'Private Self-Check (WHO ASSIST / AUDIT)',
      desc: 'SELF-CHECK DEMO — NOT CLINICALLY ACTIVE. Screening education, safeguards & helpline pathways.',
      status: 'SIMULATED DEMONSTRATION',
      icon: ClipboardCheck,
    },
    {
      to: '/calmnow',
      title: 'CalmNow Toolkit',
      desc: 'Guided breathing, 5-4-3-2-1 grounding, reflection prompts & offline calm audio.',
      status: 'FUNCTIONAL MVP',
      icon: Wind,
    },
    {
      to: '/journal',
      title: 'Private Reflection Journal',
      desc: 'Local journal with optional tested Web Crypto PBKDF2 + AES-GCM encryption & export.',
      status: 'FUNCTIONAL MVP',
      icon: BookMarked,
    },
    {
      to: '/tracker',
      title: 'Recovery, Mood & Craving Tracker',
      desc: 'Compassionate self-reported check-ins, triggers, goals & relapse plan — never resets to zero.',
      status: 'FUNCTIONAL MVP',
      icon: Activity,
    },
    {
      to: '/nicotine',
      title: 'Nicotine Reduction Tracker',
      desc: 'Dedicated nicotine count log, 10-minute urge delay timer & gentle step-down view.',
      status: 'FUNCTIONAL MVP',
      icon: CigaretteOff,
    },
    {
      to: '/movement',
      title: 'Movement Tracker',
      desc: 'Log walks, yoga, or campus sports for energy, sleep & the Steady Mover badge.',
      status: 'FUNCTIONAL MVP',
      icon: Footprints,
    },
    {
      to: '/support-plan',
      title: 'My Personal Support Plan',
      desc: 'Trusted contacts, coping steps, goals & downloadable offline support card.',
      status: 'FUNCTIONAL MVP',
      icon: FileHeart,
    },
    {
      to: '/milestones',
      title: 'Fresh Start Milestones (JeevanSetu)',
      desc: 'Celebrate learning, routines, education, skills & community milestones.',
      status: 'FUNCTIONAL MVP',
      icon: Award,
    },
    {
      to: '/navchetna',
      title: 'NavChetna Personal Patterns',
      desc: 'Explainable, opt-in rule-based pattern prompts from your own local check-ins.',
      status: 'FUNCTIONAL MVP',
      icon: Sparkles,
    },
    {
      to: '/gratitude',
      title: 'Gratitude Wall (Pre-Moderated Sample)',
      desc: 'DEMO CONTENT — positive non-identifying encouragement messages.',
      status: 'SIMULATED DEMONSTRATION',
      icon: Heart,
    },
    {
      to: '/stealth',
      title: 'Stealth Mode / Discreet Interface',
      desc: 'Optional neutral app appearance, hidden previews & tested local PIN lock.',
      status: 'FUNCTIONAL MVP',
      icon: EyeOff,
    },
  ];

  return (
    <div className="space-y-5">
      <SectionHeader
        title="My Wellbeing — Private Space"
        subtitle="Everything here stays strictly on your device in IndexedDB. Never shared automatically with volunteers, families, or organisations."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {tools.map(({ to, title, desc, status, icon: Icon }) => (
          <Link key={to} to={to} className="block group">
            <Card className="h-full flex flex-col justify-between space-y-3 hover:border-[#1F5B45] transition-colors">
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D9EBDD] text-[#12372A] dark:bg-[#1A3B2F] dark:text-[#D9EBDD]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <StatusBadge status={status} />
                </div>
                <h2 className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]">
                  {title}
                </h2>
                <p className="text-xs text-[#4D6159] dark:text-[#A9C2B6] leading-relaxed">
                  {desc}
                </p>
              </div>
              <div className="flex items-center justify-end text-xs font-semibold text-[#1F5B45] dark:text-[#8CC9E8]">
                <span>Open</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </div>
            </Card>
          </Link>
        ))}
      </div>

      <PrivacyNotice language={language} />
    </div>
  );
};
