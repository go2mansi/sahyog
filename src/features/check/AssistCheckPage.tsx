import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { ASSIST_QUESTIONS, ASSIST_SUBSTANCES } from '../../data/selfCheckData';
import { db, recordLocalMetric } from '../../db/db';
import type { SelfCheckPayload, SubstanceScore } from '../../db/types';
import { encodeLocalEnvelope, PROTOTYPE_STORAGE_NOTICE } from '../../lib/encryptionSim';
import { getAssistBand, getOverallAssistBand } from '../../lib/scoring';
import { useApp } from '../../app/AppContext';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { SectionHeader } from '../../components/SectionHeader';
import { PrivacyNotice } from '../../components/PrivacyNotice';

export const AssistCheckPage: React.FC = () => {
  const { language, activeAccountId, role } = useApp();
  const navigate = useNavigate();

  const [step, setStep] = useState<'select' | 'questions' | 'injection'>('select');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeSubIndex, setActiveSubIndex] = useState(0);
  const [scoresBySub, setScoresBySub] = useState<Record<string, Record<string, number>>>({});
  const [injectionUse, setInjectionUse] = useState<boolean | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    void recordLocalMetric('self_check_started', 'assist');
  }, []);

  const toggleSubstance = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeSubId = selectedIds[activeSubIndex];
  const activeSub = ASSIST_SUBSTANCES.find((s) => s.id === activeSubId);

  const setAnswer = (substanceId: string, qKey: string, score: number) => {
    setScoresBySub((prev) => ({
      ...prev,
      [substanceId]: {
        ...(prev[substanceId] ?? {}),
        [qKey]: score,
      },
    }));
  };

  const currentSubComplete = activeSubId
    ? ASSIST_QUESTIONS.every((q) => scoresBySub[activeSubId]?.[q.key] !== undefined)
    : true;

  const handleFinish = async () => {
    if (injectionUse === null) return;
    setSubmitting(true);
    try {
      const substanceScores: SubstanceScore[] = selectedIds.map((subId) => {
        const subMeta = ASSIST_SUBSTANCES.find((s) => s.id === subId)!;
        const answers = scoresBySub[subId] ?? {};
        const score = Object.values(answers).reduce((a, b) => a + b, 0);
        return {
          substanceId: subId,
          substanceName: subMeta.name,
          score,
          band: getAssistBand(subId, score),
        };
      });

      const overallBand = getOverallAssistBand(substanceScores, injectionUse);
      const id = `assist-${Date.now()}`;
      const createdAt = new Date().toISOString();

      const payload: SelfCheckPayload = {
        tool: 'assist',
        createdAt,
        overallBand,
        substanceScores,
        injectionUse,
        answers: scoresBySub,
      };

      await db.selfChecks.put({
        id,
        accountId: activeAccountId,
        ownerRole: role,
        tool: 'assist',
        createdAt,
        overallBand,
        encryptedEnvelope: encodeLocalEnvelope(payload),
        storageNotice: PROTOTYPE_STORAGE_NOTICE,
      });

      navigate(`/check/result/${id}`, { state: { freshlyCompleted: true } });
    } finally {
      setSubmitting(false);
    }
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

      <SectionHeader
        title="WHO ASSIST Self-Check"
        subtitle="Simplified, clearly-labelled educational screening using WHO ASSIST risk bands. Everything stays on your device."
      />

      <PrivacyNotice language={language} extraNote={PROTOTYPE_STORAGE_NOTICE} />

      {step === 'select' && (
        <Card className="space-y-4">
          <div>
            <p className="text-xs font-medium text-teal-800 dark:text-teal-300">Step 1 of 3</p>
            <h2 className="mt-1 text-base font-semibold text-slate-900 dark:text-slate-100">
              In your life, which of these substances have you ever used (non-medically)?
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Select all that apply, or continue without selecting any if none apply.
            </p>
          </div>

          <div className="space-y-2">
            {ASSIST_SUBSTANCES.map((sub) => {
              const checked = selectedIds.includes(sub.id);
              return (
                <button
                  key={sub.id}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => toggleSubstance(sub.id)}
                  className={`flex w-full min-h-[54px] items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                    checked
                      ? 'border-teal-600 bg-teal-50/70 dark:border-teal-400 dark:bg-teal-950/40'
                      : 'border-[#e4ded3] bg-[#faf8f4] hover:bg-[#f2ede2] dark:border-slate-700 dark:bg-slate-900/50'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {sub.name}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">{sub.examples}</div>
                  </div>
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${
                      checked
                        ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                        : 'border-slate-400 dark:border-slate-500'
                    }`}
                    aria-hidden="true"
                  >
                    {checked && <Check className="h-4 w-4" />}
                  </span>
                </button>
              );
            })}
          </div>

          <Button
            fullWidth
            size="lg"
            onClick={() => {
              if (selectedIds.length === 0) {
                setStep('injection');
              } else {
                setActiveSubIndex(0);
                setStep('questions');
              }
            }}
          >
            {selectedIds.length === 0
              ? 'None selected — continue to final question'
              : `Continue (${selectedIds.length} selected)`}
          </Button>
        </Card>
      )}

      {step === 'questions' && activeSub && (
        <div className="space-y-4">
          <Card tone="teal" className="space-y-1">
            <p className="text-xs font-medium text-teal-900 dark:text-teal-200">
              Step 2 of 3 · Substance {activeSubIndex + 1} of {selectedIds.length}
            </p>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
              {activeSub.name}
            </h2>
            <p className="text-xs text-slate-700 dark:text-slate-300">{activeSub.examples}</p>
          </Card>

          {ASSIST_QUESTIONS.map((q, idx) => {
            const selectedScore = scoresBySub[activeSub.id]?.[q.key];
            return (
              <Card key={q.key} className="space-y-3">
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                  {idx + 1}. {q.prompt}
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {q.options.map((opt) => {
                    const isPicked = selectedScore === opt.score;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        aria-pressed={isPicked}
                        onClick={() => setAnswer(activeSub.id, q.key, opt.score)}
                        className={`min-h-[44px] rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                          isPicked
                            ? 'border-teal-700 bg-teal-700 text-white font-medium dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                            : 'border-[#e4ded3] bg-[#faf8f4] text-slate-800 hover:bg-[#f1ece1] dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-200'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </Card>
            );
          })}

          <div className="flex gap-2.5">
            <Button
              variant="outline"
              onClick={() => {
                if (activeSubIndex > 0) setActiveSubIndex((i) => i - 1);
                else setStep('select');
              }}
            >
              Previous
            </Button>
            <Button
              fullWidth
              disabled={!currentSubComplete}
              onClick={() => {
                if (activeSubIndex < selectedIds.length - 1) {
                  setActiveSubIndex((i) => i + 1);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                  setStep('injection');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
            >
              {activeSubIndex < selectedIds.length - 1
                ? 'Next substance'
                : 'Continue to final safety question'}
            </Button>
          </div>
        </div>
      )}

      {step === 'injection' && (
        <Card className="space-y-4">
          <div>
            <p className="text-xs font-medium text-teal-800 dark:text-teal-300">Step 3 of 3</p>
            <h2 className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">
              Have you ever used a needle or injection?
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              This question helps connect you with immediate, respectful medical care if injection use has ever been part of your experience.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button
              variant={injectionUse === false ? 'primary' : 'outline'}
              size="lg"
              aria-pressed={injectionUse === false}
              onClick={() => setInjectionUse(false)}
            >
              No
            </Button>
            <Button
              variant={injectionUse === true ? 'indigo' : 'outline'}
              size="lg"
              aria-pressed={injectionUse === true}
              onClick={() => setInjectionUse(true)}
            >
              Yes
            </Button>
          </div>

          <div className="flex gap-2.5 pt-2">
            <Button
              variant="outline"
              onClick={() =>
                selectedIds.length > 0 ? setStep('questions') : setStep('select')
              }
            >
              Back
            </Button>
            <Button
              fullWidth
              size="lg"
              disabled={injectionUse === null || submitting}
              onClick={() => void handleFinish()}
            >
              {submitting ? 'Calculating privately…' : 'View private result'}
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
};
