import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Compass,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import { useApp } from '../../app/AppContext';
import { EMAIL_REGEX, getDashboardPathForRole } from '../../lib/authService';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

export const LoginPage: React.FC = () => {
  const { loginWithEmail, enterExploreMode } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError('');
    setPasswordError('');
    setFormError('');

    let hasErr = false;
    if (!email.trim()) {
      setEmailError('Email address is required.');
      hasErr = true;
    } else if (!EMAIL_REGEX.test(email.trim())) {
      setEmailError('Please enter a valid email address (e.g., name@example.com).');
      hasErr = true;
    }

    if (!password) {
      setPasswordError('Password is required.');
      hasErr = true;
    }

    if (hasErr) return;

    setSubmitting(true);
    try {
      const result = await loginWithEmail(email, password);
      if (!result.ok) {
        setFormError(result.error);
        return;
      }
      navigate(getDashboardPathForRole(result.account.role), { replace: true });
    } finally {
      setSubmitting(false);
    }
  };

  const handleExplore = async () => {
    await enterExploreMode();
    navigate('/discover');
  };

  return (
    <div className="mx-auto max-w-lg space-y-5 py-2">
      <Link
        to="/welcome"
        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#1F5B45] hover:underline dark:text-[#8CC9E8]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Welcome
      </Link>

      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-[#12372A] dark:text-[#FAF9F4]">
          Log in to Sahyog
        </h1>
        <p className="text-sm text-[#4D6159] dark:text-[#A9C2B6]">
          Restore your local Individual, Volunteer / Supporter, or Organisation workspace on this
          browser.
        </p>
      </div>

      <Card>
        <form onSubmit={(e) => void handleSubmit(e)} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="login-email"
              className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]"
            >
              Email address <span className="text-[#9B6B1E] dark:text-[#E6A84A]">*</span>
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (emailError) setEmailError('');
              }}
              aria-invalid={Boolean(emailError)}
              aria-describedby={emailError ? 'login-email-error' : undefined}
              placeholder="you@example.com"
              className="mt-1.5 w-full min-h-[46px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3.5 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
            />
            {emailError && (
              <p id="login-email-error" role="alert" className="mt-1 text-xs font-medium text-[#8A4F08] dark:text-[#F6D59B]">
                {emailError}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]"
            >
              Password <span className="text-[#9B6B1E] dark:text-[#E6A84A]">*</span>
            </label>
            <div className="relative mt-1.5">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (passwordError) setPasswordError('');
                }}
                aria-invalid={Boolean(passwordError)}
                aria-describedby={passwordError ? 'login-password-error' : undefined}
                placeholder="Enter your password"
                className="w-full min-h-[46px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] pl-3.5 pr-12 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-lg text-[#4D6159] hover:bg-[#EFE9DC] dark:text-[#A9C2B6] dark:hover:bg-[#1E342B] cursor-pointer"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {passwordError && (
              <p id="login-password-error" role="alert" className="mt-1 text-xs font-medium text-[#8A4F08] dark:text-[#F6D59B]">
                {passwordError}
              </p>
            )}
          </div>

          {formError && (
            <div
              role="alert"
              className="rounded-xl border border-[#E6A84A] bg-[#FDF1DC] px-3.5 py-2.5 text-xs font-medium text-[#5E4014] dark:border-[#7B5A23] dark:bg-[#332713] dark:text-[#F6D59B]"
            >
              {formError}
            </div>
          )}

          <Button type="submit" size="lg" fullWidth disabled={submitting}>
            <LogIn className="h-4 w-4" aria-hidden="true" />
            {submitting ? 'Verifying locally…' : 'Log In'}
          </Button>
        </form>
      </Card>

      <Card tone="sand" className="space-y-2 text-xs text-[#3E4E47] dark:text-[#D5DFDA]">
        <div className="flex items-center gap-2 font-semibold text-[#12372A] dark:text-[#FAF9F4]">
          <Lock className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" aria-hidden="true" />
          Local Offline Authentication Notice
        </div>
        <p className="leading-relaxed">
          Passwords are never stored as plain text — they are verified locally using salted{' '}
          <strong>PBKDF2-SHA256</strong> hashes in this browser’s IndexedDB. Because this prototype is
          100% offline with no cloud server, accounts exist only on the browser where you registered.
        </p>
      </Card>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
        <Link to="/register" className="w-full sm:w-auto">
          <Button variant="outline" fullWidth>
            <UserPlus className="h-4 w-4" aria-hidden="true" />
            Create a New Account
          </Button>
        </Link>
        <Button variant="ghost" onClick={() => void handleExplore()} className="w-full sm:w-auto">
          <Compass className="h-4 w-4" aria-hidden="true" />
          Explore without Account
        </Button>
      </div>

      <div className="flex items-center justify-center gap-1.5 text-xs text-[#4D6159] dark:text-[#98B2A6]">
        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Want anonymous personal tools? Choose Individual → Anonymous Access in Sign Up.</span>
      </div>
    </div>
  );
};
