import React, { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  History,
  ShieldCheck,
  ShieldOff,
  Stethoscope,
} from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { StatusBadge } from '../../components/StatusBadge';
import { useApp } from '../../app/AppContext';
import { db } from '../../db/db';
import { getScopedRecoveryGoals } from '../../db/accountData';

export const DoctorCollaborationPage: React.FC = () => {
  const {
    activeAccountId,
    role,
    counsellorConsentActive,
    counsellorConsentExpiresAt,
    revokeCounsellorConsent,
    renewCounsellorConsent,
  } = useApp();

  const [shareMoodSummary, setShareMoodSummary] = useState(true);
  const [shareCareGoals, setShareCareGoals] = useState(true);
  const [shareAppointments, setShareAppointments] = useState(false);

  const accessLogs = useLiveQuery(
    async () => {
      if (!activeAccountId) return [];
      const rows = await db.accessLogs.where('accountId').equals(activeAccountId).toArray();
      return rows.sort((a, b) => b.accessedAt.localeCompare(a.accessedAt)).slice(0, 10);
    },
    [activeAccountId]
  );
  const goals = useLiveQuery(
    () => getScopedRecoveryGoals(activeAccountId, role),
    [activeAccountId, role]
  );

  return (
    <div className="space-y-5">
      <Link
        to="/care"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F5B45] hover:underline dark:text-[#8CC9E8]"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Care & Community
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-[#12372A] dark:text-[#ECF3EE]">
            Doctor & Counsellor Collaboration Demo
          </h1>
          <p className="mt-1 text-sm text-[#4A5B53] dark:text-[#B9CBC2]">
            Demonstrates consent-based selective sharing where the patient decides every field shared and can withdraw access in one tap.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <StatusBadge status="SIMULATED DEMONSTRATION" />
          <Badge tone="amber">NO REAL PROFESSIONAL NETWORK CONNECTED</Badge>
        </div>
      </div>

      <Card tone="glacier" className="space-y-2 text-xs text-[#12372A] dark:text-[#D5E9F3]">
        <div className="flex items-center gap-2 font-semibold text-sm">
          <Stethoscope className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" />
          DEMONSTRATION — NO REAL PROFESSIONAL NETWORK CONNECTED
        </div>
        <p>
          In this offline prototype, nothing leaves your browser. This workflow models how a patient could selectively share a brief high-level summary with a verified doctor or counsellor under DPDP Act consent principles — while private journal entries remain strictly locked and unshared.
        </p>
      </Card>

      {/* Consent Status Card */}
      <Card tone={counsellorConsentActive ? 'teal' : 'sand'} className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {counsellorConsentActive ? (
              <ShieldCheck className="h-5 w-5 text-[#1F5B45] dark:text-[#8CC9E8]" />
            ) : (
              <ShieldOff className="h-5 w-5 text-[#9B6B1E] dark:text-[#E6A84A]" />
            )}
            <h2 className="text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
              Simulated Sharing Consent: {counsellorConsentActive ? 'Active (Time-limited)' : 'Withdrawn'}
            </h2>
          </div>
          <Badge tone={counsellorConsentActive ? 'teal' : 'amber'}>
            {counsellorConsentActive ? 'Active' : 'Revoked'}
          </Badge>
        </div>

        <p className="text-xs text-[#26332E] dark:text-[#C5D8CE]">
          {counsellorConsentActive
            ? `Demo Partner: Doon Valley Support Clinic — Demo Counsellor · Auto-expires: ${new Date(
                counsellorConsentExpiresAt
              ).toLocaleDateString()}`
            : 'Access has been withdrawn immediately. No simulated summary is visible to the demo counsellor.'}
        </p>

        <div className="flex flex-wrap gap-2">
          {counsellorConsentActive ? (
            <Button variant="outline" onClick={() => void revokeCounsellorConsent()}>
              <ShieldOff className="h-4 w-4" /> Withdraw Consent Immediately
            </Button>
          ) : (
            <Button variant="primary" onClick={() => void renewCounsellorConsent()}>
              <ShieldCheck className="h-4 w-4" /> Grant 7-Day Demo Consent
            </Button>
          )}
        </div>
      </Card>

      {/* Selective Sharing Toggles */}
      <Card className="space-y-3">
        <h2 className="text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
          Selective User-Approved Summary Controls
        </h2>
        <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2]">
          Choose which summary categories would appear in a shared appointment brief. Private Reflection Journal entries are <strong>never</strong> shareable.
        </p>

        <div className="space-y-2">
          {[
            {
              label: 'High-level weekly wellbeing & trigger pattern summary',
              checked: shareMoodSummary,
              toggle: () => setShareMoodSummary((v) => !v),
            },
            {
              label: 'Agreed personal care goals',
              checked: shareCareGoals,
              toggle: () => setShareCareGoals((v) => !v),
            },
            {
              label: 'Upcoming outpatient appointment dates',
              checked: shareAppointments,
              toggle: () => setShareAppointments((v) => !v),
            },
          ].map((item) => (
            <label
              key={item.label}
              className="flex items-center justify-between gap-3 rounded-xl border border-[#E2DDD0] p-3 text-sm cursor-pointer dark:border-[#27443A]"
            >
              <span className="text-[#12372A] dark:text-[#ECF3EE]">{item.label}</span>
              <input
                type="checkbox"
                checked={item.checked}
                onChange={item.toggle}
                className="h-5 w-5 accent-[#1F5B45]"
              />
            </label>
          ))}
        </div>

        {counsellorConsentActive && (
          <div className="rounded-xl bg-[#FAF9F4] border border-[#E2DDD0] p-3.5 space-y-2 dark:bg-[#0D1A15] dark:border-[#27443A]">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#1F5B45] dark:text-[#8CC9E8]">
              Preview of Shared Brief (Demo Only)
            </p>
            {shareMoodSummary && (
              <p className="text-xs text-[#26332E] dark:text-[#D5E3DC]">
                • <strong>Weekly Pattern:</strong> Higher stress reported around late evenings; breathing pauses and walks rated helpful.
              </p>
            )}
            {shareCareGoals && (
              <p className="text-xs text-[#26332E] dark:text-[#D5E3DC]">
                • <strong>Agreed Care Goals:</strong>{' '}
                {goals && goals.length > 0
                  ? goals.slice(0, 2).map((g) => g.title).join('; ')
                  : 'Maintain consistent sleep and evening walk routine'}
              </p>
            )}
            {shareAppointments && (
              <p className="text-xs text-[#26332E] dark:text-[#D5E3DC] flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                <span>Next check-in scheduled in local Care Calendar.</span>
              </p>
            )}
            {!shareMoodSummary && !shareCareGoals && !shareAppointments && (
              <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2]">
                No items selected. Nothing would be displayed.
              </p>
            )}
            <p className="text-[11px] text-[#54665D] dark:text-[#9DB2A8] flex items-center gap-1 pt-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#1F5B45]" />
              Private Reflection Journal & raw screening answers excluded automatically.
            </p>
          </div>
        )}
      </Card>

      {/* Access History Log */}
      <Card className="space-y-3">
        <div className="flex items-center gap-2 text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
          <History className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" />
          Local Access & Consent History Log
        </div>
        {!accessLogs || accessLogs.length === 0 ? (
          <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2]">No access log entries yet.</p>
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
                <div className="text-right">
                  <Badge tone={log.consentStatus === 'Active' ? 'teal' : 'amber'}>
                    {log.consentStatus}
                  </Badge>
                  <p className="mt-0.5 text-[11px] text-[#54665D] dark:text-[#9DB2A8]">
                    {new Date(log.accessedAt).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};
