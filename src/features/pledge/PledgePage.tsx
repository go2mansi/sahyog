import React, { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Link } from 'react-router-dom';
import { ArrowLeft, Award, CheckCircle2, Download, ShieldCheck } from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { StatusBadge } from '../../components/StatusBadge';
import { UTTARAKHAND_DISTRICTS } from '../../data/facilities';
import { useApp } from '../../app/AppContext';
import { awardSahyogPoints, db, recordLocalMetric } from '../../db/db';
import { getScopedPledges } from '../../db/accountData';

const COMMITMENTS = [
  'I choose a healthy, substance-free campus life and support friends with compassion.',
  'I will listen without stigma and share helplines (14446 / 14416) whenever someone needs care.',
  'I pledge to encourage sports, creative activities, and informed choices in my community.',
];

export const PledgePage: React.FC = () => {
  const { selectedDistrict, activeAccountId, role } = useApp();
  const pledges = useLiveQuery(
    () => getScopedPledges(activeAccountId),
    [activeAccountId]
  );

  const [campusLabel, setCampusLabel] = useState('VMSBUTU / Uttarakhand Student Community');
  const [district, setDistrict] = useState(selectedDistrict || 'Dehradun');
  const [commitment, setCommitment] = useState(COMMITMENTS[0]);
  const [createdId, setCreatedId] = useState('');

  const handleTakePledge = async (e: React.FormEvent) => {
    e.preventDefault();
    const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase();
    const anonymousId = `SHY-${district.slice(0, 3).toUpperCase()}-${randomPart}`;
    await db.pledges.add({
      accountId: activeAccountId || 'guest_explore',
      ownerRole: role,
      anonymousId,
      campusLabel: campusLabel.trim() || 'Uttarakhand Community',
      district,
      commitment,
      createdAt: new Date().toISOString(),
    });
    await recordLocalMetric('pledge', district);
    await awardSahyogPoints('campaign', 'Completed #NashaMuktYuva Digital Pledge', 25);
    setCreatedId(anonymousId);
  };

  const handleDownloadCertificate = (pledge: {
    anonymousId: string;
    campusLabel: string;
    district?: string;
    commitment: string;
    createdAt: string;
  }) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
  <rect width="800" height="500" rx="24" fill="#FAF9F4" stroke="#1F5B45" stroke-width="8"/>
  <rect x="20" y="20" width="760" height="460" rx="18" fill="none" stroke="#E6A84A" stroke-width="2.5"/>
  <text x="400" y="88" text-anchor="middle" font-family="system-ui,sans-serif" font-size="16" font-weight="700" fill="#1F5B45">#NASHAMUKTYUVA · SAHYOG DIGITAL PLEDGE</text>
  <text x="400" y="138" text-anchor="middle" font-family="system-ui,sans-serif" font-size="34" font-weight="800" fill="#12372A">Certificate of Positive Commitment</text>
  <text x="400" y="182" text-anchor="middle" font-family="system-ui,sans-serif" font-size="16" fill="#4A5B53">Anonymous Pledge ID: ${pledge.anonymousId}</text>
  <text x="400" y="226" text-anchor="middle" font-family="system-ui,sans-serif" font-size="18" font-weight="600" fill="#12372A">${pledge.campusLabel} (${pledge.district || 'Uttarakhand'})</text>
  <text x="400" y="286" text-anchor="middle" font-family="system-ui,sans-serif" font-size="15" fill="#26332E">“${pledge.commitment.slice(0, 78)}”</text>
  <text x="400" y="370" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" fill="#1F5B45">Together Towards a Healthier Tomorrow · साथ मिलकर, नशा-मुक्त जीवन की ओर।</text>
  <text x="400" y="425" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12" fill="#54665D">Issued locally offline on ${new Date(pledge.createdAt).toLocaleDateString()} · Privacy-first, zero personal name required</text>
</svg>`;
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sahyog-pledge-${pledge.anonymousId}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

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
            Nasha Mukt Digital Pledge
          </h1>
          <p className="mt-1 text-sm text-[#4A5B53] dark:text-[#B9CBC2]">
            Take an anonymous #NashaMuktYuva pledge offline — no real name, phone number, or email required.
          </p>
        </div>
        <StatusBadge status="FUNCTIONAL MVP" />
      </div>

      <Card tone="teal" className="flex items-start gap-2.5 text-xs text-[#12372A] dark:text-[#D5E9F3]">
        <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5 text-[#1F5B45] dark:text-[#8CC9E8]" />
        <span>
          Your pledge receives a random anonymous ID and saves locally in IndexedDB. It awards +25 Sahyog Points toward your <strong>Community Helper</strong> badge.
        </span>
      </Card>

      <Card>
        <form onSubmit={handleTakePledge} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">
                Campus / Community label (optional, no personal name)
              </span>
              <input
                type="text"
                value={campusLabel}
                onChange={(e) => setCampusLabel(e.target.value)}
                className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
              />
            </label>

            <label className="block text-sm">
              <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">Uttarakhand District</span>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
              >
                {UTTARAKHAND_DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <fieldset className="space-y-2">
            <legend className="text-sm font-medium text-[#26332E] dark:text-[#ECF3EE]">
              Choose your commitment
            </legend>
            {COMMITMENTS.map((item) => (
              <label
                key={item}
                className={`flex items-start gap-2.5 rounded-xl border p-3 text-sm cursor-pointer ${
                  commitment === item
                    ? 'border-[#1F5B45] bg-[#D9EBDD]/60 dark:bg-[#193B2F]'
                    : 'border-[#E2DDD0] dark:border-[#27443A]'
                }`}
              >
                <input
                  type="radio"
                  name="commitment"
                  checked={commitment === item}
                  onChange={() => setCommitment(item)}
                  className="mt-1 accent-[#1F5B45]"
                />
                <span className="text-[#12372A] dark:text-[#ECF3EE]">{item}</span>
              </label>
            ))}
          </fieldset>

          {createdId && (
            <div className="flex items-center gap-2 rounded-xl bg-[#D9EBDD] px-3 py-2.5 text-sm text-[#12372A] dark:bg-[#193A2E] dark:text-[#D9EBDD]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>
                Pledge saved! Anonymous ID: <strong>{createdId}</strong> (+25 Sahyog Points awarded).
              </span>
            </div>
          )}

          <Button type="submit" variant="primary" size="lg">
            <Award className="h-5 w-5" /> Take Anonymous #NashaMuktYuva Pledge
          </Button>
        </form>
      </Card>

      {pledges && pledges.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            Your Saved Local Pledge Certificates ({pledges.length})
          </h2>
          {pledges.map((p) => (
            <Card key={p.id} tone="sand" className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge tone="teal">{p.anonymousId}</Badge>
                  <Badge tone="indigo">{p.district || 'Uttarakhand'}</Badge>
                </div>
                <span className="text-xs text-[#54665D] dark:text-[#9DB2A8]">
                  {new Date(p.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="text-sm font-semibold text-[#12372A] dark:text-[#ECF3EE]">{p.campusLabel}</p>
              <p className="text-xs text-[#3E4E47] dark:text-[#C5D8CE]">“{p.commitment}”</p>
              <Button variant="outline" onClick={() => handleDownloadCertificate(p)} className="text-xs min-h-[38px]">
                <Download className="h-3.5 w-3.5" /> Download Offline Certificate (SVG)
              </Button>
            </Card>
          ))}
        </section>
      )}
    </div>
  );
};
