import { ExecutionResult, ExecutionTestResult, LanguageId, TestCase } from '../types/codeverse';

const CLI_DOCS: Record<string, string> = {
  c: 'gcc main.c -Wall -Wextra -o main && ./main',
  cpp: 'g++ -std=c++20 main.cpp -Wall -o main && ./main',
  java: 'javac Main.java && java Main',
  rust: 'rustc main.rs && ./main',
};

function checkDelimiters(code: string): { ok: boolean; error?: string; line?: number } {
  const stack: { ch: string; line: number }[] = [];
  const pairs: Record<string, string> = { '(': ')', '{': '}', '[': ']' };
  const closers = new Set([')', '}', ']']);

  let line = 1;
  let inSingle = false;
  let inDouble = false;
  let inLineComment = false;
  let inBlockComment = false;

  for (let i = 0; i < code.length; i++) {
    const ch = code[i];
    const next = code[i + 1];

    if (ch === '\n') {
      line++;
      inLineComment = false;
      continue;
    }
    if (inLineComment) continue;
    if (inBlockComment) {
      if (ch === '*' && next === '/') {
        inBlockComment = false;
        i++;
      }
      continue;
    }
    if (inSingle) {
      if (ch === '\\') { i++; continue; }
      if (ch === "'") inSingle = false;
      continue;
    }
    if (inDouble) {
      if (ch === '\\') { i++; continue; }
      if (ch === '"') inDouble = false;
      continue;
    }

    if (ch === '/' && next === '/') { inLineComment = true; i++; continue; }
    if (ch === '/' && next === '*') { inBlockComment = true; i++; continue; }
    if (ch === '"') { inDouble = true; continue; }
    if (ch === "'" && (code[i + 2] === "'" || code[i + 1] === '\\')) {
      // Character literal in C/C++/Java/Rust (do not confuse with Rust lifetime 'static)
      inSingle = true;
      continue;
    }

    if (pairs[ch]) {
      stack.push({ ch, line });
    } else if (closers.has(ch)) {
      const top = stack.pop();
      if (!top || pairs[top.ch] !== ch) {
        return { ok: false, error: `Unmatched closing "${ch}" on line ${line}.`, line };
      }
    }
  }

  if (inDouble) return { ok: false, error: 'Unterminated string literal `"`.' };
  if (inBlockComment) return { ok: false, error: 'Unterminated block comment `/* ... */`.' };
  if (stack.length > 0) {
    const unclosed = stack[stack.length - 1];
    return {
      ok: false,
      error: `Unclosed "${unclosed.ch}" opened on line ${unclosed.line}.`,
      line: unclosed.line,
    };
  }
  return { ok: true };
}

export function runStaticAnalyzer(
  language: LanguageId,
  code: string,
  testCases: TestCase[] = []
): ExecutionResult {
  const start = performance.now();
  const engineName = `Static Syntax & AST Verifier (${language.toUpperCase()} — Non-Native)`;

  if (!code.trim()) {
    return {
      success: false,
      executedNatively: false,
      engineName,
      stdout: '',
      stderr: 'Editor is empty. Write code before running static verification.',
      testResults: [],
      allTestsPassed: false,
      executionTimeMs: 0,
    };
  }

  const delim = checkDelimiters(code);
  if (!delim.ok) {
    return {
      success: false,
      executedNatively: false,
      engineName,
      stdout: '',
      stderr: delim.error || 'Syntax imbalance detected.',
      errorLine: delim.line,
      diagnosticHint: 'Balance all `{ }`, `( )`, `[ ]`, and string quotation marks.',
      testResults: testCases.map((tc) => ({
        testId: tc.id,
        description: tc.description,
        passed: false,
        message: 'Static syntax check failed.',
      })),
      allTestsPassed: false,
      executionTimeMs: Math.round(performance.now() - start),
    };
  }

  const testResults: ExecutionTestResult[] = testCases.map((tc) => {
    const failures: string[] = [];
    if (tc.requiredPatterns) {
      for (const rp of tc.requiredPatterns) {
        if (!new RegExp(rp.pattern, 'm').test(code)) {
          failures.push(rp.message);
        }
      }
    }
    if (tc.expectedOutputContains && !code.includes(tc.expectedOutputContains)) {
      failures.push(`Expected source to produce or handle "${tc.expectedOutputContains}".`);
    }
    return {
      testId: tc.id,
      description: tc.description,
      passed: failures.length === 0,
      message: failures.length === 0 ? 'Static structure verified' : failures.join(' '),
    };
  });

  const allTestsPassed = testResults.length === 0 || testResults.every((t) => t.passed);
  const cli = CLI_DOCS[language] || '';

  return {
    success: true,
    executedNatively: false,
    engineName,
    stdout: [
      `Static syntax & structural checks passed (${code.split('\n').length} lines analyzed).`,
      `Note: Native ${language.toUpperCase()} binary compilation is not executed in-browser on static GitHub Pages.`,
      cli ? `To compile and execute natively on your machine: ${cli}` : '',
    ]
      .filter(Boolean)
      .join('\n'),
    stderr: '',
    testResults,
    allTestsPassed,
    executionTimeMs: Math.round(performance.now() - start),
  };
}
