import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Database,
  Lightbulb,
  Play,
  RotateCcw,
  Zap,
} from 'lucide-react';
import { CodeEditor } from '../components/CodeEditor';
import { ExecutionConsole } from '../components/ExecutionConsole';
import {
  ALL_WORLDS,
  getTodaysDailyChallenge,
  getWorldById,
} from '../data/curriculum';
import { executeCode } from '../engine/executionEngine';
import { SQL_SCHEMA_GUIDE } from '../engine/sqlEngine';
import { useProgress } from '../store/ProgressContext';
import { getTodayIsoDate } from '../store/storage';
import { ExecutionResult, LanguageId } from '../types/codeverse';

const PLAYGROUND_TEMPLATES: Record<LanguageId, string> = {
  python: `# Python 3 Sandbox (Pyodide WebAssembly)
def fibonacci(n):
    seq = [0, 1]
    while len(seq) < n:
        seq.append(seq[-1] + seq[-2])
    return seq[:n]

print("Fibonacci:", fibonacci(8))
`,
  javascript: `// JavaScript Sandbox (Isolated Web Worker)
const missions = [
  { name: "Apollo", xp: 120 },
  { name: "Voyager", xp: 240 },
  { name: "Orion", xp: 180 }
];

const totalXp = missions.reduce((sum, m) => sum + m.xp, 0);
console.log("Total Fleet XP:", totalXp);
`,
  typescript: `// TypeScript Sandbox (Sucrase Transpiler + Web Worker)
interface Module {
  id: string;
  active: boolean;
  power: number;
}

const modules: Module[] = [
  { id: "core-a", active: true, power: 45 },
  { id: "core-b", active: false, power: 90 },
  { id: "core-c", active: true, power: 65 }
];

const activePower = modules
  .filter((m) => m.active)
  .reduce((acc, m) => acc + m.power, 0);

console.log("Active Power:", activePower);
`,
  html: `<style>
  .card {
    background: #111827;
    border: 1px solid #1e293b;
    border-radius: 12px;
    padding: 20px;
    color: #f8fafc;
  }
  .accent { color: #38bdf8; font-weight: 700; }
</style>
<section class="card">
  <h2 class="accent">Codeverse Live Sandbox</h2>
  <p>Edit this HTML and CSS to see real-time browser rendering below.</p>
</section>
`,
  css: `<style>
  .grid-demo {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
  }
  .cell {
    background: #1e293b;
    border: 1px solid #334155;
    padding: 16px;
    border-radius: 8px;
    text-align: center;
    color: #e2e8f0;
  }
</style>
<div class="grid-demo">
  <div class="cell">Flexbox</div>
  <div class="cell">CSS Grid</div>
  <div class="cell">Tokens</div>
</div>
`,
  sql: `-- In-Browser Relational SQL Sandbox
-- Tables: crew, missions, transactions, suspects, access_logs
SELECT name, role, xp
FROM crew
ORDER BY xp DESC
LIMIT 5;
`,
  c: `#include <stdio.h>

int main(void) {
    int values[4] = {10, 20, 30, 40};
    int sum = 0;
    for (int i = 0; i < 4; i++) {
        sum += values[i];
    }
    printf("Sum: %d\\n", sum);
    return 0;
}
`,
  cpp: `#include <iostream>
#include <vector>

int main() {
    std::vector<int> readings = {14, 28, 42};
    int total = 0;
    for (int r : readings) {
        total += r;
    }
    std::cout << "Total: " << total << "\\n";
    return 0;
}
`,
  java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<String> worlds = List.of("Python", "Java", "Rust");
        for (String w : worlds) {
            System.out.println("World: " + w);
        }
    }
}
`,
  rust: `fn sum_slice(items: &[i32]) -> i32 {
    items.iter().sum()
}

