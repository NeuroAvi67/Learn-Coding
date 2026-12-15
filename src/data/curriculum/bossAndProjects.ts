import { BossChallenge, ProjectLabItem } from '../../types/codeverse';

export const BOSS_CHALLENGES: BossChallenge[] = [
  {
    id: 'boss-python-1',
    worldId: 'python',
    chapterLevel: 8,
    title: 'Boss: The Number Guessing Arena',
    subtitle: 'Unify loops, conditionals, functions, state tracking, and error handling.',
    scenario:
      'Build the core engine for a deterministic Number Guessing Game! Given a secret target number and a list of player guesses, validate each guess, track attempts, handle out-of-range guesses, and return a structured result dictionary.',
    conceptsTested: ['Functions', 'Loops', 'Conditionals', 'Lists & Dictionaries', 'Exception Safety'],
    requirements: [
      'Implement `play_guessing_game(secret, guesses)` accepting an integer `secret` (1–100) and a list `guesses`.',
      'Ignore non-integer or out-of-range (`< 1` or `> 100`) guesses without crashing.',
      'For valid guesses, append `"Too Low"`, `"Too High"`, or `"Correct"` to a `feedback` list.',
      'Stop processing immediately once `"Correct"` is found (`break`).',
      'Return `{"won": bool, "attempts": int, "feedback": list}` where `attempts` counts valid guesses tried.',
    ],
    starterCode: `def play_guessing_game(secret, guesses):
    feedback = []
    attempts = 0
    won = False
    # Loop over guesses, validate range 1..100, compare against secret, break when won
    
    return {"won": won, "attempts": attempts, "feedback": feedback}

print(play_guessing_game(42, [10, 999, 60, 42, 50]))
`,
    hint: 'Inside `for g in guesses:`, check `if not isinstance(g, int) or g < 1 or g > 100: continue`, increment `attempts += 1`, compare with `secret`, and `break` on equality.',
    solutionExplanation:
      'Validating inputs with `continue` guards edge cases, counting only valid attempts prevents unfair penalties, and `break` terminates cleanly as soon as the player guesses `secret`.',
    testCases: [
      {
        id: 'boss-py-1',
        description: 'Solves [10, 999, 60, 42, 50] for secret 42 in 3 valid attempts',
        assertionCode:
          'r = play_guessing_game(42, [10, 999, 60, 42, 50]); assert r == {"won": True, "attempts": 3, "feedback": ["Too Low", "Too High", "Correct"]}',
      },
      {
        id: 'boss-py-2',
        description: 'Handles loss scenario when secret is never guessed',
        assertionCode:
          'r2 = play_guessing_game(75, ["bad", 20, 80]); assert r2["won"] is False and r2["attempts"] == 2 and r2["feedback"] == ["Too Low", "Too High"]',
      },
    ],
    badgeTitle: 'Python Arena Champion',
    xpReward: 150,
    coinReward: 75,
  },
  {
    id: 'boss-js-1',
    worldId: 'javascript',
    chapterLevel: 8,
    title: 'Boss: Interactive Calculator Engine',
    subtitle: 'Build a zero-crash arithmetic & history state engine.',
    scenario:
      'Construct an object-oriented / closure-powered Calculator Engine supporting chained operations, division-by-zero protection, and an audit history log.',
    conceptsTested: ['Classes / Closures', 'Strict Conditionals', 'Error Handling', 'Arrays'],
    requirements: [
      'Implement `createCalculator()` returning an object with `apply(op, a, b)` and `history()`.',
      'Support `"add"`, `"sub"`, `"mul"`, and `"div"` operations.',
      'For division by zero (`op === "div" && b === 0`), return `"Error: Division by zero"` without adding a broken entry to numeric history.',
      'Push valid result numbers into history and return a shallow copy array from `history()`.',
    ],
    starterCode: `function createCalculator() {
  const logs = [];
  return {
    apply(op, a, b) {
      // Implement add, sub, mul, div with zero-division guard
    },
    history() {
      return [...logs];
    }
  };
}

const calc = createCalculator();
console.log(calc.apply("add", 12, 8), calc.apply("div", 10, 0), calc.history());
`,
    hint: 'Use a `switch (op)` inside `apply(op, a, b)`. Guard `if (b === 0) return "Error: Division by zero";` before dividing.',
    solutionExplanation:
      'Encapsulating `logs` inside a closure prevents external mutation while returning `[...logs]` exposes safe immutable snapshots.',
    testCases: [
      {
        id: 'boss-js-1',
        description: 'Computes add, sub, mul, div accurately',
        assertionCode:
          'const c = createCalculator(); if (c.apply("add", 5, 3) !== 8 || c.apply("sub", 9, 4) !== 5 || c.apply("mul", 3, 7) !== 21 || c.apply("div", 20, 4) !== 5) throw new Error("Arithmetic failed");',
      },
      {
        id: 'boss-js-2',
        description: 'Guards division by zero and preserves clean history',
        assertionCode:
          'const c = createCalculator(); c.apply("add", 2, 3); const err = c.apply("div", 5, 0); if (err !== "Error: Division by zero" || c.history().length !== 1) throw new Error("Zero-div or history failed");',
      },
    ],
    badgeTitle: 'JS Engine Architect',
    xpReward: 150,
    coinReward: 75,
  },
  {
    id: 'boss-html-css-1',
    worldId: 'html',
    chapterLevel: 8,
    title: 'Boss: Responsive Portfolio Showcase',
    subtitle: 'Assemble semantic landmarks, project grid cards, and responsive styling.',
    scenario:
      'Build a clean, accessible single-page developer portfolio header and 2-column CSS Grid project showcase using semantic HTML5 landmarks.',
    conceptsTested: ['Semantic HTML5', 'CSS Grid', 'Typography & Contrast', 'Accessibility'],
    requirements: [
      'Include `<header>` with an `<h1>` title and `<nav>` link.',
      'Include `<main>` with a `<section class="portfolio-grid">` using `display: grid`.',
      'Render at least 2 `<article class="project-card">` items inside `.portfolio-grid`.',
      'Include a `<footer>` landmark.',
    ],
    starterCode: `<style>
  body { margin: 0; font-family: sans-serif; background: #0f172a; color: #f8fafc; padding: 20px; }
  .portfolio-grid {
    /* Add display: grid and 2 columns */
    gap: 16px;
  }
  .project-card {
    background: #1e293b;
    padding: 16px;
    border-radius: 10px;
  }
</style>
<header>
  <h1>Alex Rivera</h1>
  <nav><a href="#work" style="color:#38bdf8;">Projects</a></nav>
</header>
<main>
  <section class="portfolio-grid" id="work">
    <article class="project-card"><h2>Telemetry UI</h2></article>
    <!-- Add second article.project-card -->
  </section>
</main>
<footer>Built in Codeverse</footer>`,
    hint: 'Add `display: grid; grid-template-columns: repeat(2, 1fr);` to `.portfolio-grid` and add a second `<article class="project-card">`.',
    solutionExplanation:
      'Combining semantic landmarks (`header`, `nav`, `main`, `article`, `footer`) with CSS Grid ensures both screen-reader clarity and responsive 2-column layout.',
    testCases: [
      {
        id: 'boss-hc-1',
        description: 'Contains header h1, nav, main, and footer landmarks',
        domAssert: { selector: 'header h1', minCount: 1 },
      },
      {
        id: 'boss-hc-2',
        description: 'Uses CSS Grid on .portfolio-grid with at least 2 project cards',
        domAssert: {
          selector: '.portfolio-grid',
          requiredStyleProp: { prop: 'display', includes: 'grid' },
        },
      },
      {
        id: 'boss-hc-3',
        description: 'Renders 2+ article.project-card elements',
        domAssert: { selector: '.portfolio-grid article.project-card', minCount: 2 },
      },
    ],
    badgeTitle: 'Semantic Layout Master',
    xpReward: 150,
    coinReward: 75,
  },
  {
    id: 'boss-css-1',
    worldId: 'css',
    chapterLevel: 8,
    title: 'Boss: Design System Control Deck',
    subtitle: 'Craft a tokenized CSS Grid & Flexbox dashboard card layout.',
    scenario:
      'Use CSS custom properties, Flexbox header alignment, and CSS Grid columns to build a cohesive dark control surface.',
    conceptsTested: ['CSS Variables', 'Flexbox', 'CSS Grid', 'Box Model'],
    requirements: [
      'Define `--panel-bg` on `:root` and apply it to `.deck-card`.',
      'Give `.deck-header` `display: flex` and `justify-content: space-between`.',
      'Give `.deck-metrics` `display: grid` with `gap: 12px`.',
    ],
    starterCode: `<style>
  :root {
    --panel-bg: #1e293b;
  }
  .deck-header {
    /* Add display: flex and justify-content: space-between */
    margin-bottom: 12px;
    color: #f8fafc;
  }
  .deck-metrics {
    /* Add display: grid and gap: 12px */
    grid-template-columns: repeat(2, 1fr);
  }
  .deck-card {
    background: var(--panel-bg);
    color: #e2e8f0;
    padding: 16px;
    border-radius: 10px;
  }
</style>
<div class="deck-header"><strong>Control Deck</strong><span>Active</span></div>
<div class="deck-metrics">
  <div class="deck-card">CPU: 14%</div>
  <div class="deck-card">Memory: 42%</div>
</div>`,
    hint: 'Add `display: flex; justify-content: space-between;` on `.deck-header` and `display: grid; gap: 12px;` on `.deck-metrics`.',
    solutionExplanation:
      'CSS variables centralize theme colors while Flexbox and Grid handle 1D and 2D layout axes cleanly.',
    testCases: [
      {
        id: 'boss-css-t1',
        description: '.deck-header uses Flexbox',
        domAssert: { selector: '.deck-header', requiredStyleProp: { prop: 'display', includes: 'flex' } },
      },
      {
        id: 'boss-css-t2',
        description: '.deck-metrics uses CSS Grid',
        domAssert: { selector: '.deck-metrics', requiredStyleProp: { prop: 'display', includes: 'grid' } },
      },
    ],
    badgeTitle: 'CSS Systems Architect',
    xpReward: 150,
    coinReward: 75,
  },
  {
    id: 'boss-sql-1',
    worldId: 'sql',
    chapterLevel: 8,
    title: 'Boss: The Midnight Data Heist',
    subtitle: 'Correlate security logs, suspects, and flagged wire transfers to expose the culprit.',
    scenario:
      'At 02:14 UTC, an unauthorized transfer drained credits from the Observatory Vault. Query `suspects`, `access_logs`, and `transactions` to uncover who entered the `Vault` after midnight AND has a `flagged` transaction over 4000.',
    conceptsTested: ['INNER JOIN', 'WHERE Multi-Predicate', 'Filtering', 'Relational Keys'],
    requirements: [
      'Join `suspects`, `access_logs`, and `transactions` (or correlate `suspects` with `access_logs` on `suspects.id = access_logs.person_id` and `transactions` on `suspects.name = transactions.account`).',
      "Filter `access_logs.zone = 'Vault'` and `transactions.status = 'flagged'` and `transactions.amount > 4000`.",
      'Return `suspects.name`, `access_logs.logged_at`, and `transactions.amount`.',
    ],
    starterCode: `SELECT suspects.name, access_logs.logged_at, transactions.amount
FROM suspects
INNER JOIN access_logs ON suspects.id = access_logs.person_id
INNER JOIN transactions ON suspects.name = transactions.account
WHERE access_logs.zone = 'Vault'
  AND transactions.status = 'flagged';
`,
    hint: 'Add `AND transactions.amount > 4000` to isolate the prime suspect.',
    solutionExplanation:
      'Joining physical badge logs (`access_logs`) with financial anomalies (`transactions`) pinpoints the single actor present in both datasets (`Vesper Vance`).',
    testCases: [
      {
        id: 'boss-sql-t1',
        description: 'Identifies exact prime suspect row(s) with flagged vault correlation',
        sqlAssert: {
          exactRows: 1,
          mustIncludeColumns: ['suspects.name', 'transactions.amount'],
          mustContainValue: 'Vesper Vance',
        },
      },
    ],
    badgeTitle: 'Forensic SQL Detective',
    xpReward: 150,
    coinReward: 75,
  },
  {
    id: 'boss-ts-1',
    worldId: 'typescript',
    chapterLevel: 8,
    title: 'Boss: Type-Safe Order State Machine',
    subtitle: 'Enforce legal state transitions using discriminated unions and generics.',
    scenario:
      'Build `transitionOrder(state, event)` enforcing that `"pending"` can only move to `"paid"` on `"PAY"`, `"paid"` moves to `"shipped"` on `"SHIP"`, and illegal transitions throw or return an error variant.',
    conceptsTested: ['Discriminated Unions', 'Type Narrowing', 'Switch Exhaustiveness'],
    requirements: [
      'Define union types `OrderState` and `OrderEvent`.',
      'Implement `transitionOrder(state: OrderState, event: OrderEvent): OrderState`.',
      'Verify valid chain `pending -> paid -> shipped` and reject `pending -> SHIP`.',
    ],
    starterCode: `type OrderState = { status: "pending" } | { status: "paid"; txId: string } | { status: "shipped" };
type OrderEvent = { type: "PAY"; txId: string } | { type: "SHIP" };

function transitionOrder(state: OrderState, event: OrderEvent): OrderState {
  // Implement strict state machine transitions
  return state;
}

const s1 = transitionOrder({ status: "pending" }, { type: "PAY", txId: "TX-99" });
const s2 = transitionOrder(s1, { type: "SHIP" });
console.log(s1.status, s2.status);
`,
    hint: 'Check `if (state.status === "pending" && event.type === "PAY") return { status: "paid", txId: event.txId };`.',
    solutionExplanation:
      'Discriminated unions tie `txId` strictly to `"paid"` states while making invalid transitions explicit.',
    testCases: [
      { id: 'boss-ts-t1', description: 'Transitions pending -> paid -> shipped', expectedOutputContains: 'paid shipped' },
      { id: 'boss-ts-t2', description: 'Blocks illegal pending -> SHIP transition', assertionCode: 'const stay = transitionOrder({ status: "pending" }, { type: "SHIP" }); if (stay.status !== "pending") throw new Error("Illegal transition allowed");' },
    ],
    badgeTitle: 'Type System Commander',
    xpReward: 150,
    coinReward: 75,
  },
  {
    id: 'boss-cpp-1',
    worldId: 'cpp',
    chapterLevel: 8,
    title: 'Boss: STL Inventory & Analytics Engine',
    subtitle: 'Combine structs, std::vector, const references, and std::sort lambdas.',
    scenario:
      'Design a C++ module tracking warehouse `Item` structs, sorting them descending by value using `std::sort`, and summarizing stock safely with `const auto&`.',
    conceptsTested: ['struct', 'std::vector', 'std::sort + lambda', 'const references'],
    requirements: [
      'Define `struct Item` with `id` and `value`.',
      'Store items in `std::vector<Item>`.',
      'Sort with `std::sort` and a lambda comparator.',
      'Compute total via a `const std::vector<Item>&` helper.',
    ],
    starterCode: `#include <algorithm>
#include <iostream>
#include <vector>

struct Item { int id; int value; };

int totalValue(const std::vector<Item>& items) {
    int sum = 0;
    for (const auto& item : items) sum += item.value;
    return sum;
}

int main() {
    std::vector<Item> stock = {{1, 40}, {2, 95}, {3, 60}};
    // Sort stock descending by value using std::sort
    std::cout << totalValue(stock) << "\\n";
    return 0;
}`,
    hint: 'Add `std::sort(stock.begin(), stock.end(), [](const Item& a, const Item& b) { return a.value > b.value; });`.',
    solutionExplanation: 'Zero-copy const references paired with `std::sort` lambdas deliver idiomatic high-speed C++.',
    testCases: [
      {
        id: 'boss-cpp-t1',
        description: 'Defines Item struct, const& helper, and std::sort with lambda',
        requiredPatterns: [
          { pattern: 'struct\\s+Item', message: 'Define `struct Item`.' },
          { pattern: 'const\\s+std::vector<Item>\\s*&', message: 'Pass vector by `const&`.' },
          { pattern: 'std::sort', message: 'Sort using `std::sort`.' },
          { pattern: '\\[\\s*\\]\\s*\\(', message: 'Provide a lambda comparator.' },
        ],
      },
    ],
    badgeTitle: 'Hyperion C++ Grandmaster',
    xpReward: 150,
    coinReward: 75,
  },
  {
    id: 'boss-c-1',
    worldId: 'c',
    chapterLevel: 8,
    title: 'Boss: Telemetry Buffer Processor',
    subtitle: 'Combine structs, dynamic malloc/free, and const pointer traversal.',
    scenario:
      'Allocate a dynamic buffer of integers via `malloc`, validate against `NULL`, pass it as `const int*` to compute statistics, and free it cleanly.',
    conceptsTested: ['malloc/free', 'NULL guard', 'const pointers', 'for loops'],
    requirements: [
      'Allocate `int *buf` with `malloc`.',
      'Guard `if (buf == NULL) return 1;`.',
      'Pass `buf` into a `const int *` helper function.',
      'Release memory with `free(buf);`.',
    ],
    starterCode: `#include <stdio.h>
#include <stdlib.h>

int max_reading(const int *arr, int n) {
    int m = arr[0];
    for (int i = 1; i < n; i++) if (arr[i] > m) m = arr[i];
    return m;
}

int main(void) {
    int *buf = (int *)malloc(3 * sizeof(int));
    if (buf == NULL) return 1;
    buf[0] = 12; buf[1] = 44; buf[2] = 29;
    printf("Max: %d\\n", max_reading(buf, 3));
    free(buf);
    return 0;
}`,
    hint: 'Ensure `malloc`, `NULL` check, `const int *`, and `free(buf)` are all intact.',
    solutionExplanation: 'Safe C systems code always verifies heap allocation success and frees owned pointers.',
    testCases: [
      {
        id: 'boss-c-t1',
        description: 'Passes memory safety & pointer structure checks',
        requiredPatterns: [
          { pattern: 'malloc\\s*\\(', message: 'Use `malloc()`.' },
          { pattern: 'NULL', message: 'Check against `NULL`.' },
          { pattern: 'const\\s+int\\s*\\*', message: 'Use `const int *`.' },
          { pattern: 'free\\s*\\(', message: 'Call `free()`.' },
        ],
      },
    ],
    badgeTitle: 'Kernelia C Master',
    xpReward: 150,
    coinReward: 75,
  },
  {
    id: 'boss-java-1',
    worldId: 'java',
    chapterLevel: 8,
    title: 'Boss: Enterprise Bank Ledger',
    subtitle: 'Unify interfaces, private encapsulation, collections, and exceptions.',
    scenario:
      'Design an auditable `BankLedger` implementing an `Auditable` interface, storing transactions in a `List<Integer>`, and throwing `IllegalArgumentException` on overdraft.',
    conceptsTested: ['Interfaces', 'Private Encapsulation', 'List', 'Exceptions'],
    requirements: [
      'Define `interface Auditable` with `int total()`.',
      'Implement `BankLedger implements Auditable` with a `private List<Integer> history`.',
      'Throw `IllegalArgumentException` if a withdrawal exceeds balance.',
    ],
    starterCode: `import java.util.*;

interface Auditable { int total(); }

public class BankLedger implements Auditable {
    private final List<Integer> history = new ArrayList<>();
    private int balance = 0;

    public void apply(int delta) {
        if (balance + delta < 0) throw new IllegalArgumentException("Overdraft");
        balance += delta;
        history.add(delta);
    }

    @Override
    public int total() { return balance; }
}`,
    hint: 'Keep `interface Auditable`, `implements Auditable`, `private` fields, and `IllegalArgumentException`.',
    solutionExplanation: 'Clean interfaces paired with strict invariant checks keep financial state consistent.',
    testCases: [
      {
        id: 'boss-java-t1',
        description: 'Passes Java OOP & invariant verification',
        requiredPatterns: [
          { pattern: 'interface\\s+Auditable', message: 'Define `interface Auditable`.' },
          { pattern: 'implements\\s+Auditable', message: 'Implement `Auditable`.' },
          { pattern: 'private\\s+', message: 'Encapsulate fields as `private`.' },
          { pattern: 'IllegalArgumentException', message: 'Guard overdrafts with `IllegalArgumentException`.' },
        ],
      },
    ],
    badgeTitle: 'JVM Domain Architect',
    xpReward: 150,
    coinReward: 75,
  },
  {
    id: 'boss-rust-1',
    worldId: 'rust',
    chapterLevel: 8,
    title: 'Boss: Safe Telemetry Parser',
    subtitle: 'Combine structs, borrowing, Result<T, E>, and iterator chains.',
    scenario:
      'Parse slice readings safely in Rust using `Result`, `&[i32]` borrowing, and `.iter().filter().sum()` without panicking on empty slices.',
    conceptsTested: ['Borrowing &[T]', 'Result<T, E>', 'Pattern Matching', 'Iterators'],
    requirements: [
      'Define `fn analyze_readings(vals: &[i32]) -> Result<i32, String>`.',
      'Return `Err(...)` if `vals.is_empty()`.',
      'Return `Ok(...)` summing positive values via `.iter()`.',
    ],
    starterCode: `fn analyze_readings(vals: &[i32]) -> Result<i32, String> {
    if vals.is_empty() {
        return Err(String::from("No readings"));
    }
    let total: i32 = vals.iter().filter(|&&v| v > 0).sum();
    Ok(total)
}

fn main() {
    match analyze_readings(&[-4, 12, 8]) {
        Ok(sum) => println!("Total: {}", sum),
        Err(err) => println!("Error: {}", err),
    }
}`,
    hint: 'Borrow `&[i32]`, handle `is_empty()` with `Err`, and match the `Result` in `main`.',
    solutionExplanation: 'Zero-panic `Result` contracts combined with slice borrowing exemplify fearless Rust.',
    testCases: [
      {
        id: 'boss-rust-t1',
        description: 'Passes Rust Result, slice borrow, and iterator verification',
        requiredPatterns: [
          { pattern: '&\\[i32\\]', message: 'Borrow slice `&[i32]`.' },
          { pattern: 'Result<', message: 'Return `Result<...>`.' },
          { pattern: '\\.iter\\(\\)', message: 'Use `.iter()`.' },
          { pattern: 'match\\s+', message: 'Handle Result with `match`.' },
        ],
      },
    ],
    badgeTitle: 'Ferrum Memory Guardian',
    xpReward: 150,
    coinReward: 75,
  },
];

