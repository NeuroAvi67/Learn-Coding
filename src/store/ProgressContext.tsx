import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  ALL_WORLDS,
  BOSS_CHALLENGES,
  PROJECT_LAB_ITEMS,
  getAllLessons,
} from '../data/curriculum';
import {
  ACHIEVEMENTS,
  COIN_REWARDS,
  DAILY_MISSIONS,
  MILESTONES,
  WEEKLY_QUESTS,
  XP_REWARDS,
  getRankForXp,
} from '../data/gamification';
import {
  LanguageId,
  PlayerProgress,
  PlayerSettings,
} from '../types/codeverse';
import {
  LocalStorageAdapter,
  getTodayIsoDate,
  validateImportedProgress,
} from './storage';

export interface ToastNotice {
  id: string;
  title: string;
  detail: string;
}

interface ProgressContextValue {
  progress: PlayerProgress;
  rankInfo: ReturnType<typeof getRankForXp>;
  toasts: ToastNotice[];
  dismissToast: (id: string) => void;
  setActiveWorld: (worldId: LanguageId) => void;
  setRecentLesson: (lessonId: string) => void;
  recordCodeRun: () => void;
  recordQuizAttempt: (passed: boolean, firstTry: boolean) => void;
  markLessonPartPassed: (
    lessonId: string,
    part: 'exercise' | 'quiz' | 'challenge',
    savedCode?: string
  ) => { xpEarned: number; lessonJustCompleted: boolean };
  completeBossChallenge: (bossId: string) => { xpEarned: number };
  toggleProjectChecklist: (projectId: string, itemId: string) => void;
  saveProjectCode: (projectId: string, code: string) => void;
  completeProject: (projectId: string) => { xpEarned: number };
  completeDailyChallenge: () => { xpEarned: number };
  claimDailyMission: (missionId: string) => void;
  claimWeeklyQuest: (questId: string) => void;
  updateSettings: (partial: Partial<PlayerSettings>) => void;
  exportProgressJson: () => string;
  importProgressJson: (raw: string) => { ok: boolean; error?: string };
  resetAllProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function evaluateUnlocks(prev: PlayerProgress): {
  next: PlayerProgress;
  newlyUnlockedTitles: string[];
} {
  let coins = prev.coins;
  const unlockedAchievements = { ...prev.unlockedAchievements };
  const unlockedMilestoneIds = [...prev.unlockedMilestoneIds];
  const newlyUnlockedTitles: string[] = [];

  const allLessons = getAllLessons();
  const completedLessons = Object.values(prev.lessonProgress).filter((r) => r.completed).length;
  const quizzesPassed = Object.values(prev.lessonProgress).filter((r) => r.quizPassed).length;
  const challengesSolved = Object.values(prev.lessonProgress).filter((r) => r.challengePassed).length;

  const worldsWithCompletion = new Set<LanguageId>();
  for (const lesson of allLessons) {
    if (prev.lessonProgress[lesson.id]?.completed) {
      worldsWithCompletion.add(lesson.worldId);
    }
  }

  const unlockAch = (id: string) => {
    if (!unlockedAchievements[id]) {
      const def = ACHIEVEMENTS.find((a) => a.id === id);
      if (def) {
        unlockedAchievements[id] = new Date().toISOString();
        coins += def.coinBonus;
        newlyUnlockedTitles.push(`Achievement: ${def.title}`);
      }
    }
  };

  if (completedLessons >= 1) unlockAch('first_lesson');
  if (quizzesPassed >= 3) unlockAch('quiz_ace');
  if (challengesSolved >= 5) unlockAch('challenge_solver');
  if (prev.completedBossIds.length >= 1) unlockAch('boss_slayer');
  if (prev.completedProjectIds.length >= 1) unlockAch('project_architect');
  if (worldsWithCompletion.size >= 3) unlockAch('polyglot_3');
  if (worldsWithCompletion.size >= ALL_WORLDS.length) unlockAch('polyglot_all');
  if (prev.totalCodeRuns >= 15) unlockAch('sandbox_runner');
  if (prev.streakDays >= 3) unlockAch('streak_3');
  if (prev.xp >= 600) unlockAch('rank_developer');

  for (const ms of MILESTONES) {
    if (prev.xp >= ms.xpRequired && !unlockedMilestoneIds.includes(ms.id)) {
      unlockedMilestoneIds.push(ms.id);
      newlyUnlockedTitles.push(`Milestone Unlocked: ${ms.title}`);
    }
  }

  return {
    next: {
      ...prev,
      coins,
      unlockedAchievements,
      unlockedMilestoneIds,
    },
    newlyUnlockedTitles,
  };
}

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<PlayerProgress>(() => LocalStorageAdapter.load());
  const [toasts, setToasts] = useState<ToastNotice[]>([]);

