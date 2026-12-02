import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, HelpCircle } from 'lucide-react';
import { LEARN_TOPICS } from '../../data/learnTopics';
import { awardSahyogPoints, db, recordLocalMetric } from '../../db/db';
import { useApp } from '../../app/AppContext';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { DemoDataBadge } from '../../components/DemoDataBadge';
import { OfflineAudioPlayer } from '../../components/OfflineAudioPlayer';
import { PrivacyNotice } from '../../components/PrivacyNotice';
import { EmptyState } from '../../components/EmptyState';

export const TopicDetailPage: React.FC = () => {
  const { topic: slug } = useParams();
  const { language, activeAccountId, role } = useApp();
  const topic = LEARN_TOPICS.find((t) => t.slug === slug);

  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [quizSaved, setQuizSaved] = useState(false);

  if (!topic) {
    return (
      <EmptyState
        title="Topic not found"
        description="This learning guide could not be found. Return to the Learn Hub to browse all six topics."
        action={
          <Link to="/learn">
            <Button>Back to Learn Hub</Button>
          </Link>
        }
      />
    );
  }

  const handleSelectQuizAnswer = async (questionId: string, chosenFact: boolean) => {
    const next = { ...answers, [questionId]: chosenFact };
    setAnswers(next);

    if (Object.keys(next).length === topic.quiz.length && !quizSaved) {
      const score = topic.quiz.reduce(
        (acc, q) => acc + (next[q.id] === q.isFact ? 1 : 0),
        0
      );
      const pct = Math.round((score / Math.max(1, topic.quiz.length)) * 100);
      if (activeAccountId) {
        await db.learnProgress.put({
          topicSlug: `${activeAccountId}::${topic.slug}`,
          accountId: activeAccountId,
          ownerRole: role,
          completedAt: new Date().toISOString(),
          quizScore: pct,
        });
        await recordLocalMetric('learn_completed', topic.slug);
        await awardSahyogPoints('learn', `Completed Learn topic: ${topic.title}`, 20);
      }
      setQuizSaved(true);
    }
  };

  const answeredCount = Object.keys(answers).length;
  const correctCount = topic.quiz.reduce(
    (acc, q) => acc + (answers[q.id] !== undefined && answers[q.id] === q.isFact ? 1 : 0),
    0
  );

  return (
    <article className="space-y-5">
      <div className="flex items-center justify-between gap-2">
        <Link
          to="/learn"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-teal-800 hover:underline dark:text-teal-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Learn Hub
        </Link>
        <DemoDataBadge label={topic.lastReviewed} />
      </div>

      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          {language === 'hi' ? topic.hindiTitle : topic.title}
        </h1>
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {topic.overview}
        </p>
      </header>

      <OfflineAudioPlayer
        title={`Audio summary: ${topic.title}`}
        durationLabel={topic.audioDurationLabel}
        transcript={topic.audioSummaryScript}
      />

      <Card className="space-y-3">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          Know the risks
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {topic.knowTheRisks.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Card>

      <Card className="space-y-3">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          Signs to seek support
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {topic.signsToSeekSupport.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Card>

      <Card tone="teal" className="space-y-3">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          Safe next steps
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
          {topic.safeNextSteps.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="pt-2 flex flex-wrap gap-2">
          <Link to="/check">
            <Button variant="primary">Try private self-check</Button>
          </Link>
          <Link to="/help">
            <Button variant="outline">Talk to 14446 / 14416</Button>
          </Link>
        </div>
      </Card>

      {/* 3-question Myth vs Fact quiz */}
      <section aria-label="Myth versus fact quiz" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-indigo-700 dark:text-indigo-300" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Myth vs. Fact check (3 questions)
            </h2>
          </div>
          {answeredCount === topic.quiz.length && (
            <span className="text-xs font-semibold text-teal-800 dark:text-teal-300 tabular-nums">
              {correctCount}/{topic.quiz.length} matched
            </span>
          )}
        </div>

        {topic.quiz.map((q, idx) => {
          const userAnswer = answers[q.id];
          const answered = userAnswer !== undefined;
          const isCorrect = answered && userAnswer === q.isFact;

          return (
            <Card key={q.id} className="space-y-3">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                {idx + 1}. {q.statement}
              </p>

              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant={userAnswer === false ? 'primary' : 'outline'}
                  onClick={() => void handleSelectQuizAnswer(q.id, false)}
                  aria-pressed={userAnswer === false}
                >
                  Myth
                </Button>
                <Button
                  variant={userAnswer === true ? 'primary' : 'outline'}
                  onClick={() => void handleSelectQuizAnswer(q.id, true)}
                  aria-pressed={userAnswer === true}
                >
                  Fact
                </Button>
              </div>

              {answered && (
                <div
                  className={`rounded-xl p-3 text-xs leading-relaxed ${
                    isCorrect
                      ? 'bg-teal-50 text-teal-950 border border-teal-200 dark:bg-teal-950/50 dark:text-teal-100 dark:border-teal-800'
                      : 'bg-[#f4efe5] text-slate-800 border border-[#dfd7c8] dark:bg-slate-800/70 dark:text-slate-200 dark:border-slate-700'
                  }`}
                >
                  <p className="font-semibold mb-1">
                    {isCorrect ? 'Good catch.' : 'Helpful to know:'}
                  </p>
                  <p>{q.explanation}</p>
                </div>
              )}
            </Card>
          );
        })}

        {quizSaved && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-3.5 py-2.5 text-xs font-medium text-teal-900 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-200"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            Module progress saved privately on this device.
          </div>
        )}
      </section>

      <Card tone="sand" className="text-xs text-slate-700 dark:text-slate-300 space-y-1">
        <p className="font-medium">{topic.lastReviewed}</p>
        <p>{topic.sourceAttribution}</p>
      </Card>

      <PrivacyNotice language={language} />
    </article>
  );
};
