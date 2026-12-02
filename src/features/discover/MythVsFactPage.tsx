import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react';
import { MYTH_CHALLENGE_BANK, type MythChallengeItem } from '../../data/innovationData';
import { awardSahyogPoints } from '../../db/db';
import { useApp } from '../../app/AppContext';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { StatusBadge } from '../../components/StatusBadge';
import { SectionHeader } from '../../components/SectionHeader';

export const MythVsFactPage: React.FC = () => {
  const { language } = useApp();
  const [difficulty, setDifficulty] = useState<'All' | MythChallengeItem['difficulty']>('All');
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [awardedIds, setAwardedIds] = useState<Record<string, boolean>>({});

  const filtered = useMemo(
    () =>
      difficulty === 'All'
        ? MYTH_CHALLENGE_BANK
        : MYTH_CHALLENGE_BANK.filter((item) => item.difficulty === difficulty),
    [difficulty]
  );

  const handleAnswer = async (item: MythChallengeItem, chosenFact: boolean) => {
    setAnswers((prev) => ({ ...prev, [item.id]: chosenFact }));
    if (!awardedIds[item.id]) {
      setAwardedIds((prev) => ({ ...prev, [item.id]: true }));
      await awardSahyogPoints('myth_fact', `Myth vs Fact: ${item.category}`, 15);
    }
  };

  const matchedCount = filtered.filter(
    (q) => answers[q.id] !== undefined && answers[q.id] === q.isFact
  ).length;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-2">
        <Link
          to="/discover"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#1F5B45] hover:underline dark:text-[#8CC9E8]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Discover
        </Link>
        <StatusBadge status="FUNCTIONAL MVP" />
      </div>

      <SectionHeader
        title="Myth vs Fact Challenge"
        subtitle="Check common misconceptions with clear explanations for why the answer is right, why the alternative is misleading, and trusted educational references."
      />

      {/* Difficulty selector */}
      <div
        role="group"
        aria-label="Filter by difficulty"
        className="flex flex-wrap gap-2"
      >
        {(['All', 'Foundations', 'Intermediate', 'Community Ally'] as const).map((level) => (
          <button
            key={level}
            type="button"
            aria-pressed={difficulty === level}
            onClick={() => setDifficulty(level)}
            className={`min-h-[40px] rounded-xl border px-3 py-1.5 text-xs font-medium cursor-pointer ${
              difficulty === level
                ? 'border-[#1F5B45] bg-[#1F5B45] text-[#FAF9F4]'
                : 'border-[#D5CEBF] bg-white text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#13241E] dark:text-[#D5E3DC]'
            }`}
          >
            {level}
          </button>
        ))}
      </div>

      <Card tone="sand" className="flex items-center justify-between text-xs">
        <span className="font-medium text-[#26332E] dark:text-[#ECF3EE]">
          Progress in this view: {Object.keys(answers).filter((k) => filtered.some((f) => f.id === k)).length}/{filtered.length} explored
        </span>
        <span className="font-semibold text-[#1F5B45] dark:text-[#8CC9E8] tabular-nums">
          {matchedCount} matched · +15 Sahyog pts per card
        </span>
      </Card>

      <div className="space-y-3.5">
        {filtered.map((item) => {
          const picked = answers[item.id];
          const answered = picked !== undefined;
          const correct = answered && picked === item.isFact;

          return (
            <Card key={item.id} className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs text-[#4D6159] dark:text-[#A9C2B6]">
                <span>{item.category}</span>
                <span>{item.difficulty}</span>
              </div>

              <p className="text-sm font-semibold text-[#12372A] dark:text-[#FAF9F4] leading-relaxed">
                {language === 'hi' ? item.hindiStatement : item.statement}
              </p>
              {language !== 'en' && (
                <p className="text-xs text-[#4D6159] dark:text-[#A9C2B6]">{item.statement}</p>
              )}

              <div className="grid grid-cols-2 gap-2.5">
                <Button
                  variant={picked === false ? 'primary' : 'outline'}
                  aria-pressed={picked === false}
                  onClick={() => void handleAnswer(item, false)}
                >
                  Myth
                </Button>
                <Button
                  variant={picked === true ? 'primary' : 'outline'}
                  aria-pressed={picked === true}
                  onClick={() => void handleAnswer(item, true)}
                >
                  Fact
                </Button>
              </div>

              {answered && (
                <div className="rounded-xl border border-[#BBD9C3] bg-[#D9EBDD]/55 p-3.5 space-y-2 text-xs text-[#12372A] dark:border-[#2A5344] dark:bg-[#17352A] dark:text-[#ECF3EE]">
                  <p className="font-semibold flex items-center gap-1.5">
                    {correct ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>
                      {item.isFact ? 'Fact.' : 'Myth.'}{' '}
                      {correct ? 'Spot on (+15 Sahyog Points).' : 'Helpful insight (+15 Sahyog Points for learning).'}
                    </span>
                  </p>
                  <p className="leading-relaxed">
                    <strong>Why this is right:</strong> {item.whyRight}
                  </p>
                  <p className="leading-relaxed">
                    <strong>Why the other view misleads:</strong> {item.whyOtherWrong}
                  </p>
                  <p className="text-[11px] opacity-80 pt-1 border-t border-[#12372A]/10 dark:border-white/10">
                    Reference: {item.reference}
                  </p>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};