  const pushToast = useCallback((title: string, detail: string) => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, title, detail }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Auto-save on every progress change
  useEffect(() => {
    LocalStorageAdapter.save(progress);
  }, [progress]);

  const mutateWithUnlocks = useCallback(
    (updater: (prev: PlayerProgress) => PlayerProgress) => {
      setProgress((prev) => {
        const updated = updater(prev);
        const { next, newlyUnlockedTitles } = evaluateUnlocks(updated);
        if (newlyUnlockedTitles.length > 0) {
          newlyUnlockedTitles.forEach((t) => {
            window.setTimeout(() => pushToast(t, 'Recorded in your CODEVERSE profile'), 60);
          });
        }
        return next;
      });
    },
    [pushToast]
  );

  const setActiveWorld = useCallback((worldId: LanguageId) => {
    setProgress((prev) => ({ ...prev, activeWorldId: worldId }));
  }, []);

  const setRecentLesson = useCallback((lessonId: string) => {
    setProgress((prev) => ({ ...prev, recentLessonId: lessonId }));
  }, []);

  const recordCodeRun = useCallback(() => {
    mutateWithUnlocks((prev) => ({
      ...prev,
      totalCodeRuns: prev.totalCodeRuns + 1,
      dailyCounters: {
        ...prev.dailyCounters,
        codeRunsToday: prev.dailyCounters.codeRunsToday + 1,
      },
    }));
  }, [mutateWithUnlocks]);

  const recordQuizAttempt = useCallback(
    (passed: boolean, firstTry: boolean) => {
      setProgress((prev) => ({
        ...prev,
        totalQuizAttempts: prev.totalQuizAttempts + 1,
        totalQuizFirstTryPasses:
          prev.totalQuizFirstTryPasses + (passed && firstTry ? 1 : 0),
      }));
    },
    []
  );

  const markLessonPartPassed = useCallback(
    (
      lessonId: string,
      part: 'exercise' | 'quiz' | 'challenge',
      savedCode?: string
    ): { xpEarned: number; lessonJustCompleted: boolean } => {
      let computedXp = 0;
      let justDone = false;

      mutateWithUnlocks((prev) => {
        const existing = prev.lessonProgress[lessonId] ?? {
          exercisePassed: false,
          quizPassed: false,
          challengePassed: false,
          completed: false,
        };

        let xpAdd = 0;
        let coinsAdd = 0;
        let quizzesPassedToday = prev.dailyCounters.quizzesPassedToday;
        let challengesSolvedToday = prev.dailyCounters.challengesSolvedToday;
        let lessonsCompletedToday = prev.dailyCounters.lessonsCompletedToday;
        let lessonsThisWeek = prev.weeklyCounters.lessonsThisWeek;

        const nextRec = {
          ...existing,
          lastCode: savedCode ?? existing.lastCode,
        };

        if (part === 'exercise') {
          nextRec.exercisePassed = true;
        }
        if (part === 'quiz' && !existing.quizPassed) {
          nextRec.quizPassed = true;
          xpAdd += XP_REWARDS.PASS_QUIZ;
          coinsAdd += COIN_REWARDS.PASS_QUIZ;
          quizzesPassedToday += 1;
        }
        if (part === 'challenge' && !existing.challengePassed) {
          nextRec.challengePassed = true;
          xpAdd += XP_REWARDS.SOLVE_CHALLENGE;
          coinsAdd += COIN_REWARDS.SOLVE_CHALLENGE;
          challengesSolvedToday += 1;
        }

        if (
          !existing.completed &&
          nextRec.exercisePassed &&
          nextRec.quizPassed &&
          nextRec.challengePassed
        ) {
          nextRec.completed = true;
          nextRec.completedAt = new Date().toISOString();
          xpAdd += XP_REWARDS.COMPLETE_LESSON;
          coinsAdd += COIN_REWARDS.COMPLETE_LESSON;
          lessonsCompletedToday += 1;
          lessonsThisWeek += 1;
          justDone = true;
        }

        computedXp = xpAdd;
        return {
          ...prev,
          xp: prev.xp + xpAdd,
          coins: prev.coins + coinsAdd,
          recentLessonId: lessonId,
          dailyCounters: {
            ...prev.dailyCounters,
            quizzesPassedToday,
            challengesSolvedToday,
            lessonsCompletedToday,
          },
          weeklyCounters: {
            ...prev.weeklyCounters,
            lessonsThisWeek,
          },
          lessonProgress: {
            ...prev.lessonProgress,
            [lessonId]: nextRec,
          },
        };
      });

      if (justDone) {
        pushToast('Mission Completed', `Earned +${XP_REWARDS.COMPLETE_LESSON} lesson completion XP!`);
      }
      return { xpEarned: computedXp, lessonJustCompleted: justDone };
    },
    [mutateWithUnlocks, pushToast]
  );

