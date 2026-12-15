import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Database,
  Lightbulb,
  Play,
  RotateCcw,
  Swords,
  Trophy,
} from 'lucide-react';
import { CodeEditor } from '../components/CodeEditor';
import { ExecutionConsole } from '../components/ExecutionConsole';
import { getBossById, getWorldById } from '../data/curriculum';
import { executeCode } from '../engine/executionEngine';
import { SQL_SCHEMA_GUIDE } from '../engine/sqlEngine';
import { useProgress } from '../store/ProgressContext';
import { ExecutionResult, LanguageId } from '../types/codeverse';

interface BossBattleViewProps {
  bossId: string;
  onBackToWorld: (worldId: LanguageId) => void;
}

export const BossBattleView: React.FC<BossBattleViewProps> = ({
  bossId,
  onBackToWorld,
}) => {
  const boss = getBossById(bossId);
  const { progress, recordCodeRun, completeBossChallenge } = useProgress();

  const [code, setCode] = useState(boss?.starterCode ?? '');
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    if (boss) {
      setCode(boss.starterCode);
      setResult(null);
      setShowHint(false);
    }
  }, [boss?.id]);

  if (!boss) {
    return (
      <div className="rounded-xl border border-slate-800 bg-[#0b1120] p-8 text-center">
        <p className="text-sm text-slate-300">Boss challenge not found.</p>
      </div>
    );
  }

  const world = getWorldById(boss.worldId);
  const defeated = progress.completedBossIds.includes(boss.id);

  const handleRunBoss = async () => {
    setIsRunning(true);
    recordCodeRun();
    const res = await executeCode(boss.worldId, code, boss.testCases);
    setResult(res);
    setIsRunning(false);

    if (res.success && res.allTestsPassed) {
      completeBossChallenge(boss.id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => onBackToWorld(boss.worldId)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 hover:text-sky-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to {world.name} Roadmap</span>
          </button>
          <div className="flex flex-wrap items-center gap-2 text-xs text-violet-300">
            <Swords className="h-3.5 w-3.5" />
            <span>{world.name} Boss Challenge</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">+{boss.xpReward} XP · +{boss.coinReward} Coins</span>
          </div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">{boss.title}</h1>
        </div>

        {defeated && (
          <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300">
            <Trophy className="h-4 w-4" />
            <span>Defeated · Badge Earned: {boss.badgeTitle}</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <section className="rounded-xl border border-slate-800 bg-[#0b1120] p-5 space-y-3">
            <h2 className="text-xs font-semibold text-violet-400">Boss Scenario</h2>
            <p className="text-sm leading-relaxed text-slate-200">{boss.scenario}</p>
            <div className="border-t border-slate-800/80 pt-3 text-xs text-slate-400">
              <strong className="text-slate-200">Concepts Tested: </strong>
              {boss.conceptsTested.join(' · ')}
            </div>
          </section>

          <section className="rounded-xl border border-slate-800 bg-[#0b1120] p-5 space-y-3">
            <h2 className="text-xs font-semibold text-sky-400">Victory Requirements</h2>
            <ul className="space-y-2 text-sm text-slate-300">
              {boss.requirements.map((req, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-sky-400 mt-0.5">{i + 1}.</span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </section>

          {boss.worldId === 'sql' && (
            <section className="rounded-xl border border-slate-800 bg-[#0b1120] p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-300">
                <Database className="h-4 w-4" />
                <span>Investigation Database Schema</span>
              </div>
              <div className="space-y-1 font-mono text-xs text-slate-300">
                {SQL_SCHEMA_GUIDE.map((t) => (
                  <div key={t.table}>
                    <span className="text-teal-300">{t.table}</span>({t.columns})
                  </div>
                ))}
              </div>
            </section>
          )}

          {defeated && (
            <section className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                <span>Architectural Debrief</span>
              </div>
              <p className="text-xs leading-relaxed text-emerald-100">{boss.solutionExplanation}</p>
            </section>
          )}
        </div>

        <div className="space-y-4 lg:col-span-7">
          <CodeEditor
            value={code}
            onChange={setCode}
            language={boss.worldId}
            onRun={handleRunBoss}
            fontSize={progress.settings.editorFontSize}
            minHeight="310px"
            ariaLabel={`${boss.title} solution editor`}
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={isRunning}
                onClick={handleRunBoss}
                className="inline-flex items-center gap-2 rounded-lg bg-violet-500 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-violet-400 disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>{isRunning ? 'Evaluating...' : 'Submit Boss Solution'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCode(boss.starterCode);
                  setResult(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-xs font-medium text-slate-200 hover:border-slate-500 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300 hover:text-amber-200"
            >
              <Lightbulb className="h-3.5 w-3.5" />
              <span>{showHint ? 'Hide Strategy Hint' : 'Strategy Hint'}</span>
            </button>
          </div>

          {showHint && (
            <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-100">
              <strong>Hint:</strong> {boss.hint}
            </div>
          )}

          <ExecutionConsole
            result={result}
            isRunning={isRunning}
            emptyLabel="Implement the requirements above and click Submit Boss Solution."
          />
        </div>
      </div>
    </div>
  );
};
