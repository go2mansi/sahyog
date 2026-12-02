import React from 'react';
import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { BookOpen, CheckCircle2, ChevronRight } from 'lucide-react';
import { LEARN_TOPICS } from '../../data/learnTopics';
import { getScopedLearnProgress } from '../../db/accountData';
import { Card } from '../../components/Card';
import { SectionHeader } from '../../components/SectionHeader';
import { DemoDataBadge } from '../../components/DemoDataBadge';
import { PrivacyNotice } from '../../components/PrivacyNotice';
import { useApp } from '../../app/AppContext';

export const LearnHubPage: React.FC = () => {
  const { language, activeAccountId } = useApp();
  const progressList =
    useLiveQuery(() => getScopedLearnProgress(activeAccountId), [activeAccountId]) ?? [];
  const completedSlugs = new Set(
    progressList.map((p) =>
      p.topicSlug.includes('::') ? p.topicSlug.split('::').slice(1).join('::') : p.topicSlug
    )
  );

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Learn Hub"
        subtitle="Calm, plain-language guides that work offline. Explore facts, signs to seek support, and short myth-vs-fact quizzes."
        action={<DemoDataBadge label="Offline guides" />}
      />

      <div className="grid grid-cols-1 gap-3">
        {LEARN_TOPICS.map((topic, index) => {
          const isCompleted = completedSlugs.has(topic.slug);
          return (
            <Link
              key={topic.slug}
              to={`/learn/${topic.slug}`}
              className="group block rounded-2xl border border-[#e4ded3] bg-white p-4 transition-colors hover:border-teal-500 dark:border-[#293b42] dark:bg-[#162226] dark:hover:border-teal-500"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>0{index + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span>{topic.readingTime}</span>
                    {isCompleted && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-teal-800 dark:text-teal-300 font-medium">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Quiz completed
                        </span>
                      </>
                    )}
                  </div>
                  <h2 className="mt-1 text-base font-semibold text-slate-900 dark:text-slate-100">
                    {language === 'hi' ? topic.hindiTitle : topic.title}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {topic.summary}
                  </p>
                </div>
                <ChevronRight
                  className="h-5 w-5 shrink-0 mt-1 text-slate-400 group-hover:text-teal-700 dark:group-hover:text-teal-300"
                  aria-hidden="true"
                />
              </div>
            </Link>
          );
        })}
      </div>

      <Card tone="sand" className="flex items-start gap-3 text-xs text-slate-700 dark:text-slate-300">
        <BookOpen className="h-4 w-4 shrink-0 mt-0.5 text-teal-800 dark:text-teal-300" aria-hidden="true" />
        <p className="leading-relaxed">
          Educational content is illustrative and must be reviewed by qualified professionals before deployment. Last reviewed: DEMO DATA.
        </p>
      </Card>

      <PrivacyNotice language={language} />
    </div>
  );
};
