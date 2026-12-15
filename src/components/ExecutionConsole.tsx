import React from 'react';
import { AlertTriangle, CheckCircle2, Info, Loader2, Terminal, XCircle } from 'lucide-react';
import { ExecutionResult } from '../types/codeverse';

interface ExecutionConsoleProps {
  result: ExecutionResult | null;
  isRunning: boolean;
  emptyLabel?: string;
}

export const ExecutionConsole: React.FC<ExecutionConsoleProps> = ({
  result,
  isRunning,
  emptyLabel = 'Run your code to inspect output, test results, and diagnostics.',
}) => {
  if (isRunning) {
    return (
      <div className="rounded-lg border border-slate-800 bg-[#070b16] p-4">
        <div className="flex items-center gap-2.5 text-sm text-sky-300">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>Executing in browser sandbox (initializing runtime if needed)...</span>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="rounded-lg border border-slate-800 bg-[#070b16] p-4 text-sm text-slate-400">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-slate-500" />
          <span>{emptyLabel}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 rounded-lg border border-slate-800 bg-[#070b16] p-4">
      {/* Engine header metadata (unboxed text with typographic separators) */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2.5 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          {result.success ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          ) : (
            <XCircle className="h-4 w-4 text-rose-400" />
          )}
          <span className="font-medium text-slate-200">
            {result.success ? 'Execution Complete' : 'Execution Halted'}
          </span>
          <span aria-hidden="true">·</span>
          <span>{result.engineName}</span>
        </div>
        <span className="font-mono tabular-nums text-slate-500">{result.executionTimeMs} ms</span>
      </div>

      {!result.executedNatively && result.success && (
        <div className="flex items-start gap-2 rounded-md border border-amber-500/25 bg-amber-500/5 p-3 text-xs text-amber-200">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <span>
            Static Verification Mode: CODEVERSE verifies syntax, delimiter balance, and structural constructs honestly without simulating native binary output.
          </span>
        </div>
      )}

      {/* Standard Output */}
      {result.stdout && (
        <div>
          <div className="mb-1 text-xs font-medium text-slate-400">Console Output</div>
          <pre className="max-h-48 overflow-auto rounded-md border border-slate-800/90 bg-[#050811] p-3 font-mono text-xs leading-relaxed text-slate-100 whitespace-pre-wrap">
            {result.stdout}
          </pre>
        </div>
      )}

      {/* Error & Diagnostic Feedback */}
      {result.stderr && (
        <div className="space-y-2 rounded-md border border-rose-500/30 bg-rose-500/10 p-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-rose-300">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>
              Error Identified{result.errorLine ? ` (Line ${result.errorLine})` : ''}
            </span>
          </div>
          <pre className="overflow-auto font-mono text-xs text-rose-200 whitespace-pre-wrap">
            {result.stderr}
          </pre>
          {result.diagnosticHint && (
            <p className="text-xs leading-relaxed text-rose-100/90">
              <strong className="font-semibold text-white">Why & Hint:</strong> {result.diagnosticHint}
            </p>
          )}
        </div>
      )}

      {/* SQL Table Output */}
      {result.sqlResult && (
        <div>
          <div className="mb-1.5 text-xs font-medium text-slate-400">
            Query Result ({result.sqlResult.rows.length} rows)
          </div>
          {result.sqlResult.rows.length === 0 ? (
            <div className="rounded-md border border-slate-800 bg-[#050811] p-3 text-xs text-slate-400">
              Query returned 0 rows.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-md border border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-800 bg-slate-900/70 text-slate-300">
                  <tr>
                    {result.sqlResult.columns.map((col) => (
                      <th key={col} className="px-3 py-2 font-mono font-medium">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 bg-[#050811]">
                  {result.sqlResult.rows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-900/40">
                      {result.sqlResult!.columns.map((col) => (
                        <td key={col} className="px-3 py-2 font-mono tabular-nums text-slate-200">
                          {row[col] === null ? <span className="text-slate-500">NULL</span> : String(row[col])}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* HTML/CSS Live Sandboxed Iframe Preview */}
      {result.htmlPreviewDoc && (
        <div>
          <div className="mb-1.5 text-xs font-medium text-slate-400">Live Sandboxed Preview</div>
          <iframe
            title="HTML and CSS Preview"
            sandbox="allow-scripts"
            srcDoc={result.htmlPreviewDoc}
            className="h-52 w-full rounded-md border border-slate-800 bg-[#090d16]"
          />
        </div>
      )}

      {/* Sample Test Cases */}
      {result.testResults.length > 0 && (
        <div className="space-y-1.5 pt-1">
          <div className="text-xs font-medium text-slate-400">Verification Checks</div>
          <div className="divide-y divide-slate-800/70 rounded-md border border-slate-800 bg-[#050811]">
            {result.testResults.map((tr) => (
              <div key={tr.testId} className="flex items-start justify-between gap-3 px-3 py-2 text-xs">
                <div className="flex items-start gap-2">
                  {tr.passed ? (
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  ) : (
                    <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
                  )}
                  <div>
                    <div className={tr.passed ? 'text-slate-200' : 'text-rose-200'}>
                      {tr.description}
                    </div>
                    {!tr.passed && (
                      <div className="mt-0.5 text-rose-300/90">{tr.message}</div>
                    )}
                  </div>
                </div>
                <span className={`shrink-0 font-medium ${tr.passed ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {tr.passed ? 'Passed' : 'Failed'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
