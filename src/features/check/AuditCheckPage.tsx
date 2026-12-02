import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { AUDIT_QUESTIONS } from '../../data/selfCheckData';
import { db, recordLocalMetric } from '../../db/db';
import type { SelfCheckPayload } from '../../db/types';
import { encodeLocalEnvelope, PROTOTYPE_STORAGE_NOTICE } from '../../lib/encryptionSim';
import { getAuditBand } from '../../lib/scoring';
import { useApp } from '../../app/AppContext';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { SectionHeader } from '../../components/SectionHeader';
import { PrivacyNotice } from '../../components/PrivacyNotice';

export const AuditCheckPage: React.FC = () => {
  const { language, activeAccountId, role } = useApp();
  const navigate = useNavigate();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    void recordLocalMetric('self_check_started', 'audit');
  }, []);

  const answeredCount = Object.keys(answers).length;
  const allComplete = answeredCount === AUDIT_QUESTIONS.length;

  const handleSubmit = async () => {
    if (!allComplete) return;
    setSubmitting(true);
    try {
      const totalScore = Object.values(answers).reduce((a, b) => a + b, 0);
      const overallBand = getAuditBand(totalScore);
      const id = `audit-${Date.now()}`;
      const createdAt = new Date().toISOString();

      const payload: SelfCheckPayload = {
        tool: 'audit',
        createdAt,
        overallBand,
        totalScore,
        answers,
      };

      await db.selfChecks.put({
        id,
        accountId: activeAccountId,
        ownerRole: role,
        tool: 'audit',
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
        title="AUDIT Alcohol Self-Check"
        subtitle={`10 private questions (${answeredCount}/${AUDIT_QUESTIONS.length} answered). Standard bands: 0–7 Low, 8–15 Moderate, 16+ High concern.`}
      />

      <PrivacyNotice language={language} extraNote={PROTOTYPE_STORAGE_NOTICE} />

      <div className="space-y-3.5">
        {AUDIT_QUESTIONS.map((q) => {
          const picked = answers[q.id];
          return (
            <Card key={q.id} className="space-y-3">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                {q.number}. {q.prompt}
              </p>
              <div className="grid grid-cols-1 gap-2">
                {q.options.map((opt) => {
                  const active = picked === opt.score;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.score }))}
                      className={`min-h-[44px] rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                        active
                          ? 'border-indigo-700 bg-indigo-700 text-white font-medium dark:border-indigo-400 dark:bg-indigo-500 dark:text-slate-950'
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
      </div>

      <Button
        fullWidth
        size="lg"
        variant="indigo"
        disabled={!allComplete || submitting}
        onClick={() => void handleSubmit()}
      >
        {allComplete
          ? submitting
            ? 'Calculating privately…'
            : 'See private AUDIT guidance'
          : `Answer all 10 questions (${answeredCount}/10)`}
      </Button>
    </div>
  );
};
