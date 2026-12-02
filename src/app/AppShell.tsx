import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Globe,
  LifeBuoy,
  Lock,
  LogIn,
  LogOut,
  Moon,
  Sun,
  UserCog,
  WifiOff,
} from 'lucide-react';
import { useApp } from './AppContext';
import { BottomNav } from '../components/BottomNav';
import { SidebarNav } from '../components/SidebarNav';
import { CrisisScreen } from '../components/CrisisScreen';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { FALLBACK_BANNER_TEXT, isFallbackLanguage } from '../data/i18n';
import { getDashboardPathForRole } from '../lib/authService';

const AUTH_LAYOUT_ROUTES = ['/welcome', '/login', '/register', '/register/success'];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    ready,
    authMode,
    activeAccount,
    displayName,
    language,
    theme,
    toggleTheme,
    logout,
    stealthMode,
    isLocked,
    unlockWithPin,
    crisisOpen,
    closeCrisis,
    isOnline,
    t,
  } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [pinEntry, setPinEntry] = useState('');
  const [pinError, setPinError] = useState('');

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF9F4] dark:bg-[#0D1915] px-4">
        <div className="text-center space-y-2">
          <div className="mx-auto h-11 w-11 rounded-xl bg-[#12372A]/10 dark:bg-[#8CC9E8]/10 flex items-center justify-center">
            <img src="/icon.svg" alt="" className="h-8 w-8 rounded-lg" />
          </div>
          <p className="text-sm font-medium text-[#26332E] dark:text-[#ECF3EE]">
            Opening your private offline companion…
          </p>
        </div>
      </div>
    );
  }

  const isAuthScreen = AUTH_LAYOUT_ROUTES.includes(location.pathname);

  // Optional Stealth Mode PIN Lock gate (Emergency Get Help always remains accessible!)
  if (isLocked && location.pathname !== '/help' && !isAuthScreen) {
    const handleUnlock = async (e: React.FormEvent) => {
      e.preventDefault();
      const ok = await unlockWithPin(pinEntry.trim());
      if (ok) {
        setPinEntry('');
        setPinError('');
      } else {
        setPinError('Incorrect PIN. Please try again.');
      }
    };

    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF9F4] dark:bg-[#0D1915] px-4 py-8">
        <div className="w-full max-w-sm space-y-4">
          <Card className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D9EBDD] text-[#12372A] dark:bg-[#1D3F32] dark:text-[#D9EBDD]">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h1 className="text-lg font-semibold text-[#12372A] dark:text-[#FAF9F4]">
                  {stealthMode ? t.stealthAppName : t.appName} Locked
                </h1>
                <p className="text-xs text-[#4D6159] dark:text-[#A9C2B6]">
                  Enter your local PIN to continue
                </p>
              </div>
            </div>

            <form onSubmit={(e) => void handleUnlock(e)} className="space-y-3">
              <label htmlFor="app-lock-pin" className="sr-only">
                Local PIN
              </label>
              <input
                id="app-lock-pin"
                type="password"
                inputMode="numeric"
                maxLength={8}
                value={pinEntry}
                onChange={(e) => setPinEntry(e.target.value)}
                placeholder="Enter local PIN"
                className="w-full min-h-[48px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-4 text-center text-lg tracking-widest dark:border-[#2C4A3F] dark:bg-[#0D1915]"
              />
              {pinError && (
                <p role="alert" className="text-xs font-medium text-[#7B4B12] dark:text-[#F6D59B]">
                  {pinError}
                </p>
              )}
              <Button type="submit" fullWidth size="lg">
                Unlock
              </Button>
            </form>
          </Card>

          {/* Emergency help ALWAYS stays accessible even when locked */}
          <Card tone="sand" className="space-y-2 text-center">
            <p className="text-xs font-medium text-[#26332E] dark:text-[#ECF3EE]">
              {t.emergencyLine}
            </p>
            <div className="flex justify-center gap-2">
              <a
                href="tel:112"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#E6A84A] px-4 text-xs font-semibold text-[#12372A]"
              >
                Call 112
              </a>
              <Link
                to="/help"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#1F5B45] px-4 text-xs font-semibold text-[#FAF9F4]"
              >
                Open Get Help
              </Link>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  const handleHeaderLogout = async () => {
    await logout();
    navigate('/welcome', { replace: true });
  };

  const brandDestination = activeAccount
    ? getDashboardPathForRole(activeAccount.role)
    : authMode === 'explore'
    ? '/discover'
    : '/welcome';

  const isWideView =
    isAuthScreen ||
    [
      '/',
      '/dashboard/individual',
      '/dashboard/volunteer',
      '/dashboard/organisation',
      '/reports',
      '/discover',
      '/wellbeing',
      '/care',
      '/uttarakhand',
      '/finder',
      '/districts',
      '/observatory',
      '/volunteer',
      '/organisation',
      '/campaigns',
      '/ai-prototypes',
    ].includes(location.pathname);

  return (
    <div className="min-h-screen bg-[#FAF9F4] text-[#26332E] dark:bg-[#0D1915] dark:text-[#ECF3EE]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#1F5B45] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      {!isAuthScreen && <SidebarNav />}

      <div className={`${!isAuthScreen ? 'md:pl-64 lg:pl-72' : ''} flex min-h-screen flex-col`}>
        {/* Compact sticky top bar with always-visible Get Help & Account/Logout controls */}
        <header className="sticky top-0 z-30 border-b border-[#E2DDD0] bg-[#FAF9F4]/95 backdrop-blur-md dark:border-[#27443A] dark:bg-[#0D1915]/95">
          <div
            className={`mx-auto flex h-14 items-center justify-between gap-2 px-4 ${
              isAuthScreen ? 'max-w-5xl' : isWideView ? 'max-w-4xl' : 'max-w-2xl'
            }`}
          >
            <Link
              to={brandDestination}
              className="flex items-center gap-2 text-base font-semibold tracking-tight text-[#12372A] dark:text-[#FAF9F4] whitespace-nowrap shrink-0"
            >
              <img
                src="/icon.svg"
                alt=""
                aria-hidden="true"
                className={`h-7 w-7 rounded-lg ${isAuthScreen ? '' : 'md:hidden'}`}
              />
              <span>{stealthMode ? t.stealthAppName : t.appName}</span>
            </Link>

            <div className="flex items-center gap-1.5 shrink-0">
              <Link
                to="/help"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#1F5B45] px-3 py-1.5 text-xs font-semibold text-[#FAF9F4] hover:bg-[#12372A] dark:bg-[#E6A84A] dark:text-[#12372A] dark:hover:bg-[#F0BA67] whitespace-nowrap shrink-0"
              >
                <LifeBuoy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.getHelpShort}</span>
              </Link>

              {activeAccount && !isAuthScreen && (
                <>
                  <Link
                    to="/profile"
                    aria-label={`Profile: ${displayName}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#D5CEBF] bg-white px-2.5 text-xs font-medium text-[#12372A] hover:bg-[#F4E9D5] dark:border-[#2C4A3F] dark:bg-[#13241E] dark:text-[#ECF3EE] whitespace-nowrap"
                  >
                    <UserCog className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="hidden sm:inline max-w-[110px] truncate">{displayName}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => void handleHeaderLogout()}
                    aria-label="Log out"
                    className="inline-flex min-h-[40px] items-center gap-1 rounded-xl px-2.5 text-xs font-medium text-[#26332E] hover:bg-[#EFE9DC] dark:text-[#D5E3DC] dark:hover:bg-[#1B3129] cursor-pointer whitespace-nowrap"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Log out</span>
                  </button>
                </>
              )}

              {!activeAccount && !isAuthScreen && (
                <Link
                  to="/login"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#D5CEBF] bg-white px-3 text-xs font-semibold text-[#12372A] hover:bg-[#F4E9D5] dark:border-[#2C4A3F] dark:bg-[#13241E] dark:text-[#ECF3EE] whitespace-nowrap"
                >
                  <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Login</span>
                </Link>
              )}

              <Link
                to="/language"
                aria-label="Choose language"
                className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl text-[#26332E] hover:bg-[#EFE9DC] dark:text-[#D5E3DC] dark:hover:bg-[#1B3129]"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={() => void toggleTheme()}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl text-[#26332E] hover:bg-[#EFE9DC] dark:text-[#D5E3DC] dark:hover:bg-[#1B3129] cursor-pointer"
              >
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </header>

        <main
          id="main-content"
          className={`mx-auto w-full flex-1 px-4 pt-4 ${
            isAuthScreen ? 'max-w-5xl pb-12' : isWideView ? 'max-w-4xl pb-24 md:pb-12' : 'max-w-2xl pb-24 md:pb-12'
          }`}
        >
          {!isOnline && (
            <div
              role="status"
              className="mb-4 flex items-center gap-2.5 rounded-xl border border-[#B4D5BC] bg-[#D9EBDD] px-3.5 py-2.5 text-xs font-medium text-[#12372A] dark:border-[#2E624F] dark:bg-[#1A3B2F] dark:text-[#D9EBDD]"
            >
              <WifiOff className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.offlineModeNotice}</span>
            </div>
          )}

          {isFallbackLanguage(language) && (
            <div
              role="status"
              className="mb-4 rounded-xl border border-[#E6A84A] bg-[#FDF1DC] px-3.5 py-2.5 text-xs leading-relaxed text-[#4E3B1F] dark:border-[#7B5A23] dark:bg-[#332713] dark:text-[#F6D59B]"
            >
              {FALLBACK_BANNER_TEXT}
            </div>
          )}

          {children}
        </main>
      </div>

      {!isAuthScreen && <BottomNav />}

      {crisisOpen && <CrisisScreen isOverlay onClose={closeCrisis} />}
    </div>
  );
};
