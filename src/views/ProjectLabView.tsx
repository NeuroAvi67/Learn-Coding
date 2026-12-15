import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CheckSquare,
  Lightbulb,
  Play,
  RotateCcw,
  Square,
} from 'lucide-react';
import { CodeEditor } from '../components/CodeEditor';
import { ExecutionConsole } from '../components/ExecutionConsole';
import { PROJECT_LAB_ITEMS, getWorldById } from '../data/curriculum';
import { executeCode } from '../engine/executionEngine';
import { useProgress } from '../store/ProgressContext';
import { ExecutionResult, ProjectDifficulty, ProjectLabItem } from '../types/codeverse';

export const ProjectLabView: React.FC = () => {
  const {
    progress,
    recordCodeRun,
    toggleProjectChecklist,
    saveProjectCode,
    completeProject,
  } = useProgress();

  const [difficultyFilter, setDifficultyFilter] = useState<'All' | ProjectDifficulty>('All');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [execResult, setExecResult] = useState<ExecutionResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [showHints, setShowHints] = useState(false);

  const selectedProject: ProjectLabItem | undefined = PROJECT_LAB_ITEMS.find(
    (p) => p.id === selectedProjectId
  );

  if (!selectedProject) {
    const visibleProjects =
      difficultyFilter === 'All'
        ? PROJECT_LAB_ITEMS
        : PROJECT_LAB_ITEMS.filter((p) => p.difficulty === difficultyFilter);

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-5">
          <div>
            <h1 className="text-2xl font-bold text-white sm:text-3xl">Project Lab</h1>
            <p className="mt-1 text-sm text-slate-400">
              Build real software modules across Beginner, Intermediate, Advanced, and Expert tiers (+250 XP each).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#0b1120] p-1">
            {(['All', 'Beginner', 'Intermediate', 'Advanced', 'Expert'] as const).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setDifficultyFilter(tier)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  difficultyFilter === tier
                    ? 'bg-sky-500 text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tier}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {visibleProjects.map((proj) => {
            const world = getWorldById(proj.worldId);
            const shipped = progress.completedProjectIds.includes(proj.id);
            const checklistMap = progress.projectChecklists[proj.id] ?? {};
            const checkedCount = proj.checklist.filter((c) => checklistMap[c.id]).length;

            return (
              <div
                key={proj.id}
                className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0b1120] p-6"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold" style={{ color: world.accentHex }}>
                      {proj.difficulty} · {world.name}
                    </span>
                    <span className="font-mono tabular-nums text-slate-400">
                      +{proj.xpReward} XP · +{proj.coinReward} Coins
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-white">{proj.title}</h2>
                  <p className="text-sm leading-relaxed text-slate-300">{proj.objective}</p>
                  <div className="text-xs text-slate-400">
                    Concepts: {proj.conceptsRequired.join(' · ')}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                  <div className="text-xs text-slate-400 tabular-nums">
                    {shipped ? (
                      <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-400">
                        <CheckCircle2 className="h-4 w-4" />
                        Project Shipped
                      </span>
                    ) : (
                      <span>
                        Checklist: {checkedCount}/{proj.checklist.length}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProjectId(proj.id);
                      setExecResult(null);
                      setShowHints(false);
                    }}
                    className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 whitespace-nowrap shrink-0"
                  >
                    <span>{shipped ? 'Open Project' : 'Build Project'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const world = getWorldById(selectedProject.worldId);
  const currentCode =
    progress.projectCode[selectedProject.id] ?? selectedProject.starterCode;
  const checklistMap = progress.projectChecklists[selectedProject.id] ?? {};
  const allChecked = selectedProject.checklist.every((c) => checklistMap[c.id]);
  const isShipped = progress.completedProjectIds.includes(selectedProject.id);

  const handleRunProject = async () => {
    setIsRunning(true);
    recordCodeRun();
    const res = await executeCode(
      selectedProject.worldId,
      currentCode,
      selectedProject.testCases
    );
    setExecResult(res);
    setIsRunning(false);

    if (res.success && res.allTestsPassed && allChecked) {
      completeProject(selectedProject.id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setSelectedProjectId(null)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 hover:text-sky-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Project Lab</span>
          </button>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span className="font-mono font-semibold" style={{ color: world.accentHex }}>
              {selectedProject.difficulty} · {world.name}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              +{selectedProject.xpReward} XP · +{selectedProject.coinReward} Coins
            </span>
          </div>
          <h1 className="text-2xl font-bold text-white">{selectedProject.title}</h1>
        </div>

        {isShipped && (
          <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300">
            <CheckCircle2 className="h-4 w-4" />
            <span>Project Verified & Shipped</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Spec & Checklist */}
        <div className="space-y-5 lg:col-span-5">
          <section className="rounded-xl border border-slate-800 bg-[#0b1120] p-5 space-y-2.5">
            <h2 className="text-xs font-semibold text-sky-400">Objective</h2>
            <p className="text-sm leading-relaxed text-slate-200">{selectedProject.objective}</p>
            <div className="border-t border-slate-800/80 pt-3 text-xs text-slate-400">
              <strong className="text-slate-200">Concepts Required: </strong>
              {selectedProject.conceptsRequired.join(' · ')}
            </div>
          </section>

          <section className="rounded-xl border border-slate-800 bg-[#0b1120] p-5 space-y-3">
            <h2 className="text-xs font-semibold text-sky-400">Requirements</h2>
            <ul className="space-y-2 text-sm text-slate-300">
              {selectedProject.requirements.map((r, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="font-mono text-xs text-sky-400 mt-0.5">{i + 1}.</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-slate-800 bg-[#0b1120] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold text-cyan-400">Completion Checklist</h2>
              <span className="font-mono text-xs tabular-nums text-slate-400">
                {selectedProject.checklist.filter((c) => checklistMap[c.id]).length}/
                {selectedProject.checklist.length}
              </span>
            </div>
            <div className="space-y-2">
              {selectedProject.checklist.map((item) => {
                const checked = Boolean(checklistMap[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleProjectChecklist(selectedProject.id, item.id)}
                    className="flex w-full items-start gap-2.5 rounded-lg border border-slate-800/80 bg-[#070b16] p-3 text-left text-xs transition-colors hover:border-slate-700"
                  >
                    {checked ? (
                      <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    ) : (
                      <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                    )}
                    <span className={checked ? 'text-slate-100' : 'text-slate-300'}>
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-slate-400">
              Check all items above and pass automated verification to claim +{selectedProject.xpReward} XP.
            </p>
          </section>

          <section className="rounded-xl border border-slate-800 bg-[#0b1120] p-5 space-y-3">
            <h2 className="text-xs font-semibold text-violet-400">Evaluation Criteria</h2>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {selectedProject.evaluationCriteria.map((ec, i) => (
                <li key={i}>· {ec}</li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setShowHints((h) => !h)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300 hover:text-amber-200"
            >
              <Lightbulb className="h-3.5 w-3.5" />
              <span>{showHints ? 'Hide Hints' : 'Show Implementation Hints'}</span>
            </button>
            {showHints && (
              <ul className="space-y-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-100">
                {selectedProject.hints.map((h, i) => (
                  <li key={i}>· {h}</li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {/* Code Workspace */}
        <div className="space-y-4 lg:col-span-7">
          <CodeEditor
            value={currentCode}
            onChange={(val) => saveProjectCode(selectedProject.id, val)}
            language={selectedProject.worldId}
            onRun={handleRunProject}
            fontSize={progress.settings.editorFontSize}
            minHeight="360px"
            ariaLabel={`${selectedProject.title} editor`}
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={isRunning}
                onClick={handleRunProject}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>{isRunning ? 'Evaluating...' : 'Run & Evaluate Project'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  saveProjectCode(selectedProject.id, selectedProject.starterCode);
                  setExecResult(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-xs font-medium text-slate-200 hover:border-slate-500 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {!allChecked && (
              <span className="text-xs text-amber-300">
                Complete the checklist items to unlock project completion XP
              </span>
            )}
          </div>

          <ExecutionConsole result={execResult} isRunning={isRunning} />
        </div>
      </div>
    </div>
  );
};
