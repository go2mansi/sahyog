import React from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Link } from 'react-router-dom';
import {
  Building2,
  CheckCircle2,
  HeartHandshake,
  History,
  Lock,
  ShieldCheck,
  ShieldOff,
  User,
} from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { StatusBadge } from '../../components/StatusBadge';
import { useApp } from '../../app/AppContext';
import { db } from '../../db/db';
import type { UserRole } from '../../db/types';

const PUBLIC_ROLES: Array<{
  id: UserRole;
  title: string;
  subtitle: string;
  accessSummary: string;
  cannotAccess: string;
  homeLink: string;
  icon: React.FC<{ className?: string }>;
}> = [
  {
    id: 'patient',
    title: '1. Individual (Anonymous or Email)',
    subtitle: 'Students, youth, or adults exploring personal wellbeing privately.',
    accessSummary: 'Full access to Sahyog Trail, Learn Hub, CalmNow, Private Journal, Trackers, Care Calendar, My Report, and Helplines.',
    cannotAccess: 'Owns 100% of local personal records; completely isolated from other accounts on this browser.',
    homeLink: '/dashboard/individual',
    icon: User,
  },
  {
    id: 'volunteer',
    title: '2. Volunteer / Supporter (Nasha Mukt Mitra)',
    subtitle: 'Family members, friends, campus champions, and community volunteers.',
    accessSummary: 'Access to Volunteer Dashboard, Campaign Toolkit, Volunteer Event Planner, Training, Contribution Summary, and Public Helplines.',
    cannotAccess: 'Strictly blocked in code and navigation from viewing any Individual’s private journal, self-check, or personal tracker logs.',
    homeLink: '/dashboard/volunteer',
    icon: HeartHandshake,
  },
  {
    id: 'organisation',
    title: '3. Organisation (DEMO / UNVERIFIED)',
    subtitle: 'Rehab/treatment centres, counsellors, NGOs, and educational institutions.',
    accessSummary: 'Access to Organisation Dashboard, Services, Campaigns, Volunteer Coordination, Aggregate Reports (<5 suppressed), and Collaboration Demo.',
    cannotAccess: 'Strictly blocked from private user records; Organisation profiles stay marked DEMO / UNVERIFIED until independently verified.',
    homeLink: '/dashboard/organisation',
    icon: Building2,
  },
];

