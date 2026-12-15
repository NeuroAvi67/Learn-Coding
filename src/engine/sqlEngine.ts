import { ExecutionResult, ExecutionTestResult, TestCase } from '../types/codeverse';

type Cell = string | number | boolean | null;
type Row = Record<string, Cell>;

interface SeedDatabase {
  [table: string]: Row[];
}

function getInitialDatabase(): SeedDatabase {
  return {
    crew: [
      { id: 1, name: 'Ada Lovelace', role: 'Architect', xp: 1450, world: 'Python' },
      { id: 2, name: 'Alan Turing', role: 'Engineer', xp: 1220, world: 'C' },
      { id: 3, name: 'Grace Hopper', role: 'Grandmaster', xp: 2800, world: 'SQL' },
      { id: 4, name: 'Linus Torvalds', role: 'Master', xp: 2100, world: 'Rust' },
      { id: 5, name: 'Margaret Hamilton', role: 'Architect', xp: 1680, world: 'C++' },
      { id: 6, name: 'Kai Chen', role: 'Initiate', xp: 180, world: 'JavaScript' },
    ],
    missions: [
      { id: 101, title: 'Orbit Telemetry', lead_id: 1, difficulty: 'Medium', reward_xp: 150 },
      { id: 102, title: 'Compiler Core', lead_id: 3, difficulty: 'Hard', reward_xp: 250 },
      { id: 103, title: 'Kernel Patch', lead_id: 4, difficulty: 'Hard', reward_xp: 220 },
      { id: 104, title: 'Lunar Guidance', lead_id: 5, difficulty: 'Medium', reward_xp: 180 },
    ],
    transactions: [
      { id: 1, account: 'Ada Lovelace', amount: 450, status: 'cleared', created_at: '2026-12-14' },
      { id: 2, account: 'Vesper Vance', amount: 4850, status: 'flagged', created_at: '2026-12-15' },
      { id: 3, account: 'Kai Chen', amount: 120, status: 'cleared', created_at: '2026-12-15' },
      { id: 4, account: 'Vesper Vance', amount: 650, status: 'cleared', created_at: '2026-12-12' },
      { id: 5, account: 'Grace Hopper', amount: 1900, status: 'cleared', created_at: '2026-12-13' },
    ],
    suspects: [
      { id: 10, name: 'Vesper Vance', clearance: 'Level 4', department: 'Telemetry' },
      { id: 11, name: 'Marcus Reed', clearance: 'Level 2', department: 'Operations' },
      { id: 12, name: 'Elena Rostova', clearance: 'Level 5', department: 'Security' },
    ],
    access_logs: [
      { id: 501, person_id: 11, zone: 'Lobby', logged_at: '2026-12-15 01:10' },
      { id: 502, person_id: 10, zone: 'Vault', logged_at: '2026-12-15 02:14' },
      { id: 503, person_id: 12, zone: 'Server Room', logged_at: '2026-12-15 02:05' },
    ],
  };
}

