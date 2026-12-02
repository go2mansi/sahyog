import React from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, FileBadge, Printer, ShieldCheck } from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { StatusBadge } from '../../components/StatusBadge';
import { useApp } from '../../app/AppContext';
import { awardSahyogPoints } from '../../db/db';
import { getScopedRelapsePlan, getScopedSupportPlans } from '../../db/accountData';

const LANG_NAMES: Record<string, string> = {
  en: 'English',
  hi: 'हिन्दी (Hindi)',
  garhwali: 'गढ़वाली (Garhwali — review in progress)',
  kumaoni: 'कुमाऊँनी (Kumaoni — review in progress)',
};

export const OfflineHelpPassportPage: React.FC = () => {
  const { language, selectedDistrict, activeAccountId, role } = useApp();
  const plan = useLiveQuery(
    () => getScopedRelapsePlan(activeAccountId, role),
    [activeAccountId, role]
  );
  const savedCentres = useLiveQuery(
    () => getScopedSupportPlans(activeAccountId),
    [activeAccountId]
  );

  const buildPassportHtml = () => {
    const centresHtml =
      savedCentres && savedCentres.length > 0
        ? savedCentres
            .map(
              (c) =>
                `<li><strong>${escapeHtml(c.facilityName)}</strong> (${escapeHtml(
                  c.district
                )}) — Status: ${escapeHtml(c.status)}</li>`
            )
            .join('')
        : '<li>No sample centres saved yet — call 14446 for verified district referrals.</li>';

    return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Sahyog — Offline Help Passport</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; color: #12372A; background: #FAF9F4; max-width: 680px; margin: 24px auto; padding: 20px; line-height: 1.5; }
  .card { background: #fff; border: 1.5px solid #1F5B45; border-radius: 16px; padding: 20px; }
  .banner { background: #12372A; color: #FAF9F4; padding: 12px 16px; border-radius: 12px; font-weight: 700; margin: 14px 0; }
  .section { border-top: 1px solid #E2DDD0; padding-top: 12px; margin-top: 12px; }
  h1 { margin: 0; font-size: 22px; }
  h2 { margin: 0 0 6px; font-size: 14px; color: #1F5B45; text-transform: uppercase; letter-spacing: 0.04em; }
  ul { margin: 4px 0 0 18px; padding: 0; }
  .note { font-size: 11px; color: #4A5B53; margin-top: 16px; }
</style>
</head>
<body>
  <div class="card">
    <h1>Sahyog — Offline Help Passport</h1>
    <p style="margin:4px 0 0;font-size:13px;color:#4A5B53;">Together Towards a Healthier Tomorrow · साथ मिलकर, नशा-मुक्त जीवन की ओर।</p>
    <div class="banner">In an emergency, call 112. For support, call 14446 or 14416.</div>
    <div class="section">
      <h2>Preferences</h2>
      <p><strong>Uttarakhand District:</strong> ${escapeHtml(selectedDistrict)}</p>
      <p><strong>Preferred Language:</strong> ${escapeHtml(LANG_NAMES[language] || language)}</p>
    </div>
    <div class="section">
      <h2>Optional Trusted Contact</h2>
      <p>${escapeHtml(plan?.trustedContactName || 'Not added')} ${
      plan?.trustedContactPhone ? `(${escapeHtml(plan.trustedContactPhone)})` : ''
    }</p>
    </div>
    <div class="section">
      <h2>Saved Public Support Centres (Demo Reference)</h2>
      <ul>${centresHtml}</ul>
    </div>
    <p class="note"><strong>Privacy Guarantee:</strong> This Offline Help Passport contains ZERO screening answers, ZERO clinical scores, ZERO journal entries, and ZERO public QR codes exposing personal health data.</p>
  </div>
</body>
</html>`;
  };

  const handleDownload = async () => {
    const html = buildPassportHtml();
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sahyog-offline-help-passport-${selectedDistrict.toLowerCase().replace(/\s+/g, '-')}.html`;
    a.click();
    URL.revokeObjectURL(url);
    await awardSahyogPoints('support_plan', 'Downloaded Offline Help Passport', 15);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-5">
      <Link
        to="/uttarakhand"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F5B45] hover:underline dark:text-[#8CC9E8]"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Uttarakhand Connect
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-[#12372A] dark:text-[#ECF3EE]">
            Offline Help Passport
          </h1>
          <p className="mt-1 text-sm text-[#4A5B53] dark:text-[#B9CBC2]">
            A simple, portable offline reference card for hill travel, low-network areas, or family support — without exposing sensitive health data.
          </p>
        </div>
        <StatusBadge status="FUNCTIONAL MVP" />
      </div>

      <Card tone="pine" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FileBadge className="h-5 w-5 text-[#E6A84A]" />
            <span className="text-sm font-bold text-[#FAF9F4]">Sahyog Offline Help Passport</span>
          </div>
          <Badge tone="teal">Zero Clinical Scores</Badge>
        </div>

        <div className="rounded-xl bg-[#FAF9F4] p-4 text-[#12372A] space-y-3">
          <div className="rounded-lg bg-[#D9EBDD] px-3 py-2 text-xs font-bold text-[#12372A]">
            In an emergency, call 112. For support, call 14446 or 14416.
          </div>

          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div>
              <span className="text-[#4A5B53] block">Uttarakhand District</span>
              <strong>{selectedDistrict}</strong>
            </div>
            <div>
              <span className="text-[#4A5B53] block">Preferred Language</span>
              <strong>{LANG_NAMES[language] || language}</strong>
            </div>
            <div>
              <span className="text-[#4A5B53] block">Optional Trusted Contact</span>
              <strong>
                {plan?.trustedContactName
                  ? `${plan.trustedContactName}${plan.trustedContactPhone ? ` (${plan.trustedContactPhone})` : ''}`
                  : 'Not set (edit in Personal Support Plan)'}
              </strong>
            </div>
            <div>
              <span className="text-[#4A5B53] block">Saved Public Support Centres</span>
              <strong>{savedCentres?.length ?? 0} saved</strong>
            </div>
          </div>

          {savedCentres && savedCentres.length > 0 && (
            <div className="border-t border-[#E2DDD0] pt-2 text-xs">
              <p className="font-semibold mb-1">Saved Centres (DEMO DATA):</p>
              <ul className="list-disc pl-5 space-y-0.5 text-[#3E4E47]">
                {savedCentres.map((c) => (
                  <li key={c.facilityId}>
                    {c.facilityName} — {c.district}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Button variant="saffron" onClick={() => void handleDownload()}>
            <Download className="h-4 w-4" /> Download Offline HTML Passport
          </Button>
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="h-4 w-4" /> Print Card
          </Button>
        </div>
      </Card>

      <Card tone="teal" className="flex items-start gap-2.5 text-xs text-[#12372A] dark:text-[#D5E9F3]">
        <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5 text-[#1F5B45] dark:text-[#8CC9E8]" />
        <span>
          <strong>Privacy-by-Design Guarantee:</strong> Sahyog intentionally omits screening answers, clinical scores, journal notes, and public QR codes from the Offline Help Passport so that losing a printed card can never expose private health information.
        </span>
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
