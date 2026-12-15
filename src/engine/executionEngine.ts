import { ExecutionResult, LanguageId, TestCase } from '../types/codeverse';
import { runHtmlCssInSandbox } from './htmlCssRunner';
import { runJsOrTsInWorker } from './jsTsWorkerRunner';
import { runPythonInPyodide } from './pyodideRunner';
import { runSqlInBrowser } from './sqlEngine';
import { runStaticAnalyzer } from './staticAnalyzerRunner';

export async function executeCode(
  languageId: LanguageId,
  code: string,
  testCases: TestCase[] = []
): Promise<ExecutionResult> {
  switch (languageId) {
    case 'javascript':
      return runJsOrTsInWorker('javascript', code, testCases);
    case 'typescript':
      return runJsOrTsInWorker('typescript', code, testCases);
    case 'python':
      return runPythonInPyodide(code, testCases);
    case 'sql':
      return runSqlInBrowser(code, testCases);
    case 'html':
    case 'css':
      return runHtmlCssInSandbox(code, testCases);
    case 'c':
    case 'cpp':
    case 'java':
    case 'rust':
      return runStaticAnalyzer(languageId, code, testCases);
  }
}
