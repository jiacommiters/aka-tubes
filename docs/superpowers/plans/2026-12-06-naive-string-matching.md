# Naive String Matching Benchmark Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Website that runs iterative vs recursive naive string matching on growing input sizes and shows a table (time + character comparisons) and a line chart.

**Architecture:** Pure algorithm functions in `src/algo.js` (return match positions and comparison count). `src/bench.js` times them over a list of n values. A Web Worker runs the benchmark so the UI stays responsive. React UI shows controls, table, chart. No backend.

**Tech Stack:** Vite, React, chart.js + react-chartjs-2, vitest.

**Spec:** `docs/superpowers/specs/2026-12-06-naive-string-matching-design.md`

## Global Constraints

- Operation counted: one comparison per evaluation of `text[i + j] === pattern[j]` (iterative and recursive count identically).
- Worst case count: `(n - m + 1) * m`. Best case count: `n - m + 1`.
- Recursive version: recursion is over shift position `i`, giving `T(n) = T(n-1) + m`. Inner character loop is iterative. Input size capped by `MAX_RECURSIVE_N` (measured, expected 5000-8000).
- Timing with `performance.now()`, median of repeated runs.
- Five required UI features: main UI; choose iterative/recursive; user sets input size; table of iterative vs recursive running time; running-time chart.
- Two input modes: controlled synthetic (best / worst / random) and Gutenberg excerpt with user-typed phrase.
- Project folder is not a git repo: Task 1 runs `git init` (my call).

## Review Focus

- Pattern longer than text (m > n): returns no matches, count 0, no crash.
- Empty pattern or empty text: no crash, no infinite recursion.
- Recursive input above `MAX_RECURSIVE_N`: UI shows "dibatasi" instead of throwing a stack overflow.
- Pattern occurs at overlapping positions (`"AAA"` in `"AAAAA"`): all positions reported.
- n values that are not integers or are <= 0 in the size field: rejected with a message.

---

### Task 1: Algorithms and test-data generator

**Files:**
- Create: Vite React project in `C:\Jia\aka-tubes` (`package.json`, `index.html`, `src/`), `src/algo.js`, `src/algo.test.js`

**Interfaces:**
- Produces: `iterative(text: string, pattern: string): { matches: number[], comparisons: number }`
- Produces: `recursive(text: string, pattern: string): { matches: number[], comparisons: number }`
- Produces: `genCase(n: number, m: number, mode: 'best'|'worst'|'random'): { text: string, pattern: string }`

- [ ] **Step 1: Scaffold.** `git init`; `npm create vite@latest . -- --template react`; `npm i chart.js react-chartjs-2`; `npm i -D vitest`; add `"test": "vitest run"` to `package.json`.
- [ ] **Step 2: Write failing tests** in `src/algo.test.js`:
  - `iterative("AAAAA","AAB").comparisons === 9` and `matches` is `[]` (worst: (5-3+1)*3).
  - `genCase(100,5,'worst')` fed to both algos gives `comparisons === (100-5+1)*5` each.
  - `genCase(100,5,'best')` gives `comparisons === 100-5+1` each.
  - `iterative("AAAAA","AAA").matches` equals `[0,1,2]`; same for `recursive`.
  - `recursive` equals `iterative` (matches and comparisons) on 50 random `genCase(30,3,'random')` cases.
  - m > n, empty pattern, empty text: both return `{ matches: [], comparisons: 0 }`.
  - `recursive(genCase(5000,3,'worst').text, "AAB")` does not throw.
- [ ] **Step 3: Run `npm test`.** Expected: FAIL (module missing).
- [ ] **Step 4: Implement `src/algo.js`.** Iterative: two nested loops. Recursive: inner function `go(i)` that tests position `i` with a loop over `j`, then calls `go(i+1)` until `i > n-m`. Empty pattern returns the empty result. `genCase`: worst = text `'A'*n`, pattern `'A'*(m-1)+'B'`; best = text `'A'*n`, pattern starting with `'B'`; random = random letters from `"AB"`.
- [ ] **Step 5: Run `npm test`.** Expected: PASS. If the n=5000 test overflows, lower it and record the measured limit as `MAX_RECURSIVE_N` exported from `src/algo.js`.
- [ ] **Step 6: Commit.** `git add . && git commit -m "feat: naive matching algorithms and generator"`

### Task 2: Benchmark runner and worker

**Files:**
- Create: `src/bench.js`, `src/bench.test.js`, `src/worker.js`

