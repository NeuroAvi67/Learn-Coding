import {
  BossChallenge,
  LanguageId,
  MissionLesson,
  PlayerProgress,
  ProgrammingWorld,
  ProjectLabItem,
} from '../../types/codeverse';
import { BOSS_CHALLENGES, PROJECT_LAB_ITEMS } from './bossAndProjects';
import { PYTHON_WORLD } from './pythonWorld';
import { SYSTEMS_AND_DATA_WORLDS } from './systemsAndDataWorlds';
import { WEB_WORLDS } from './webWorlds';

// Order matches requested 10 worlds: Python, JavaScript, C, C++, Java, HTML, CSS, SQL, TypeScript, Rust
const jsWorld = WEB_WORLDS.find((w) => w.id === 'javascript')!;
const tsWorld = WEB_WORLDS.find((w) => w.id === 'typescript')!;
const htmlWorld = WEB_WORLDS.find((w) => w.id === 'html')!;
const cssWorld = WEB_WORLDS.find((w) => w.id === 'css')!;
const cWorld = SYSTEMS_AND_DATA_WORLDS.find((w) => w.id === 'c')!;
const cppWorld = SYSTEMS_AND_DATA_WORLDS.find((w) => w.id === 'cpp')!;
const javaWorld = SYSTEMS_AND_DATA_WORLDS.find((w) => w.id === 'java')!;
const sqlWorld = SYSTEMS_AND_DATA_WORLDS.find((w) => w.id === 'sql')!;
const rustWorld = SYSTEMS_AND_DATA_WORLDS.find((w) => w.id === 'rust')!;

export const ALL_WORLDS: ProgrammingWorld[] = [
  PYTHON_WORLD,
  jsWorld,
  cWorld,
  cppWorld,
  javaWorld,
  htmlWorld,
  cssWorld,
  sqlWorld,
  tsWorld,
  rustWorld,
];

export { BOSS_CHALLENGES, PROJECT_LAB_ITEMS };

export function getWorldById(id: LanguageId): ProgrammingWorld {
  return ALL_WORLDS.find((w) => w.id === id) ?? PYTHON_WORLD;
}

export function getAllLessons(): MissionLesson[] {
  return ALL_WORLDS.flatMap((w) => w.chapters.flatMap((c) => c.lessons));
}

export function getLessonById(lessonId: string): MissionLesson | undefined {
  return getAllLessons().find((l) => l.id === lessonId);
}

export function getBossById(bossId: string): BossChallenge | undefined {
  return BOSS_CHALLENGES.find((b) => b.id === bossId);
}

export function getWorldCompletionStats(
  world: ProgrammingWorld,
  progress: PlayerProgress
): {
  completedLessons: number;
  totalLessons: number;
  bossCompleted: boolean;
  percent: number;
  isMastered: boolean;
} {
  const lessons = world.chapters.flatMap((c) => c.lessons);
  const totalLessons = lessons.length;
  const completedLessons = lessons.filter(
    (l) => progress.lessonProgress[l.id]?.completed
  ).length;
  const worldBosses = BOSS_CHALLENGES.filter((b) => b.worldId === world.id);
  const bossCompleted =
    worldBosses.length > 0 &&
    worldBosses.every((b) => progress.completedBossIds.includes(b.id));

  const totalUnits = totalLessons + worldBosses.length;
  const doneUnits =
    completedLessons +
    worldBosses.filter((b) => progress.completedBossIds.includes(b.id)).length;
  const percent = totalUnits === 0 ? 0 : Math.round((doneUnits / totalUnits) * 100);

  // Never mark a language completed merely by visiting pages: require all lessons + boss passed
  const isMastered = completedLessons === totalLessons && bossCompleted;

  return {
    completedLessons,
    totalLessons,
    bossCompleted,
    percent,
    isMastered,
  };
}

export interface DailyChallengeDef {
  id: string;
  title: string;
  worldId: LanguageId;
  prompt: string;
  starterCode: string;
  hint: string;
  testCases: MissionLesson['practicalChallenge']['testCases'];
}

export const DAILY_CHALLENGES: DailyChallengeDef[] = [
  {
    id: 'dc-js-palindrome',
    title: 'Symmetric Signal Verifier',
    worldId: 'javascript',
    prompt: 'Write `isPalindrome(str)` ignoring case and spaces (`"Race car"` -> `true`). Log `isPalindrome("Race car")`.',
    starterCode: 'function isPalindrome(str) {\n  // Normalize and compare reverse\n}\nconsole.log(isPalindrome("Race car"));\n',
    hint: 'Use `const clean = str.toLowerCase().replace(/\\s+/g, "");` and compare with `[...clean].reverse().join("")`.',
    testCases: [
      { id: 'dc-1', description: 'Logs true', expectedOutputContains: 'true' },
      { id: 'dc-2', description: 'Handles non-palindromes accurately', assertionCode: 'if (isPalindrome("code") !== false || isPalindrome("Level") !== true) throw new Error("Failed");' },
    ],
  },
  {
    id: 'dc-py-fizz',
    title: 'Orbital Pulse Classifier',
    worldId: 'python',
    prompt: 'Write `pulse(n)` returning `"CodeVerse"` if divisible by 15, `"Code"` if by 3, `"Verse"` if by 5, else `str(n)`. Print `pulse(30)`.',
    starterCode: 'def pulse(n):\n    # Check divisibility\n    pass\n\nprint(pulse(30))\n',
    hint: 'Check `n % 15 == 0` before checking `3` and `5`.',
    testCases: [
      { id: 'dc-py-1', description: 'Prints CodeVerse', expectedOutputContains: 'CodeVerse' },
      { id: 'dc-py-2', description: 'Handles 3, 5, and 7', assertionCode: 'assert pulse(9) == "Code" and pulse(10) == "Verse" and pulse(7) == "7"' },
    ],
  },
  {
    id: 'dc-sql-top',
    title: 'Top Crew Telemetry Query',
    worldId: 'sql',
    prompt: 'Query `name` and `xp` of the top 2 highest-XP members from `crew`.',
    starterCode: 'SELECT name, xp\nFROM crew\nORDER BY xp DESC\nLIMIT 2;',
    hint: 'Order by `xp DESC` and apply `LIMIT 2`.',
    testCases: [
      { id: 'dc-sql-1', description: 'Returns top 2 crew members', sqlAssert: { exactRows: 2, mustIncludeColumns: ['name', 'xp'] } },
    ],
  },
];

export function getTodaysDailyChallenge(dateStr: string): DailyChallengeDef {
  let hash = 0;
  for (let i = 0; i < dateStr.length; i++) {
    hash = (hash * 31 + dateStr.charCodeAt(i)) % 100000;
  }
  return DAILY_CHALLENGES[hash % DAILY_CHALLENGES.length];
}
