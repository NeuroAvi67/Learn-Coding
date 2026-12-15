export type LanguageId =
  | 'python'
  | 'javascript'
  | 'c'
  | 'cpp'
  | 'java'
  | 'html'
  | 'css'
  | 'sql'
  | 'typescript'
  | 'rust';

export type LevelTierNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export interface RankTier {
  level: LevelTierNumber;
  title:
    | 'Initiate'
    | 'Apprentice'
    | 'Explorer'
    | 'Developer'
    | 'Engineer'
    | 'Architect'
    | 'Master'
    | 'Grandmaster';
  minXp: number;
  maxXp: number;
  summary: string;
}

export type ExecutionMode =
  | 'native-js-worker'
  | 'ts-sucrase-worker'
  | 'pyodide-wasm'
  | 'html-css-iframe'
  | 'sql-relational-engine'
  | 'static-analyzer-sandbox';

export interface TestCase {
  id: string;
  description: string;
  /** Expression or assertion description */
  expectedOutputContains?: string;
  expectedExactOutput?: string;
  /** Optional JS/TS test runner snippet evaluated in sandbox after user code */
  assertionCode?: string;
  /** Required code constructs for static or hybrid verification */
  requiredPatterns?: { pattern: string; message: string }[];
  /** SQL expected rows or column assertions */
  sqlAssert?: {
    minRows?: number;
    exactRows?: number;
    mustIncludeColumns?: string[];
    mustContainValue?: string;
  };
  /** HTML/CSS DOM & style verification */
  domAssert?: {
    selector: string;
    minCount?: number;
    textContains?: string;
    requiredStyleProp?: { prop: string; includes: string };
  };
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: {
    id: string;
    label: string;
    errorExplanation?: string;
  }[];
  correctOptionId: string;
  hint: string;
  explanation: string;
}

export interface CodeExample {
  title: string;
  code: string;
  explanation: string;
}

export interface LessonExercise {
  prompt: string;
  starterCode: string;
  hint: string;
  solutionApproach: string;
  testCases: TestCase[];
}

export interface MissionLesson {
  id: string;
  worldId: LanguageId;
  chapterLevel: LevelTierNumber;
  orderInChapter: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  // 9 required learning engine components
  conceptExplanation: string;
  whyItMatters: string;
  realWorldAnalogy: string;
  syntaxDemonstration: {
    syntax: string;
    breakdown: string[];
  };
  workingExamples: CodeExample[];
  interactiveExercise: LessonExercise;
  quiz: QuizQuestion;
  practicalChallenge: LessonExercise;
  completionCriteria: string;
}

export interface WorldChapter {
  level: LevelTierNumber;
  rankName: RankTier['title'];
  chapterTitle: string;
  description: string;
  topics: string[];
  lessons: MissionLesson[];
  bossChallengeId?: string;
}

export interface ProgrammingWorld {
  id: LanguageId;
  name: string;
  shortCode: string;
  universeTitle: string;
  tagline: string;
  accentHex: string;
  secondaryHex: string;
  executionMode: ExecutionMode;
  executionLabel: string;
  executionDetails: string;
  fileExtension: string;
  chapters: WorldChapter[];
  skillNodes: SkillNode[];
}

export interface BossChallenge {
  id: string;
  worldId: LanguageId;
  chapterLevel: LevelTierNumber;
  title: string;
  subtitle: string;
  scenario: string;
  conceptsTested: string[];
  requirements: string[];
  starterCode: string;
  hint: string;
  solutionExplanation: string;
  testCases: TestCase[];
  badgeTitle: string;
  xpReward: number; // 150 XP
  coinReward: number;
}

export type ProjectDifficulty = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export interface ProjectLabItem {
  id: string;
  title: string;
  worldId: LanguageId;
  difficulty: ProjectDifficulty;
  objective: string;
  conceptsRequired: string[];
  requirements: string[];
  hints: string[];
  checklist: { id: string; label: string }[];
  evaluationCriteria: string[];
  starterCode: string;
  testCases: TestCase[];
  xpReward: number; // 250 XP
  coinReward: number;
}

export interface SkillNode {
  id: string;
  worldId: LanguageId;
  title: string;
  description: string;
  tier: LevelTierNumber;
  prerequisiteIds: string[];
  requiredLessonIds: string[];
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  category: 'Progression' | 'Mastery' | 'Consistency' | 'Creation';
  coinBonus: number;
}

export interface DailyMissionDef {
  id: string;
  title: string;
  targetCount: number;
  metric: 'lessonsCompletedToday' | 'quizzesPassedToday' | 'codeRunsToday' | 'challengesSolvedToday';
  xpReward: number;
  coinReward: number;
}

export interface WeeklyQuestDef {
  id: string;
  title: string;
  targetCount: number;
  metric: 'lessonsThisWeek' | 'bossesThisWeek' | 'projectsThisWeek';
  xpReward: number;
  coinReward: number;
}

export interface LessonProgressRecord {
  exercisePassed: boolean;
  quizPassed: boolean;
  challengePassed: boolean;
  completed: boolean;
  completedAt?: string;
  lastCode?: string;
}

export interface PlayerSettings {
  playerName: string;
  editorFontSize: 'sm' | 'md' | 'lg';
  showHintsAutomatically: boolean;
  soundEffects: boolean;
}

export interface PlayerProgress {
  version: number;
  xp: number;
  coins: number;
  streakDays: number;
  lastActiveDate: string; // YYYY-MM-DD
  todayDate: string;
  weekKey: string;
  dailyCounters: {
    lessonsCompletedToday: number;
    quizzesPassedToday: number;
    codeRunsToday: number;
    challengesSolvedToday: number;
  };
  weeklyCounters: {
    lessonsThisWeek: number;
    bossesThisWeek: number;
    projectsThisWeek: number;
  };
  claimedDailyMissions: string[];
  claimedWeeklyQuests: string[];
  dailyChallengeCompletedDate: string | null;
  lessonProgress: Record<string, LessonProgressRecord>;
  completedBossIds: string[];
  projectChecklists: Record<string, Record<string, boolean>>;
  projectCode: Record<string, string>;
  completedProjectIds: string[];
  unlockedAchievements: Record<string, string>; // id -> ISO date
  unlockedMilestoneIds: string[];
  totalCodeRuns: number;
  totalQuizAttempts: number;
  totalQuizFirstTryPasses: number;
  activeWorldId: LanguageId;
  recentLessonId: string | null;
  settings: PlayerSettings;
}

export interface ExecutionTestResult {
  testId: string;
  description: string;
  passed: boolean;
  message: string;
}

export interface ExecutionResult {
  success: boolean;
  executedNatively: boolean;
  engineName: string;
  stdout: string;
  stderr: string;
  errorLine?: number;
  diagnosticHint?: string;
  sqlResult?: {
    columns: string[];
    rows: Record<string, string | number | boolean | null>[];
  };
  htmlPreviewDoc?: string;
  testResults: ExecutionTestResult[];
  allTestsPassed: boolean;
  executionTimeMs: number;
}
