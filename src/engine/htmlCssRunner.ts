import { ExecutionResult, ExecutionTestResult, TestCase } from '../types/codeverse';

export async function runHtmlCssInSandbox(
  code: string,
  testCases: TestCase[] = []
): Promise<ExecutionResult> {
  const start = performance.now();
  const fullDoc = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 16px; background: #090d16; color: #e2e8f0; font-family: system-ui, -apple-system, sans-serif; }
</style>
</head>
<body>
${code}
</body>
</html>`;

  // Measure real DOM & computed styles using an isolated hidden iframe
  const testResults: ExecutionTestResult[] = await new Promise((resolve) => {
    if (testCases.length === 0) {
      resolve([]);
      return;
    }

    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.left = '-9999px';
    iframe.style.width = '800px';
    iframe.style.height = '600px';
    iframe.setAttribute('sandbox', 'allow-same-origin');
    document.body.appendChild(iframe);

    const cleanup = () => {
      if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
    };

    iframe.onload = () => {
      try {
        const doc = iframe.contentDocument;
        const win = iframe.contentWindow;
        if (!doc || !win) {
          cleanup();
          resolve(
            testCases.map((tc) => ({
              testId: tc.id,
              description: tc.description,
              passed: false,
              message: 'Could not inspect sandbox DOM.',
            }))
          );
          return;
        }

        const results: ExecutionTestResult[] = testCases.map((tc) => {
          const failures: string[] = [];
          if (tc.requiredPatterns) {
            for (const rp of tc.requiredPatterns) {
              if (!new RegExp(rp.pattern, 'm').test(code)) {
                failures.push(rp.message);
              }
            }
          }
          if (tc.domAssert) {
            const da = tc.domAssert;
            const els = doc.querySelectorAll(da.selector);
            if (da.minCount !== undefined && els.length < da.minCount) {
              failures.push(`Expected at least ${da.minCount} element(s) matching "${da.selector}", found ${els.length}.`);
            } else if (els.length === 0) {
              failures.push(`No element matched selector "${da.selector}".`);
            }
            if (els.length > 0 && da.textContains) {
              const hasText = Array.from(els).some((el) =>
                (el.textContent || '').includes(da.textContains!)
              );
              if (!hasText) {
                failures.push(`Expected "${da.selector}" text to include "${da.textContains}".`);
              }
            }
            if (els.length > 0 && da.requiredStyleProp) {
              const computed = win.getComputedStyle(els[0]);
              const actual = computed.getPropertyValue(da.requiredStyleProp.prop) || '';
              if (!actual.toLowerCase().includes(da.requiredStyleProp.includes.toLowerCase())) {
                failures.push(
                  `Expected computed ${da.requiredStyleProp.prop} to include "${da.requiredStyleProp.includes}", got "${actual}".`
                );
              }
            }
          }
          return {
            testId: tc.id,
            description: tc.description,
            passed: failures.length === 0,
            message: failures.length === 0 ? 'Passed' : failures.join(' '),
          };
        });

        cleanup();
        resolve(results);
      } catch {
        cleanup();
        resolve(
          testCases.map((tc) => ({
            testId: tc.id,
            description: tc.description,
            passed: false,
            message: 'DOM assertion error.',
          }))
        );
      }
    };

    iframe.srcdoc = fullDoc;
  });

  return {
    success: true,
    executedNatively: true,
    engineName: 'Live Sandboxed DOM & Computed Style Inspector',
    stdout: 'Rendered live HTML/CSS preview inside isolated iframe.',
    stderr: '',
    htmlPreviewDoc: fullDoc,
    testResults,
    allTestsPassed: testResults.length === 0 || testResults.every((t) => t.passed),
    executionTimeMs: Math.round(performance.now() - start),
  };
}
