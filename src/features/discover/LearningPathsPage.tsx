import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { ArrowLeft, Award, CheckCircle2, GraduationCap } from 'lucide-react';
import { LEARNING_PATHS, type LearningPath } from '../../data/innovationData';
import { awardSahyogPoints, db } from '../../db/db';
import { getScopedLearningPaths } from '../../db/accountData';
import { useApp } from '../../app/AppContext';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { StatusBadge } from '../../components/StatusBadge';
import { SectionHeader } from '../../components/SectionHeader';

export const LearningPathsPage: React.FC = () => {
  const { activeAccountId, role } = useApp();
  const progressRows =
    useLiveQuery(() => getScopedLearningPaths(activeAccountId), [activeAccountId]) ?? [];
  const [activePathId, setActivePathId] = useState<string>(LEARNING_PATHS[0].id);
  const [selectedQuizOption, setSelectedQuizOption] = useState<Record<string, number>>({});

  const activePath: LearningPath =
    LEARNING_PATHS.find((p) => p.id === activePathId) ?? LEARNING_PATHS[0];
  const scopedKey = activeAccountId ? `${activeAccountId}::${activePath.id}` : activePath.id;
  const progress = progressRows.find(
    (r) => r.pathId === scopedKey || r.pathId === activePath.id
  );
  const completedLessons = new Set(progress?.completedLessons ?? []);

  const toggleLesson = async (lessonId: string) => {
    if (!activeAccountId) return;
    const next = new Set(completedLessons);
    const adding = !next.has(lessonId);
    if (adding) next.add(lessonId);
    else next.delete(lessonId);

    await db.learningPaths.put({
      pathId: scopedKey,
      accountId: activeAccountId,
      ownerRole: role,
      completedLessons: Array.from(next),
      quizPassed: progress?.quizPassed ?? false,
      updatedAt: new Date().toISOString(),
    });
    if (adding) {
      await awardSahyogPoints('learning_path', `Completed lesson in ${activePath.audience} Path`, 15);
    }
  };

  const handleQuizChoice = async (optionIdx: number) => {
    setSelectedQuizOption((prev) => ({ ...prev, [activePath.id]: optionIdx }));
    const passed = optionIdx === activePath.quizQuestion.correctIndex;
    if (passed && !progress?.quizPassed && activeAccountId) {
      await db.learningPaths.put({
        pathId: scopedKey,
        accountId: activeAccountId,
        ownerRole: role,
        completedLessons: Array.from(completedLessons),
        quizPassed: true,
        updatedAt: new Date().toISOString(),
      });
      await awardSahyogPoints('learning_path', `Finished ${activePath.audience} Learning Path`, 30);
    }
  };

  const allLessonsDone = activePath.lessons.every((l) => completedLessons.has(l.id));
  const certificateReady = allLessonsDone && !!progress?.quizPassed;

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
        title="Nasha Mukt Learning Paths"
        subtitle="Tailored offline journeys for Students, Families, Educators, and Community Volunteers with local completion certificates."
      />

      {/* Audience Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="tablist" aria-label="Learning path audience">
        {LEARNING_PATHS.map((path) => {
          const active = path.id === activePath.id;
          return (
            <button
              key={path.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActivePathId(path.id)}
              className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer transition-colors ${
                active
                  ? 'border-[#1F5B45] bg-[#1F5B45] text-[#FAF9F4]'
                  : 'border-[#D5CEBF] bg-white text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#13241E] dark:text-[#D5E3DC]'
              }`}
            >
              {path.audience}
            </button>
          );
        })}
      </div>

      {/* Active Path Card */}
      <Card tone="teal" className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-[#12372A] dark:text-[#D9EBDD]" aria-hidden="true" />
            <span className="text-xs font-semibold text-[#12372A] dark:text-[#D9EBDD]">
              {activePath.audience} Journey
            </span>
          </div>
          <Badge tone="sand">
            {completedLessons.size}/{activePath.lessons.length} lessons
          </Badge>
        </div>
        <h2 className="text-lg font-semibold text-[#12372A] dark:text-[#FAF9F4]">
          {activePath.title}
        </h2>
        <p className="text-xs text-[#26332E] dark:text-[#D5E3DC] leading-relaxed">
          {activePath.summary}
        </p>
      </Card>

      {/* Lessons */}
      <div className="space-y-3">
        {activePath.lessons.map((lesson, idx) => {
          const done = completedLessons.has(lesson.id);
          return (
            <Card key={lesson.id} className="space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs text-[#4D6159] dark:text-[#A9C2B6]">
                    Lesson 0{idx + 1} · {lesson.duration}
                  </p>
                  <h3 className="text-sm font-semibold text-[#12372A] dark:text-[#FAF9F4] mt-0.5">
                    {lesson.title}
                  </h3>
                </div>
                {done && <Badge tone="teal">Done</Badge>}
              </div>
              <p className="text-xs text-[#26332E] dark:text-[#C5D8CE] leading-relaxed">
                {lesson.takeaway}
              </p>
              <Button
                variant={done ? 'calm' : 'outline'}
                onClick={() => void toggleLesson(lesson.id)}
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                {done ? 'Completed (tap to undo)' : 'Mark lesson complete (+15 pts)'}
              </Button>
            </Card>
          );
        })}
      </div>

      {/* Milestone Quiz */}
      <Card className="space-y-3">
        <h3 className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]">
          Path Checkpoint Question
        </h3>
        <p className="text-sm text-[#26332E] dark:text-[#ECF3EE]">{activePath.quizQuestion.prompt}</p>
        <div className="space-y-2">
          {activePath.quizQuestion.options.map((opt, idx) => {
            const picked = selectedQuizOption[activePath.id] === idx;
            return (
              <button
                key={opt}
                type="button"
                aria-pressed={picked}
                onClick={() => void handleQuizChoice(idx)}
                className={`w-full min-h-[44px] rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium cursor-pointer transition-colors ${
                  picked
                    ? 'border-[#1F5B45] bg-[#1F5B45] text-[#FAF9F4]'
                    : 'border-[#E2DDD0] bg-[#FAF9F4] text-[#26332E] dark:border-[#27443A] dark:bg-[#101F1A] dark:text-[#D5E3DC]'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
        {selectedQuizOption[activePath.id] !== undefined && (
          <p className="rounded-xl bg-[#D9EBDD]/60 p-3 text-xs text-[#12372A] dark:bg-[#1A3B2F] dark:text-[#ECF3EE]">
            {selectedQuizOption[activePath.id] === activePath.quizQuestion.correctIndex
              ? `Correct! ${activePath.quizQuestion.explanation}`
              : `Good try — ${activePath.quizQuestion.explanation}`}
          </p>
        )}
      </Card>

      {/* Local Completion Certificate */}
      {certificateReady && (
        <Card tone="pine" className="space-y-3 text-center">
          <Award className="h-8 w-8 mx-auto text-[#E6A84A]" aria-hidden="true" />
          <p className="text-xs font-semibold text-[#DCEFF7]">
            Sahyog Local Learning Milestone Certificate
          </p>
          <h3 className="text-lg font-semibold text-[#FAF9F4]">{activePath.title}</h3>
          <p className="text-xs text-[#D9EBDD]">
            Completed privately on this device · {activePath.audience} Track · #NashaMuktYuva
          </p>
          <div className="pt-1">
            <Button variant="saffron" onClick={() => window.print()}>
              Print / Save Certificate
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
};
