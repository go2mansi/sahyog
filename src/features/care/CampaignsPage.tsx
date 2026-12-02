import React, { useMemo, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Flag, Info, Trophy, Users } from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { StatusBadge } from '../../components/StatusBadge';
import { DEMO_CAMPAIGNS } from '../../data/innovationData';
import { awardSahyogPoints, recordLocalMetric } from '../../db/db';
import { getScopedMetricEvents, getScopedPledges } from '../../db/accountData';
import { useApp } from '../../app/AppContext';

export const CampaignsPage: React.FC = () => {
  const { activeAccountId } = useApp();
  const joinedEvents = useLiveQuery(
    async () => {
      const rows = await getScopedMetricEvents(activeAccountId);
      return rows.filter((m) => m.eventType === 'campaign_joined');
    },
    [activeAccountId]
  );
  const pledges = useLiveQuery(() => getScopedPledges(activeAccountId), [activeAccountId]);
  const [notice, setNotice] = useState('');

  const joinedIds = useMemo(
    () => new Set((joinedEvents ?? []).map((e) => e.detail)),
    [joinedEvents]
  );

  const handleJoin = async (campaignId: string, title: string) => {
    if (joinedIds.has(campaignId)) return;
    await recordLocalMetric('campaign_joined', campaignId);
    await awardSahyogPoints('campaign', `Joined campaign: ${title}`, 25);
    setNotice(`You joined “${title}”! +25 Sahyog Points awarded toward your Community Helper badge.`);
  };

  // Safe Aggregate Campus Campaign Leaderboard — strictly aggregate campus participation counts
  const leaderboard = useMemo(() => {
    const localPledgeCount = pledges?.length ?? 0;
    const rows = DEMO_CAMPAIGNS.map((c, idx) => ({
      id: c.id,
      campus: c.campus,
      district: c.district,
      participants: c.participantsCount + (joinedIds.has(c.id) ? 1 : 0) + (idx === 0 ? localPledgeCount : 0),
    }));
    return rows.sort((a, b) => b.participants - a.participants);
  }, [joinedIds, pledges]);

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
            #NashaMuktYuva Campus Campaigns
          </h1>
          <p className="mt-1 text-sm text-[#4A5B53] dark:text-[#B9CBC2]">
            Join positive Uttarakhand campus awareness drives and celebrate aggregate community participation.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <StatusBadge status="FUNCTIONAL MVP" />
          <Badge tone="amber">DEMO CAMPAIGN BASELINES</Badge>
        </div>
      </div>

      {notice && (
        <div className="flex items-center gap-2 rounded-2xl bg-[#D9EBDD] px-4 py-3 text-sm font-medium text-[#12372A] dark:bg-[#193A2E] dark:text-[#D9EBDD]">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {/* Safe Aggregate Campus Leaderboard */}
      <Card tone="teal" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            <Trophy className="h-5 w-5 text-[#E6A84A]" />
            Safe Aggregate Campus Participation Board
          </div>
          <Badge tone="amber">DEMO DATA · AGGREGATE ONLY</Badge>
        </div>
        <p className="text-xs text-[#26332E] dark:text-[#C5D8CE]">
          Celebrates collective campus campaign participation only. Sahyog <strong>never</strong> displays individual recovery rankings, abstinence streaks, or personal health scores.
        </p>

        <div className="space-y-2">
          {leaderboard.map((row, i) => (
            <div
              key={row.id}
              className="flex items-center justify-between gap-3 rounded-xl bg-white/90 px-3.5 py-2.5 dark:bg-[#13241E]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#D9EBDD] text-xs font-bold text-[#12372A] dark:bg-[#1F4A3B] dark:text-[#ECF3EE]">
                  #{i + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#12372A] truncate dark:text-[#ECF3EE]">
                    {row.campus}
                  </p>
                  <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2]">{row.district}</p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="text-sm font-bold text-[#1F5B45] dark:text-[#8CC9E8]">
                  {row.participants}
                </span>
                <span className="block text-[10px] text-[#54665D] dark:text-[#9DB2A8]">participants</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Active Campaigns */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
          Uttarakhand Student & Community Drives
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {DEMO_CAMPAIGNS.map((camp) => {
            const joined = joinedIds.has(camp.id);
            return (
              <Card key={camp.id} className="flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge tone="teal">{camp.district}</Badge>
                    <Badge tone="amber">DEMO DATA</Badge>
                    <span className="text-xs text-[#54665D] dark:text-[#9DB2A8]">{camp.dateLabel}</span>
                  </div>
                  <h3 className="text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
                    {camp.title}
                  </h3>
                  <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2]">{camp.description}</p>
                  <p className="text-xs font-medium text-[#1F5B45] dark:text-[#8CC9E8] flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5" />
                    {camp.participantsCount + (joined ? 1 : 0)} total participants · {camp.campus}
                  </p>
                </div>

                <Button
                  variant={joined ? 'calm' : 'primary'}
                  disabled={joined}
                  onClick={() => void handleJoin(camp.id, camp.title)}
                >
                  <Flag className="h-4 w-4" />
                  {joined ? 'Joined Locally (+25 pts earned)' : 'Join Campaign (+25 Sahyog Pts)'}
                </Button>
              </Card>
            );
          })}
        </div>
      </section>

      <Card tone="sand" className="flex items-start gap-2.5 text-xs text-[#3E4E47] dark:text-[#B9CBC2]">
        <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#1F5B45] dark:text-[#8CC9E8]" />
        <span>
          Want to take a personal pledge too? Visit the{' '}
          <Link to="/pledge" className="font-semibold underline text-[#1F5B45] dark:text-[#8CC9E8]">
            Nasha Mukt Digital Pledge
          </Link>{' '}
          or organise a campus drive in the{' '}
          <Link to="/volunteer" className="font-semibold underline text-[#1F5B45] dark:text-[#8CC9E8]">
            Nasha Mukt Mitra Volunteer Hub
          </Link>
          .
        </span>
      </Card>
    </div>
  );
};
