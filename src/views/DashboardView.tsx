import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Coins,
  Compass,
  Flame,
  Layers,
  Play,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';
import heroCosmosImg from '../assets/images/codeverse_cosmos_hero_1797353859010.jpg';
import rankEmblemImg from '../assets/images/codeverse_rank_emblem_1797353859591.jpg';
import {
  ALL_WORLDS,
  BOSS_CHALLENGES,
  PROJECT_LAB_ITEMS,
  getAllLessons,
  getLessonById,
  getTodaysDailyChallenge,
  getWorldById,
  getWorldCompletionStats,
} from '../data/curriculum';
import {
  ACHIEVEMENTS,
  DAILY_MISSIONS,
  MILESTONES,
  WEEKLY_QUESTS,
} from '../data/gamification';
import { useProgress } from '../store/ProgressContext';
import { getTodayIsoDate } from '../store/storage';
import { LanguageId } from '../types/codeverse';

interface DashboardViewProps {
  onOpenWorld: (worldId: LanguageId) => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenDailyChallenge: () => void;
  onNavigate: (tab: 'worlds' | 'playground' | 'projects' | 'skill-tree') => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onOpenWorld,
  onOpenLesson,
  onOpenDailyChallenge,
  onNavigate,
}) => {
  const { progress, rankInfo, claimDailyMission, claimWeeklyQuest } = useProgress();
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [emblemImgFailed, setEmblemImgFailed] = useState(false);

  const allLessons = getAllLessons();
  const completedLessonsCount = allLessons.filter(
    (l) => progress.lessonProgress[l.id]?.completed
  ).length;

  const activeWorld = getWorldById(progress.activeWorldId);
  const continueLesson =
    (progress.recentLessonId && getLessonById(progress.recentLessonId)) ||
    activeWorld.chapters[0]?.lessons[0] ||
    allLessons[0];

  const todayStr = getTodayIsoDate();
  const dailyChallenge = getTodaysDailyChallenge(todayStr);
  const dailyChallengeDone = progress.dailyChallengeCompletedDate === todayStr;

  const quizAccuracy =
    progress.totalQuizAttempts === 0
      ? 100
      : Math.round(
          (progress.totalQuizFirstTryPasses / progress.totalQuizAttempts) * 100
        );

  const unlockedAchList = ACHIEVEMENTS.filter(
    (a) => progress.unlockedAchievements[a.id]
  ).sort((a, b) =>
    (progress.unlockedAchievements[b.id] || '').localeCompare(
      progress.unlockedAchievements[a.id] || ''
    )
  );

  return (
    <div className="space-y-8">
      {/* Hero Banner Split */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-[#0b1120] lg:col-span-8">
          {!heroImgFailed ? (
            <img
              src={heroCosmosImg}
              alt="Deep space programming observatory"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="absolute inset-0 h-full w-full object-cover opacity-35"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-sky-950/60 via-[#0b1120] to-violet-950/40" />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#060913]/95 via-[#060913]/80 to-[#060913]/45" />

          <div className="relative flex h-full flex-col justify-between gap-6 p-6 sm:p-8">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-sky-300">
                <span>CODEVERSE Learning Observatory</span>
                <span aria-hidden="true">·</span>
                <span>Active World: {activeWorld.name}</span>
              </div>
              <h1 className="max-w-2xl text-2xl font-bold tracking-tight text-white sm:text-4xl">
                Welcome back, {progress.settings.playerName}. Continue forging mastery.
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Progress through 10 programming worlds with live code execution, conceptual diagnostics, chapter boss battles, and end-to-end engineering projects.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenLesson(continueLesson.id)}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 whitespace-nowrap shrink-0"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Continue: {continueLesson.title}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('worlds')}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-slate-500 hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                <Compass className="h-4 w-4 text-sky-400" />
                <span>Explore 10 Worlds</span>
              </button>
            </div>
          </div>
        </div>

        {/* Player Rank & XP Card */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0b1120] p-6 lg:col-span-4">
          <div className="flex items-center gap-4">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-slate-700/80 bg-[#060913]">
              {!emblemImgFailed ? (
                <img
                  src={rankEmblemImg}
                  alt={`Level ${rankInfo.current.level} ${rankInfo.current.title} crest`}
                  referrerPolicy="no-referrer"
                  onError={() => setEmblemImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-sky-400">
                  <Trophy className="h-7 w-7" />
                </div>
              )}
            </div>
            <div className="min-w-0">
              <div className="text-xs font-medium text-sky-400">
                Level {rankInfo.current.level} · {rankInfo.current.title}
              </div>
              <div className="truncate text-xl font-bold text-white">
                {progress.settings.playerName}
              </div>
              <div className="mt-0.5 text-xs text-slate-400 tabular-nums">
                {progress.xp.toLocaleString()} Total XP
              </div>
            </div>
          </div>

          <div className="my-5 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>
                {rankInfo.next
                  ? `Next: Level ${rankInfo.next.level} ${rankInfo.next.title}`
                  : 'Maximum Rank Reached'}
              </span>
              <span className="font-mono tabular-nums text-sky-300">
                {rankInfo.progressPercent}%
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-500 to-violet-500 transition-transform duration-300"
                style={{ width: `${rankInfo.progressPercent}%` }}
              />
            </div>
            <p className="text-xs text-slate-400">
              {rankInfo.next
                ? `${rankInfo.xpNeededForNext.toLocaleString()} XP needed for ${rankInfo.next.title}`
                : rankInfo.current.summary}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 border-t border-slate-800/80 pt-4 text-sm">
            <div className="flex items-center gap-2.5">
              <Flame className="h-4 w-4 text-amber-400 shrink-0" />
              <div>
                <div className="font-mono font-semibold tabular-nums text-white">
                  {progress.streakDays} day{progress.streakDays === 1 ? '' : 's'}
                </div>
                <div className="text-xs text-slate-400">Daily streak</div>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Coins className="h-4 w-4 text-cyan-400 shrink-0" />
              <div>
                <div className="font-mono font-semibold tabular-nums text-white">
                  {progress.coins.toLocaleString()}
                </div>
                <div className="text-xs text-slate-400">Credits</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column KPI Analytics Row */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-800 bg-[#0b1120] p-4 sm:p-5">
          <div className="text-xs text-slate-400">Missions Completed</div>
          <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
            {completedLessonsCount}
            <span className="text-sm font-normal text-slate-500"> / {allLessons.length}</span>
          </div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-[#0b1120] p-4 sm:p-5">
          <div className="text-xs text-slate-400">Boss Battles Won</div>
          <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
            {progress.completedBossIds.length}
            <span className="text-sm font-normal text-slate-500"> / {BOSS_CHALLENGES.length}</span>
          </div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-[#0b1120] p-4 sm:p-5">
          <div className="text-xs text-slate-400">Projects Shipped</div>
          <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
            {progress.completedProjectIds.length}
            <span className="text-sm font-normal text-slate-500"> / {PROJECT_LAB_ITEMS.length}</span>
          </div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-[#0b1120] p-4 sm:p-5">
          <div className="text-xs text-slate-400">First-Try Quiz Accuracy</div>
          <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
            {quizAccuracy}%
            <span className="text-sm font-normal text-slate-500">
              {' '}· {progress.totalCodeRuns} runs
            </span>
          </div>
        </div>
      </section>

      {/* Daily Challenge + Active Missions & Quests */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Daily Challenge */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0b1120] p-6 lg:col-span-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-cyan-300">Daily Challenge · {dailyChallenge.worldId.toUpperCase()}</span>
              <span className="font-mono tabular-nums text-slate-400">+75 XP · +40 Coins</span>
            </div>
            <h2 className="text-xl font-bold text-white">{dailyChallenge.title}</h2>
            <p className="text-sm leading-relaxed text-slate-300">{dailyChallenge.prompt}</p>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-800/80 pt-4">
            {dailyChallengeDone ? (
              <div className="flex items-center gap-2 text-sm font-medium text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                <span>Completed Today</span>
              </div>
            ) : (
              <span className="text-xs text-slate-400">Rotates every 24 hours</span>
            )}
            <button
              type="button"
              onClick={onOpenDailyChallenge}
              className="inline-flex items-center gap-2 rounded-lg bg-violet-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-violet-400 whitespace-nowrap shrink-0"
            >
              <Zap className="h-4 w-4" />
              <span>{dailyChallengeDone ? 'Revisit Challenge' : 'Solve Challenge'}</span>
            </button>
          </div>
        </div>

        {/* Active Daily Missions & Weekly Quests */}
        <div className="rounded-xl border border-slate-800 bg-[#0b1120] p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">Active Missions & Weekly Quests</h2>
            <span className="text-xs text-slate-400">Auto-tracked as you learn</span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Daily */}
            <div className="space-y-3">
              <div className="text-xs font-semibold text-sky-400">Daily Missions</div>
              {DAILY_MISSIONS.map((m) => {
                const count = Math.min(m.targetCount, progress.dailyCounters[m.metric]);
                const ready = count >= m.targetCount;
                const claimed = progress.claimedDailyMissions.includes(m.id);
                return (
                  <div key={m.id} className="space-y-1.5 border-b border-slate-800/60 pb-3 last:border-b-0 last:pb-0">
                    <div className="flex items-start justify-between gap-2 text-xs">
                      <span className="text-slate-200">{m.title}</span>
                      <span className="font-mono tabular-nums text-slate-400 shrink-0">
                        {count}/{m.targetCount}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-full rounded-full bg-sky-500"
                          style={{ width: `${Math.round((count / m.targetCount) * 100)}%` }}
                        />
                      </div>
                      {claimed ? (
                        <span className="text-xs font-medium text-emerald-400">Claimed</span>
                      ) : ready ? (
                        <button
                          type="button"
                          onClick={() => claimDailyMission(m.id)}
                          className="rounded bg-sky-500 px-2.5 py-1 text-xs font-semibold text-slate-950 hover:bg-sky-400 whitespace-nowrap shrink-0"
                        >
                          Claim +{m.xpReward} XP
                        </button>
                      ) : (
                        <span className="font-mono text-[11px] tabular-nums text-slate-500">
                          +{m.xpReward} XP
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Weekly */}
            <div className="space-y-3">
              <div className="text-xs font-semibold text-violet-400">Weekly Quests</div>
              {WEEKLY_QUESTS.map((q) => {
                const count = Math.min(q.targetCount, progress.weeklyCounters[q.metric]);
                const ready = count >= q.targetCount;
                const claimed = progress.claimedWeeklyQuests.includes(q.id);
                return (
                  <div key={q.id} className="space-y-1.5 border-b border-slate-800/60 pb-3 last:border-b-0 last:pb-0">
                    <div className="flex items-start justify-between gap-2 text-xs">
                      <span className="text-slate-200">{q.title}</span>
                      <span className="font-mono tabular-nums text-slate-400 shrink-0">
                        {count}/{q.targetCount}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-full rounded-full bg-violet-500"
                          style={{ width: `${Math.round((count / q.targetCount) * 100)}%` }}
                        />
                      </div>
                      {claimed ? (
                        <span className="text-xs font-medium text-emerald-400">Claimed</span>
                      ) : ready ? (
                        <button
                          type="button"
                          onClick={() => claimWeeklyQuest(q.id)}
                          className="rounded bg-violet-500 px-2.5 py-1 text-xs font-semibold text-white hover:bg-violet-400 whitespace-nowrap shrink-0"
                        >
                          Claim +{q.xpReward} XP
                        </button>
                      ) : (
                        <span className="font-mono text-[11px] tabular-nums text-slate-500">
                          +{q.xpReward} XP
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Available Programming Worlds */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-white">Programming Worlds</h2>
            <p className="text-sm text-slate-400">
              Select a language universe to enter its 8-tier learning roadmap and boss challenges.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('worlds')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 hover:text-sky-300 whitespace-nowrap shrink-0"
          >
            <span>View Full Roadmaps</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {ALL_WORLDS.map((world) => {
            const stats = getWorldCompletionStats(world, progress);
            return (
              <button
                key={world.id}
                type="button"
                onClick={() => onOpenWorld(world.id)}
                className="group flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0b1120] p-4 text-left transition-colors hover:border-sky-500/50 hover:bg-[#0f172a] focus-visible:outline-2 focus-visible:outline-sky-400"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono text-xs font-bold tracking-wider"
                      style={{ color: world.accentHex }}
                    >
                      {world.shortCode}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-slate-400">
                      {stats.percent}%
                    </span>
                  </div>
                  <div className="text-base font-bold text-white group-hover:text-sky-300 transition-colors">
                    {world.name}
                  </div>
                  <div className="line-clamp-2 text-xs text-slate-400">
                    {world.universeTitle}
                  </div>
                </div>

                <div className="mt-4 space-y-1.5">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${stats.percent}%`,
                        backgroundColor: world.accentHex,
                      }}
                    />
                  </div>
                  <div className="text-[11px] text-slate-400 tabular-nums">
                    {stats.completedLessons}/{stats.totalLessons} lessons
                    {stats.isMastered ? ' · Mastered' : ''}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Recent Achievements, Skill Tree Preview & Milestones */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Achievements */}
        <div className="rounded-xl border border-slate-800 bg-[#0b1120] p-6 lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">Achievements</h2>
            <span className="font-mono text-xs tabular-nums text-slate-400">
              {unlockedAchList.length}/{ACHIEVEMENTS.length} unlocked
            </span>
          </div>

          {unlockedAchList.length === 0 ? (
            <div className="rounded-lg border border-slate-800/80 bg-[#070b16] p-5 text-sm text-slate-400">
              <div className="flex items-center gap-2 font-medium text-slate-200">
                <Award className="h-4 w-4 text-sky-400" />
                <span>No badges earned yet</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Complete your first interactive lesson or pass 3 quizzes to unlock your first achievement badge.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-800/80">
              {unlockedAchList.slice(0, 4).map((ach) => (
                <div key={ach.id} className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0">
                  <div className="flex items-start gap-3">
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <div>
                      <div className="text-sm font-semibold text-white">{ach.title}</div>
                      <div className="text-xs text-slate-400">{ach.description}</div>
                    </div>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-cyan-300 shrink-0">
                    +{ach.coinBonus} coins
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Milestones & Quick Jumps */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0b1120] p-6 lg:col-span-6">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Progression Milestones</h2>
              <button
                type="button"
                onClick={() => onNavigate('skill-tree')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 hover:text-sky-300 whitespace-nowrap shrink-0"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Open Skill Tree</span>
              </button>
            </div>

            <div className="space-y-3">
              {MILESTONES.map((ms) => {
                const unlocked = progress.xp >= ms.xpRequired;
                return (
                  <div key={ms.id} className="flex items-center justify-between gap-3 text-sm">
                    <div className="flex items-center gap-2.5">
                      {unlocked ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      ) : (
                        <Target className="h-4 w-4 shrink-0 text-slate-600" />
                      )}
                      <div>
                        <span className={unlocked ? 'font-medium text-white' : 'text-slate-400'}>
                          {ms.title}
                        </span>
                        <span className="ml-2 text-xs text-slate-500">— {ms.rewardText}</span>
                      </div>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-slate-400 shrink-0">
                      {ms.xpRequired} XP
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-4">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-100 hover:border-sky-500/50 whitespace-nowrap shrink-0"
            >
              <Sparkles className="h-3.5 w-3.5 text-violet-400" />
              <span>Open Project Lab</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('playground')}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-100 hover:border-sky-500/50 whitespace-nowrap shrink-0"
            >
              <span>Launch Sandbox Playground</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
