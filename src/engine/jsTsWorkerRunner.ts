import { transform } from 'sucrase';
import { ExecutionResult, ExecutionTestResult, TestCase } from '../types/codeverse';

function diagnoseJsError(errText: string): { line?: number; hint: string } {
  const lineMatch = errText.match(/<anonymous>:(\d+):(\d+)/) || errText.match(/line (\d+)/i);
  const line = lineMatch ? Number(lineMatch[1]) : undefined;

  if (errText.includes('SyntaxError')) {
    return { line, hint: 'Check for unclosed braces `{}`, parentheses `()`, or missing quotes.' };
  }
  if (errText.includes('ReferenceError')) {
    return { line, hint: 'A variable or function name was used before being declared or has a typo.' };
  }
  if (errText.includes('TypeError')) {
    return { line, hint: 'Verify the value is not `null`/`undefined` or reassigned on a `const` variable.' };
  }
  if (errText.includes('timed out')) {
    return { line, hint: 'An infinite loop was terminated after 2.5s. Check loop exit conditions.' };
  }
  return { line, hint: 'Inspect the error details and verify edge cases.' };
}

function runWorkerScript(jsCode: string, assertions: { id: string; code: string }[]): Promise<{
  ok: boolean;
  stdout: string;
  stderr: string;
  assertionErrors: Record<string, string>;
}> {
  return new Promise((resolve) => {
    const workerSource = `
      self.onmessage = async function(ev) {
        const { code, assertions } = ev.data;
        const logs = [];
        const fmt = (v) => {
          if (typeof v === 'string') return v;
          try { return JSON.stringify(v); } catch { return String(v); }
        };
        const console = {
          log: (...args) => logs.push(args.map(fmt).join(' ')),
          warn: (...args) => logs.push('[warn] ' + args.map(fmt).join(' ')),
          error: (...args) => logs.push('[error] ' + args.map(fmt).join(' '))
        };
        try {
          const AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;
          const fn = new AsyncFunction('console', code + '\\n' +
            'return async (assertCode) => { const f = new (Object.getPrototypeOf(async function(){}).constructor)("console", assertCode); return await f(console); };'
          );
          const runner = await fn(console);
          // Also allow microtasks (e.g. .then(console.log)) to flush
          await new Promise(r => setTimeout(r, 25));
          const assertionErrors = {};
          for (const a of assertions) {
            try {
              const combined = code + '\\n' + a.code;
              const af = new AsyncFunction('console', combined);
              // Silence duplicate console logs during assertion checks
              const noopConsole = { log: ()=>{}, warn: ()=>{}, error: ()=>{} };
              await af(noopConsole);
              await new Promise(r => setTimeout(r, 10));
            } catch (ae) {
              assertionErrors[a.id] = ae && ae.message ? ae.message : String(ae);
            }
          }
          self.postMessage({ ok: true, stdout: logs.join('\\n'), stderr: '', assertionErrors });
        } catch (err) {
          self.postMessage({
            ok: false,
            stdout: logs.join('\\n'),
            stderr: err && err.stack ? err.stack : String(err),
            assertionErrors: {}
          });
        }
      };
    `;

    const blob = new Blob([workerSource], { type: 'application/javascript' });
    const url = URL.createObjectURL(blob);
    const worker = new Worker(url);

    const timer = window.setTimeout(() => {
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve({
        ok: false,
        stdout: '',
        stderr: 'Execution timed out after 2500ms (possible infinite loop).',
        assertionErrors: {},
      });
    }, 2500);

    worker.onmessage = (e) => {
      window.clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve(e.data);
    };

    worker.onerror = (e) => {
      window.clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve({
        ok: false,
        stdout: '',
        stderr: e.message || 'Worker runtime error',
        assertionErrors: {},
      });
    };

    worker.postMessage({ code: jsCode, assertions });
  });
}

export async function runJsOrTsInWorker(
  language: 'javascript' | 'typescript',
  code: string,
  testCases: TestCase[] = []
): Promise<ExecutionResult> {
  const start = performance.now();
  const engineName =
    language === 'typescript'
      ? 'Sucrase TS Transpiler + Isolated Web Worker'
      : 'Sandboxed Web Worker JS Engine';

  let executableCode = code;
  if (language === 'typescript') {
    try {
      executableCode = transform(code, { transforms: ['typescript'] }).code;
    } catch (transpileErr) {
      const msg = transpileErr instanceof Error ? transpileErr.message : 'TypeScript syntax error';
      return {
        success: false,
        executedNatively: true,
        engineName,
        stdout: '',
        stderr: msg,
        diagnosticHint: 'Check your TypeScript type annotations, interfaces, and braces.',
        testResults: testCases.map((tc) => ({
          testId: tc.id,
          description: tc.description,
          passed: false,
          message: 'TypeScript compilation error',
        })),
        allTestsPassed: false,
        executionTimeMs: Math.round(performance.now() - start),
      };
    }
  }

  const assertionsToRun: { id: string; code: string }[] = [];
  for (const tc of testCases) {
    if (tc.assertionCode) {
      let aCode = tc.assertionCode;
      if (language === 'typescript') {
        try {
          aCode = transform(aCode, { transforms: ['typescript'] }).code;
        } catch {
          // Keep as-is
        }
      }
      assertionsToRun.push({ id: tc.id, code: aCode });
    }
  }

  const workerRes = await runWorkerScript(executableCode, assertionsToRun);

  if (!workerRes.ok) {
    const diag = diagnoseJsError(workerRes.stderr);
    return {
      success: false,
      executedNatively: true,
      engineName,
      stdout: workerRes.stdout,
      stderr: workerRes.stderr.split('\n').slice(0, 3).join('\n'),
      errorLine: diag.line,
      diagnosticHint: diag.hint,
      testResults: testCases.map((tc) => ({
        testId: tc.id,
        description: tc.description,
        passed: false,
        message: 'Execution error',
      })),
      allTestsPassed: false,
      executionTimeMs: Math.round(performance.now() - start),
    };
  }

  const testResults: ExecutionTestResult[] = testCases.map((tc) => {
    const failures: string[] = [];
    if (tc.expectedOutputContains && !workerRes.stdout.includes(tc.expectedOutputContains)) {
      failures.push(`Expected output to contain "${tc.expectedOutputContains}".`);
    }
    if (
      tc.expectedExactOutput !== undefined &&
      workerRes.stdout.trim() !== tc.expectedExactOutput.trim()
    ) {
      failures.push(`Expected exact output "${tc.expectedExactOutput}".`);
    }
    if (tc.requiredPatterns) {
      for (const rp of tc.requiredPatterns) {
        if (!new RegExp(rp.pattern, 'm').test(code)) {
          failures.push(rp.message);
        }
      }
    }
    if (tc.assertionCode && workerRes.assertionErrors[tc.id]) {
      failures.push(workerRes.assertionErrors[tc.id]);
    }
    return {
      testId: tc.id,
      description: tc.description,
      passed: failures.length === 0,
      message: failures.length === 0 ? 'Passed' : failures.join(' '),
    };
  });

  return {
    success: true,
    executedNatively: true,
    engineName,
    stdout: workerRes.stdout,
    stderr: '',
    testResults,
    allTestsPassed: testResults.length === 0 || testResults.every((t) => t.passed),
    executionTimeMs: Math.round(performance.now() - start),
  };
}
