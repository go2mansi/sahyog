import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  BarChart3,
  BookOpen,
  Building2,
  Compass,
  Flag,
  Heart,
  HeartHandshake,
  Map,
  Mountain,
  Stethoscope,
  UserPlus,
  Users,
} from 'lucide-react';
import { useApp } from '../app/AppContext';

export const BottomNav: React.FC = () => {
  const { t, authMode, activeAccount } = useApp();

  let items: Array<{
    to: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    end: boolean;
  }>;

  if (authMode === 'explore' && !activeAccount) {
    items = [
      { to: '/discover', label: t.navDiscover, icon: Compass, end: false },
      { to: '/learn', label: 'Learn', icon: BookOpen, end: false },
      { to: '/finder', label: 'Centres', icon: Map, end: false },
      { to: '/care', label: 'Support', icon: HeartHandshake, end: false },
      { to: '/register', label: 'Join', icon: UserPlus, end: false },
    ];
  } else if (activeAccount?.role === 'volunteer') {
    items = [
      { to: '/dashboard/volunteer', label: 'Home', icon: Users, end: true },
      { to: '/discover', label: 'Toolkit', icon: Compass, end: false },
      { to: '/volunteer', label: 'Events', icon: HeartHandshake, end: false },
      { to: '/campaigns', label: 'Campaigns', icon: Flag, end: false },
      { to: '/reports', label: 'Reports', icon: BarChart3, end: false },
    ];
  } else if (activeAccount?.role === 'organisation') {
    items = [
      { to: '/dashboard/organisation', label: 'Home', icon: Building2, end: true },
      { to: '/campaigns', label: 'Campaigns', icon: Flag, end: false },
      { to: '/collaboration', label: 'Care Demo', icon: Stethoscope, end: false },
      { to: '/observatory', label: 'Observatory', icon: Map, end: false },
      { to: '/reports', label: 'Reports', icon: BarChart3, end: false },
    ];
  } else {
    items = [
      { to: '/dashboard/individual', label: t.navTrail, icon: Mountain, end: true },
      { to: '/discover', label: t.navDiscover, icon: Compass, end: false },
      { to: '/wellbeing', label: t.navWellbeing, icon: Heart, end: false },
      { to: '/care', label: t.navCare, icon: HeartHandshake, end: false },
      { to: '/uttarakhand', label: t.navUttarakhand, icon: Map, end: false },
    ];
  }

  return (
    <nav
      aria-label="Primary mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#E2DDD0] bg-[#FAF9F4]/95 backdrop-blur-md dark:border-[#27443A] dark:bg-[#101F1A]/95 md:hidden pb-safe"
    >
      <div className="mx-auto grid max-w-[540px] grid-cols-5">
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex min-h-[56px] flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[10px] font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? 'text-[#12372A] dark:text-[#8CC9E8]'
                  : 'text-[#4D6159] hover:text-[#12372A] dark:text-[#98B2A6] dark:hover:text-[#ECF3EE]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`flex h-7 w-11 items-center justify-center rounded-xl transition-colors ${
                    isActive ? 'bg-[#D9EBDD] dark:bg-[#1F4A3A]' : ''
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="truncate max-w-full">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};
