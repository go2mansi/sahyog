import React from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Lock, ShieldCheck, UserCog } from 'lucide-react';
import { useApp } from '../../app/AppContext';
import { getDashboardPathForRole } from '../../lib/authService';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

export const RegisterSuccessPage: React.FC = () => {
  const { activeAccount, displayName, selectedDistrict } = useApp();
  const navigate = useNavigate();

  if (!activeAccount) {
    return <Navigate to="/welcome" replace />;
  }

  const dashboardPath = getDashboardPathForRole(activeAccount.role);
  const roleLabel =
    activeAccount.role === 'patient'
      ? activeAccount.isAnonymous
        ? 'Individual (Anonymous Local Access)'
        : 'Individual'
      : activeAccount.role === 'volunteer'
      ? `Volunteer / Supporter · ${activeAccount.volunteerProfile?.volunteerCategory ?? ''}`
      : 'Organisation (DEMO / UNVERIFIED)';

  return (
    <div className="mx-auto max-w-xl space-y-5 py-4">
      <Card tone="teal" className="text-center space-y-3 py-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1F5B45] text-[#FAF9F4]">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-[#12372A] dark:text-[#FAF9F4]">
            Welcome to Sahyog, {displayName}
          </h1>
          <p className="text-sm text-[#26332E] dark:text-[#D5E3DC]">
            Your local profile has been saved in this browser and your personalised workspace is ready.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-2 pt-1">
          <Badge tone="teal">{roleLabel}</Badge>
          <Badge tone="sand">{selectedDistrict}</Badge>
          {activeAccount.role === 'organisation' && <Badge tone="amber">DEMO / UNVERIFIED</Badge>}
        </div>
      </Card>

      <Card className="space-y-3 text-xs text-[#3E4E47] dark:text-[#C5D8CE]">
        <div className="flex items-start gap-2.5">
          <Lock className="h-4 w-4 shrink-0 mt-0.5 text-[#1F5B45] dark:text-[#8CC9E8]" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Isolated Local Data:</strong> Every activity, report, and journal entry you create
            is tied strictly to your account ID on this device. No other role or user on this browser
            can view your private records.
          </p>
        </div>
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5 text-[#1F5B45] dark:text-[#8CC9E8]" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Full Control:</strong> This prototype stores data locally and does not synchronise
            across devices. You can edit or permanently delete your profile anytime from Profile &amp;
            Account Settings.
          </p>
        </div>
      </Card>

      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          size="lg"
          fullWidth
          onClick={() => navigate(dashboardPath, { replace: true })}
        >
          Open My Personalised Dashboard <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
        <Link to="/profile" className="w-full sm:w-auto">
          <Button variant="outline" size="lg" fullWidth>
            <UserCog className="h-4 w-4" aria-hidden="true" />
            Review Profile
          </Button>
        </Link>
      </div>
    </div>
  );
};