export const RolesPage: React.FC = () => {
  const {
    role,
    activeAccount,
    activeAccountId,
    counsellorConsentActive,
    revokeCounsellorConsent,
    renewCounsellorConsent,
  } = useApp();

  const accessLogs = useLiveQuery(
    async () => {
      if (!activeAccountId) return [];
      const rows = await db.accessLogs.where('accountId').equals(activeAccountId).toArray();
      return rows.sort((a, b) => b.accessedAt.localeCompare(a.accessedAt)).slice(0, 8);
    },
    [activeAccountId]
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-[#12372A] dark:text-[#ECF3EE]">
            Sahyog&apos;s Three Public Roles &amp; Privacy Boundaries
          </h1>
          <p className="mt-1 text-sm text-[#4A5B53] dark:text-[#B9CBC2]">
            Each role uses its own isolated local account and workspace so private wellbeing data can never cross role boundaries.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <StatusBadge status="FUNCTIONAL MVP" />
          <Badge tone="teal">EXACTLY 3 PUBLIC ROLES</Badge>
        </div>
      </div>

      <Card tone="sand" className="flex items-start gap-2.5 text-xs text-[#3E4E47] dark:text-[#D5DFDA]">
        <Lock className="h-4 w-4 shrink-0 mt-0.5 text-[#9B6B1E] dark:text-[#E6A84A]" />
        <span>
          <strong>No Public Admin Role &amp; Strict Role Isolation:</strong> Sahyog provides only{' '}
          <strong>Individual</strong>, <strong>Volunteer / Supporter</strong>, and{' '}
          <strong>Organisation</strong> accounts. To switch roles, log out and sign into (or create) a separate local account for that role.
        </span>
      </Card>

      <div className="space-y-3">
        {PUBLIC_ROLES.map((item) => {
          const Icon = item.icon;
          const active = Boolean(activeAccount) && role === item.id;
          return (
            <Card key={item.id} tone={active ? 'teal' : 'default'} className="space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1F5B45]/10 text-[#1F5B45] dark:bg-[#2F7D60]/25 dark:text-[#8CC9E8]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base font-bold text-[#12372A] dark:text-[#ECF3EE]">
                        {item.title}
                      </h2>
                      {active && <Badge tone="teal">Active Session</Badge>}
                    </div>
                    <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2] mt-0.5">{item.subtitle}</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-2 sm:grid-cols-2 text-xs">
                <div className="rounded-xl bg-white/80 p-2.5 dark:bg-[#13241E]">
                  <p className="font-semibold text-[#1F5B45] dark:text-[#8CC9E8]">Permitted Workspace</p>
                  <p className="mt-0.5 text-[#26332E] dark:text-[#D5E3DC]">{item.accessSummary}</p>
                </div>
                <div className="rounded-xl bg-[#FAF9F4] p-2.5 dark:bg-[#0D1A15]">
                  <p className="font-semibold text-[#9B6B1E] dark:text-[#E6A84A]">Privacy Boundary</p>
                  <p className="mt-0.5 text-[#3E4E47] dark:text-[#B9CBC2]">{item.cannotAccess}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {active ? (
                  <>
                    <Link to={item.homeLink}>
                      <Button variant="primary">
                        <CheckCircle2 className="h-4 w-4" /> Open My Dashboard
                      </Button>
                    </Link>
                    <Link to="/profile">
                      <Button variant="outline">Manage Profile / Log Out</Button>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link to={`/register?role=${item.id}`}>
                      <Button variant="outline">Create {item.id === 'patient' ? 'Individual' : item.id === 'volunteer' ? 'Volunteer' : 'Organisation'} Profile</Button>
                    </Link>
                    <Link to="/login">
                      <Button variant="ghost">Sign In</Button>
                    </Link>
                  </>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Patient-side Consent Control */}
      <Card tone="glacier" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            {counsellorConsentActive ? (
              <ShieldCheck className="h-4 w-4 text-[#1F5B45]" />
            ) : (
              <ShieldOff className="h-4 w-4 text-[#9B6B1E]" />
            )}
            Individual Consent Control (Doctor Collaboration Demo)
          </div>
          <Badge tone={counsellorConsentActive ? 'teal' : 'amber'}>
            {counsellorConsentActive ? 'Demo Consent Active' : 'Demo Consent Revoked'}
          </Badge>
        </div>
        <div className="flex flex-wrap gap-2">
          {counsellorConsentActive ? (
            <Button variant="outline" onClick={() => void revokeCounsellorConsent()}>
              Revoke Demo Sharing Consent
            </Button>
          ) : (
            <Button variant="primary" onClick={() => void renewCounsellorConsent()}>
              Renew 7-Day Demo Consent
            </Button>
          )}
          <Link to="/collaboration">
            <Button variant="ghost">Inspect Collaboration Screen →</Button>
          </Link>
        </div>
      </Card>

      {/* Local Access Log */}
      <Card className="space-y-2.5">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#12372A] dark:text-[#ECF3EE]">
          <History className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" />
          Simulated Access &amp; Consent Log
        </div>
        {!accessLogs || accessLogs.length === 0 ? (
          <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2]">No access log entries yet for this account.</p>
        ) : (
          <div className="space-y-2">
            {accessLogs.map((log) => (
              <div
                key={log.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#ECE7DA] p-2.5 text-xs dark:border-[#243E35]"
              >
                <div>
                  <p className="font-semibold text-[#12372A] dark:text-[#ECF3EE]">{log.whoAccessed}</p>
                  <p className="text-[#4A5B53] dark:text-[#B9CBC2]">{log.category}</p>
                </div>
                <Badge tone={log.consentStatus === 'Active' ? 'teal' : 'amber'}>
                  {log.consentStatus}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};