export const PROJECT_LAB_ITEMS: ProjectLabItem[] = [
  {
    id: 'proj-calculator',
    title: 'Scientific Calculator Core',
    worldId: 'javascript',
    difficulty: 'Beginner',
    objective: 'Build a clean arithmetic and percentage calculator module with division-by-zero protection.',
    conceptsRequired: ['Functions', 'Switch / Branching', 'Error Handling', 'Math Operations'],
    requirements: [
      'Support add, subtract, multiply, divide, and power operations.',
      'Return a clear error string instead of `Infinity` or `NaN` when dividing by 0.',
      'Round floating-point outputs cleanly to avoid `0.1 + 0.2 = 0.30000000000000004`.',
    ],
    hints: [
      'Use `Number(result.toFixed(6))` to clean floating-point noise.',
      'Guard `if (b === 0)` before dividing.',
    ],
    checklist: [
      { id: 'c1', label: 'Implement all 5 operators (+, -, *, /, ^)' },
      { id: 'c2', label: 'Guard division by zero cleanly' },
      { id: 'c3', label: 'Handle floating-point precision rounding' },
    ],
    evaluationCriteria: [
      'Passes automated unit checks for all operators.',
      'Returns explicit error string on zero denominator.',
    ],
    starterCode: `function calculate(a, op, b) {
  if (op === "/" && b === 0) return "Error: Division by zero";
  let res = 0;
  switch (op) {
    case "+": res = a + b; break;
    case "-": res = a - b; break;
    case "*": res = a * b; break;
    case "/": res = a / b; break;
    case "^": res = Math.pow(a, b); break;
    default: return "Error: Unknown operator";
  }
  return Number(res.toFixed(6));
}

console.log(calculate(0.1, "+", 0.2), calculate(2, "^", 5));
`,
    testCases: [
      {
        id: 'proj-calc-1',
        description: 'Handles 0.1 + 0.2 === 0.3 and 2^5 === 32',
        assertionCode: 'if (calculate(0.1, "+", 0.2) !== 0.3 || calculate(2, "^", 5) !== 32 || calculate(9, "/", 0) !== "Error: Division by zero") throw new Error("Calculator assertion failed");',
      },
    ],
    xpReward: 250,
    coinReward: 120,
  },
  {
    id: 'proj-portfolio',
    title: 'Developer Personal Portfolio',
    worldId: 'html',
    difficulty: 'Beginner',
    objective: 'Build a semantic, responsive portfolio card grid with accessible navigation and clear visual contrast.',
    conceptsRequired: ['Semantic HTML', 'CSS Grid', 'Typography', 'Accessible Links'],
    requirements: [
      'Include a `<header>` with navigation links.',
      'Create a `.projects` CSS Grid displaying at least 3 project cards.',
      'Include an accessible contact `<section>` with a styled link or button.',
    ],
    hints: [
      'Use `display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px;`.',
    ],
    checklist: [
      { id: 'p1', label: 'Semantic header, main, section, and footer tags' },
      { id: 'p2', label: 'Responsive CSS Grid with 3 project cards' },
      { id: 'p3', label: 'High-contrast text colors on dark background' },
    ],
    evaluationCriteria: [
      'DOM contains header nav, 3+ project cards inside `.projects`, and `display: grid`.',
    ],
    starterCode: `<style>
  body { margin: 0; font-family: system-ui; background: #070b14; color: #f1f5f9; padding: 20px; }
  header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
  nav a { color: #38bdf8; margin-left: 12px; text-decoration: none; }
  .projects { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px; }
  .card { background: #111827; border: 1px solid #1e293b; border-radius: 10px; padding: 14px; }
</style>
<header>
  <h1>Dev Portfolio</h1>
  <nav><a href="#projects">Work</a><a href="#contact">Contact</a></nav>
</header>
<main>
  <section id="projects" class="projects">
    <article class="card"><h2>Weather App</h2><p>Live API telemetry</p></article>
    <article class="card"><h2>SQL Sleuth</h2><p>Database investigation</p></article>
    <article class="card"><h2>Task Engine</h2><p>Typed state reducer</p></article>
  </section>
  <section id="contact" style="margin-top:20px;">
    <h2>Contact</h2>
    <p>Reach out for collaboration.</p>
  </section>
</main>`,
    testCases: [
      {
        id: 'proj-port-1',
        description: 'Renders .projects as CSS Grid',
        domAssert: { selector: '.projects', requiredStyleProp: { prop: 'display', includes: 'grid' } },
      },
      {
        id: 'proj-port-2',
        description: 'Includes 3+ project cards',
        domAssert: { selector: '.projects .card', minCount: 3 },
      },
    ],
    xpReward: 250,
    coinReward: 120,
  },
  {
    id: 'proj-todo',
    title: 'Typed To-Do State Manager',
    worldId: 'typescript',
    difficulty: 'Intermediate',
    objective: 'Implement a type-safe To-Do task manager supporting add, toggle completion, filter, and summary stats.',
    conceptsRequired: ['TypeScript Interfaces', 'Immutable Array Methods', 'Type Safety'],
    requirements: [
      'Define `interface Todo { id: number; title: string; done: boolean; }`.',
      'Implement `addTodo`, `toggleTodo`, and `getPendingCount`.',
      'Never mutate input arrays in place.',
    ],
    hints: [
      'Use `.map(t => t.id === id ? { ...t, done: !t.done } : t)` inside `toggleTodo`.',
    ],
    checklist: [
      { id: 't1', label: 'Define Todo interface cleanly' },
      { id: 't2', label: 'Implement immutable addTodo and toggleTodo' },
      { id: 't3', label: 'Compute accurate pending task count' },
    ],
    evaluationCriteria: [
      'Passes immutability and toggle assertions.',
    ],
    starterCode: `interface Todo {
  id: number;
  title: string;
  done: boolean;
}

function addTodo(list: Todo[], title: string): Todo[] {
  return [...list, { id: list.length + 1, title, done: false }];
}

function toggleTodo(list: Todo[], id: number): Todo[] {
  return list.map(item => item.id === id ? { ...item, done: !item.done } : item);
}

function getPendingCount(list: Todo[]): number {
  return list.filter(t => !t.done).length;
}

let tasks: Todo[] = [];
tasks = addTodo(tasks, "Write tests");
tasks = addTodo(tasks, "Deploy app");
tasks = toggleTodo(tasks, 1);
console.log("Pending:", getPendingCount(tasks));
`,
    testCases: [
      {
        id: 'proj-todo-1',
        description: 'Logs "Pending: 1" and preserves immutability',
        expectedOutputContains: 'Pending: 1',
        assertionCode: 'const a = addTodo([], "One"); const b = toggleTodo(a, 1); if (a[0].done !== false || b[0].done !== true) throw new Error("Mutated original list");',
      },
    ],
    xpReward: 250,
    coinReward: 120,
  },
  {
    id: 'proj-quiz',
    title: 'Interactive Quiz Grader',
    worldId: 'python',
    difficulty: 'Intermediate',
    objective: 'Build a Python quiz grading engine that evaluates user answers, tracks accuracy, and surfaces missed question IDs.',
    conceptsRequired: ['Dictionaries', 'Lists', 'Loops', 'Functions'],
    requirements: [
      'Accept a list of question dicts (`id`, `answer`) and a `submissions` dict.',
      'Return `{"score": int, "total": int, "percent": float, "missed": list}`.',
      'Handle missing submissions gracefully without KeyError.',
    ],
    hints: [
      'Use `submissions.get(q["id"])` to prevent KeyError when an answer was skipped.',
    ],
    checklist: [
      { id: 'q1', label: 'Compare answers case-insensitively or cleanly' },
      { id: 'q2', label: 'Handle skipped questions with .get()' },
      { id: 'q3', label: 'Return accurate percentage rounded to 1 decimal' },
    ],
    evaluationCriteria: [
      'Passes scoring, missed-list, and skipped-question tests.',
    ],
    starterCode: `def grade_quiz(questions, submissions):
    score = 0
    missed = []
    for q in questions:
        qid = q["id"]
        if submissions.get(qid) == q["answer"]:
            score += 1
        else:
            missed.append(qid)
    total = len(questions)
    percent = round((score / total) * 100, 1) if total > 0 else 0.0
    return {"score": score, "total": total, "percent": percent, "missed": missed}

qs = [{"id": "q1", "answer": "B"}, {"id": "q2", "answer": "A"}, {"id": "q3", "answer": "C"}]
print(grade_quiz(qs, {"q1": "B", "q3": "D"}))
`,
    testCases: [
      {
        id: 'proj-quiz-1',
        description: 'Grades partial submissions and lists missed IDs accurately',
        assertionCode:
          'qs = [{"id":"q1","answer":"B"},{"id":"q2","answer":"A"}]; res = grade_quiz(qs, {"q1":"B"}); assert res == {"score": 1, "total": 2, "percent": 50.0, "missed": ["q2"]}',
      },
    ],
    xpReward: 250,
    coinReward: 120,
  },
  {
    id: 'proj-weather',
    title: 'Weather Telemetry Dashboard Engine',
    worldId: 'javascript',
    difficulty: 'Advanced',
    objective: 'Process multi-city weather telemetry readings to compute heat indices, min/max extremes, and storm alerts.',
    conceptsRequired: ['Array Reducers', 'Data Normalization', 'Threshold Alerts'],
    requirements: [
      'Accept readings `{ city, tempC, windKph }[]`.',
      'Compute average temperature, hottest city, and list of cities with `windKph >= 50` alerts.',
    ],
    hints: [
      'Use `.reduce()` to find the hottest city and `.filter().map()` for high-wind alert cities.',
    ],
    checklist: [
      { id: 'w1', label: 'Compute rounded mean temperature' },
      { id: 'w2', label: 'Identify hottest city accurately' },
      { id: 'w3', label: 'Flag storm alerts where windKph >= 50' },
    ],
    evaluationCriteria: [
      'Handles arbitrary city arrays including empty fallback.',
    ],
    starterCode: `function summarizeWeather(readings) {
  if (!readings.length) return { avgTemp: 0, hottest: null, stormAlerts: [] };
  const sum = readings.reduce((acc, r) => acc + r.tempC, 0);
  const hottest = readings.reduce((best, r) => (r.tempC > best.tempC ? r : best), readings[0]).city;
  const stormAlerts = readings.filter(r => r.windKph >= 50).map(r => r.city);
  return {
    avgTemp: Number((sum / readings.length).toFixed(1)),
    hottest,
    stormAlerts
  };
}

console.log(summarizeWeather([
  { city: "Tokyo", tempC: 24, windKph: 18 },
  { city: "Reykjavik", tempC: 8, windKph: 62 },
  { city: "Phoenix", tempC: 39, windKph: 14 }
]));
`,
    testCases: [
      {
        id: 'proj-weather-1',
        description: 'Summarizes hottest city and storm alerts',
        assertionCode:
          'const s = summarizeWeather([{city:"A",tempC:10,windKph:55},{city:"B",tempC:30,windKph:10}]); if (s.avgTemp !== 20 || s.hottest !== "B" || s.stormAlerts[0] !== "A") throw new Error("Weather summary mismatch");',
      },
    ],
    xpReward: 250,
    coinReward: 120,
  },
  {
    id: 'proj-expense',
    title: 'Expense Tracker & Budget Analyzer',
    worldId: 'python',
    difficulty: 'Advanced',
    objective: 'Build a personal expense tracker summarizing category spend, detecting over-budget categories, and computing savings rate.',
    conceptsRequired: ['Dictionaries', 'Data Aggregation', 'Budget Guards'],
    requirements: [
      'Implement `analyze_budget(income, expenses, limits)` where `expenses` is `[(cat, amt), ...]`.',
      'Return total spend, savings, and sorted list of categories exceeding `limits[cat]`.',
    ],
    hints: [
      'Aggregate expenses into a dictionary first, then compare each total against `limits.get(cat, float("inf"))`.',
    ],
    checklist: [
      { id: 'e1', label: 'Group transactions by category' },
      { id: 'e2', label: 'Detect categories exceeding limits' },
      { id: 'e3', label: 'Compute remaining net savings' },
    ],
    evaluationCriteria: [
      'Passes multi-category aggregation and over-budget detection tests.',
    ],
    starterCode: `def analyze_budget(income, expenses, limits):
    by_cat = {}
    total = 0.0
    for cat, amt in expenses:
        if amt <= 0:
            continue
        by_cat[cat] = round(by_cat.get(cat, 0.0) + amt, 2)
        total = round(total + amt, 2)
    over_budget = sorted([c for c, val in by_cat.items() if val > limits.get(c, float("inf"))])
    return {
        "total_spend": total,
        "savings": round(income - total, 2),
        "by_category": by_cat,
        "over_budget": over_budget
    }

print(analyze_budget(4000, [("rent", 1500), ("dining", 220), ("dining", 190)], {"dining": 350}))
`,
    testCases: [
      {
        id: 'proj-exp-1',
        description: 'Flags over-budget dining and computes accurate savings',
        assertionCode:
          'r = analyze_budget(3000, [("rent", 1200), ("cloud", 80), ("cloud", 50)], {"cloud": 100}); assert r["total_spend"] == 1330 and r["savings"] == 1670 and r["over_budget"] == ["cloud"]',
      },
    ],
    xpReward: 250,
    coinReward: 120,
  },
  {
    id: 'proj-data-analysis',
    title: 'Data Analysis Pipeline (Statistics & Outliers)',
    worldId: 'python',
    difficulty: 'Expert',
    objective: 'Build a statistical dataset analyzer computing mean, median, variance, and Z-score anomaly flags.',
    conceptsRequired: ['Algorithms', 'Statistics', 'List Comprehensions', 'Edge-Case Guards'],
    requirements: [
      'Implement `analyze_dataset(values)` handling empty or single-element lists safely.',
      'Compute `mean`, `median`, `std_dev`, and `outliers` (values > 1.5 std deviations from mean).',
    ],
    hints: [
      'Use `math.sqrt` for standard deviation and sort a copy for `median`.',
    ],
    checklist: [
      { id: 'd1', label: 'Compute exact median for odd & even lengths' },
      { id: 'd2', label: 'Compute population standard deviation' },
      { id: 'd3', label: 'Detect statistical outliers cleanly' },
    ],
    evaluationCriteria: [
      'Passes precision checks on median, std_dev, and anomaly detection.',
    ],
    starterCode: `import math

def analyze_dataset(values):
    if not values:
        return {"mean": 0, "median": 0, "std_dev": 0, "outliers": []}
    ordered = sorted(values)
    n = len(ordered)
    mean = sum(ordered) / n
    mid = n // 2
    median = ordered[mid] if n % 2 == 1 else (ordered[mid - 1] + ordered[mid]) / 2
    variance = sum((x - mean) ** 2 for x in ordered) / n
    std_dev = math.sqrt(variance)
    outliers = [x for x in values if std_dev > 0 and abs(x - mean) > 1.5 * std_dev]
    return {
        "mean": round(mean, 2),
        "median": round(median, 2),
        "std_dev": round(std_dev, 2),
        "outliers": outliers
    }

print(analyze_dataset([10, 12, 11, 13, 12, 48]))
`,
    testCases: [
      {
        id: 'proj-data-1',
        description: 'Identifies outlier 48 and computes median 12.0',
        assertionCode:
          'res = analyze_dataset([10, 12, 11, 13, 12, 48]); assert res["median"] == 12.0 and res["outliers"] == [48]',
      },
    ],
    xpReward: 250,
    coinReward: 120,
  },
  {
    id: 'proj-sql-audit',
    title: 'Executive Financial SQL Audit Report',
    worldId: 'sql',
    difficulty: 'Expert',
    objective: 'Aggregate multi-account transaction totals, identify high-volume accounts, and rank risk exposure in SQL.',
    conceptsRequired: ['GROUP BY', 'SUM / COUNT', 'ORDER BY DESC', 'Aliases'],
    requirements: [
      'Query `transactions` grouped by `account`.',
      'Return `account`, `COUNT(*) AS tx_count`, and `SUM(amount) AS total_amount`.',
      'Sort descending by `total_amount`.',
    ],
    hints: [
      'Use `SELECT account, COUNT(*) AS tx_count, SUM(amount) AS total_amount FROM transactions GROUP BY account ORDER BY total_amount DESC;`.',
    ],
    checklist: [
      { id: 's1', label: 'Group transactions by account' },
      { id: 's2', label: 'Compute tx_count and total_amount aliases' },
      { id: 's3', label: 'Rank highest exposure accounts first' },
    ],
    evaluationCriteria: [
      'SQL result includes account, tx_count, and total_amount columns sorted descending.',
    ],
    starterCode: `SELECT account, COUNT(*) AS tx_count, SUM(amount) AS total_amount
FROM transactions
GROUP BY account
ORDER BY total_amount DESC;`,
    testCases: [
      {
        id: 'proj-sql-1',
        description: 'Returns grouped account audit summary',
        sqlAssert: { minRows: 3, mustIncludeColumns: ['account', 'tx_count', 'total_amount'] },
      },
    ],
    xpReward: 250,
    coinReward: 120,
  },
];
