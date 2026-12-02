import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { Compass, HeartHandshake, Sparkles } from 'lucide-react';
import {
  DEMO_OPPORTUNITIES,
  FAMILY_SUPPORT_CARDS,
  RECOVERY_CAPITAL_QUESTIONS,
  ROADMAP_MILESTONES,
} from '../../data/jeevanSetuData';
import { db } from '../../db/db';
import { canAccessIndividualPrivateData, getScopedJeevanSetu } from '../../db/accountData';
import type { MilestoneStatus } from '../../db/types';
import { useApp } from '../../app/AppContext';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { SectionHeader } from '../../components/SectionHeader';
import { DemoDataBadge } from '../../components/DemoDataBadge';
import { PrivacyNotice } from '../../components/PrivacyNotice';

const DEFAULT_MILESTONES: Record<string, MilestoneStatus> = {
  support_network: 'upcoming',
  continue_education: 'upcoming',
  employability_skills: 'upcoming',
  community_reconnect: 'upcoming',
};

export const JeevanSetuPage: React.FC = () => {
  const { language, role, activeAccountId } = useApp();
  const canAccess = canAccessIndividualPrivateData(role, activeAccountId);
  const state = useLiveQuery(
    () => getScopedJeevanSetu(activeAccountId, role),
    [activeAccountId, role]
  );

  const capitalAnswers = state?.capitalAnswers ?? {};
  const milestones = state?.milestones ?? DEFAULT_MILESTONES;

  const handleCapitalAnswer = async (
    questionId: string,
    value: 'strong' | 'building' | 'need_support'
  ) => {
    if (!canAccess) return;
    const nextAnswers = { ...capitalAnswers, [questionId]: value };
    await db.jeevanSetu.put({
      id: `js_${activeAccountId}`,
      accountId: activeAccountId,
      ownerRole: role,
      capitalAnswers: nextAnswers,
      milestones,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleMilestoneStatus = async (milestoneId: string, status: MilestoneStatus) => {
    if (!canAccess) return;
    const nextMilestones = { ...milestones, [milestoneId]: status };
    await db.jeevanSetu.put({
      id: `js_${activeAccountId}`,
      accountId: activeAccountId,
      ownerRole: role,
      capitalAnswers,
      milestones: nextMilestones,
      updatedAt: new Date().toISOString(),
    });
  };

  const summary = useMemo(() => {
    const strengths = RECOVERY_CAPITAL_QUESTIONS.filter(
      (q) => capitalAnswers[q.id] === 'strong'
    );
    const nextSteps = RECOVERY_CAPITAL_QUESTIONS.filter(
      (q) => capitalAnswers[q.id] === 'building' || capitalAnswers[q.id] === 'need_support'
    );
    return {
      answeredCount: Object.keys(capitalAnswers).length,
      strengths,
      nextSteps,
    };
  }, [capitalAnswers]);

  if (!canAccess) {
    return (
      <div className="space-y-4">
        <Card tone="sand" className="space-y-3">
          <h1 className="text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            {role !== 'patient'
              ? 'JeevanSetu personal roadmap is private to Individual accounts'
              : 'Sign in or start anonymously to save your Fresh Start Milestones'}
          </h1>
          <p className="text-sm text-[#3E4E47] dark:text-[#B9CBC2]">
            {role !== 'patient'
              ? 'Volunteer and Organisation roles cannot access an individual’s personal recovery capital answers or milestones.'
              : 'Create a free local Individual profile (or continue anonymously) to track your personal milestones.'}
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

  return (
    <div className="space-y-6">
      <SectionHeader
        title="JeevanSetu — Beyond Recovery"
        subtitle="Recovery capital, education, employability, and community reconnection — focused on your strengths and next steps, never a risk score."
      />

      {/* 6-question Recovery Capital Check */}
      <section aria-labelledby="capital-check-heading" className="space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-teal-800 dark:text-teal-300" aria-hidden="true" />
          <h2 id="capital-check-heading" className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Recovery Capital Check (6 areas)
          </h2>
        </div>

        <div className="space-y-3">
          {RECOVERY_CAPITAL_QUESTIONS.map((q, idx) => {
            const picked = capitalAnswers[q.id];
            return (
              <Card key={q.id} className="space-y-3">
                <div>
                  <p className="text-xs font-medium text-teal-800 dark:text-teal-300">
                    {idx + 1}. {q.area}
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                    {q.prompt}
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { key: 'strong', label: 'Feels steady' },
                      { key: 'building', label: 'Building' },
                      { key: 'need_support', label: 'Want support' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      aria-pressed={picked === opt.key}
                      onClick={() => void handleCapitalAnswer(q.id, opt.key)}
                      className={`min-h-[44px] rounded-xl border px-2 py-2 text-xs font-medium transition-colors cursor-pointer ${
                        picked === opt.key
                          ? 'border-teal-700 bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950'
                          : 'border-[#e4ded3] bg-[#faf8f4] text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Support strengths and possible next steps (never an addiction-risk score) */}
        {summary.answeredCount > 0 && (
          <Card tone="teal" className="space-y-3">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
              Your support strengths and possible next steps
            </h3>

            {summary.strengths.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-teal-950 dark:text-teal-200">
                  Support strengths you can lean on:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-xs text-slate-800 dark:text-slate-200">
                  {summary.strengths.map((s) => (
                    <li key={s.id}>
                      <strong>{s.area}:</strong> {s.strengthText}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {summary.nextSteps.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-teal-950 dark:text-teal-200">
                  Possible gentle next steps:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-xs text-slate-800 dark:text-slate-200">
                  {summary.nextSteps.map((s) => (
                    <li key={s.id}>
                      <strong>{s.area}:</strong> {s.nextStepText}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Card>
        )}
      </section>

      {/* Fresh Start Roadmap (4 milestones) */}
      <section aria-labelledby="roadmap-heading" className="space-y-3">
        <div className="flex items-center gap-2">
          <Compass className="h-5 w-5 text-indigo-700 dark:text-indigo-300" aria-hidden="true" />
          <h2 id="roadmap-heading" className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Fresh Start Roadmap
          </h2>
        </div>

        <div className="space-y-3">
          {ROADMAP_MILESTONES.map((m) => {
            const status = milestones[m.id] ?? 'upcoming';
            return (
              <Card key={m.id} className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Milestone {m.number}</p>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      {m.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {m.description}
                    </p>
                  </div>
                  <Badge
                    tone={
                      status === 'completed'
                        ? 'teal'
                        : status === 'in_progress'
                        ? 'indigo'
                        : 'neutral'
                    }
                  >
                    {status === 'completed'
                      ? 'Completed'
                      : status === 'in_progress'
                      ? 'In progress'
                      : 'Upcoming'}
                  </Badge>
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { key: 'completed', label: 'Completed' },
                      { key: 'in_progress', label: 'In progress' },
                      { key: 'upcoming', label: 'Upcoming' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      aria-pressed={status === opt.key}
                      onClick={() => void handleMilestoneStatus(m.id, opt.key)}
                      className={`min-h-[40px] rounded-lg border px-2 py-1.5 text-xs font-medium cursor-pointer ${
                        status === opt.key
                          ? 'border-indigo-700 bg-indigo-700 text-white dark:bg-indigo-500 dark:text-slate-950'
                          : 'border-[#e4ded3] bg-[#faf8f4] text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 6 Sample Opportunities (DEMO DATA) */}
      <section aria-labelledby="opportunities-heading" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="opportunities-heading" className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Reintegration &amp; Growth Opportunities
          </h2>
          <DemoDataBadge label="DEMO DATA" />
        </div>

        <div className="space-y-3">
          {DEMO_OPPORTUNITIES.map((opp) => (
            <Card key={opp.id} className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-medium text-teal-800 dark:text-teal-300">{opp.category}</span>
                <span>{opp.district}</span>
              </div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {opp.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {opp.summary}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{opp.format}</p>
              <p className="text-[11px] font-medium text-[#5b4b32] dark:text-[#e6d5b8] bg-[#f4efe5] dark:bg-[#2a251d] rounded-lg px-2.5 py-1.5">
                {opp.notice}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* Family Support 3-card section */}
      <section aria-labelledby="family-support-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <HeartHandshake className="h-5 w-5 text-teal-800 dark:text-teal-300" aria-hidden="true" />
            <h2 id="family-support-heading" className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Family support
            </h2>
          </div>
          <Link to="/family">
            <Button variant="outline">Open Family Corner</Button>
          </Link>
        </div>

        <div className="space-y-3">
          {FAMILY_SUPPORT_CARDS.map((card) => (
            <Card key={card.title} tone="sand" className="space-y-1.5">
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {card.title}
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {card.summary}
              </p>
              <p className="text-xs text-teal-900 dark:text-teal-300 pt-1">
                Gentle practice: {card.tip}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <PrivacyNotice language={language} />
    </div>
  );
};
