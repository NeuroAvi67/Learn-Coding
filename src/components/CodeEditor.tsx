import React, { useMemo, useRef } from 'react';
import { LanguageId } from '../types/codeverse';

interface CodeEditorProps {
  value: string;
  onChange: (next: string) => void;
  language: LanguageId;
  onRun?: () => void;
  minHeight?: string;
  fontSize?: 'sm' | 'md' | 'lg';
  ariaLabel?: string;
}

const KEYWORDS_BY_LANG: Record<LanguageId, Set<string>> = {
  python: new Set([
    'def', 'return', 'if', 'elif', 'else', 'for', 'while', 'in', 'not', 'and', 'or',
    'class', 'import', 'from', 'as', 'try', 'except', 'finally', 'with', 'pass',
    'break', 'continue', 'True', 'False', 'None', 'lambda', 'is', 'assert',
  ]),
  javascript: new Set([
    'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'of', 'in',
    'while', 'switch', 'case', 'default', 'break', 'continue', 'class', 'extends',
    'new', 'this', 'async', 'await', 'try', 'catch', 'throw', 'true', 'false', 'null',
    'undefined', 'typeof', 'import', 'export',
  ]),
  typescript: new Set([
    'const', 'let', 'function', 'return', 'if', 'else', 'for', 'of', 'in', 'while',
    'switch', 'case', 'default', 'break', 'class', 'implements', 'interface', 'type',
    'extends', 'new', 'this', 'async', 'await', 'try', 'catch', 'throw', 'true',
    'false', 'null', 'undefined', 'typeof', 'readonly', 'private', 'public', 'unknown',
  ]),
  c: new Set([
    'int', 'double', 'float', 'char', 'void', 'const', 'struct', 'typedef', 'return',
    'if', 'else', 'for', 'while', 'switch', 'case', 'break', 'continue', 'sizeof',
    'NULL', '#include', 'define',
  ]),
  cpp: new Set([
    'int', 'double', 'float', 'char', 'void', 'bool', 'auto', 'const', 'struct',
    'class', 'public', 'private', 'template', 'typename', 'return', 'if', 'else',
    'for', 'while', 'using', 'namespace', 'true', 'false', '#include', 'std',
  ]),
  java: new Set([
    'public', 'private', 'protected', 'static', 'final', 'void', 'class', 'interface',
    'implements', 'extends', 'new', 'return', 'if', 'else', 'for', 'while', 'try',
    'catch', 'throw', 'throws', 'import', 'true', 'false', 'null', 'int', 'boolean', 'var',
  ]),
  rust: new Set([
    'fn', 'let', 'mut', 'struct', 'enum', 'impl', 'match', 'if', 'else', 'for', 'in',
    'while', 'loop', 'return', 'pub', 'use', 'mod', 'true', 'false', 'Some', 'None',
    'Ok', 'Err', 'Result', 'Option', 'String', 'i32', 'f64', 'usize', 'u8',
  ]),
  sql: new Set([
    'SELECT', 'FROM', 'WHERE', 'AND', 'OR', 'INNER', 'LEFT', 'JOIN', 'ON', 'GROUP',
    'BY', 'HAVING', 'ORDER', 'ASC', 'DESC', 'LIMIT', 'AS', 'COUNT', 'SUM', 'AVG',
    'MIN', 'MAX', 'DISTINCT', 'CREATE', 'TABLE', 'INSERT', 'INTO', 'VALUES', 'LIKE',
    'IS', 'NOT', 'NULL',
  ]),
  html: new Set([
    'html', 'head', 'body', 'header', 'nav', 'main', 'section', 'article', 'aside',
    'footer', 'div', 'span', 'h1', 'h2', 'h3', 'p', 'a', 'ul', 'ol', 'li', 'form',
    'label', 'input', 'button', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'figure',
    'figcaption', 'svg', 'style',
  ]),
  css: new Set([
    'display', 'grid', 'flex', 'color', 'background', 'background-color', 'padding',
    'margin', 'border', 'border-radius', 'gap', 'grid-template-columns', 'justify-content',
    'align-items', 'font-size', 'font-weight', 'line-height', 'box-sizing', 'transition',
    'transform', 'cursor', 'var', 'repeat', 'root',
  ]),
};