**Interfaces:**
- Consumes: `iterative`, `recursive`, `genCase`, `MAX_RECURSIVE_N` from `src/algo.js`
- Produces: `runBench(opts: { sizes: number[], m: number, mode: string, algos: ('iterative'|'recursive')[], repeats: number, text?: string, pattern?: string }): Row[]` where `Row = { n: number, iterative?: { ms: number, comparisons: number }, recursive?: { ms: number, comparisons: number } | { skipped: true } }`
- Produces: worker protocol: `postMessage(opts)` in, one `postMessage(Row[])` out.

- [ ] **Step 1: Write failing tests** in `src/bench.test.js`: `runBench` over sizes `[10,20]`, mode worst, m 3 returns two rows whose `comparisons` equal `(n-2)*3`; a size above `MAX_RECURSIVE_N` gives `recursive: { skipped: true }`; `ms` is the median over `repeats` and is a non-negative number.
- [ ] **Step 2: Run `npm test`.** Expected: FAIL.
- [ ] **Step 3: Implement `runBench` in `src/bench.js`.** In Gutenberg mode (`text` and `pattern` given) use `text.slice(0, n)` and the given pattern. `src/worker.js` imports `runBench` and answers the message.
- [ ] **Step 4: Run `npm test`.** Expected: PASS.
- [ ] **Step 5: Commit.** `git commit -am "feat: benchmark runner and worker"`

### Task 3: UI (required five features)

**Files:**
- Create: `src/Controls.jsx`, `src/ResultTable.jsx`, `src/ResultChart.jsx`
- Modify: `src/App.jsx`, `src/index.css`

**Interfaces:**
- Consumes: worker protocol from Task 2.
- Produces: components `Controls({ onRun })`, `ResultTable({ rows })`, `ResultChart({ rows })`.

- [ ] **Step 1: Run `python scripts/search.py "algorithm benchmark dashboard education" --design-system -p "Naive String Matching"` from the ui-ux-pro-max skill.** Apply palette and fonts it returns as CSS variables in `src/index.css`.
- [ ] **Step 2: Implement `Controls`.** Fields: algorithm checkboxes (iterative, recursive, both by default), size list (default `1,10,20,50,100,500,1000,2000,5000`), pattern length m, mode (best / worst / random / Gutenberg). Validate sizes: positive integers only, show an error message beside the field. Labels visible, buttons at least 44px high.
- [ ] **Step 3: Implement `ResultTable`.** Columns: n, iterative ms, iterative comparisons, recursive ms, recursive comparisons. A skipped recursive cell shows "dibatasi (stack)".
- [ ] **Step 4: Implement `ResultChart`.** Chart.js line chart, x = n, y = ms, two series; legend and tooltips on; series distinguished by color and line style (dash vs solid), not color alone.
- [ ] **Step 5: Wire `App.jsx`.** Create the worker with `new Worker(new URL('./worker.js', import.meta.url), { type: 'module' })`, show a running state while waiting.
- [ ] **Step 6: Verify.** `npm run dev`, run worst mode with both algorithms, confirm table comparison columns equal `(n-m+1)*m` and the chart renders. Check keyboard tab order.
- [ ] **Step 7: Commit.** `git commit -am "feat: UI with controls, table, chart"`

### Task 4: Gutenberg mode

**Files:**
- Create: `public/book.txt`
- Modify: `src/Controls.jsx`, `src/App.jsx`

**Interfaces:**
- Consumes: `runBench` option fields `text` and `pattern`.

- [ ] **Step 1: Download one public-domain English book as plain text** from gutenberg.org into `public/book.txt`; strip the Project Gutenberg header and footer; keep at least 50,000 characters and a license note in `README`.
- [ ] **Step 2: Add a "Gutenberg" mode option and a phrase field** in `Controls`. `App` fetches `/book.txt` once and passes `text` and `pattern` to the worker. Empty phrase shows an error message.
- [ ] **Step 3: Verify.** Search a phrase known to be in the book; confirm matches are found (count shown beside the table) and that a phrase absent from the book gives zero matches.
- [ ] **Step 4: Commit.** `git commit -am "feat: Gutenberg mode"`

### Task 5: Production build

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Run `npm run build` and `npm run preview`.** Expected: build succeeds, worker loads in the preview, a run completes.
- [ ] **Step 2: Run `npm test`.** Expected: all PASS.
- [ ] **Step 3: Note in `README.md`** how to run, the measured `MAX_RECURSIVE_N`, and the Gutenberg source and license.
- [ ] **Step 4: Commit.** `git commit -am "docs: readme"`. Deploy to Vercel later through the vercel skill, only after the user asks.
