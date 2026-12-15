import {
  AchievementDef,
  DailyMissionDef,
  RankTier,
  WeeklyQuestDef,
} from '../types/codeverse';

export const XP_REWARDS = {
  COMPLETE_LESSON: 20,
  PASS_QUIZ: 30,
  SOLVE_CHALLENGE: 50,
  COMPLETE_BOSS: 150,
  COMPLETE_PROJECT: 250,
  DAILY_CHALLENGE: 75,
} as const;

export const COIN_REWARDS = {
  COMPLETE_LESSON: 10,
  PASS_QUIZ: 15,
  SOLVE_CHALLENGE: 25,
  COMPLETE_BOSS: 75,
  COMPLETE_PROJECT: 120,
  DAILY_CHALLENGE: 40,
} as const;

export const RANK_TIERS: RankTier[] = [
  {
    level: 1,
    title: 'Initiate',
    minXp: 0,
    maxXp: 120,
    summary: 'Stepping into the first programming worlds and mastering core syntax.',
  },
  {
    level: 2,
    title: 'Apprentice',
    minXp: 120,
    maxXp: 300,
    summary: 'Controlling program flow with logic gates, comparisons, and state.',
  },
  {
    level: 3,
    title: 'Explorer',
    minXp: 300,
    maxXp: 600,
    summary: 'Automating repetition with loops, iterators, and structured queries.',
  },
  {
    level: 4,
    title: 'Developer',
    minXp: 600,
    maxXp: 1000,
    summary: 'Designing reusable functions, modular components, and clean abstractions.',
  },
  {
    level: 5,
    title: 'Engineer',
    minXp: 1000,
    maxXp: 1500,
    summary: 'Manipulating complex data structures, memory models, and relational schemas.',
  },
  {
    level: 6,
    title: 'Architect',
    minXp: 1500,
    maxXp: 2200,
    summary: 'Structuring object-oriented, typed, and resilient multi-module systems.',
  },
  {
    level: 7,
    title: 'Master',
    minXp: 2200,
    maxXp: 3000,
    summary: 'Solving concurrency, ownership, error recovery, and system performance.',
  },
  {
    level: 8,
    title: 'Grandmaster',
    minXp: 3000,
    maxXp: 5000,
    summary: 'Commanding multiple programming paradigms to ship complete software.',
  },
];

export function getRankForXp(xp: number): {
  current: RankTier;
  next: RankTier | null;
  progressPercent: number;
  xpIntoLevel: number;
  xpNeededForNext: number;
} {
  let current = RANK_TIERS[0];
  for (const tier of RANK_TIERS) {
    if (xp >= tier.minXp) {
      current = tier;
    }
  }
  const currentIndex = RANK_TIERS.findIndex((t) => t.level === current.level);
  const next = currentIndex < RANK_TIERS.length - 1 ? RANK_TIERS[currentIndex + 1] : null;
  if (!next) {
    return {
      current,
      next: null,
      progressPercent: 100,
      xpIntoLevel: xp - current.minXp,
      xpNeededForNext: 0,
    };
  }
  const span = next.minXp - current.minXp;
  const into = Math.max(0, xp - current.minXp);
  const pct = Math.min(100, Math.round((into / span) * 100));
  return {
    current,
    next,
    progressPercent: pct,
    xpIntoLevel: into,
    xpNeededForNext: next.minXp - xp,
  };
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first_lesson',
    title: 'First Light',
    description: 'Complete your very first interactive mission lesson from start to finish.',
    category: 'Progression',
    coinBonus: 25,
  },
  {
    id: 'quiz_ace',
    title: 'Precision Mind',
    description: 'Pass 3 lesson quizzes to prove conceptual understanding.',
    category: 'Mastery',
    coinBonus: 40,
  },
  {
    id: 'challenge_solver',
    title: 'Code Forger',
    description: 'Solve 5 practical coding challenges across any programming world.',
    category: 'Mastery',
    coinBonus: 60,
  },
  {
    id: 'boss_slayer',
    title: 'Boss Conqueror',
    description: 'Defeat your first chapter Boss Challenge.',
    category: 'Progression',
    coinBonus: 100,
  },
  {
    id: 'project_architect',
    title: 'System Builder',
    description: 'Complete an end-to-end project in the Project Lab.',
    category: 'Creation',
    coinBonus: 120,
  },
  {
    id: 'polyglot_3',
    title: 'World Traveler',
    description: 'Complete at least one mission in 3 different programming worlds.',
    category: 'Progression',
    coinBonus: 75,
  },
  {
    id: 'polyglot_all',
    title: 'Universe Navigator',
    description: 'Complete at least one mission in all 10 programming worlds.',
    category: 'Mastery',
    coinBonus: 250,
  },
  {
    id: 'sandbox_runner',
    title: 'Active Tinkerer',
    description: 'Execute code 15 times inside lessons or the coding playground.',
    category: 'Consistency',
    coinBonus: 35,
  },
  {
    id: 'streak_3',
    title: 'Momentum Keeper',
    description: 'Maintain a 3-day active learning streak.',
    category: 'Consistency',
    coinBonus: 50,
  },
  {
    id: 'rank_developer',
    title: 'Developer Ascent',
    description: 'Reach Level 4 (Developer) with 600+ total XP.',
    category: 'Progression',
    coinBonus: 80,
  },
];

export const DAILY_MISSIONS: DailyMissionDef[] = [
  {
    id: 'daily_run_3',
    title: 'Execute code 3 times in the sandbox',
    targetCount: 3,
    metric: 'codeRunsToday',
    xpReward: 25,
    coinReward: 15,
  },
  {
    id: 'daily_quiz_1',
    title: 'Pass 1 conceptual quiz today',
    targetCount: 1,
    metric: 'quizzesPassedToday',
    xpReward: 30,
    coinReward: 20,
  },
  {
    id: 'daily_lesson_1',
    title: 'Complete 1 full lesson mission today',
    targetCount: 1,
    metric: 'lessonsCompletedToday',
    xpReward: 40,
    coinReward: 25,
  },
];

export const WEEKLY_QUESTS: WeeklyQuestDef[] = [
  {
    id: 'weekly_lessons_5',
    title: 'Complete 5 lessons this week',
    targetCount: 5,
    metric: 'lessonsThisWeek',
    xpReward: 100,
    coinReward: 60,
  },
  {
    id: 'weekly_boss_1',
    title: 'Defeat 1 Boss Challenge this week',
    targetCount: 1,
    metric: 'bossesThisWeek',
    xpReward: 120,
    coinReward: 80,
  },
  {
    id: 'weekly_project_1',
    title: 'Ship 1 Project Lab build this week',
    targetCount: 1,
    metric: 'projectsThisWeek',
    xpReward: 150,
    coinReward: 100,
  },
];

export const MILESTONES = [
  {
    id: 'milestone_100xp',
    title: 'Spark Ignition',
    xpRequired: 100,
    rewardText: 'Unlocks Apprentice trajectory insights',
  },
  {
    id: 'milestone_300xp',
    title: 'Orbital Entry',
    xpRequired: 300,
    rewardText: 'Unlocks Explorer badge frame',
  },
  {
    id: 'milestone_600xp',
    title: 'Builder Protocol',
    xpRequired: 600,
    rewardText: 'Unlocks Developer crest status',
  },
  {
    id: 'milestone_1500xp',
    title: 'Architect Core',
    xpRequired: 1500,
    rewardText: 'Unlocks Architect distinction',
  },
  {
    id: 'milestone_3000xp',
    title: 'Grandmaster Singularity',
    xpRequired: 3000,
    rewardText: 'Highest tier across the CODEVERSE',
  },
];
