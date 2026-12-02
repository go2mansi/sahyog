import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, MessageSquare } from 'lucide-react';
import { SITUATION_SCENARIOS } from '../../data/innovationData';
import { awardSahyogPoints } from '../../db/db';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { StatusBadge } from '../../components/StatusBadge';
import { SectionHeader } from '../../components/SectionHeader';

export const SituationSimulatorPage: React.FC = () => {
  const [selectedChoice, setSelectedChoice] = useState<Record<string, string>>({});
  const [awarded, setAwarded] = useState<Record<string, boolean>>({});

  const pickChoice = async (scenarioId: string, choiceId: string, theme: string) => {
    setSelectedChoice((prev) => ({ ...prev, [scenarioId]: choiceId }));
    if (!awarded[scenarioId]) {
      setAwarded((prev) => ({ ...prev, [scenarioId]: true }));
      await awardSahyogPoints('simulator', `Practised scenario: ${theme}`, 15);
    }
  };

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
        title="Real-Life Situation Simulator"
        subtitle="Fictional, non-graphic practice scenarios to rehearse calm boundaries, supporting friends, and encouraging professional care."
      />

      <div className="space-y-4">
        {SITUATION_SCENARIOS.map((scenario) => {
          const pickedId = selectedChoice[scenario.id];
          const pickedObj = scenario.choices.find((c) => c.id === pickedId);

          return (
            <Card key={scenario.id} className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge tone="teal">{scenario.theme}</Badge>
                <span className="text-xs text-[#4D6159] dark:text-[#A9C2B6]">Fictional scenario</span>
              </div>

              <h2 className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4] flex items-center gap-2">
                <MessageSquare className="h-4 w-4 shrink-0 text-[#1F5B45] dark:text-[#8CC9E8]" aria-hidden="true" />
                <span>{scenario.title}</span>
              </h2>

              <p className="text-sm text-[#26332E] dark:text-[#D5E3DC] leading-relaxed">
                {scenario.context}
              </p>

              <div className="space-y-2 pt-1">
                {scenario.choices.map((choice) => {
                  const active = pickedId === choice.id;
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => void pickChoice(scenario.id, choice.id, scenario.theme)}
                      className={`w-full min-h-[48px] rounded-xl border p-3.5 text-left text-xs font-medium leading-relaxed cursor-pointer transition-colors ${
                        active
                          ? 'border-[#1F5B45] bg-[#1F5B45] text-[#FAF9F4]'
                          : 'border-[#E2DDD0] bg-[#FAF9F4] text-[#26332E] hover:bg-[#F4E9D5]/70 dark:border-[#27443A] dark:bg-[#101F1A] dark:text-[#ECF3EE]'
                      }`}
                    >
                      {choice.label}
                    </button>
                  );
                })}
              </div>

              {pickedObj && (
                <div
                  className={`rounded-xl border p-3.5 text-xs space-y-1.5 leading-relaxed ${
                    pickedObj.supportive
                      ? 'border-[#B4D5BC] bg-[#D9EBDD]/60 text-[#12372A] dark:border-[#2E624F] dark:bg-[#1A3B2F] dark:text-[#ECF3EE]'
                      : 'border-[#E5D5B8] bg-[#F4E9D5]/80 text-[#26332E] dark:border-[#4D3F2A] dark:bg-[#2A241A] dark:text-[#F4E9D5]'
                  }`}
                >
                  <p className="font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Possible outcome:</span>
                  </p>
                  <p>{pickedObj.outcome}</p>
                  <p className="pt-1 font-medium">Key takeaway: {pickedObj.takeaway}</p>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};
