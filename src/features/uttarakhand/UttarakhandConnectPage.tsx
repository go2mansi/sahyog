import React from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  BarChart3,
  ChevronRight,
  Cpu,
  FileBadge,
  HeartHandshake,
  Map,
  Navigation,
  Shield,
  Users,
} from 'lucide-react';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { StatusBadge } from '../../components/StatusBadge';
import { useApp } from '../../app/AppContext';

export const UttarakhandConnectPage: React.FC = () => {
  const { selectedDistrict } = useApp();

  const items = [
    {
      to: '/districts',
      title: '13-District Uttarakhand Navigator',
      desc: 'Explore all 13 Garhwal & Kumaon districts offline, spoken languages, and public support pathways.',
      status: 'FUNCTIONAL MVP' as const,
      icon: Map,
      tone: 'teal' as const,
    },
    {
      to: '/district-pulse',
      title: `District Pulse (${selectedDistrict})`,
      desc: 'Non-identifying aggregate awareness activity for your chosen district — strictly no GPS tracking or prevalence claims.',
      status: 'SIMULATED DEMONSTRATION' as const,
      icon: Activity,
      tone: 'default' as const,
    },
    {
      to: '/volunteer',
      title: 'Nasha Mukt Mitra Volunteer Hub (Role 2)',
      desc: 'Awareness kit materials, offline Event Planner, volunteer ethics quiz, and aggregate contribution summary.',
      status: 'FUNCTIONAL MVP' as const,
      icon: HeartHandshake,
      tone: 'sand' as const,
    },
    {
      to: '/observatory',
      title: 'Community Prevention Observatory',
      desc: 'Aggregate institutional & campus participation metrics with strict <5 small-count privacy suppression.',
      status: 'FUNCTIONAL MVP' as const,
      icon: BarChart3,
      tone: 'default' as const,
    },
    {
      to: '/passport',
      title: 'Offline Help Passport',
      desc: 'Generate a printable/downloadable personal card with helplines, preferred language, and saved public centres (zero clinical scores).',
      status: 'FUNCTIONAL MVP' as const,
      icon: FileBadge,
      tone: 'glacier' as const,
    },
    {
      to: '/ai-prototypes',
      title: 'Responsible AI / ML Prototypes & Roadmap',
      desc: 'Transparent split between rule-based MVP tools, simulated demos (distress keyword & tip channel), and future-scope concepts.',
      status: 'SIMULATED DEMONSTRATION' as const,
      icon: Cpu,
      tone: 'default' as const,
    },
    {
      to: '/geofencing',
      title: 'Geofencing Alerts (Future Research Concept)',
      desc: 'Why Sahyog uses zero GPS in MVP and what strict privacy/safety prerequisites are required before future exploration.',
      status: 'FUTURE SCOPE' as const,
      icon: Navigation,
      tone: 'default' as const,
    },
    {
      to: '/trust',
      title: 'Privacy, Trust, Roles & Feature-Status Matrix',
      desc: 'DPDP Act 2023 controls, Demo Role Switcher (3 public roles), data deletion, and full implementation honesty table.',
      status: 'FUNCTIONAL MVP' as const,
      icon: Shield,
      tone: 'default' as const,
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-[#12372A] dark:text-[#ECF3EE]">
            Uttarakhand Connect
          </h1>
          <p className="mt-1 text-sm text-[#4A5B53] dark:text-[#B9CBC2]">
            Local-first tools built for all 13 districts of Uttarakhand, student volunteers, institutions, and transparent governance.
          </p>
        </div>
        <Badge tone="teal">Selected District: {selectedDistrict}</Badge>
      </div>

      <Card tone="pine" className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#8CC9E8]">
            VMSBUTU · #NashaMuktYuva
          </p>
          <p className="text-base font-bold text-[#FAF9F4]">
            Serving Garhwal & Kumaon — Offline-First, Zero GPS Tracking
          </p>
          <p className="text-xs text-[#D9EBDD]">
            Manual district selection keeps hill and low-bandwidth users completely private while still delivering local relevance.
          </p>
        </div>
        <Link
          to="/roles"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#E6A84A] px-4 py-2 text-xs font-semibold text-[#12372A] hover:bg-[#D89738]"
        >
          <Users className="h-4 w-4" /> Switch Demo Role (3 Roles)
        </Link>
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
