import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Activity,
  Award,
  BarChart3,
  BookOpen,
  Building2,
  Calendar,
  Compass,
  EyeOff,
  FileText,
  Flag,
  Globe,
  Heart,
  HeartHandshake,
  LifeBuoy,
  LogIn,
  LogOut,
  Map,
  MapPin,
  Mountain,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserCog,
  UserPlus,
  Users,
} from 'lucide-react';
import { useApp } from '../app/AppContext';
import { Badge } from './Badge';
import { PWAInstallButton } from './PWAInstallButton';

export const SidebarNav: React.FC = () => {
  const { t, authMode, activeAccount, displayName, role, stealthMode, logout } = useApp();
  const navigate = useNavigate();

  const isExploreGuest = authMode === 'explore' && !activeAccount;

  const primaryLinks = isExploreGuest
    ? [
        { to: '/discover', label: 'Discover Awareness', icon: Compass, end: false },
        { to: '/learn', label: 'Learn Hub', icon: BookOpen, end: false },
        { to: '/care', label: 'Helplines & Centres', icon: HeartHandshake, end: false },
        { to: '/uttarakhand', label: 'Uttarakhand Connect', icon: Map, end: false },
      ]
    : role === 'volunteer'
    ? [
        { to: '/dashboard/volunteer', label: 'Volunteer Dashboard', icon: Users, end: true },
        { to: '/discover', label: 'Campaign Toolkit', icon: Compass, end: false },
        { to: '/volunteer', label: 'Events & Planner', icon: HeartHandshake, end: false },
        { to: '/campaigns', label: 'Campus Campaigns', icon: Flag, end: false },
        { to: '/reports', label: 'Volunteer Reports', icon: BarChart3, end: false },
      ]
    : role === 'organisation'
    ? [
        { to: '/dashboard/organisation', label: 'Organisation Home', icon: Building2, end: true },
        { to: '/campaigns', label: 'Awareness Campaigns', icon: Flag, end: false },
        { to: '/collaboration', label: 'Collaboration Demo', icon: Stethoscope, end: false },
        { to: '/observatory', label: 'Prevention Observatory', icon: Sparkles, end: false },
        { to: '/reports', label: 'Organisation Reports', icon: BarChart3, end: false },
      ]
    : [
        {
          to: '/dashboard/individual',
          label: stealthMode ? 'Home' : 'Home — Sahyog Trail',
          icon: Mountain,
          end: true,
        },
        { to: '/discover', label: 'Discover', icon: Compass, end: false },
        { to: '/wellbeing', label: 'My Wellbeing', icon: Heart, end: false },
        { to: '/care', label: 'Care & Community', icon: HeartHandshake, end: false },
        { to: '/uttarakhand', label: 'Uttarakhand Connect', icon: Map, end: false },
      ];

  const shortcutLinks = [
    { to: '/help', label: 'Get Help (112 / 14446)', icon: LifeBuoy },
    { to: '/finder', label: 'Treatment Centre Finder', icon: MapPin },
    ...(!isExploreGuest && role === 'patient'
      ? [
          { to: '/reports', label: 'My Personal Report', icon: BarChart3 },
          { to: '/tracker', label: 'Recovery & Nicotine', icon: Activity },
          { to: '/journal', label: 'Private Journal', icon: FileText },
          { to: '/calendar', label: 'Care Calendar', icon: Calendar },
        ]
      : []),
    ...(!isExploreGuest && role === 'volunteer'
      ? [
          { to: '/learning-paths', label: 'Volunteer Training', icon: Award },
          { to: '/family', label: 'Family Learning Corner', icon: HeartHandshake },
          { to: '/uttarakhand', label: 'Uttarakhand Connect', icon: Map },
        ]
      : []),
    ...(!isExploreGuest && role === 'organisation'
      ? [
          { to: '/volunteer', label: 'Volunteer Coordination', icon: Users },
          { to: '/uttarakhand', label: 'Uttarakhand Connect', icon: Map },
        ]
      : []),
  ];

  const settingsLinks = [
    ...(!isExploreGuest
      ? [{ to: '/profile', label: 'My Profile & Account', icon: UserCog }]
      : [
          { to: '/register', label: 'Get Started / Sign Up', icon: UserPlus },
          { to: '/login', label: 'Log In', icon: LogIn },
        ]),
    { to: '/trust', label: 'Privacy & Settings', icon: ShieldCheck },
    ...(!isExploreGuest && role === 'patient'
      ? [{ to: '/stealth', label: 'Stealth Mode', icon: EyeOff }]
      : []),
    { to: '/language', label: 'Languages (4)', icon: Globe },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/welcome', { replace: true });
  };

  const renderLink = ({
    to,
    label,
    icon: Icon,
    end,
  }: {
    to: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    end?: boolean;
  }) => (
    <NavLink
      key={to}
      to={to}
      end={end}
      className={({ isActive }) =>
        `flex min-h-[42px] items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
          isActive
            ? 'bg-[#D9EBDD] text-[#12372A] dark:bg-[#1D4234] dark:text-[#ECF3EE]'
            : 'text-[#26332E] hover:bg-[#F1EDE2] dark:text-[#C5D8CE] dark:hover:bg-[#192D25]'
        }`
      }
    >
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="truncate">{label}</span>
    </NavLink>
  );

  const roleLabel = isExploreGuest
    ? 'Exploring (No Account)'
    : role === 'patient'
    ? activeAccount?.isAnonymous
      ? 'Individual (Anonymous)'
      : 'Individual'
    : role === 'volunteer'
    ? 'Volunteer / Supporter'
    : 'Organisation (DEMO)';

  return (
    <aside
      aria-label="Desktop sidebar navigation"
      className="hidden md:flex md:w-64 lg:w-72 md:flex-col md:fixed md:inset-y-0 border-r border-[#E2DDD0] bg-[#FAF9F4] dark:border-[#27443A] dark:bg-[#101F1A]"
    >
      <div className="p-5 border-b border-[#E7E2D6] dark:border-[#213B32]">
        <div className="flex items-center gap-3">
          <img src="/icon.svg" alt="" aria-hidden="true" className="h-9 w-9 rounded-xl shrink-0" />
          <div className="min-w-0">
            <div className="text-base font-semibold tracking-tight text-[#12372A] dark:text-[#FAF9F4] truncate">
              {stealthMode ? t.stealthAppName : t.appName}
            </div>
            <div className="text-xs text-[#4D6159] dark:text-[#98B2A6] truncate">
              {stealthMode ? 'Personal notes & routine' : activeAccount ? displayName : t.tagline}
            </div>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <Badge tone="teal">{t.worksOffline}</Badge>
          <Badge tone="sand">{roleLabel}</Badge>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        <div className="space-y-1">
          <p className="px-3 text-xs font-semibold text-[#4D6159] dark:text-[#8CA89B]">
            Primary Navigation
          </p>
          {primaryLinks.map(renderLink)}
        </div>

        <div className="space-y-1">
          <p className="px-3 text-xs font-semibold text-[#4D6159] dark:text-[#8CA89B]">
            Quick Access
          </p>
          {shortcutLinks.map(renderLink)}
        </div>

        <div className="space-y-1">
          <p className="px-3 text-xs font-semibold text-[#4D6159] dark:text-[#8CA89B]">
            Account &amp; Privacy
          </p>
          {settingsLinks.map(renderLink)}
        </div>
      </div>

      <div className="p-4 border-t border-[#E7E2D6] dark:border-[#213B32] space-y-2.5">
        {activeAccount && (
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="flex w-full min-h-[42px] items-center justify-center gap-2 rounded-xl border border-[#D5CEBF] bg-white px-3 py-2 text-xs font-semibold text-[#26332E] hover:bg-[#F4E9D5] dark:border-[#2C4A3F] dark:bg-[#13241E] dark:text-[#ECF3EE] dark:hover:bg-[#1E352D] cursor-pointer"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Log Out
          </button>
        )}
        <PWAInstallButton compact />
      </div>
    </aside>
  );
};