fn main() {
    let data = [5, 10, 15, 20];
    println!("Total: {}", sum_slice(&data));
}
`,
};

interface PlaygroundViewProps {
  initialDailyMode?: boolean;
}

export const PlaygroundView: React.FC<PlaygroundViewProps> = ({
  initialDailyMode = false,
}) => {
  const { progress, recordCodeRun, completeDailyChallenge } = useProgress();
  const todayStr = getTodayIsoDate();
  const dailyChallenge = getTodaysDailyChallenge(todayStr);
  const dailyDone = progress.dailyChallengeCompletedDate === todayStr;

  const [dailyMode, setDailyMode] = useState(initialDailyMode);
  const [selectedLang, setSelectedLang] = useState<LanguageId>(
    initialDailyMode ? dailyChallenge.worldId : progress.activeWorldId
  );
  const [code, setCode] = useState(
    initialDailyMode
      ? dailyChallenge.starterCode
      : PLAYGROUND_TEMPLATES[progress.activeWorldId]
  );
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [showSchema, setShowSchema] = useState(false);
  const [showDailyHint, setShowDailyHint] = useState(false);

  useEffect(() => {
    if (initialDailyMode) {
      setDailyMode(true);
      setSelectedLang(dailyChallenge.worldId);
      setCode(dailyChallenge.starterCode);
      setResult(null);
    }
  }, [initialDailyMode, dailyChallenge.id]);

  const activeWorld = getWorldById(selectedLang);

  const handleSelectLanguage = (lang: LanguageId) => {
    setDailyMode(false);
    setSelectedLang(lang);
    setCode(PLAYGROUND_TEMPLATES[lang]);
    setResult(null);
  };

  const handleSwitchToDaily = () => {
    setDailyMode(true);
    setSelectedLang(dailyChallenge.worldId);
    setCode(dailyChallenge.starterCode);
    setResult(null);
  };

  const handleRun = async () => {
    setIsRunning(true);
    recordCodeRun();
    const tests = dailyMode ? dailyChallenge.testCases : [];
    const res = await executeCode(selectedLang, code, tests);
    setResult(res);
    setIsRunning(false);

    if (dailyMode && res.success && res.allTestsPassed) {
      completeDailyChallenge();
    }
  };

  const handleReset = () => {
    setCode(dailyMode ? dailyChallenge.starterCode : PLAYGROUND_TEMPLATES[selectedLang]);
    setResult(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            Coding Playground
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Experiment freely across 10 languages or solve today’s Daily Challenge.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSwitchToDaily}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              dailyMode
                ? 'bg-violet-500 text-white'
                : 'border border-violet-500/40 bg-violet-500/10 text-violet-200 hover:bg-violet-500/20'
            }`}
          >
            <Zap className="h-3.5 w-3.5" />
            <span>{dailyDone ? 'Daily Challenge (Solved)' : 'Daily Challenge (+75 XP)'}</span>
          </button>
        </div>
      </div>

      {/* Language Switcher Strip */}
      <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0b1120] p-2">
        {ALL_WORLDS.map((w) => {
          const active = !dailyMode && selectedLang === w.id;
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => handleSelectLanguage(w.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-sky-500 text-slate-950'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {w.name}
            </button>
          );
        })}
      </div>

      {/* Daily Challenge Banner if active */}
      {dailyMode && (
        <div className="rounded-xl border border-violet-500/35 bg-violet-500/10 p-5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-semibold text-violet-300">
              Daily Challenge · {activeWorld.name} · +75 XP & +40 Coins
            </div>
            {dailyDone && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                Solved Today
              </span>
            )}
          </div>
          <h2 className="text-lg font-bold text-white">{dailyChallenge.title}</h2>
          <p className="text-sm text-slate-200">{dailyChallenge.prompt}</p>
          <button
            type="button"
            onClick={() => setShowDailyHint((s) => !s)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300 hover:text-amber-200"
          >
            <Lightbulb className="h-3.5 w-3.5" />
            <span>{showDailyHint ? 'Hide Hint' : 'Show Hint'}</span>
          </button>
          {showDailyHint && (
            <p className="text-xs text-amber-100">{dailyChallenge.hint}</p>
          )}
        </div>
      )}

      {/* Workspace Split */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <span>
              Runtime: <strong className="text-slate-200">{activeWorld.executionLabel}</strong>
            </span>
            <div className="flex items-center gap-3">
              {selectedLang === 'sql' && (
                <button
                  type="button"
                  onClick={() => setShowSchema((s) => !s)}
                  className="inline-flex items-center gap-1 text-teal-300 hover:text-teal-200"
                >
                  <Database className="h-3.5 w-3.5" />
                  <span>{showSchema ? 'Hide Tables' : 'View Tables'}</span>
                </button>
              )}
              <span>Ctrl/Cmd + Enter to Run</span>
            </div>
          </div>

          {selectedLang === 'sql' && showSchema && (
            <div className="rounded-lg border border-slate-800 bg-[#0b1120] p-3 text-xs space-y-1">
              {SQL_SCHEMA_GUIDE.map((t) => (
                <div key={t.table} className="font-mono text-slate-300">
                  <span className="font-semibold text-teal-300">{t.table}</span>: {t.columns}
                </div>
              ))}
            </div>
          )}

          <CodeEditor
            value={code}
            onChange={setCode}
            language={selectedLang}
            onRun={handleRun}
            fontSize={progress.settings.editorFontSize}
            minHeight="360px"
            ariaLabel={`${activeWorld.name} playground editor`}
          />

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={isRunning}
              onClick={handleRun}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>{isRunning ? 'Running...' : 'Run Code'}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-medium text-slate-200 hover:border-slate-500 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="space-y-3 lg:col-span-5">
          <div className="text-xs font-medium text-slate-400">Output & Verification Console</div>
          <ExecutionConsole
            result={result}
            isRunning={isRunning}
            emptyLabel={`Click Run Code to execute ${activeWorld.name} inside its sandbox.`}
          />
          <div className="rounded-xl border border-slate-800 bg-[#0b1120] p-4 text-xs leading-relaxed text-slate-400">
            <strong className="text-slate-200">Environment Note:</strong> {activeWorld.executionDetails}
          </div>
        </div>
      </div>
    </div>
  );
};
