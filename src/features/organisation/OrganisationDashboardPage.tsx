import React from 'react';
import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  BarChart3,
  Building2,
  CalendarClock,
  Clock,
  Flag,
  Languages,
  Lock,
  MapPin,
  Phone,
  ShieldAlert,
  ShieldCheck,
  Stethoscope,
  UserCog,
  Users,
} from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { StatusBadge } from '../../components/StatusBadge';
import { useApp } from '../../app/AppContext';
import { getScopedMetricEvents, getScopedVolunteerEvents } from '../../db/accountData';

export const OrganisationDashboardPage: React.FC = () => {
  const { activeAccount, activeAccountId } = useApp();

  const orgEvents =
    useLiveQuery(
      () =>
        activeAccount?.role === 'organisation'
          ? getScopedVolunteerEvents(activeAccountId, 'organisation')
          : Promise.resolve([]),
      [activeAccount?.role, activeAccountId]
    ) ?? [];
  const orgMetrics =
    useLiveQuery(
      () =>
        activeAccount?.role === 'organisation'
          ? getScopedMetricEvents(activeAccountId)
          : Promise.resolve([]),
      [activeAccount?.role, activeAccountId]
    ) ?? [];

  const isRegisteredOrg = activeAccount?.role === 'organisation' && !!activeAccount.organisationProfile;
  const profile = activeAccount?.organisationProfile;

  const orgName = isRegisteredOrg
    ? profile!.organisationName
    : 'Doon Valley Community Support Clinic (DEMO)';
  const orgCategory = isRegisteredOrg
    ? profile!.organisationCategory
    : 'Counselling Clinic (Illustrative Preview)';
  const orgLocation = isRegisteredOrg
    ? `${profile!.address}, ${profile!.district}, ${profile!.state}`
    : 'Central bus corridor, Dehradun, Uttarakhand (Sample)';
  const orgContact = isRegisteredOrg
    ? profile!.officialContact
    : '+91 00000 00101 (Demo placeholder)';
  const orgHours = isRegisteredOrg
    ? profile!.operatingHours
    : 'Mon–Sat · 9:00 AM – 7:30 PM (Evening OPD)';
  const orgLanguages = isRegisteredOrg
    ? profile!.languagesSupported.join(', ')
    : 'Hindi, English, Garhwali';
  const orgServices = isRegisteredOrg
    ? profile!.servicesOffered
    : ['Outpatient counselling', 'Family orientation', 'Tobacco cessation guidance'];
  const orgAccessibility = isRegisteredOrg
    ? profile!.accessibilityInfo || 'Not specified yet'
    : 'Step-free ramp, private waiting alcove, teleconsultation';
  const orgVerificationDetails = isRegisteredOrg
    ? profile!.verificationDetails
    : 'Illustrative demo organisation — not independently accredited';

  const campaignsJoinedCount = orgMetrics.filter((m) => m.eventType === 'campaign_joined').length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-[#1F5B45] dark:text-[#8CC9E8]">
            Organisation Workspace · {isRegisteredOrg ? profile!.district : 'Demo Preview'}
          </p>
          <h1 className="text-2xl font-bold text-[#12372A] dark:text-[#ECF3EE]">
            {orgName}
          </h1>
          <p className="mt-0.5 text-sm text-[#4A5B53] dark:text-[#B9CBC2]">
            {orgCategory}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="amber">DEMO / UNVERIFIED</Badge>
          {isRegisteredOrg ? (
            <>
              <Link to="/reports">
                <Button variant="calm">
                  <BarChart3 className="h-4 w-4" aria-hidden="true" />
                  Org Report
                </Button>
              </Link>
              <Link to="/profile">
                <Button variant="outline">
                  <UserCog className="h-4 w-4" aria-hidden="true" />
                  Edit Profile
                </Button>
              </Link>
            </>
          ) : (
            <Link to="/register?role=organisation">
              <Button variant="primary">Register Your Organisation</Button>
            </Link>
          )}
        </div>
      </div>

      {/* Mandatory Unverified & Privacy Boundary Notices */}
      <div className="grid gap-3 md:grid-cols-2">
        <Card tone="sand" className="space-y-1.5 text-xs text-[#3E4E47] dark:text-[#D5DFDA]">
          <div className="flex items-center gap-2 font-semibold text-sm text-[#12372A] dark:text-[#ECF3EE]">
            <ShieldAlert className="h-4 w-4 text-[#9B6B1E] dark:text-[#E6A84A]" aria-hidden="true" />
            <span>Status: DEMO / UNVERIFIED</span>
          </div>
          <p className="leading-relaxed">
            Organisation profiles remain marked <strong>DEMO / UNVERIFIED</strong> until
            independently verified by Uttarakhand state health or social-justice authorities.
          </p>
        </Card>

        <Card tone="glacier" className="space-y-1.5 text-xs text-[#12372A] dark:text-[#D5E9F3]">
          <div className="flex items-center gap-2 font-semibold text-sm">
            <Lock className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" aria-hidden="true" />
            <span>Strict Patient Privacy Enforced</span>
          </div>
          <p className="leading-relaxed">
            Organisations have <strong>zero access</strong> to any individual’s private journal,
            self-check records, or recovery logs. All collaboration views use fictional demo summaries
            only.
          </p>
        </Card>
      </div>

      {/* Organisation Resource Profile, Services & Appointment Information */}
      <Card className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D9EBDD] text-[#12372A] dark:bg-[#1C3D31] dark:text-[#8CC9E8]">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#12372A] dark:text-[#ECF3EE]">
                Organisation Profile &amp; Appointment Info
              </h2>
              <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2]">
                {orgVerificationDetails}
              </p>
            </div>
          </div>
          <StatusBadge status={isRegisteredOrg ? 'FUNCTIONAL MVP' : 'SIMULATED DEMONSTRATION'} />
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 text-xs">
          <div className="rounded-xl bg-[#FAF9F4] p-3 border border-[#E2DDD0] dark:bg-[#0D1A15] dark:border-[#27443A]">
            <p className="font-semibold text-[#12372A] dark:text-[#ECF3EE] flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#1F5B45]" /> District &amp; Address
            </p>
            <p className="mt-1 text-[#4A5B53] dark:text-[#B9CBC2]">{orgLocation}</p>
          </div>
          <div className="rounded-xl bg-[#FAF9F4] p-3 border border-[#E2DDD0] dark:bg-[#0D1A15] dark:border-[#27443A]">
            <p className="font-semibold text-[#12372A] dark:text-[#ECF3EE] flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#1F5B45]" /> Operating Hours &amp; Appointments
            </p>
            <p className="mt-1 text-[#4A5B53] dark:text-[#B9CBC2]">{orgHours}</p>
          </div>
          <div className="rounded-xl bg-[#FAF9F4] p-3 border border-[#E2DDD0] dark:bg-[#0D1A15] dark:border-[#27443A]">
            <p className="font-semibold text-[#12372A] dark:text-[#ECF3EE] flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-[#1F5B45]" /> Official Contact
            </p>
            <p className="mt-1 text-[#4A5B53] dark:text-[#B9CBC2]">{orgContact}</p>
          </div>
          <div className="rounded-xl bg-[#FAF9F4] p-3 border border-[#E2DDD0] dark:bg-[#0D1A15] dark:border-[#27443A]">
            <p className="font-semibold text-[#12372A] dark:text-[#ECF3EE] flex items-center gap-1.5">
              <Languages className="h-3.5 w-3.5 text-[#1F5B45]" /> Languages Supported
            </p>
            <p className="mt-1 text-[#4A5B53] dark:text-[#B9CBC2]">{orgLanguages}</p>
          </div>
          <div className="rounded-xl bg-[#FAF9F4] p-3 border border-[#E2DDD0] dark:bg-[#0D1A15] dark:border-[#27443A] sm:col-span-2">
            <p className="font-semibold text-[#12372A] dark:text-[#ECF3EE] flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#1F5B45]" /> Accessibility Information
            </p>
            <p className="mt-1 text-[#4A5B53] dark:text-[#B9CBC2]">{orgAccessibility}</p>
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-[#12372A] dark:text-[#ECF3EE]">Services Offered</p>
          <p className="text-xs text-[#3E4E47] dark:text-[#C5D8CE]">{orgServices.join(' · ')}</p>
        </div>
      </Card>

      {/* Organisation Modules Grid */}
      <div className="grid gap-3 sm:grid-cols-2">
        <Card className="space-y-3">
          <div className="flex items-center gap-2 font-semibold text-sm text-[#12372A] dark:text-[#ECF3EE]">
            <Flag className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" aria-hidden="true" />
            <span>Awareness Campaigns ({campaignsJoinedCount} joined)</span>
          </div>
          <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2]">
            Participate in #NashaMuktYuva campus drives and view safe aggregate campus participation.
          </p>
          <Link to="/campaigns">
            <Button variant="primary">Open Campus Campaigns</Button>
          </Link>
        </Card>

        <Card className="space-y-3">
          <div className="flex items-center gap-2 font-semibold text-sm text-[#12372A] dark:text-[#ECF3EE]">
            <Users className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" aria-hidden="true" />
            <span>Volunteer Coordination ({orgEvents.length} events)</span>
          </div>
          <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2]">
            Plan awareness sessions, sports evenings, and family listening workshops with local
            volunteers.
          </p>
          <Link to="/volunteer">
            <Button variant="outline">Open Volunteer Event Planner</Button>
          </Link>
        </Card>

        <Card className="space-y-3">
          <div className="flex items-center gap-2 font-semibold text-sm text-[#12372A] dark:text-[#ECF3EE]">
            <BarChart3 className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" aria-hidden="true" />
            <span>Aggregate Reports (&lt; 5 Suppressed)</span>
          </div>
          <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2]">
            Review your resource profile completeness and privacy-suppressed programme aggregates.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link to="/reports">
              <Button variant="outline">Organisation Report</Button>
            </Link>
            <Link to="/observatory">
              <Button variant="ghost">Observatory →</Button>
            </Link>
          </div>
        </Card>

        <Card className="space-y-3">
          <div className="flex items-center gap-2 font-semibold text-sm text-[#12372A] dark:text-[#ECF3EE]">
            <Stethoscope className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" aria-hidden="true" />
            <span>Simulated Consent-Based Collaboration</span>
          </div>
          <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2]">
            Explore how time-limited selective sharing works using strictly fictional demo records —
            never real patient information.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link to="/collaboration">
              <Button variant="outline">Open Collaboration Demo</Button>
            </Link>
            <Link to="/finder">
              <Button variant="ghost">
                <CalendarClock className="h-4 w-4" /> Directory
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};
