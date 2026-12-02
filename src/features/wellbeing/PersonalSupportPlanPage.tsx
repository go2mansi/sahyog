import React, { useEffect, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Download, HeartHandshake, Lock, Save } from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { StatusBadge } from '../../components/StatusBadge';
import { useApp } from '../../app/AppContext';
import { awardSahyogPoints, db } from '../../db/db';
import { canAccessIndividualPrivateData, getScopedRelapsePlan } from '../../db/accountData';

export const PersonalSupportPlanPage: React.FC = () => {
  const { role, activeAccountId } = useApp();
  const canAccess = canAccessIndividualPrivateData(role, activeAccountId);
  const plan = useLiveQuery(
    () => getScopedRelapsePlan(activeAccountId, role),
    [activeAccountId, role]
  );

  const [trustedContactName, setTrustedContactName] = useState('');
  const [trustedContactPhone, setTrustedContactPhone] = useState('');
  const [preferredHelpline, setPreferredHelpline] = useState('14446 (National De-addiction Helpline)');
  const [warningSignsText, setWarningSignsText] = useState('');
  const [copingStepsText, setCopingStepsText] = useState('');
  const [safePlacesText, setSafePlacesText] = useState('');
  const [personalGoalsNote, setPersonalGoalsNote] = useState('');
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    if (plan) {
      setTrustedContactName(plan.trustedContactName || '');
      setTrustedContactPhone(plan.trustedContactPhone || '');
      setPreferredHelpline(plan.preferredHelpline || '14446 (National De-addiction Helpline)');
      setWarningSignsText((plan.warningSigns || []).join('\n'));
      setCopingStepsText((plan.copingSteps || []).join('\n'));
      setSafePlacesText((plan.safePlaces || []).join('\n'));
      setPersonalGoalsNote(plan.personalGoalsNote || '');
    }
  }, [plan]);

  if (!canAccess) {
    return (
      <div className="space-y-4">
        <Link to="/wellbeing" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F5B45] dark:text-[#8CC9E8]">
          <ArrowLeft className="h-4 w-4" /> Back to My Wellbeing
        </Link>
        <Card tone="sand" className="space-y-3">
          <div className="flex items-center gap-2 font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            <Lock className="h-4 w-4" />
            {role !== 'patient'
              ? 'Personal Support Plan is private to Individual accounts'
              : 'Sign in or start anonymously to save your Personal Support Plan'}
          </div>
          <p className="text-sm text-[#3E4E47] dark:text-[#B9CBC2]">
            {role !== 'patient'
              ? 'Volunteer and Organisation accounts cannot view or edit an Individual’s personal support plan.'
              : 'Create a free local Individual profile (or continue anonymously) to save your trusted contacts and calming steps.'}
          </p>
          {role === 'patient' && (
            <div className="flex flex-wrap gap-2">
              <Link to="/register?role=patient">
                <Button variant="primary">Create Individual / Anonymous Profile</Button>
              </Link>
              <Link to="/login">
                <Button variant="outline">Login</Button>
              </Link>
            </div>
          )}
        </Card>
      </div>
    );
  }

  const splitLines = (value: string) =>
    value
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await db.relapsePlan.put({
      id: `plan_${activeAccountId}`,
      accountId: activeAccountId,
      ownerRole: role,
      trustedContactName: trustedContactName.trim(),
      trustedContactPhone: trustedContactPhone.trim(),
      preferredHelpline,
      warningSigns: splitLines(warningSignsText),
      copingSteps: splitLines(copingStepsText),
      safePlaces: splitLines(safePlacesText),
      personalGoalsNote: personalGoalsNote.trim(),
      updatedAt: new Date().toISOString(),
    });
    await awardSahyogPoints('support_plan', 'Updated Personal Support Plan', 20);
    setSavedMsg('Personal Support Plan saved locally in this browser. +20 Sahyog Points awarded!');
  };

  const handleDownloadOfflineCard = () => {
    const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Sahyog — Personal Support Card (Offline)</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; color: #12372A; background: #FAF9F4; max-width: 680px; margin: 24px auto; padding: 20px; line-height: 1.5; }
  .box { background: #fff; border: 1px solid #D5CEBF; border-radius: 14px; padding: 16px; margin-bottom: 14px; }
  h1 { margin: 0 0 6px; font-size: 22px; }
  h2 { margin: 0 0 8px; font-size: 15px; color: #1F5B45; }
  .banner { background: #D9EBDD; padding: 12px 14px; border-radius: 12px; font-weight: 600; margin-bottom: 16px; }
  ul { margin: 4px 0 0 18px; padding: 0; }
  .foot { font-size: 12px; color: #4A5B53; margin-top: 16px; }
</style>
</head>
<body>
  <h1>Sahyog — Personal Support Card</h1>
  <p style="margin-top:0;font-size:13px;">Private offline copy. Contains NO clinical scores or screening answers.</p>
  <div class="banner">In an emergency, call 112. For support, call 14446 or 14416.</div>
  <div class="box">
    <h2>Trusted Contact & Preferred Helpline</h2>
    <p><strong>Trusted Person:</strong> ${escapeHtml(trustedContactName || 'Not set')} (${escapeHtml(trustedContactPhone || '—')})</p>
    <p><strong>Preferred Helpline:</strong> ${escapeHtml(preferredHelpline)}</p>
  </div>
  <div class="box">
    <h2>Early Signals That I Need Support</h2>
    <ul>${splitLines(warningSignsText).map((s) => `<li>${escapeHtml(s)}</li>`).join('') || '<li>Not added yet</li>'}</ul>
  </div>
  <div class="box">
    <h2>Calming Steps That Help Me</h2>
    <ul>${splitLines(copingStepsText).map((s) => `<li>${escapeHtml(s)}</li>`).join('') || '<li>Slow breathing and calling a trusted person</li>'}</ul>
  </div>
  <div class="box">
    <h2>Safe Spaces & Personal Goals</h2>
    <ul>${splitLines(safePlacesText).map((s) => `<li>${escapeHtml(s)}</li>`).join('') || '<li>Not added yet</li>'}</ul>
    ${personalGoalsNote ? `<p><strong>Personal Goals:</strong> ${escapeHtml(personalGoalsNote)}</p>` : ''}
  </div>
  <p class="foot">Generated offline by Sahyog — Together Towards a Healthier Tomorrow.</p>
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sahyog-personal-support-card.html';
    a.click();
    URL.revokeObjectURL(url);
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
            Personal Support Plan
          </h1>
          <p className="mt-1 text-sm text-[#4A5B53] dark:text-[#B9CBC2]">
            Keep your trusted contacts, calming steps, preferred helpline, and personal goals ready offline.
          </p>
        </div>
        <StatusBadge status="FUNCTIONAL MVP" />
      </div>

      <Card tone="glacier" className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-2.5 text-xs text-[#12372A] dark:text-[#D5E9F3]">
          <HeartHandshake className="h-4 w-4 mt-0.5 shrink-0" />
          <span>
            Stored locally in this browser. Your downloadable Offline Support Card never includes any screening scores or diagnostic claims.
          </span>
        </div>
        <Button variant="outline" onClick={handleDownloadOfflineCard}>
          <Download className="h-4 w-4" /> Export Offline Card
        </Button>
      </Card>

      <Card>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">Trusted contact name</span>
              <input
                type="text"
                value={trustedContactName}
                onChange={(e) => setTrustedContactName(e.target.value)}
                placeholder="e.g., Elder sister / close friend"
                className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
              />
            </label>
            <label className="block text-sm">
              <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">Trusted contact phone</span>
              <input
                type="tel"
                value={trustedContactPhone}
                onChange={(e) => setTrustedContactPhone(e.target.value)}
                placeholder="Optional phone number"
                className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
              />
            </label>
          </div>

          <label className="block text-sm">
            <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">Preferred public helpline</span>
            <select
              value={preferredHelpline}
              onChange={(e) => setPreferredHelpline(e.target.value)}
              className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
            >
              <option value="14446 (National De-addiction Helpline)">14446 — National De-addiction Helpline</option>
              <option value="14416 (Tele-MANAS Mental Health Support)">14416 — Tele-MANAS Mental Health Support</option>
              <option value="112 (Emergency Medical & Crisis Response)">112 — Emergency Response</option>
            </select>
          </label>

          <label className="block text-sm">
            <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">
              Early signs that stress is building (one per line)
            </span>
            <textarea
              rows={3}
              value={warningSignsText}
              onChange={(e) => setWarningSignsText(e.target.value)}
              placeholder="Skipping sleep&#10;Feeling isolated in the evening"
              className="mt-1.5 w-full rounded-xl border border-[#D5CEBF] bg-white p-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
            />
          </label>

          <label className="block text-sm">
            <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">
              Calming steps that help me (one per line)
            </span>
            <textarea
              rows={3}
              value={copingStepsText}
              onChange={(e) => setCopingStepsText(e.target.value)}
              placeholder="Open CalmNow 4-4-6 breathing&#10;Walk outside for 10 minutes&#10;Call my trusted contact or 14416"
              className="mt-1.5 w-full rounded-xl border border-[#D5CEBF] bg-white p-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
            />
          </label>

          <label className="block text-sm">
            <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">
              Safe places or healthy routines (one per line)
            </span>
            <textarea
              rows={2}
              value={safePlacesText}
              onChange={(e) => setSafePlacesText(e.target.value)}
              placeholder="College library quiet floor&#10;Evening badminton court"
              className="mt-1.5 w-full rounded-xl border border-[#D5CEBF] bg-white p-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
            />
          </label>

          <label className="block text-sm">
            <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">Personal goals reminder</span>
            <input
              type="text"
              value={personalGoalsNote}
              onChange={(e) => setPersonalGoalsNote(e.target.value)}
              placeholder="e.g., Stay steady through semester exams and feel rested"
              className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
            />
          </label>

          {savedMsg && (
            <div className="flex items-center gap-2 rounded-xl bg-[#D9EBDD] px-3 py-2 text-sm text-[#12372A] dark:bg-[#193A2E] dark:text-[#D9EBDD]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{savedMsg}</span>
            </div>
          )}

          <div className="flex flex-wrap gap-2.5">
            <Button type="submit" variant="primary">
              <Save className="h-4 w-4" /> Save Personal Support Plan
            </Button>
            <Link to="/passport">
              <Button variant="secondary">Open Offline Help Passport</Button>
            </Link>
          </div>
        </form>
      </Card>
    </div>
  );
};

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