  const completeBossChallenge = useCallback(
    (bossId: string) => {
      const boss = BOSS_CHALLENGES.find((b) => b.id === bossId);
      const rewardXp = boss?.xpReward ?? XP_REWARDS.COMPLETE_BOSS;
      const rewardCoins = boss?.coinReward ?? COIN_REWARDS.COMPLETE_BOSS;
      let earned = 0;

      mutateWithUnlocks((prev) => {
        if (prev.completedBossIds.includes(bossId)) return prev;
        earned = rewardXp;
        return {
          ...prev,
          xp: prev.xp + rewardXp,
          coins: prev.coins + rewardCoins,
          completedBossIds: [...prev.completedBossIds, bossId],
          weeklyCounters: {
            ...prev.weeklyCounters,
            bossesThisWeek: prev.weeklyCounters.bossesThisWeek + 1,
          },
        };
      });

      if (earned > 0 && boss) {
        pushToast(`Boss Defeated: ${boss.badgeTitle}`, `+${earned} XP and +${rewardCoins} Coins awarded`);
      }
      return { xpEarned: earned };
    },
    [mutateWithUnlocks, pushToast]
  );

  const toggleProjectChecklist = useCallback((projectId: string, itemId: string) => {
    setProgress((prev) => {
      const currentMap = prev.projectChecklists[projectId] ?? {};
      return {
        ...prev,
        projectChecklists: {
          ...prev.projectChecklists,
          [projectId]: {
            ...currentMap,
            [itemId]: !currentMap[itemId],
          },
        },
      };
    });
  }, []);

  const saveProjectCode = useCallback((projectId: string, code: string) => {
    setProgress((prev) => ({
      ...prev,
      projectCode: {
        ...prev.projectCode,
        [projectId]: code,
      },
    }));
  }, []);

  const completeProject = useCallback(
    (projectId: string) => {
      const project = PROJECT_LAB_ITEMS.find((p) => p.id === projectId);
      const rewardXp = project?.xpReward ?? XP_REWARDS.COMPLETE_PROJECT;
      const rewardCoins = project?.coinReward ?? COIN_REWARDS.COMPLETE_PROJECT;
      let earned = 0;

      mutateWithUnlocks((prev) => {
        if (prev.completedProjectIds.includes(projectId)) return prev;
        earned = rewardXp;
        return {
          ...prev,
          xp: prev.xp + rewardXp,
          coins: prev.coins + rewardCoins,
          completedProjectIds: [...prev.completedProjectIds, projectId],
          weeklyCounters: {
            ...prev.weeklyCounters,
            projectsThisWeek: prev.weeklyCounters.projectsThisWeek + 1,
          },
        };
      });

      if (earned > 0 && project) {
        pushToast(`Project Shipped: ${project.title}`, `+${earned} XP and +${rewardCoins} Coins awarded`);
      }
      return { xpEarned: earned };
    },
    [mutateWithUnlocks, pushToast]
  );

