import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Lock,
  ShieldAlert,
  Swords,
  Terminal,
} from 'lucide-react';
import {
  ALL_WORLDS,
  getBossById,
  getWorldById,
  getWorldCompletionStats,
} from '../data/curriculum';
import { useProgress } from '../store/ProgressContext';
import { LanguageId } from '../types/codeverse';

interface WorldsViewProps {
  selectedWorldId: LanguageId | null;
  onSelectWorld: (id: LanguageId | null) => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenBoss: (bossId: string) => void;
}

export const WorldsView: React.FC<WorldsViewProps> = ({
  selectedWorldId,
  onSelectWorld,
  onOpenLesson,
  onOpenBoss,
}) => {
  const { progress, setActiveWorld } = useProgress();
  const [filter, setFilter] = useState<'all' | 'in_progress' | 'mastered'>('all');

  if (!selectedWorldId) {
    const filteredWorlds = ALL_WORLDS.filter((w) => {
      const stats = getWorldCompletionStats(w, progress);
      if (filter === 'mastered') return stats.isMastered;
      if (filter === 'in_progress') return stats.completedLessons > 0 && !stats.isMastered;
      return true;
    });

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-5">
          <div>
            <h1 className="text-2xl font-bold text-white sm:text-3xl">
              Programming Worlds
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              10 dedicated universes structured across 8 mastery tiers from Initiate to Grandmaster.
            </p>
          </div>

          <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0b1120] p-1">
            {(
              [
                { id: 'all', label: 'All Worlds' },
                { id: 'in_progress', label: 'In Progress' },
                { id: 'mastered', label: 'Mastered' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  filter === tab.id
                    ? 'bg-sky-500 text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filteredWorlds.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-[#0b1120] p-8 text-center">
            <p className="text-sm text-slate-300">No programming worlds match this filter yet.</p>
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="mt-3 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
            >
              Show All 10 Worlds
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredWorlds.map((world) => {
              const stats = getWorldCompletionStats(world, progress);
              return (
                <div
                  key={world.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0b1120] p-6 transition-colors hover:border-slate-700"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span
                        className="font-mono font-bold tracking-wider"
                        style={{ color: world.accentHex }}
                      >
                        {world.shortCode} · {world.universeTitle}
                      </span>
                      <span className="font-mono tabular-nums text-slate-400">
                        {stats.completedLessons}/{stats.totalLessons} Lessons · {stats.percent}%
                      </span>
                    </div>

                    <h2 className="text-xl font-bold text-white">{world.name}</h2>
                    <p className="text-sm leading-relaxed text-slate-300">{world.tagline}</p>

                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <Terminal className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                      <span>{world.executionLabel}</span>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${stats.percent}%`,
                          backgroundColor: world.accentHex,
                        }}
                      />
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs text-slate-400">
                        8 Levels · {stats.bossCompleted ? 'Boss Defeated' : 'Boss Pending'}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveWorld(world.id);
                          onSelectWorld(world.id);
                        }}
                        className="inline-flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-500 hover:text-slate-950 whitespace-nowrap shrink-0"
                      >
                        <span>Enter World</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // Specific World 8-Level Roadmap
  const world = getWorldById(selectedWorldId);
  const stats = getWorldCompletionStats(world, progress);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => onSelectWorld(null)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 hover:text-sky-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Worlds</span>
          </button>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            {world.name} — {world.universeTitle}
          </h1>
          <p className="text-sm text-slate-400">{world.executionDetails}</p>
        </div>

        <div className="text-right">
          <div className="font-mono text-2xl font-bold tabular-nums text-white">
            {stats.percent}%
          </div>
          <div className="text-xs text-slate-400 tabular-nums">
            {stats.completedLessons}/{stats.totalLessons} Missions Completed
          </div>
        </div>
      </div>

      {/* 8-Tier Roadmap */}
      <div className="space-y-5">
        {world.chapters.map((chapter) => {
          const boss = chapter.bossChallengeId
            ? getBossById(chapter.bossChallengeId)
            : undefined;
          const bossWon = boss && progress.completedBossIds.includes(boss.id);
          const chapterDone = chapter.lessons.every(
            (l) => progress.lessonProgress[l.id]?.completed
          );

          return (
            <section
              key={chapter.level}
              className="rounded-xl border border-slate-800 bg-[#0b1120] p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800/80 pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono font-semibold text-sky-400">
                      LEVEL {chapter.level} — {chapter.rankName}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-slate-400">
                      {chapter.topics.join(' · ')}
                    </span>
                  </div>
                  <h2 className="mt-1 text-lg font-bold text-white">
                    {chapter.chapterTitle}
                  </h2>
                  <p className="mt-0.5 text-sm text-slate-400">{chapter.description}</p>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-medium">
                  {chapterDone ? (
                    <span className="inline-flex items-center gap-1.5 text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Chapter Cleared</span>
                    </span>
                  ) : (
                    <span className="text-slate-400">In Progress</span>
                  )}
                </div>
              </div>

              <div className="mt-4 divide-y divide-slate-800/70">
                {chapter.lessons.map((lesson) => {
                  const rec = progress.lessonProgress[lesson.id];
                  const done = Boolean(rec?.completed);
                  return (
                    <div
                      key={lesson.id}
                      className="flex flex-wrap items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                    >
                      <div className="flex items-start gap-3">
                        {done ? (
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                        ) : (
                          <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-600" />
                        )}
                        <div>
                          <div className="text-sm font-semibold text-white">
                            {lesson.title}
                          </div>
                          <div className="text-xs text-slate-400">
                            {lesson.subtitle} · {lesson.estimatedMinutes} min · Exercise{' '}
                            {rec?.exercisePassed ? '✓' : '○'} · Quiz{' '}
                            {rec?.quizPassed ? '✓' : '○'} · Challenge{' '}
                            {rec?.challengePassed ? '✓' : '○'}
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenLesson(lesson.id)}
                        className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap shrink-0"
                      >
                        <span>{done ? 'Review Mission' : 'Start Mission'}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>

              {boss && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-violet-500/30 bg-violet-500/10 p-4">
                  <div className="flex items-start gap-3">
                    {bossWon ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                    ) : stats.completedLessons >= 1 ? (
                      <Swords className="mt-0.5 h-5 w-5 shrink-0 text-violet-300" />
                    ) : (
                      <Lock className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" />
                    )}
                    <div>
                      <div className="text-xs font-semibold text-violet-300">
                        Chapter Boss Challenge · +{boss.xpReward} XP · Badge: {boss.badgeTitle}
                      </div>
                      <div className="text-sm font-bold text-white">{boss.title}</div>
                      <div className="text-xs text-slate-300">{boss.subtitle}</div>
                    </div>
                  </div>

                  {stats.completedLessons >= 1 ? (
                    <button
                      type="button"
                      onClick={() => onOpenBoss(boss.id)}
                      className="inline-flex items-center gap-2 rounded-lg bg-violet-500 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet-400 whitespace-nowrap shrink-0"
                    >
                      <Swords className="h-3.5 w-3.5" />
                      <span>{bossWon ? 'Replay Boss Battle' : 'Enter Boss Battle'}</span>
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                      <ShieldAlert className="h-4 w-4 text-slate-500" />
                      <span>Complete at least 1 {world.name} lesson to unlock</span>
                    </div>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
};
