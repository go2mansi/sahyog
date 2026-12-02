import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, EyeOff, KeyRound, ShieldAlert, Trash2 } from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { StatusBadge } from '../../components/StatusBadge';
import { Badge } from '../../components/Badge';
import { useApp } from '../../app/AppContext';

export const StealthModePage: React.FC = () => {
  const { stealthMode, setStealthMode, appLockEnabled, setAppLockPin, clearAppLockPin } = useApp();
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');

  const handleSetPin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setFeedback('');
    if (!/^\d{4,6}$/.test(pin)) {
      setError('Please enter a 4 to 6 digit numeric PIN.');
      return;
    }
    if (pin !== confirmPin) {
      setError('PIN entries do not match.');
      return;
    }
    await setAppLockPin(pin);
    setPin('');
    setConfirmPin('');
    setFeedback('Local PIN lock enabled (hashed locally with SHA-256). Emergency 112 / Get Help remains accessible even when locked.');
  };

  const handleRemovePin = async () => {
    await clearAppLockPin();
    setFeedback('Local PIN lock removed.');
    setError('');
  };

  return (
    <div className="space-y-5">
      <Link
        to="/wellbeing"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F5B45] hover:underline dark:text-[#8CC9E8]"
      >
        <ArrowLeft className="h-4 w-4" /> Back to My Wellbeing
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-[#12372A] dark:text-[#ECF3EE]">
            Stealth Mode & Local PIN Lock
          </h1>
          <p className="mt-1 text-sm text-[#4A5B53] dark:text-[#B9CBC2]">
            Use a calmer, neutral interface in shared hostels or family spaces without hiding emergency support.
          </p>
        </div>
        <StatusBadge status="FUNCTIONAL MVP" />
      </div>

      <Card tone={stealthMode ? 'teal' : 'default'} className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D9EBDD] text-[#12372A] dark:bg-[#1C3D31] dark:text-[#8CC9E8]">
              <EyeOff className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
                  Discreet Home Interface
                </h2>
                <Badge tone={stealthMode ? 'teal' : 'sand'}>
                  {stealthMode ? 'Active' : 'Off'}
                </Badge>
              </div>
              <p className="mt-1 text-sm text-[#3E4E47] dark:text-[#B9CBC2]">
                When enabled, the Home screen displays a neutral “Daily Wellness Notes” view and hides personal trail & wellbeing previews from casual shoulder-surfing.
              </p>
            </div>
          </div>
        </div>

        <Button
          variant={stealthMode ? 'outline' : 'primary'}
          onClick={() => void setStealthMode(!stealthMode)}
        >
          {stealthMode ? 'Turn Off Stealth Mode' : 'Enable Stealth Mode'}
        </Button>
      </Card>

      <Card className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DCEFF7] text-[#12372A] dark:bg-[#1A3745] dark:text-[#8CC9E8]">
              <KeyRound className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
                  Optional Local PIN Lock
                </h2>
                <Badge tone={appLockEnabled ? 'teal' : 'sand'}>
                  {appLockEnabled ? 'PIN Active' : 'No PIN Set'}
                </Badge>
              </div>
              <p className="mt-1 text-sm text-[#3E4E47] dark:text-[#B9CBC2]">
                Locks this browser tab on reload using a locally stored SHA-256 hash. Emergency help (112 / 14446 / 14416) is always reachable from the lock screen.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSetPin} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">
                {appLockEnabled ? 'New 4–6 digit PIN' : 'Choose 4–6 digit PIN'}
              </span>
              <input
                type="password"
                inputMode="numeric"
                maxLength={6}
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                placeholder="••••"
                className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-base tracking-widest text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
              />
            </label>
            <label className="block text-sm">
              <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">Confirm PIN</span>
              <input
                type="password"
                inputMode="numeric"
                maxLength={6}
                value={confirmPin}
                onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, ''))}
                placeholder="••••"
                className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-base tracking-widest text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
              />
            </label>
          </div>

          {error && (
            <p className="rounded-xl bg-[#F4E9D5] px-3 py-2 text-sm text-[#7A4B00] dark:bg-[#2F2618] dark:text-[#F4D59A]">
              {error}
            </p>
          )}
          {feedback && (
            <div className="flex items-center gap-2 rounded-xl bg-[#D9EBDD] px-3 py-2 text-sm text-[#12372A] dark:bg-[#193A2E] dark:text-[#D9EBDD]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{feedback}</span>
            </div>
          )}

          <div className="flex flex-wrap gap-2.5">
            <Button type="submit" variant="primary">
              {appLockEnabled ? 'Update Local PIN' : 'Enable Local PIN'}
            </Button>
            {appLockEnabled && (
              <Button variant="outline" onClick={() => void handleRemovePin()}>
                <Trash2 className="h-4 w-4" /> Remove PIN Lock
              </Button>
            )}
          </div>
        </form>
      </Card>

      <Card tone="sand" className="space-y-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#12372A] dark:text-[#ECF3EE]">
          <ShieldAlert className="h-4 w-4 text-[#9B6B1E] dark:text-[#E6A84A]" />
          Honest Security Disclosure
        </div>
        <ul className="list-disc pl-5 text-xs space-y-1 text-[#3E4E47] dark:text-[#B9CBC2]">
          <li>Stealth Mode softens on-screen titles and hides home cards from casual onlookers. It does <strong>not</strong> make the app invisible in the operating system launcher, browser history, or device settings.</li>
          <li>Emergency access (“Get Help” / 112 / 14446 / 14416) is never hidden, even when Stealth Mode or PIN Lock is active.</li>
          <li>If you forget your PIN, you can clear browser site data or delete local app data to reset access.</li>
        </ul>
      </Card>
    </div>
  );
};