function highlightLine(line: string, lang: LanguageId): React.ReactNode[] {
  const kwSet = KEYWORDS_BY_LANG[lang];
  const commentChar = lang === 'python' ? '#' : lang === 'sql' ? '--' : '//';

  // Quick comment check for single-line comments outside strings
  if (lang === 'html' || lang === 'css') {
    const tokens = line.split(/(<\/?[a-zA-Z0-9-]+|\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->|"[^"]*"|'[^']*'|\b[a-zA-Z-]+\b|\d+(?:px|rem|em|%)?)/g);
    return tokens.filter(Boolean).map((tok, i) => {
      if (tok.startsWith('<!--') || tok.startsWith('/*')) {
        return <span key={i} className="text-slate-500 italic">{tok}</span>;
      }
      if (tok.startsWith('"') || tok.startsWith("'")) {
        return <span key={i} className="text-emerald-300">{tok}</span>;
      }
      if (tok.startsWith('<')) {
        return <span key={i} className="text-sky-400">{tok}</span>;
      }
      if (kwSet.has(tok)) {
        return <span key={i} className="text-violet-300">{tok}</span>;
      }
      if (/^\d/.test(tok)) {
        return <span key={i} className="text-amber-300">{tok}</span>;
      }
      return <span key={i}>{tok}</span>;
    });
  }

  const parts = line.split(
    /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|#.*|--.*|\/\/.*|\b[A-Za-z_#][\w]*\b|\b\d+(?:\.\d+)?\b)/g
  );

  let inComment = false;
  return parts.filter(Boolean).map((tok, i) => {
    if (inComment) {
      return <span key={i} className="text-slate-500 italic">{tok}</span>;
    }
    if (
      (commentChar === '#' && tok.startsWith('#') && !tok.startsWith('#include')) ||
      (commentChar === '//' && tok.startsWith('//')) ||
      (commentChar === '--' && tok.startsWith('--'))
    ) {
      inComment = true;
      return <span key={i} className="text-slate-500 italic">{tok}</span>;
    }
    if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith('`')) {
      return <span key={i} className="text-emerald-300">{tok}</span>;
    }
    const checkKey = lang === 'sql' ? tok.toUpperCase() : tok;
    if (kwSet.has(checkKey)) {
      return <span key={i} className="text-sky-400 font-medium">{tok}</span>;
    }
    if (/^\d/.test(tok)) {
      return <span key={i} className="text-amber-300">{tok}</span>;
    }
    return <span key={i}>{tok}</span>;
  });
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  value,
  onChange,
  language,
  onRun,
  minHeight = '260px',
  fontSize = 'md',
  ariaLabel = 'Code editor',
}) => {
  const preRef = useRef<HTMLPreElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const lines = useMemo(() => value.split('\n'), [value]);

  const textSizeClass =
    fontSize === 'sm' ? 'text-xs leading-5' : fontSize === 'lg' ? 'text-base leading-7' : 'text-[13.5px] leading-6';

  const handleScroll = () => {
    if (textareaRef.current && preRef.current) {
      preRef.current.scrollTop = textareaRef.current.scrollTop;
      preRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      onRun?.();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const el = e.currentTarget;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const indent = language === 'python' || language === 'c' || language === 'cpp' || language === 'java' || language === 'rust' ? '    ' : '  ';
      const nextValue = value.slice(0, start) + indent + value.slice(end);
      onChange(nextValue);
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + indent.length;
      });
    }
  };

  return (
    <div
      className="relative flex overflow-hidden rounded-lg border border-slate-800 bg-[#050811] focus-within:border-sky-500/60 transition-colors"
      style={{ minHeight }}
    >
      {/* Line numbers gutter */}
      <div
        aria-hidden="true"
        className={`select-none border-r border-slate-800/80 bg-[#070b17] px-3 py-3 text-right font-mono text-slate-600 tabular-nums ${textSizeClass}`}
      >
        {lines.map((_, idx) => (
          <div key={idx}>{idx + 1}</div>
        ))}
      </div>

      {/* Layered highlight + editable textarea */}
      <div className="relative flex-1 overflow-hidden">
        <pre
          ref={preRef}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 m-0 overflow-hidden whitespace-pre p-3 font-mono text-slate-200 ${textSizeClass}`}
        >
          {lines.map((line, idx) => (
            <div key={idx} className="min-h-[1.25em]">
              {line.length ? highlightLine(line, language) : '\u200B'}
            </div>
          ))}
        </pre>

        <textarea
          ref={textareaRef}
          aria-label={ariaLabel}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onScroll={handleScroll}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          wrap="off"
          className={`relative z-10 h-full w-full resize-none overflow-auto bg-transparent p-3 font-mono text-transparent caret-sky-400 outline-none whitespace-pre ${textSizeClass}`}
          style={{ minHeight }}
        />
      </div>
    </div>
  );
};