  const completeDailyChallenge = useCallback(() => {
    const today = getTodayIsoDate();
    let earned = 0;
    mutateWithUnlocks((prev) => {
      if (prev.dailyChallengeCompletedDate === today) return prev;
      earned = XP_REWARDS.DAILY_CHALLENGE;
      return {
        ...prev,
        xp: prev.xp + XP_REWARDS.DAILY_CHALLENGE,
        coins: prev.coins + COIN_REWARDS.DAILY_CHALLENGE,
        dailyChallengeCompletedDate: today,
      };
    });
    if (earned > 0) {
      pushToast('Daily Challenge Solved', `+${XP_REWARDS.DAILY_CHALLENGE} XP and +${COIN_REWARDS.DAILY_CHALLENGE} Coins`);
    }
    return { xpEarned: earned };
  }, [mutateWithUnlocks, pushToast]);

  const claimDailyMission = useCallback(
    (missionId: string) => {
      const def = DAILY_MISSIONS.find((m) => m.id === missionId);
      if (!def) return;
      mutateWithUnlocks((prev) => {
        if (prev.claimedDailyMissions.includes(missionId)) return prev;
        if (prev.dailyCounters[def.metric] < def.targetCount) return prev;
        return {
          ...prev,
          xp: prev.xp + def.xpReward,
          coins: prev.coins + def.coinReward,
          claimedDailyMissions: [...prev.claimedDailyMissions, missionId],
        };
      });
      pushToast('Daily Mission Claimed', `+${def.xpReward} XP and +${def.coinReward} Coins`);
    },
    [mutateWithUnlocks, pushToast]
  );

  const claimWeeklyQuest = useCallback(
    (questId: string) => {
      const def = WEEKLY_QUESTS.find((q) => q.id === questId);
      if (!def) return;
      mutateWithUnlocks((prev) => {
        if (prev.claimedWeeklyQuests.includes(questId)) return prev;
        if (prev.weeklyCounters[def.metric] < def.targetCount) return prev;
        return {
          ...prev,
          xp: prev.xp + def.xpReward,
          coins: prev.coins + def.coinReward,
          claimedWeeklyQuests: [...prev.claimedWeeklyQuests, questId],
        };
      });
      pushToast('Weekly Quest Claimed', `+${def.xpReward} XP and +${def.coinReward} Coins`);
    },
    [mutateWithUnlocks, pushToast]
  );

  const updateSettings = useCallback((partial: Partial<PlayerSettings>) => {
    setProgress((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...partial },
    }));
  }, []);

  const exportProgressJson = useCallback(() => {
    return JSON.stringify(progress, null, 2);
  }, [progress]);

  const importProgressJson = useCallback(
    (raw: string): { ok: boolean; error?: string } => {
      const result = validateImportedProgress(raw);
      if (!result.ok) {
        return { ok: false, error: result.error };
      }
      setProgress(result.data);
      pushToast('Progress Restored', 'Imported player save data from JSON');
      return { ok: true };
    },
    [pushToast]
  );

  const resetAllProgress = useCallback(() => {
    const fresh = LocalStorageAdapter.clear();
    setProgress(fresh);
    pushToast('Progress Reset', 'Started a fresh CODEVERSE journey');
  }, [pushToast]);

  const rankInfo = getRankForXp(progress.xp);

  return (
    <ProgressContext.Provider
      value={{
        progress,
        rankInfo,
        toasts,
        dismissToast,
        setActiveWorld,
        setRecentLesson,
        recordCodeRun,
        recordQuizAttempt,
        markLessonPartPassed,
        completeBossChallenge,
        toggleProjectChecklist,
        saveProjectCode,
        completeProject,
        completeDailyChallenge,
        claimDailyMission,
        claimWeeklyQuest,
        updateSettings,
        exportProgressJson,
        importProgressJson,
        resetAllProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
