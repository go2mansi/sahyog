import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, EyeOff, Flag, Heart, Info, ShieldCheck } from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { StatusBadge } from '../../components/StatusBadge';
import { Badge } from '../../components/Badge';
import { GRATITUDE_WALL_SAMPLES } from '../../data/innovationData';

export const GratitudeWallPage: React.FC = () => {
  const [hiddenIds, setHiddenIds] = useState<string[]>([]);
  const [reportedIds, setReportedIds] = useState<string[]>([]);

  const visibleItems = GRATITUDE_WALL_SAMPLES.filter((item) => !hiddenIds.includes(item.id));

  const handleHide = (id: string) => {
    setHiddenIds((prev) => [...prev, id]);
  };

  const handleReport = (id: string) => {
    setReportedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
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
            Gratitude Wall
          </h1>
          <p className="mt-1 text-sm text-[#4A5B53] dark:text-[#B9CBC2]">
            Warm, non-identifying notes of hope, appreciation, and community encouragement.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <StatusBadge status="SIMULATED DEMONSTRATION" />
          <Badge tone="amber">DEMO CONTENT — PRE-MODERATED SAMPLE</Badge>
        </div>
      </div>

      <Card tone="glacier" className="space-y-2">
        <div className="flex items-start gap-2.5 text-sm text-[#12372A] dark:text-[#D5E9F3]">
          <ShieldCheck className="h-5 w-5 mt-0.5 shrink-0 text-[#1F5B45] dark:text-[#8CC9E8]" />
          <div>
            <p className="font-semibold">Why live unmoderated posting is not active in this offline prototype</p>
            <p className="mt-1 text-xs leading-relaxed">
              Every message below is a pre-moderated sample containing zero personal identifiers, zero substance instructions, and zero accusations. Live community submissions are{' '}
              <strong>FUTURE SCOPE</strong> and will only be enabled once trained human moderation, crisis escalation, and abuse-reporting pipelines are operational.
            </p>
          </div>
        </div>
      </Card>

      <div className="space-y-3">
        {visibleItems.map((item) => {
          const isReported = reportedIds.includes(item.id);
          return (
            <Card key={item.id} className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="teal">{item.category}</Badge>
                  <Badge tone="amber">DEMO SAMPLE</Badge>
                </div>
                <Heart className="h-4 w-4 text-[#E6A84A] shrink-0" aria-hidden="true" />
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-[#12372A] dark:text-[#ECF3EE]">
                “{item.message}”
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[#ECE7DA] dark:border-[#243E35]">
                <span className="text-xs text-[#54665D] dark:text-[#9DB2A8]">{item.context}</span>
                <div className="flex flex-wrap items-center gap-2">
                  <Button variant="ghost" onClick={() => handleHide(item.id)} className="text-xs px-3 py-1.5 min-h-[36px]">
                    <EyeOff className="h-3.5 w-3.5" /> Hide
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleReport(item.id)}
                    disabled={isReported}
                    className="text-xs px-3 py-1.5 min-h-[36px]"
                  >
                    <Flag className="h-3.5 w-3.5" />
                    {isReported ? 'Flagged (Demo logged)' : 'Report concern (Demo)'}
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}

        {visibleItems.length === 0 && (
          <Card tone="sand" className="text-center space-y-2">
            <p className="text-sm text-[#3E4E47] dark:text-[#B9CBC2]">
              You hid all sample gratitude messages in this view.
            </p>
            <Button variant="secondary" onClick={() => setHiddenIds([])}>
              Restore Sample Messages
            </Button>
          </Card>
        )}
      </div>

      <Card tone="sand" className="flex items-start gap-2.5 text-xs text-[#3E4E47] dark:text-[#B9CBC2]">
        <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#1F5B45] dark:text-[#8CC9E8]" />
        <span>
          If you want to express personal feelings privately today, try your{' '}
          <Link to="/journal" className="font-semibold underline text-[#1F5B45] dark:text-[#8CC9E8]">
            Private Reflection Journal
          </Link>{' '}
          (stored locally with optional Web Crypto encryption).
        </span>
      </Card>
    </div>
  );
};
