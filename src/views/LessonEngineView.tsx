import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  HelpCircle,
  Lightbulb,
  Play,
  RotateCcw,
  Swords,
  XCircle,
} from 'lucide-react';
import { CodeEditor } from '../components/CodeEditor';
import { ExecutionConsole } from '../components/ExecutionConsole';
import { getLessonById, getWorldById } from '../data/curriculum';
import { XP_REWARDS } from '../data/gamification';
import { executeCode } from '../engine/executionEngine';
import { SQL_SCHEMA_GUIDE } from '../engine/sqlEngine';
import { useProgress } from '../store/ProgressContext';
import { ExecutionResult, LanguageId } from '../types/codeverse';

interface LessonEngineViewProps {
  lessonId: string;
  onBackToWorld: (worldId: LanguageId) => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenBoss: (bossId: string) => void;
}

export const LessonEngineView: React.FC<LessonEngineViewProps> = ({
  lessonId,
  onBackToWorld,
  onOpenLesson,
  onOpenBoss,
}) => {
  const lesson = getLessonById(lessonId);
  const {
    progress,
    markLessonPartPassed,
    recordCodeRun,
    recordQuizAttempt,
    setRecentLesson,
  } = useProgress();

  const [activeStage, setActiveStage] = useState<'exercise' | 'quiz' | 'challenge'>('exercise');
  const [exerciseCode, setExerciseCode] = useState('');
  const [challengeCode, setChallengeCode] = useState('');
  const [execResult, setExecResult] = useState<ExecutionResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  // Quiz state
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [quizFeedback, setQuizFeedback] = useState<{
    correct: boolean;
    message: string;
  } | null>(null);
  const [quizAttemptsCount, setQuizAttemptsCount] = useState(0);

  useEffect(() => {
    if (!lesson) return;
    setRecentLesson(lesson.id);
    setExerciseCode(lesson.interactiveExercise.starterCode);
    setChallengeCode(lesson.practicalChallenge.starterCode);
    setExecResult(null);
    setShowHint(progress.settings.showHintsAutomatically);
    setShowSolution(false);
    setSelectedOption(null);
    setQuizFeedback(null);
    setQuizAttemptsCount(0);
    setActiveStage('exercise');
  }, [lesson?.id]);

  if (!lesson) {
    return (
      <div className="rounded-xl border border-slate-800 bg-[#0b1120] p-8 text-center">
        <p className="text-sm text-slate-300">Lesson not found.</p>
      </div>
    );
  }

  const world = getWorldById(lesson.worldId);
  const worldLessons = world.chapters.flatMap((c) => c.lessons);
  const currentIdx = worldLessons.findIndex((l) => l.id === lesson.id);
  const nextLesson = currentIdx >= 0 && currentIdx < worldLessons.length - 1 ? worldLessons[currentIdx + 1] : null;
  const worldBossId = world.chapters.find((c) => c.bossChallengeId)?.bossChallengeId;

  const rec = progress.lessonProgress[lesson.id] ?? {
    exercisePassed: false,
    quizPassed: false,
    challengePassed: false,
    completed: false,
  };

  const handleLoadExample = (code: string) => {
    setActiveStage('exercise');
    setExerciseCode(code);
    setExecResult(null);
  };

  const handleRunActiveCode = async () => {
    setIsRunning(true);
    recordCodeRun();
    const isEx = activeStage === 'exercise';
    const currentCode = isEx ? exerciseCode : challengeCode;
    const tests = isEx
      ? lesson.interactiveExercise.testCases
      : lesson.practicalChallenge.testCases;

    const res = await executeCode(lesson.worldId, currentCode, tests);
    setExecResult(res);
    setIsRunning(false);

    if (res.success && res.allTestsPassed) {
      markLessonPartPassed(
        lesson.id,
        isEx ? 'exercise' : 'challenge',
        currentCode
      );
    }
  };

  const handleResetCode = () => {
    if (activeStage === 'exercise') {
      setExerciseCode(lesson.interactiveExercise.starterCode);
    } else if (activeStage === 'challenge') {
      setChallengeCode(lesson.practicalChallenge.starterCode);
    }
    setExecResult(null);
  };

  const handleSubmitQuiz = () => {
    if (!selectedOption) return;
    const isCorrect = selectedOption === lesson.quiz.correctOptionId;
    const isFirstTry = quizAttemptsCount === 0;
    setQuizAttemptsCount((c) => c + 1);
    recordQuizAttempt(isCorrect, isFirstTry);

    if (isCorrect) {
      setQuizFeedback({
        correct: true,
        message: lesson.quiz.explanation,
      });
      markLessonPartPassed(lesson.id, 'quiz');
    } else {
      const chosen = lesson.quiz.options.find((o) => o.id === selectedOption);
      setQuizFeedback({
        correct: false,
        message:
          chosen?.errorExplanation ||
          'That choice is incorrect. Review the hint below and try another option.',
      });
    }
  };

  const activeTask =
    activeStage === 'exercise' ? lesson.interactiveExercise : lesson.practicalChallenge;
  const activeStagePassed =
    activeStage === 'exercise'
      ? rec.exercisePassed
      : activeStage === 'quiz'
      ? rec.quizPassed
      : rec.challengePassed;

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => onBackToWorld(lesson.worldId)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 hover:text-sky-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to {world.name} Roadmap</span>
          </button>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span className="font-mono font-semibold" style={{ color: world.accentHex }}>
              {world.name} · Level {lesson.chapterLevel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{lesson.estimatedMinutes} min mission</span>
            <span aria-hidden="true">·</span>
            <span>{world.executionLabel}</span>
          </div>
          <h1 className="text-2xl font-bold text-white">{lesson.title}</h1>
        </div>

        {/* 9. Lesson Completion Assessment Status */}
        <div className="rounded-xl border border-slate-800 bg-[#0b1120] px-4 py-3 text-xs">
          <div className="mb-1.5 font-semibold text-slate-200">
            Lesson Assessment ({[rec.exercisePassed, rec.quizPassed, rec.challengePassed].filter(Boolean).length}/3)
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className={rec.exercisePassed ? 'text-emerald-400' : 'text-slate-400'}>
              {rec.exercisePassed ? '✓' : '○'} Exercise
            </span>
            <span className={rec.quizPassed ? 'text-emerald-400' : 'text-slate-400'}>
              {rec.quizPassed ? '✓' : '○'} Quiz (+{XP_REWARDS.PASS_QUIZ} XP)
            </span>
            <span className={rec.challengePassed ? 'text-emerald-400' : 'text-slate-400'}>
              {rec.challengePassed ? '✓' : '○'} Challenge (+{XP_REWARDS.SOLVE_CHALLENGE} XP)
            </span>
            {rec.completed && (
              <span className="font-semibold text-sky-300">
                · Mission Cleared (+{XP_REWARDS.COMPLETE_LESSON} XP)
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Two-Column Interactive Learning Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Structured 5-Part Concept Deck */}
        <div className="space-y-5 lg:col-span-5">
          {/* 1. Concept Explanation */}
          <section className="rounded-xl border border-slate-800 bg-[#0b1120] p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-400">
              <BookOpen className="h-4 w-4" />
              <span>01. Concept Explanation</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-200">{lesson.conceptExplanation}</p>
          </section>

          {/* 2. Why It Matters & 3. Real-World Analogy */}
          <section className="rounded-xl border border-slate-800 bg-[#0b1120] p-5 space-y-4">
            <div>
              <h2 className="text-xs font-semibold text-cyan-400">02. Why This Concept Matters</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{lesson.whyItMatters}</p>
            </div>
            <div className="border-t border-slate-800/80 pt-4">
              <h2 className="text-xs font-semibold text-violet-400">03. Real-World Analogy</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{lesson.realWorldAnalogy}</p>
            </div>
          </section>

          {/* 4. Syntax Demonstration */}
          <section className="rounded-xl border border-slate-800 bg-[#0b1120] p-5 space-y-3">
            <h2 className="text-xs font-semibold text-sky-400">04. Syntax Demonstration</h2>
            <pre className="overflow-x-auto rounded-lg border border-slate-800 bg-[#050811] p-3 font-mono text-xs leading-relaxed text-slate-100">
              {lesson.syntaxDemonstration.syntax}
            </pre>
            <ul className="space-y-1.5 text-xs leading-relaxed text-slate-300">
              {lesson.syntaxDemonstration.breakdown.map((line, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="font-mono text-sky-400">{i + 1}.</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 5. Working Code Examples */}
          <section className="rounded-xl border border-slate-800 bg-[#0b1120] p-5 space-y-3">
            <h2 className="text-xs font-semibold text-sky-400">05. Working Code Examples</h2>
            {lesson.workingExamples.map((ex, idx) => (
              <div key={idx} className="space-y-2 border-t border-slate-800/80 pt-3 first:border-t-0 first:pt-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-white">{ex.title}</span>
                  <button
                    type="button"
                    onClick={() => handleLoadExample(ex.code)}
                    className="rounded border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-medium text-sky-300 hover:border-sky-500/50 whitespace-nowrap shrink-0"
                  >
                    Load in Sandbox
                  </button>
                </div>
                <pre className="overflow-x-auto rounded-lg border border-slate-800 bg-[#050811] p-3 font-mono text-xs leading-relaxed text-slate-200">
                  {ex.code}
                </pre>
                <p className="text-xs text-slate-400">{ex.explanation}</p>
              </div>
            ))}
          </section>
        </div>

        {/* Right: Interactive Stages (6. Exercise, 7. Quiz, 8. Challenge, 9. Completion) */}
        <div className="space-y-5 lg:col-span-7">
          {/* Segmented Stage Selector */}
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-[#0b1120] p-1.5">
            {(
              [
                { id: 'exercise', label: '06. Interactive Exercise', done: rec.exercisePassed },
                { id: 'quiz', label: '07. Concept Quiz', done: rec.quizPassed },
                { id: 'challenge', label: '08. Practical Challenge', done: rec.challengePassed },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveStage(tab.id);
                  setExecResult(null);
                  setShowSolution(false);
                }}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeStage === tab.id
                    ? 'bg-sky-500 text-slate-950'
                    : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                }`}
              >
                {tab.done && (
                  <CheckCircle2
                    className={`h-3.5 w-3.5 shrink-0 ${
                      activeStage === tab.id ? 'text-slate-950' : 'text-emerald-400'
                    }`}
                  />
                )}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {activeStage === 'quiz' ? (
            /* Quiz Workspace */
            <div className="rounded-xl border border-slate-800 bg-[#0b1120] p-6 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-semibold text-violet-400">
                    <HelpCircle className="h-4 w-4" />
                    <span>Knowledge Verification · +{XP_REWARDS.PASS_QUIZ} XP</span>
                  </div>
                  <h2 className="text-lg font-bold text-white">{lesson.quiz.prompt}</h2>
                </div>
                {rec.quizPassed && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 shrink-0">
                    <CheckCircle2 className="h-4 w-4" />
                    Passed
                  </span>
                )}
              </div>

              <div className="space-y-2.5">
                {lesson.quiz.options.map((opt) => {
                  const chosen = selectedOption === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setSelectedOption(opt.id);
                        setQuizFeedback(null);
                      }}
                      className={`flex w-full items-start gap-3 rounded-lg border p-3.5 text-left text-sm transition-colors ${
                        chosen
                          ? 'border-sky-500 bg-sky-500/10 text-white'
                          : 'border-slate-800 bg-[#070b16] text-slate-300 hover:border-slate-700 hover:text-white'
                      }`}
                    >
                      <span className="mt-0.5 font-mono text-xs font-bold uppercase text-sky-400">
                        {opt.id}.
                      </span>
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              {quizFeedback && (
                <div
                  className={`rounded-lg border p-4 text-xs leading-relaxed ${
                    quizFeedback.correct
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-100'
                      : 'border-rose-500/40 bg-rose-500/10 text-rose-100'
                  }`}
                >
                  <div className="mb-1 flex items-center gap-2 font-semibold">
                    {quizFeedback.correct ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                        <span>Correct! +{XP_REWARDS.PASS_QUIZ} XP</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 text-rose-400" />
                        <span>Not quite — review why and try again</span>
                      </>
                    )}
                  </div>
                  <p>{quizFeedback.message}</p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                <button
                  type="button"
                  onClick={() => setShowHint((h) => !h)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300 hover:text-amber-200"
                >
                  <Lightbulb className="h-4 w-4" />
                  <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
                </button>

                <button
                  type="button"
                  disabled={!selectedOption}
                  onClick={handleSubmitQuiz}
                  className="rounded-lg bg-sky-500 px-5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
                >
                  Submit Answer
                </button>
              </div>

              {showHint && (
                <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-100">
                  <strong>Hint:</strong> {lesson.quiz.hint}
                </div>
              )}
            </div>
          ) : (
            /* Coding Exercise / Practical Challenge Workspace */
            <div className="space-y-4 rounded-xl border border-slate-800 bg-[#0b1120] p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-semibold text-sky-400">
                    <Code2 className="h-4 w-4" />
                    <span>
                      {activeStage === 'exercise'
                        ? 'Interactive Coding Exercise'
                        : `Practical Challenge · +${XP_REWARDS.SOLVE_CHALLENGE} XP`}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-200">{activeTask.prompt}</p>
                </div>
                {activeStagePassed && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 shrink-0">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Passed</span>
                  </span>
                )}
              </div>

              {lesson.worldId === 'sql' && (
                <div className="rounded-lg border border-slate-800 bg-[#070b16] p-3 text-xs text-slate-400">
                  <span className="font-semibold text-teal-300">Available SQL Tables: </span>
                  {SQL_SCHEMA_GUIDE.map((t) => `${t.table}(${t.columns})`).join(' · ')}
                </div>
              )}

              <CodeEditor
                value={activeStage === 'exercise' ? exerciseCode : challengeCode}
                onChange={(val) =>
                  activeStage === 'exercise' ? setExerciseCode(val) : setChallengeCode(val)
                }
                language={lesson.worldId}
                onRun={handleRunActiveCode}
                fontSize={progress.settings.editorFontSize}
                minHeight="230px"
                ariaLabel={`${lesson.title} code editor`}
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={isRunning}
                    onClick={handleRunActiveCode}
                    className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 disabled:opacity-50 whitespace-nowrap shrink-0"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>{isRunning ? 'Running...' : 'Run & Verify'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetCode}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 hover:border-slate-500 whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset</span>
                  </button>
                </div>

                <div className="flex items-center gap-4 text-xs">
                  <button
                    type="button"
                    onClick={() => setShowHint((h) => !h)}
                    className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200"
                  >
                    <Lightbulb className="h-3.5 w-3.5" />
                    <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
                  </button>
                  {(activeStagePassed || execResult) && (
                    <button
                      type="button"
                      onClick={() => setShowSolution((s) => !s)}
                      className="text-sky-300 hover:text-sky-200"
                    >
                      {showSolution ? 'Hide Approach' : 'Correct Approach'}
                    </button>
                  )}
                </div>
              </div>

              {showHint && (
                <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-100">
                  <strong>Hint:</strong> {activeTask.hint}
                </div>
              )}

              {showSolution && (
                <div className="rounded-lg border border-sky-500/30 bg-sky-500/10 p-3 text-xs text-sky-100">
                  <strong>Recommended Approach:</strong> {activeTask.solutionApproach}
                </div>
              )}

              <ExecutionConsole result={execResult} isRunning={isRunning} />
            </div>
          )}

          {/* 9. Lesson Completion Card */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-[#0b1120] p-5">
            <div>
              <div className="text-xs font-semibold text-slate-400">
                09. Lesson Completion Criteria
              </div>
              <p className="mt-0.5 text-sm text-slate-200">{lesson.completionCriteria}</p>
            </div>

            {rec.completed && (
              <div className="flex flex-wrap items-center gap-2">
                {nextLesson ? (
                  <button
                    type="button"
                    onClick={() => onOpenLesson(nextLesson.id)}
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 whitespace-nowrap shrink-0"
                  >
                    <span>Next: {nextLesson.title}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : worldBossId ? (
                  <button
                    type="button"
                    onClick={() => onOpenBoss(worldBossId)}
                    className="inline-flex items-center gap-2 rounded-lg bg-violet-500 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-400 whitespace-nowrap shrink-0"
                  >
                    <Swords className="h-3.5 w-3.5" />
                    <span>Face {world.name} Boss Battle</span>
                  </button>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
