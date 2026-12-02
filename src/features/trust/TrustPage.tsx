import React, { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Database,
  EyeOff,
  Globe,
  Lock,
  Moon,
  ShieldCheck,
  Sun,
  Trash2,
  Users,
} from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { StatusBadge } from '../../components/StatusBadge';
import { FEATURE_STATUS_MATRIX } from '../../data/innovationData';
import { useApp } from '../../app/AppContext';
import { db, deleteAllLocalUserData } from '../../db/db';
import type { ImplementationStatus } from '../../db/types';

export const TrustPage: React.FC = () => {
  const {
    theme,
    toggleTheme,
    language,
    role,
    activeAccount,
    displayName,
    stealthMode,
    appLockEnabled,
    logout,
  } = useApp();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deletedDone, setDeletedDone] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'ALL' | ImplementationStatus>('ALL');

  const encSetting = useLiveQuery(() => db.settings.get('journalEncryptionEnabled'), []);
  const journalEncrypted = encSetting?.value === 'true';

  const handleDeleteAll = async () => {
    await deleteAllLocalUserData();
    await logout();
    setConfirmDelete(false);
    setDeletedDone(true);
  };

  const filteredMatrix =
    statusFilter === 'ALL'
      ? FEATURE_STATUS_MATRIX
      : FEATURE_STATUS_MATRIX.filter((row) => row.status === statusFilter);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-[#12372A] dark:text-[#ECF3EE]">
            Privacy, Settings & Trust Centre
          </h1>
          <p className="mt-1 text-sm text-[#4A5B53] dark:text-[#B9CBC2]">
            Designed around India’s DPDP Act, 2023 principles: anonymous by default, zero trackers, local storage control, and honest feature status labelling.
          </p>
        </div>
        <StatusBadge status="FUNCTIONAL MVP" />
      </div>

      {/* Quick Settings Controls */}
      <div className="grid gap-3 sm:grid-cols-3">
        <Card className="space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            <Globe className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" /> Language
          </div>
          <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2]">
            Current: <strong className="uppercase">{language}</strong>
          </p>
          <Link to="/language">
            <Button variant="outline" fullWidth className="text-xs min-h-[40px]">
              Change Language
            </Button>
          </Link>
        </Card>

        <Card className="space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            {theme === 'dark' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />} Appearance
          </div>
          <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2]">
            Current: <strong className="capitalize">{theme}</strong> mode
          </p>
          <Button variant="outline" fullWidth onClick={() => void toggleTheme()} className="text-xs min-h-[40px]">
            Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode
          </Button>
        </Card>

        <Card className="space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            <Users className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" /> Account & Role
          </div>
          <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2]">
            {activeAccount ? (
              <>
                <strong>{displayName}</strong> (<span className="capitalize">{role === 'patient' ? 'Individual' : role}</span>)
              </>
            ) : (
              'Explore mode (No account)'
            )}
          </p>
          <div className="flex gap-2">
            <Link to={activeAccount ? '/profile' : '/register'} className="flex-1">
              <Button variant="outline" fullWidth className="text-xs min-h-[40px]">
                {activeAccount ? 'Manage Profile' : 'Get Started'}
              </Button>
            </Link>
            <Link to="/reports" className="flex-1">
              <Button variant="calm" fullWidth className="text-xs min-h-[40px]">
                My Report
              </Button>
            </Link>
          </div>
        </Card>
      </div>

      {/* Encryption & Stealth Status Honesty */}
      <Card tone="teal" className="space-y-3">
        <div className="flex items-center gap-2 text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
          <Lock className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" />
          Local Storage & Security Honesty
        </div>
        <div className="grid gap-2 sm:grid-cols-3 text-xs">
          <div className="rounded-xl bg-white/85 p-3 dark:bg-[#13241E]">
            <p className="font-semibold text-[#12372A] dark:text-[#ECF3EE]">Local Account Authentication</p>
            <p className="mt-1 text-[#3E4E47] dark:text-[#C5D8CE]">
              Passwords are never saved in plain text. Email accounts use browser-native Web Crypto PBKDF2-SHA256 (120,000 iterations) with a random 16-byte salt per account. Sessions stay local to this browser only.
            </p>
          </div>
          <div className="rounded-xl bg-white/85 p-3 dark:bg-[#13241E]">
            <p className="font-semibold text-[#12372A] dark:text-[#ECF3EE]">Private Journal Encryption</p>
            <p className="mt-1 text-[#3E4E47] dark:text-[#C5D8CE]">
              {journalEncrypted
                ? 'Active: Web Crypto API PBKDF2 (100,000 iterations) + AES-GCM (256-bit) passphrase encryption enabled.'
                : 'Stored locally in this browser. Optional AES-GCM (256-bit) passphrase encryption can be enabled per entry inside Private Journal.'}
            </p>
          </div>
          <div className="rounded-xl bg-white/85 p-3 dark:bg-[#13241E]">
            <p className="font-semibold text-[#12372A] dark:text-[#ECF3EE]">Stealth Mode & Local PIN Lock</p>
            <p className="mt-1 text-[#3E4E47] dark:text-[#C5D8CE]">
              Stealth Home: <strong>{stealthMode ? 'Enabled' : 'Off'}</strong> · Local PIN Lock:{' '}
              <strong>{appLockEnabled ? 'Active (SHA-256 hash)' : 'Off'}</strong>.
            </p>
            <Link to="/stealth" className="mt-1.5 inline-flex items-center gap-1 font-semibold text-[#1F5B45] underline dark:text-[#8CC9E8]">
              <EyeOff className="h-3.5 w-3.5" /> Configure Stealth Mode & PIN
            </Link>
          </div>
        </div>
      </Card>

      {/* Permissions Table */}
      <Card className="space-y-3">
        <div className="flex items-center gap-2 text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
          <ShieldCheck className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" />
          Device Permissions Audit (Zero Unnecessary Permissions)
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#E2DDD0] dark:border-[#27443A] text-[#4A5B53] dark:text-[#9DB2A8]">
                <th className="py-2 pr-3">Permission / Capability</th>
                <th className="py-2 pr-3">Requested?</th>
                <th className="py-2">Reason</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE7DA] dark:divide-[#243E35] text-[#26332E] dark:text-[#D5E3DC]">
              <tr>
                <td className="py-2 pr-3 font-medium">Location / GPS</td>
                <td className="py-2 pr-3"><Badge tone="teal">NO</Badge></td>
                <td className="py-2">Manual 13-district selection protects student & hill-district privacy.</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium">Camera / Face Biometrics</td>
                <td className="py-2 pr-3"><Badge tone="teal">NO</Badge></td>
                <td className="py-2">Never used; Wellbeing Selfie Check is strictly Future Scope.</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium">Contacts / SMS Read / Call Logs</td>
                <td className="py-2 pr-3"><Badge tone="teal">NO</Badge></td>
                <td className="py-2">Helplines open native tel:/sms: intents only when tapped by user.</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium">Analytics / Ads / Trackers</td>
                <td className="py-2 pr-3"><Badge tone="teal">NO</Badge></td>
                <td className="py-2">Zero third-party scripts, zero Google Fonts, zero hidden requests.</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium">Local Browser IndexedDB & Offline Cache</td>
                <td className="py-2 pr-3"><Badge tone="indigo">YES (Local Only)</Badge></td>
                <td className="py-2">Saves your logs, pledges, and offline app shell privately on your device.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      {/* Delete All Local Data */}
      <Card tone="sand" className="space-y-3">
        <div className="flex items-center gap-2 text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
          <Database className="h-4 w-4 text-[#9B6B1E] dark:text-[#E6A84A]" />
          Right to Erasure — Delete All Local Data
        </div>
        <p className="text-xs text-[#3E4E47] dark:text-[#D5DFDA]">
          Permanently clears all local IndexedDB records (journal entries, trackers, appointments, pledges, movement logs, Sahyog Points, and PIN lock) from this browser immediately.
        </p>

        {deletedDone && (
          <div className="flex items-center gap-2 rounded-xl bg-[#D9EBDD] px-3 py-2 text-xs text-[#12372A] dark:bg-[#193A2E] dark:text-[#D9EBDD]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>All local user data has been erased from this browser.</span>
          </div>
        )}

        {!confirmDelete ? (
          <Button variant="outline" onClick={() => setConfirmDelete(true)}>
            <Trash2 className="h-4 w-4" /> Erase All Local Browser Data
          </Button>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="saffron" onClick={() => void handleDeleteAll()}>
              Confirm Permanent Erasure
            </Button>
            <Button variant="ghost" onClick={() => setConfirmDelete(false)}>
              Cancel
            </Button>
          </div>
        )}
      </Card>

      {/* Complete Feature-Status Matrix */}
      <Card className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-[#12372A] dark:text-[#ECF3EE]">
              Complete Feature-Status Honesty Matrix
            </h2>
            <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2]">
              Every capability transparently classified as FUNCTIONAL MVP, SIMULATED DEMONSTRATION, or FUTURE SCOPE.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(['ALL', 'FUNCTIONAL MVP', 'SIMULATED DEMONSTRATION', 'FUTURE SCOPE'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`min-h-[34px] rounded-lg px-2.5 text-[11px] font-semibold cursor-pointer ${
                  statusFilter === tab
                    ? 'bg-[#1F5B45] text-[#FAF9F4]'
                    : 'bg-[#F4E9D5] text-[#26332E] dark:bg-[#1E3129] dark:text-[#D5E3DC]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          {filteredMatrix.map((row) => (
            <div
              key={row.feature}
              className="rounded-xl border border-[#ECE7DA] p-3 space-y-1.5 text-xs dark:border-[#243E35]"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <p className="font-semibold text-[#12372A] dark:text-[#ECF3EE]">{row.feature}</p>
                <StatusBadge status={row.status} />
              </div>
              <p className="text-[#4A5B53] dark:text-[#B9CBC2]">
                <strong>Screen:</strong> {row.screen} · <strong>Data:</strong> {row.dataSource}
              </p>
              <p className="text-[#3E4E47] dark:text-[#C5D8CE]">
                <strong>Limitation / Honesty Note:</strong> {row.limitation}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