function stripSqlComments(sql: string): string {
  return sql
    .replace(/--.*$/gm, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .trim();
}

function splitTopLevelCommas(expr: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let inQuote: string | null = null;
  let current = '';
  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if (inQuote) {
      current += ch;
      if (ch === inQuote && expr[i - 1] !== '\\') inQuote = null;
    } else if (ch === "'" || ch === '"') {
      inQuote = ch;
      current += ch;
    } else if (ch === '(') {
      depth++;
      current += ch;
    } else if (ch === ')') {
      depth--;
      current += ch;
    } else if (ch === ',' && depth === 0) {
      parts.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim()) parts.push(current.trim());
  return parts;
}

function parseValue(token: string): Cell {
  const t = token.trim();
  if (/^null$/i.test(t)) return null;
  if (/^true$/i.test(t)) return true;
  if (/^false$/i.test(t)) return false;
  if ((t.startsWith("'") && t.endsWith("'")) || (t.startsWith('"') && t.endsWith('"'))) {
    return t.slice(1, -1);
  }
  if (/^-?\d+(\.\d+)?$/.test(t)) return Number(t);
  return t;
}

function resolveCol(row: Row, key: string): Cell {
  const clean = key.trim();
  if (clean in row) return row[clean];
  // Match suffix if table prefix omitted
  const short = clean.includes('.') ? clean.split('.').pop()! : clean;
  if (short in row) return row[short];
  const matchedKey = Object.keys(row).find(
    (k) => k.toLowerCase() === clean.toLowerCase() || k.split('.').pop()?.toLowerCase() === short.toLowerCase()
  );
  return matchedKey ? row[matchedKey] : undefined as unknown as Cell;
}

function evaluateCondition(row: Row, cond: string): boolean {
  const trimmed = cond.trim();
  if (!trimmed) return true;

  // Split OR at top level
  const orParts = splitLogical(trimmed, 'OR');
  if (orParts.length > 1) {
    return orParts.some((p) => evaluateCondition(row, p));
  }

  // Split AND at top level
  const andParts = splitLogical(trimmed, 'AND');
  if (andParts.length > 1) {
    return andParts.every((p) => evaluateCondition(row, p));
  }

  const unwrapped = trimmed.startsWith('(') && trimmed.endsWith(')')
    ? trimmed.slice(1, -1).trim()
    : trimmed;
  if (unwrapped !== trimmed) {
    return evaluateCondition(row, unwrapped);
  }

  // LIKE
  const likeMatch = unwrapped.match(/^([\w.]+)\s+LIKE\s+(['"].*['"])$/i);
  if (likeMatch) {
    const val = String(resolveCol(row, likeMatch[1]) ?? '');
    const pat = String(parseValue(likeMatch[2]))
      .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      .replace(/%/g, '.*')
      .replace(/_/g, '.');
    return new RegExp(`^${pat}$`, 'i').test(val);
  }

  // IS NULL / IS NOT NULL
  const nullMatch = unwrapped.match(/^([\w.]+)\s+IS\s+(NOT\s+)?NULL$/i);
  if (nullMatch) {
    const val = resolveCol(row, nullMatch[1]);
    return nullMatch[2] ? val !== null && val !== undefined : val === null || val === undefined;
  }

  // Comparison operators
  const compMatch = unwrapped.match(/^([\w.]+)\s*(=|!=|<>|>=|<=|>|<)\s*(.+)$/);
  if (!compMatch) {
    throw new Error(`Could not parse WHERE condition near: "${unwrapped}"`);
  }
  const leftVal = resolveCol(row, compMatch[1]);
  if (leftVal === undefined) {
    throw new Error(`Unknown column "${compMatch[1]}" in WHERE clause.`);
  }
  const op = compMatch[2];
  const rightRaw = compMatch[3].trim();
  const rightVal =
    (rightRaw.startsWith("'") && rightRaw.endsWith("'")) ||
    (rightRaw.startsWith('"') && rightRaw.endsWith('"')) ||
    /^-?\d+(\.\d+)?$/.test(rightRaw) ||
    /^(true|false|null)$/i.test(rightRaw)
      ? parseValue(rightRaw)
      : resolveCol(row, rightRaw);

  switch (op) {
    case '=':
      return leftVal === rightVal;
    case '!=':
    case '<>':
      return leftVal !== rightVal;
    case '>':
      return Number(leftVal) > Number(rightVal);
    case '>=':
      return Number(leftVal) >= Number(rightVal);
    case '<':
      return Number(leftVal) < Number(rightVal);
    case '<=':
      return Number(leftVal) <= Number(rightVal);
    default:
      return false;
  }
}

function splitLogical(input: string, keyword: 'AND' | 'OR'): string[] {
  const parts: string[] = [];
  let depth = 0;
  let inQuote: string | null = null;
  let lastIdx = 0;
  const regex = new RegExp(`\\b${keyword}\\b`, 'gi');

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (inQuote) {
      if (ch === inQuote && input[i - 1] !== '\\') inQuote = null;
      continue;
    }
    if (ch === "'" || ch === '"') {
      inQuote = ch;
    } else if (ch === '(') {
      depth++;
    } else if (ch === ')') {
      depth--;
    }
  }

  // Scan safely outside quotes and parens
  depth = 0;
  inQuote = null;
  let i = 0;
  while (i < input.length) {
    const ch = input[i];
    if (inQuote) {
      if (ch === inQuote && input[i - 1] !== '\\') inQuote = null;
      i++;
      continue;
    }
    if (ch === "'" || ch === '"') {
      inQuote = ch;
      i++;
      continue;
    }
    if (ch === '(') { depth++; i++; continue; }
    if (ch === ')') { depth--; i++; continue; }
    if (depth === 0) {
      regex.lastIndex = i;
      const m = regex.exec(input);
      if (m && m.index === i && (i === 0 || /\s|\)/.test(input[i - 1]))) {
        parts.push(input.slice(lastIdx, i).trim());
        i += keyword.length;
        lastIdx = i;
        continue;
      }
    }
    i++;
  }
  const tail = input.slice(lastIdx).trim();
  if (tail) parts.push(tail);
  return parts;
}

function executeSelect(stmt: string, db: SeedDatabase): { columns: string[]; rows: Row[] } {
  const normalized = stmt.replace(/\s+/g, ' ').trim();
  const match = normalized.match(
    /^SELECT\s+(DISTINCT\s+)?(.+?)\s+FROM\s+([a-zA-Z_][\w]*)(?:\s+(?:AS\s+)?([a-zA-Z_][\w]*))?(.*)$/i
  );
  if (!match) {
    throw new Error('Invalid SELECT syntax. Expected: SELECT <columns> FROM <table> ...');
  }

  const isDistinct = Boolean(match[1]);
  const selectExpr = match[2].trim();
  const baseTableName = match[3].toLowerCase();
  const baseAlias = match[4] && !/^(INNER|LEFT|JOIN|WHERE|GROUP|ORDER|LIMIT)$/i.test(match[4]) ? match[4] : baseTableName;
  let rest = (match[4] && /^(INNER|LEFT|JOIN|WHERE|GROUP|ORDER|LIMIT)$/i.test(match[4]) ? `${match[4]} ` : '') + (match[5] || '');
  rest = rest.trim();

  if (!db[baseTableName]) {
    throw new Error(`Table "${baseTableName}" does not exist. Available tables: ${Object.keys(db).join(', ')}.`);
  }

  let workingRows: Row[] = db[baseTableName].map((r) => {
    const scoped: Row = {};
    for (const [k, v] of Object.entries(r)) {
      scoped[`${baseAlias}.${k}`] = v;
      scoped[k] = v;
    }
    return scoped;
  });

  // Handle JOINs
  const joinRegex = /^(INNER\s+JOIN|LEFT\s+JOIN|JOIN)\s+([a-zA-Z_][\w]*)(?:\s+(?:AS\s+)?([a-zA-Z_][\w]*))?\s+ON\s+(.+?)(?=\s+(?:INNER\s+JOIN|LEFT\s+JOIN|JOIN|WHERE|GROUP\s+BY|ORDER\s+BY|LIMIT|$))/i;
  while (joinRegex.test(rest)) {
    const jm = rest.match(joinRegex)!;
    const joinKind = jm[1].toUpperCase();
    const joinTable = jm[2].toLowerCase();
    const joinAlias =
      jm[3] && !/^(ON)$/i.test(jm[3]) ? jm[3] : joinTable;
    const onCond = jm[4].trim();
    if (!db[joinTable]) {
      throw new Error(`Joined table "${joinTable}" does not exist.`);
    }
    const rightRows = db[joinTable];
    const nextRows: Row[] = [];
    for (const left of workingRows) {
      let matched = false;
      for (const right of rightRows) {
        const candidate: Row = { ...left };
        for (const [k, v] of Object.entries(right)) {
          candidate[`${joinAlias}.${k}`] = v;
          if (!(k in candidate)) candidate[k] = v;
        }
        if (evaluateCondition(candidate, onCond)) {
          matched = true;
          nextRows.push(candidate);
        }
      }
      if (!matched && joinKind.includes('LEFT')) {
        const nullFilled: Row = { ...left };
        if (rightRows[0]) {
          for (const k of Object.keys(rightRows[0])) {
            nullFilled[`${joinAlias}.${k}`] = null;
          }
        }
        nextRows.push(nullFilled);
      }
    }
    workingRows = nextRows;
    rest = rest.slice(jm[0].length).trim();
  }

  // Extract WHERE, GROUP BY, HAVING, ORDER BY, LIMIT
  const clauseExtract = (pattern: RegExp) => {
    const m = rest.match(pattern);
    if (!m) return null;
    rest = rest.slice(m[0].length).trim();
    return m[1].trim();
  };

  const whereClause = clauseExtract(/^WHERE\s+(.+?)(?=\s+(?:GROUP\s+BY|ORDER\s+BY|LIMIT)|$)/i);
  if (whereClause) {
    workingRows = workingRows.filter((row) => evaluateCondition(row, whereClause));
  }

  const groupByClause = clauseExtract(/^GROUP\s+BY\s+(.+?)(?=\s+(?:HAVING|ORDER\s+BY|LIMIT)|$)/i);
  const havingClause = clauseExtract(/^HAVING\s+(.+?)(?=\s+(?:ORDER\s+BY|LIMIT)|$)/i);
  const orderByClause = clauseExtract(/^ORDER\s+BY\s+(.+?)(?=\s+LIMIT|$)/i);
  const limitClause = clauseExtract(/^LIMIT\s+(\d+)$/i);

  if (rest.length > 0) {
    throw new Error(`Unexpected SQL syntax near: "${rest}"`);
  }

  const selectItems = selectExpr === '*' ? ['*'] : splitTopLevelCommas(selectExpr);
  const hasAggregate = selectItems.some((item) => /\b(COUNT|SUM|AVG|MIN|MAX)\s*\(/i.test(item));

  let projectedRows: Row[] = [];
  let columns: string[] = [];

  const computeAgg = (rowsGroup: Row[], expr: string): { label: string; value: Cell } => {
    const aliasMatch = expr.match(/^(.+?)\s+AS\s+([a-zA-Z_][\w]*)$/i);
    const core = aliasMatch ? aliasMatch[1].trim() : expr.trim();
    const label = aliasMatch ? aliasMatch[2] : core;

    const aggMatch = core.match(/^(COUNT|SUM|AVG|MIN|MAX)\s*\(\s*(\*|[\w.]+)\s*\)$/i);
    if (aggMatch) {
      const fn = aggMatch[1].toUpperCase();
      const target = aggMatch[2];
      if (fn === 'COUNT') {
        if (target === '*') return { label, value: rowsGroup.length };
        return { label, value: rowsGroup.filter((r) => resolveCol(r, target) !== null && resolveCol(r, target) !== undefined).length };
      }
      const nums = rowsGroup.map((r) => Number(resolveCol(r, target))).filter((n) => !Number.isNaN(n));
      if (nums.length === 0) return { label, value: 0 };
      if (fn === 'SUM') return { label, value: Number(nums.reduce((a, b) => a + b, 0).toFixed(2)) };
      if (fn === 'AVG') return { label, value: Number((nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2)) };
      if (fn === 'MIN') return { label, value: Math.min(...nums) };
      if (fn === 'MAX') return { label, value: Math.max(...nums) };
    }

    const val = rowsGroup[0] ? resolveCol(rowsGroup[0], core) : null;
    if (val === undefined) {
      throw new Error(`Unknown column "${core}" in SELECT list.`);
    }
    return { label, value: val };
  };

  if (groupByClause || hasAggregate) {
    const groupCols = groupByClause ? splitTopLevelCommas(groupByClause) : [];
    const groups = new Map<string, Row[]>();
    for (const r of workingRows) {
      const key = groupCols.map((gc) => String(resolveCol(r, gc))).join('||');
      const arr = groups.get(key) ?? [];
      arr.push(r);
      groups.set(key, arr);
    }
    if (groups.size === 0 && !groupByClause) {
      groups.set('__all__', []);
    }

    for (const groupRows of groups.values()) {
      const outRow: Row = {};
      for (const item of selectItems) {
        const { label, value } = computeAgg(groupRows, item);
        outRow[label] = value;
      }
      projectedRows.push(outRow);
    }
    columns = Object.keys(projectedRows[0] ?? {});
    if (havingClause) {
      projectedRows = projectedRows.filter((r) => evaluateCondition(r, havingClause));
    }
  } else if (selectItems.length === 1 && selectItems[0] === '*') {
    const sampleSource = db[baseTableName][0] ?? {};
    const rawKeys = workingRows[0]
      ? Object.keys(workingRows[0]).filter((k) => k.includes('.') || k in sampleSource)
      : [];
    // Prefer clean column names if single table, or qualified if joined
    const hasDotCols = new Set(Object.keys(workingRows[0] ?? {}).filter((k) => k.includes('.')).map((k) => k.split('.')[0]));
    columns =
      hasDotCols.size > 1
        ? rawKeys.filter((k) => k.includes('.'))
        : Object.keys(sampleSource);
    projectedRows = workingRows.map((r) => {
      const out: Row = {};
      for (const col of columns) out[col] = r[col] ?? null;
      return out;
    });
  } else {
    projectedRows = workingRows.map((r) => {
      const out: Row = {};
      for (const item of selectItems) {
        const aliasMatch = item.match(/^(.+?)\s+AS\s+([a-zA-Z_][\w]*)$/i);
        const colExpr = aliasMatch ? aliasMatch[1].trim() : item.trim();
        const colLabel = aliasMatch ? aliasMatch[2] : colExpr;
        const val = resolveCol(r, colExpr);
        if (val === undefined) {
          throw new Error(`Unknown column "${colExpr}".`);
        }
        out[colLabel] = val;
      }
      return out;
    });
    columns = selectItems.map((item) => {
      const m = item.match(/^(.+?)\s+AS\s+([a-zA-Z_][\w]*)$/i);
      return m ? m[2] : item.trim();
    });
  }

  if (isDistinct) {
    const seen = new Set<string>();
    projectedRows = projectedRows.filter((r) => {
      const sig = JSON.stringify(r);
      if (seen.has(sig)) return false;
      seen.add(sig);
      return true;
    });
  }

  if (orderByClause) {
    const orderTerms = splitTopLevelCommas(orderByClause).map((t) => {
      const om = t.match(/^(.+?)(?:\s+(ASC|DESC))?$/i)!;
      return { col: om[1].trim(), desc: om[2]?.toUpperCase() === 'DESC' };
    });
    projectedRows.sort((a, b) => {
      for (const { col, desc } of orderTerms) {
        const av = resolveCol(a, col);
        const bv = resolveCol(b, col);
        if (av === bv) continue;
        const cmp = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv));
        return desc ? -cmp : cmp;
      }
      return 0;
    });
  }

  if (limitClause) {
    const limit = Number(limitClause);
    projectedRows = projectedRows.slice(0, limit);
  }

  return { columns, rows: projectedRows };
}

export function runSqlInBrowser(code: string, testCases: TestCase[] = []): ExecutionResult {
  const start = performance.now();
  const cleanSql = stripSqlComments(code);
  if (!cleanSql) {
    return {
      success: false,
      executedNatively: true,
      engineName: 'In-Browser Relational SQL Engine',
      stdout: '',
      stderr: 'SQL query is empty. Write a SELECT statement and run again.',
      diagnosticHint: 'Try `SELECT * FROM crew;` to inspect available records.',
      testResults: [],
      allTestsPassed: false,
      executionTimeMs: 0,
    };
  }

  const db = getInitialDatabase();
  const statements = cleanSql
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean);

  let lastResult: { columns: string[]; rows: Row[] } = { columns: [], rows: [] };
  const logs: string[] = [];

  try {
    for (const stmt of statements) {
      if (/^SELECT\b/i.test(stmt)) {
        lastResult = executeSelect(stmt, db);
        logs.push(`Returned ${lastResult.rows.length} row(s) with columns: ${lastResult.columns.join(', ')}`);
      } else if (/^CREATE\s+TABLE\s+([a-zA-Z_][\w]*)/i.test(stmt)) {
        const name = stmt.match(/^CREATE\s+TABLE\s+([a-zA-Z_][\w]*)/i)![1].toLowerCase();
        db[name] = [];
        logs.push(`Created table "${name}".`);
      } else if (/^INSERT\s+INTO\s+([a-zA-Z_][\w]*)\s*\(([^)]+)\)\s*VALUES\s*\(([^)]+)\)/i.test(stmt)) {
        const im = stmt.match(/^INSERT\s+INTO\s+([a-zA-Z_][\w]*)\s*\(([^)]+)\)\s*VALUES\s*\(([^)]+)\)/i)!;
        const tbl = im[1].toLowerCase();
        if (!db[tbl]) throw new Error(`Table "${tbl}" does not exist.`);
        const cols = splitTopLevelCommas(im[2]);
        const vals = splitTopLevelCommas(im[3]).map(parseValue);
        const row: Row = {};
        cols.forEach((c, idx) => { row[c] = vals[idx] ?? null; });
        db[tbl].push(row);
        logs.push(`Inserted 1 row into "${tbl}".`);
      } else {
        throw new Error(`Unsupported or malformed SQL statement: "${stmt.slice(0, 48)}..."`);
      }
    }

    const testResults: ExecutionTestResult[] = testCases.map((tc) => {
      if (!tc.sqlAssert) {
        return { testId: tc.id, description: tc.description, passed: true, message: 'Verified' };
      }
      const sa = tc.sqlAssert;
      const problems: string[] = [];
      if (sa.minRows !== undefined && lastResult.rows.length < sa.minRows) {
        problems.push(`Expected at least ${sa.minRows} rows, got ${lastResult.rows.length}.`);
      }
      if (sa.exactRows !== undefined && lastResult.rows.length !== sa.exactRows) {
        problems.push(`Expected exactly ${sa.exactRows} row(s), got ${lastResult.rows.length}.`);
      }
      if (sa.mustIncludeColumns) {
        for (const reqCol of sa.mustIncludeColumns) {
          const short = reqCol.split('.').pop()!.toLowerCase();
          const has = lastResult.columns.some(
            (c) => c.toLowerCase() === reqCol.toLowerCase() || c.split('.').pop()!.toLowerCase() === short
          );
          if (!has) problems.push(`Missing required column "${reqCol}".`);
        }
      }
      if (sa.mustContainValue) {
        const found = lastResult.rows.some((r) =>
          Object.values(r).some((v) => String(v).includes(sa.mustContainValue!))
        );
        if (!found) problems.push(`Expected result to contain "${sa.mustContainValue}".`);
      }
      return {
        testId: tc.id,
        description: tc.description,
        passed: problems.length === 0,
        message: problems.length === 0 ? 'Passed' : problems.join(' '),
      };
    });

    const allTestsPassed = testResults.length === 0 || testResults.every((t) => t.passed);

    return {
      success: true,
      executedNatively: true,
      engineName: 'In-Browser Relational SQL Engine',
      stdout: logs.join('\n'),
      stderr: '',
      sqlResult: lastResult,
      testResults,
      allTestsPassed,
      executionTimeMs: Math.round(performance.now() - start),
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'SQL execution failed.';
    return {
      success: false,
      executedNatively: true,
      engineName: 'In-Browser Relational SQL Engine',
      stdout: logs.join('\n'),
      stderr: message,
      diagnosticHint:
        'Verify table names (crew, missions, transactions, suspects, access_logs), column names, and string quotes (\'...\').',
      testResults: testCases.map((tc) => ({
        testId: tc.id,
        description: tc.description,
        passed: false,
        message: 'Query failed to execute.',
      })),
      allTestsPassed: false,
      executionTimeMs: Math.round(performance.now() - start),
    };
  }
}

export const SQL_SCHEMA_GUIDE = [
  { table: 'crew', columns: 'id, name, role, xp, world' },
  { table: 'missions', columns: 'id, title, lead_id, difficulty, reward_xp' },
  { table: 'transactions', columns: 'id, account, amount, status, created_at' },
  { table: 'suspects', columns: 'id, name, clearance, department' },
  { table: 'access_logs', columns: 'id, person_id, zone, logged_at' },
];
