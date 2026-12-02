import React, { useMemo, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Link } from 'react-router-dom';
import { ArrowLeft, BarChart3, Info, ShieldCheck } from 'lucide-react';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { StatusBadge } from '../../components/StatusBadge';
import { db } from '../../db/db';

const SMALL_COUNT_THRESHOLD = 5;

function formatSuppressedCount(count: number): { display: string; suppressed: boolean } {
  if (count < SMALL_COUNT_THRESHOLD) {
    return { display: 'Too few responses to display.', suppressed: true };
  }
  return { display: String(count), suppressed: false };
}

export const ObservatoryPage: React.FC = () => {
  const [simulateSmallSample, setSimulateSmallSample] = useState(false);

  const pledges = useLiveQuery(() => db.pledges.toArray(), []);
  const learnDone = useLiveQuery(() => db.learnProgress.toArray(), []);
  const metrics = useLiveQuery(() => db.metricsEvents.toArray(), []);
  const volunteerEvents = useLiveQuery(() => db.volunteerEvents.toArray(), []);

  const rows = useMemo(() => {
    const localPledges = pledges?.length ?? 0;
    const localLearn = learnDone?.length ?? 0;
    const localHelplineTaps = (metrics ?? []).filter((m) => m.eventType === 'helpline_opened').length;
    const localCampaignJoins = (metrics ?? []).filter((m) => m.eventType === 'campaign_joined').length;
    const localVolEvents = volunteerEvents?.length ?? 0;

    return [
      {
        label: 'Anonymous #NashaMuktYuva Pledges (Dehradun Cluster)',
        count: simulateSmallSample ? 3 : 164 + localPledges,
        source: 'DEMO BASELINE + LOCAL DEVICE',
      },
      {
        label: 'Learn Hub Educational Modules Completed',
        count: simulateSmallSample ? 4 : 89 + localLearn,
        source: 'DEMO BASELINE + LOCAL DEVICE',
      },
      {
        label: 'Campus Campaign Joins (All Uttarakhand Demo Circles)',
        count: simulateSmallSample ? 2 : 498 + localCampaignJoins,
        source: 'DEMO BASELINE + LOCAL DEVICE',
      },
      {
        label: 'Helpline Resource Opens (112 / 14446 / 14416)',
        count: localHelplineTaps,
        source: 'LOCAL DEVICE ONLY',
      },
      {
        label: 'Volunteer Awareness Events Logged Locally',
        count: localVolEvents,
        source: 'LOCAL DEVICE ONLY',
      },
    ];
  }, [pledges, learnDone, metrics, volunteerEvents, simulateSmallSample]);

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
            Community Prevention Observatory
          </h1>
          <p className="mt-1 text-sm text-[#4A5B53] dark:text-[#B9CBC2]">
            Aggregate, non-identifying campus and district prevention insights designed with strict privacy suppression.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <StatusBadge status="FUNCTIONAL MVP" />
          <Badge tone="amber">DEMO BASELINES + LOCAL</Badge>
        </div>
      </div>

      {/* Privacy Rule Banner */}
      <Card tone="teal" className="space-y-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#12372A] dark:text-[#ECF3EE]">
          <ShieldCheck className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" />
          Small-Count Suppression Active (k-Anonymity Threshold: n &lt; 5)
        </div>
        <p className="text-xs leading-relaxed text-[#26332E] dark:text-[#C5D8CE]">
          To prevent re-identification in small colleges or hill districts, any metric with fewer than 5 responses automatically displays{' '}
          <strong>“Too few responses to display.”</strong> Individual journals, self-check results, and recovery logs are never included in this observatory.
        </p>
        <label className="inline-flex items-center gap-2 pt-1 text-xs font-medium text-[#12372A] dark:text-[#ECF3EE] cursor-pointer">
          <input
            type="checkbox"
            checked={simulateSmallSample}
            onChange={(e) => setSimulateSmallSample(e.target.checked)}
            className="h-4 w-4 accent-[#1F5B45]"
          />
          Test small-sample suppression mode (force counts below 5 to verify guardrail)
        </label>
      </Card>

      <div className="space-y-3">
        {rows.map((row) => {
          const result = formatSuppressedCount(row.count);
          return (
            <Card key={row.label} className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 shrink-0 text-[#1F5B45] dark:text-[#8CC9E8]" />
                  <h2 className="text-sm font-semibold text-[#12372A] dark:text-[#ECF3EE]">
                    {row.label}
                  </h2>
                </div>
                <p className="mt-1 text-[11px] text-[#54665D] dark:text-[#9DB2A8]">{row.source}</p>
              </div>
              <div className="text-right">
                {result.suppressed ? (
                  <Badge tone="amber">{result.display}</Badge>
                ) : (
                  <span className="text-xl font-bold text-[#1F5B45] dark:text-[#8CC9E8]">
                    {result.display}
                  </span>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      <Card tone="sand" className="flex items-start gap-2.5 text-xs text-[#3E4E47] dark:text-[#B9CBC2]">
        <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#1F5B45] dark:text-[#8CC9E8]" />
        <span>
          There is no public Admin role in Sahyog. Educational institutions and health partners view only non-identifying aggregate prevention summaries through this Observatory.
        </span>
      </Card>
    </div>
  );
};
