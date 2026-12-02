import React from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Building2,
  CalendarClock,
  ChevronRight,
  Flag,
  HeartHandshake,
  MapPin,
  PhoneCall,
  Stethoscope,
  Users,
} from 'lucide-react';
import { Card } from '../../components/Card';
import { StatusBadge } from '../../components/StatusBadge';
import { HelplineButton } from '../../components/HelplineButton';
import { useApp } from '../../app/AppContext';

export const CareCommunityPage: React.FC = () => {
  const { role, openCrisis } = useApp();

  const items = [
    {
      to: '/help',
      title: 'Get Help & Helplines (112 · 14446 · 14416)',
      desc: 'Immediate emergency response, National De-addiction Helpline, Tele-MANAS, and separate 1933 narcotics reporting notice.',
      status: 'FUNCTIONAL MVP' as const,
      icon: PhoneCall,
      tone: 'teal' as const,
    },
    {
      to: '/finder',
      title: 'Treatment & Support Centre Finder',
      desc: 'Browse all 13 Uttarakhand districts offline with optional online OpenStreetMap view and personal referral tracker.',
      status: 'SIMULATED DEMONSTRATION' as const,
      icon: MapPin,
      tone: 'default' as const,
    },
    {
      to: '/calendar',
      title: 'Care Continuity Calendar',
      desc: 'Track appointments, counselling check-ins, and supportive rescheduling if a session is missed.',
      status: 'FUNCTIONAL MVP' as const,
      icon: CalendarClock,
      tone: 'default' as const,
    },
    {
      to: '/family',
      title: 'Family Learning Corner',
      desc: 'Calm conversation guides, stigma-free communication tips, and caregiver support numbers.',
      status: 'FUNCTIONAL MVP' as const,
      icon: Users,
      tone: 'sand' as const,
    },
    {
      to: '/collaboration',
      title: 'Doctor & Counsellor Collaboration Demo',
      desc: 'Explore consent-first selective summary sharing, agreed goals, and instant consent withdrawal.',
      status: 'SIMULATED DEMONSTRATION' as const,
      icon: Stethoscope,
      tone: 'glacier' as const,
    },
    {
      to: '/pledge',
      title: 'Nasha Mukt Digital Pledge',
      desc: 'Take an anonymous #NashaMuktYuva pledge, receive a local certificate ID, and add to campus community spirit.',
      status: 'FUNCTIONAL MVP' as const,
      icon: Award,
      tone: 'default' as const,
    },
    {
      to: '/campaigns',
      title: 'Campus Campaigns & Safe Aggregate Leaderboard',
      desc: 'Join Uttarakhand college campaigns and view safe aggregate campus participation (never individual health rankings).',
      status: 'FUNCTIONAL MVP' as const,
      icon: Flag,
      tone: 'default' as const,
    },
    {
      to: '/organisation',
      title: 'Organisation Workspace (Role 3 Demo)',
      desc: 'View demo organisation profile, awareness events, and strict privacy boundaries against private user logs.',
      status: 'SIMULATED DEMONSTRATION' as const,
      icon: Building2,
      tone: role === 'organisation' ? ('teal' as const) : ('default' as const),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-[#12372A] dark:text-[#ECF3EE]">
            Care & Community
          </h1>
          <p className="mt-1 text-sm text-[#4A5B53] dark:text-[#B9CBC2]">
            Human-backed helplines, Uttarakhand care discovery, family guidance, and positive #NashaMuktYuva community action.
          </p>
        </div>
        <button
          type="button"
          onClick={openCrisis}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#E6A84A] px-4 py-2 text-sm font-semibold text-[#12372A] hover:bg-[#D89738] cursor-pointer"
        >
          <HeartHandshake className="h-4 w-4" /> Immediate Calm & Crisis Help
        </button>
      </div>

      <Card tone="pine" className="space-y-3">
        <p className="text-sm font-semibold text-[#FAF9F4]">
          In an emergency, call 112. For support, call 14446 or 14416.
        </p>
        <div className="grid gap-2.5 sm:grid-cols-3">
          <HelplineButton number="112" title="Emergency" subtitle="Medical / immediate danger" tone="saffron" />
          <HelplineButton number="14446" title="De-addiction" subtitle="24×7 National Helpline" tone="teal" />
          <HelplineButton number="14416" title="Tele-MANAS" subtitle="24×7 Mental Health" tone="sand" />
        </div>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.to} to={item.to} className="block group">
              <Card
                tone={item.tone}
                className="h-full flex flex-col justify-between gap-3 transition-transform duration-150 group-hover:-translate-y-0.5"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1F5B45]/10 text-[#1F5B45] dark:bg-[#2F7D60]/25 dark:text-[#8CC9E8]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <StatusBadge status={item.status} />
                  </div>
                  <h2 className="text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
                    {item.title}
                  </h2>
                  <p className="text-xs leading-relaxed text-[#4A5B53] dark:text-[#B9CBC2]">
                    {item.desc}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold text-[#1F5B45] dark:text-[#8CC9E8]">
                  Open <ChevronRight className="h-4 w-4" />
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
