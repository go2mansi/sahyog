import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { ArrowLeft, CheckCircle2, LifeBuoy, MapPin, Shield, Trash2 } from 'lucide-react';
import { db } from '../../db/db';
import { decodeLocalEnvelope, PROTOTYPE_STORAGE_NOTICE } from '../../lib/encryptionSim';
import { formatBandLabel } from '../../lib/scoring';
import { useApp } from '../../app/AppContext';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { EmptyState } from '../../components/EmptyState';
import { PrivacyNotice } from '../../components/PrivacyNotice';
import { HelplineButton } from '../../components/HelplineButton';

export const CheckResultPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { language, role, activeAccountId } = useApp();
  const [keptConfirmed, setKeptConfirmed] = useState(false);

  const record = useLiveQuery(
    async () => {
      if (!id || role !== 'patient') return null;
      const found = await db.selfChecks.get(id);
      if (!found) return null;
      if (found.accountId && found.accountId !== activeAccountId) return null;
      return found;
    },
    [id, role, activeAccountId]
  );

  if (record === undefined) {
    return (
      <Card>
        <p className="text-sm text-slate-600 dark:text-slate-300">Loading your private result…</p>
      </Card>
    );
  }

  if (!record) {
    return (
      <EmptyState
        title="Result not available for this session"
        description="This private self-check record either belongs to another local account, is restricted to Individual accounts, or has been deleted."
        action={
          <Link to="/check">
            <Button>Back to Self-Check</Button>
          </Link>
        }
      />
    );
  }

  const payload = decodeLocalEnvelope(record.encryptedEnvelope);
  if (!payload) {
    return (
      <EmptyState
        title="Could not read saved record"
        description="This local entry could not be decoded. You can safely delete it and take a fresh self-check."
        action={
          <Button
            onClick={async () => {
              await db.selfChecks.delete(record.id);
              navigate('/check');
            }}
          >
            Delete record
          </Button>
        }
      />
    );
  }

  const isElevated = payload.overallBand === 'moderate' || payload.overallBand === 'high';

  const handleDelete = async () => {
    await db.selfChecks.delete(record.id);
    navigate('/check');
  };

  return (
    <div className="space-y-5">
      <Link
        to="/check"
        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-teal-800 hover:underline dark:text-teal-300"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Self-Check
      </Link>

      <Card tone={payload.overallBand === 'low' ? 'teal' : 'sand'} className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
            {payload.tool === 'assist' ? 'WHO ASSIST Private Summary' : 'AUDIT Private Summary'}
          </span>
          <Badge
            tone={
              payload.overallBand === 'high'
                ? 'amber'
                : payload.overallBand === 'moderate'
                ? 'indigo'
                : 'teal'
            }
          >
            {formatBandLabel(payload.overallBand)}
          </Badge>
        </div>

        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Overall level: {formatBandLabel(payload.overallBand)}
        </h1>

        {payload.tool === 'audit' && payload.totalScore !== undefined && (
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200 tabular-nums">
            Total AUDIT score: {payload.totalScore} / 40
            <span className="text-xs font-normal text-slate-600 dark:text-slate-300 block mt-0.5">
              Reference bands: 0–7 Low concern · 8–15 Moderate concern · 16+ High concern
            </span>
          </p>
        )}

        <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
          {payload.overallBand === 'low' &&
            'Your responses suggest a low level of current concern. Staying informed, protecting sleep and routines, and checking in occasionally can help keep things steady.'}
          {payload.overallBand === 'moderate' &&
            'Your responses suggest a moderate level of concern. Speaking with a qualified counsellor, exploring gradual reduction strategies, or using daily recovery tracking can make a meaningful difference.'}
          {payload.overallBand === 'high' &&
            'Your responses suggest a high level of concern. You deserve warm, qualified, confidential support right away — please consider calling 14446 or 14416 or connecting with a local support centre.'}
        </p>
      </Card>

      {/* Injection use mandatory high-concern pathway */}
      {payload.injectionUse && (
        <Card tone="indigo" className="space-y-3">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Immediate professional support pathway (needle / injection safety)
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
            Because you selected “Yes” to needle or injection use, Sahyog always highlights a High-concern support pathway. Speaking promptly with a qualified medical professional can protect your health safely and confidentially, without judgment.
          </p>
          <div className="space-y-2.5">
            <HelplineButton
              number="14446"
              title="National De-addiction Helpline"
              subtitle="Confidential guidance to connect with medical care"
              tone="teal"
            />
            <HelplineButton
              number="14416"
              title="Tele-MANAS Support"
              subtitle="24/7 confidential counselling"
              tone="indigo"
            />
          </div>
        </Card>
      )}

      {/* Substance-by-substance breakdown for WHO ASSIST */}
      {payload.tool === 'assist' && payload.substanceScores && payload.substanceScores.length > 0 && (
        <Card className="space-y-3">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Substance-by-substance scores
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Alcohol bands: 0–10 Low, 11–26 Moderate, 27+ High · Other substances: 0–3 Low, 4–26 Moderate, 27+ High.
          </p>
          <ul className="divide-y divide-[#ece6db] dark:divide-[#26373e]">
            {payload.substanceScores.map((item) => (
              <li key={item.substanceId} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {item.substanceName}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    Score: {item.score}
                  </p>
                </div>
                <Badge
                  tone={
                    item.band === 'high'
                      ? 'amber'
                      : item.band === 'moderate'
                      ? 'indigo'
                      : 'teal'
                  }
                >
                  {formatBandLabel(item.band)}
                </Badge>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {/* Supportive next-step actions */}
      <Card className="space-y-3">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          Your next steps
        </h2>
        <div className="grid grid-cols-1 gap-2.5">
          {isElevated && (
            <>
              <Link to="/help">
                <Button fullWidth size="lg">
                  <LifeBuoy className="h-4 w-4" aria-hidden="true" />
                  Get help now (14446 / 14416)
                </Button>
              </Link>
              <Link to="/finder">
                <Button variant="calm" fullWidth size="lg">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  Find support near you
                </Button>
              </Link>
            </>
          )}

          {!isElevated && (
            <Link to="/tracker">
              <Button variant="calm" fullWidth size="lg">
                Explore compassionate recovery tracker
              </Button>
            </Link>
          )}

          <Button
            variant="outline"
            fullWidth
            onClick={() => setKeptConfirmed(true)}
          >
            <Shield className="h-4 w-4" aria-hidden="true" />
            Save privately on this device
          </Button>

          {keptConfirmed && (
            <p
              role="status"
              className="flex items-center gap-2 text-xs font-medium text-teal-800 dark:text-teal-300"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              Saved only in this browser’s local IndexedDB store. Nothing was sent over the internet.
            </p>
          )}

          <Button variant="ghost" fullWidth onClick={() => void handleDelete()}>
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            Delete this result
          </Button>
        </div>
      </Card>

      <PrivacyNotice language={language} extraNote={PROTOTYPE_STORAGE_NOTICE} />
    </div>
  );
};
