import { ExecutionResult, ExecutionTestResult, TestCase } from '../types/codeverse';

interface PyodideInterface {
  runPythonAsync(code: string): Promise<unknown>;
  setStdout(options: { batched: (text: string) => void }): void;
  setStderr(options: { batched: (text: string) => void }): void;
}

declare global {
  interface Window {
    loadPyodide?: (opts?: { indexURL?: string }) => Promise<PyodideInterface>;
  }
}

let pyodidePromise: Promise<PyodideInterface> | null = null;

async function getPyodideRuntime(): Promise<PyodideInterface> {
  if (pyodidePromise) return pyodidePromise;

  pyodidePromise = (async () => {
    if (!window.loadPyodide) {
      await new Promise<void>((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
        script.async = true;
        script.onload = () => resolve();
        script.onerror = () =>
          reject(
            new Error(
              'Unable to download Pyodide WebAssembly runtime from cdn.jsdelivr.net. Check network access or retry.'
            )
          );
        document.head.appendChild(script);
      });
    }
    if (!window.loadPyodide) {
      throw new Error('Pyodide loader did not initialize.');
    }
    return await window.loadPyodide({
      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/',
    });
  })().catch((err) => {
    pyodidePromise = null;
    throw err;
  });

  return pyodidePromise;
}

function diagnosePythonError(stderr: string): { line?: number; hint: string } {
  const lineMatch = stderr.match(/File "<exec>", line (\d+)/);
  const line = lineMatch ? Number(lineMatch[1]) : undefined;

  if (stderr.includes('SyntaxError')) {
    return {
      line,
      hint: 'Check for missing colons `:` after if/for/def, unclosed quotes, or mismatched parentheses.',
    };
  }
  if (stderr.includes('IndentationError')) {
    return {
      line,
      hint: 'Python uses consistent 4-space indentation for blocks inside def, if, and loops.',
    };
  }
  if (stderr.includes('NameError')) {
    return {
      line,
      hint: 'A variable or function name was referenced before being defined, or misspelled.',
    };
  }
  if (stderr.includes('TypeError')) {
    return {
      line,
      hint: 'Check operand types—e.g. convert strings with `int()`/`float()` before math, or verify function argument counts.',
    };
  }
  if (stderr.includes('ZeroDivisionError')) {
    return { line, hint: 'Guard denominators against 0 before dividing.' };
  }
  if (stderr.includes('KeyError')) {
    return { line, hint: 'Use `dict.get(key, default)` when a key might be absent.' };
  }
  return { line, hint: 'Inspect the Python traceback above to locate the failing expression.' };
}

export async function runPythonInPyodide(
  code: string,
  testCases: TestCase[] = []
): Promise<ExecutionResult> {
  const start = performance.now();
  try {
    const pyodide = await getPyodideRuntime();
    const outLines: string[] = [];
    const errLines: string[] = [];

    pyodide.setStdout({ batched: (msg: string) => outLines.push(msg) });
    pyodide.setStderr({ batched: (msg: string) => errLines.push(msg) });

    // Isolate user execution in fresh namespace dict
    const wrapped = `
_cv_ns = {}
exec(${JSON.stringify(code)}, _cv_ns)
`;
    await pyodide.runPythonAsync(wrapped);
    const stdout = outLines.join('\n');

    const testResults: ExecutionTestResult[] = [];
    for (const tc of testCases) {
      let passed = true;
      const failures: string[] = [];

      if (tc.expectedOutputContains && !stdout.includes(tc.expectedOutputContains)) {
        passed = false;
        failures.push(`Expected output to contain "${tc.expectedOutputContains}".`);
      }
      if (tc.expectedExactOutput !== undefined && stdout.trim() !== tc.expectedExactOutput.trim()) {
        passed = false;
        failures.push(`Expected exact output "${tc.expectedExactOutput}", got "${stdout.trim()}".`);
      }
      if (tc.requiredPatterns) {
        for (const rp of tc.requiredPatterns) {
          if (!new RegExp(rp.pattern, 'm').test(code)) {
            passed = false;
            failures.push(rp.message);
          }
        }
      }
      if (passed && tc.assertionCode) {
        try {
          await pyodide.runPythonAsync(`exec(${JSON.stringify(tc.assertionCode)}, _cv_ns)`);
        } catch (assertErr) {
          passed = false;
          failures.push(
            assertErr instanceof Error ? assertErr.message.split('\n').pop() || 'Assertion failed' : 'Assertion failed'
          );
        }
      }

      testResults.push({
        testId: tc.id,
        description: tc.description,
        passed,
        message: passed ? 'Passed' : failures.join(' '),
      });
    }

    return {
      success: true,
      executedNatively: true,
      engineName: 'Pyodide WebAssembly Python 3',
      stdout,
      stderr: errLines.join('\n'),
      testResults,
      allTestsPassed: testResults.length === 0 || testResults.every((t) => t.passed),
      executionTimeMs: Math.round(performance.now() - start),
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Python execution failed.';
    const isNetwork = msg.includes('Unable to download Pyodide');
    const diag = diagnosePythonError(msg);
    return {
      success: false,
      executedNatively: !isNetwork,
      engineName: 'Pyodide WebAssembly Python 3',
      stdout: '',
      stderr: msg,
      errorLine: diag.line,
      diagnosticHint: isNetwork
        ? 'Pyodide WASM could not be fetched while offline/restricted. CODEVERSE will not fake execution results—retry once network access to jsdelivr CDN is available.'
        : diag.hint,
      testResults: testCases.map((tc) => ({
        testId: tc.id,
        description: tc.description,
        passed: false,
        message: isNetwork ? 'Runtime unavailable' : 'Execution halted with error',
      })),
      allTestsPassed: false,
      executionTimeMs: Math.round(performance.now() - start),
    };
  }
}
