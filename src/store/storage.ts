import { PlayerProgress } from '../types/codeverse';

const STORAGE_KEY = 'codeverse_player_progress_v1';

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getIsoWeekKey(): string {
  const now = new Date();
  const date = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((date.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  return `${date.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

function getYesterdayIsoDate(todayStr: string): string {
  const [y, m, d] = todayStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() - 1);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

export function createInitialProgress(): PlayerProgress {
  const today = getTodayIsoDate();
  const weekKey = getIsoWeekKey();
  return {
    version: 1,
    xp: 0,
    coins: 50,
    streakDays: 1,
    lastActiveDate: today,
    todayDate: today,
    weekKey,
    dailyCounters: {
      lessonsCompletedToday: 0,
      quizzesPassedToday: 0,
      codeRunsToday: 0,
      challengesSolvedToday: 0,
    },
    weeklyCounters: {
      lessonsThisWeek: 0,
      bossesThisWeek: 0,
      projectsThisWeek: 0,
    },
    claimedDailyMissions: [],
    claimedWeeklyQuests: [],
    dailyChallengeCompletedDate: null,
    lessonProgress: {},
    completedBossIds: [],
    projectChecklists: {},
    projectCode: {},
    completedProjectIds: [],
    unlockedAchievements: {},
    unlockedMilestoneIds: [],
    totalCodeRuns: 0,
    totalQuizAttempts: 0,
    totalQuizFirstTryPasses: 0,
    activeWorldId: 'python',
    recentLessonId: null,
    settings: {
      playerName: 'Navigator',
      editorFontSize: 'md',
      showHintsAutomatically: false,
      soundEffects: true,
    },
  };
}

/**
 * StorageAdapter interface designed so future cloud synchronization
 * (e.g., Firebase/Supabase/OAuth backend) can replace or wrap LocalStorageAdapter.
 */
export interface StorageAdapter {
  load(): PlayerProgress;
  save(progress: PlayerProgress): void;
  clear(): PlayerProgress;
}

export function normalizeDateRollover(progress: PlayerProgress): PlayerProgress {
  const today = getTodayIsoDate();
  const weekKey = getIsoWeekKey();
  const yesterday = getYesterdayIsoDate(today);

  let updated = { ...progress };

  if (updated.todayDate !== today) {
    const newStreak =
      updated.lastActiveDate === yesterday
        ? updated.streakDays + 1
        : updated.lastActiveDate === today
        ? updated.streakDays
        : 1;

    updated = {
      ...updated,
      todayDate: today,
      lastActiveDate: today,
      streakDays: newStreak,
      dailyCounters: {
        lessonsCompletedToday: 0,
        quizzesPassedToday: 0,
        codeRunsToday: 0,
        challengesSolvedToday: 0,
      },
      claimedDailyMissions: [],
    };
  }

  if (updated.weekKey !== weekKey) {
    updated = {
      ...updated,
      weekKey,
      weeklyCounters: {
        lessonsThisWeek: 0,
        bossesThisWeek: 0,
        projectsThisWeek: 0,
      },
      claimedWeeklyQuests: [],
    };
  }

  return updated;
}

export const LocalStorageAdapter: StorageAdapter = {
  load(): PlayerProgress {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const init = createInitialProgress();
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(init));
        return init;
      }
      const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
      const base = createInitialProgress();
      const merged: PlayerProgress = {
        ...base,
        ...parsed,
        dailyCounters: { ...base.dailyCounters, ...(parsed.dailyCounters ?? {}) },
        weeklyCounters: { ...base.weeklyCounters, ...(parsed.weeklyCounters ?? {}) },
        settings: { ...base.settings, ...(parsed.settings ?? {}) },
      };
      return normalizeDateRollover(merged);
    } catch {
      return createInitialProgress();
    }
  },

  save(progress: PlayerProgress): void {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore quota errors gracefully
    }
  },

  clear(): PlayerProgress {
    const fresh = createInitialProgress();
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore
    }
    return fresh;
  },
};

export function validateImportedProgress(jsonString: string): {
  ok: true;
  data: PlayerProgress;
} | {
  ok: false;
  error: string;
} {
  try {
    const parsed = JSON.parse(jsonString);
    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, error: 'Invalid JSON structure: expected an object.' };
    }
    if (typeof parsed.xp !== 'number' || typeof parsed.coins !== 'number') {
      return { ok: false, error: 'Missing required numeric xp or coins fields.' };
    }
    if (!parsed.lessonProgress || typeof parsed.lessonProgress !== 'object') {
      return { ok: false, error: 'Missing lessonProgress map in backup file.' };
    }
    const base = createInitialProgress();
    const merged: PlayerProgress = normalizeDateRollover({
      ...base,
      ...parsed,
      dailyCounters: { ...base.dailyCounters, ...(parsed.dailyCounters ?? {}) },
      weeklyCounters: { ...base.weeklyCounters, ...(parsed.weeklyCounters ?? {}) },
      settings: { ...base.settings, ...(parsed.settings ?? {}) },
    });
    return { ok: true, data: merged };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Unable to parse JSON backup.',
    };
  }
}
