import { iterative, recursive, genCase, MAX_RECURSIVE_N } from "./algo.js";

const ALGOS = { iterative, recursive };
const posInt = (x) => Number.isInteger(x) && x > 0;

export function median(arr) {
  const s = [...arr].sort((a, b) => a - b);
  const h = s.length >> 1;
  return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2;
}

const MIN_MS = 5,
  MAX_ITERS = 1e6;

// One sample = loop until >= MIN_MS elapsed (timer resolution is coarser than one call).
function time(fn, text, pattern, repeats) {
  const first = fn(text, pattern); // warm-up; counts come from one call only
  const comparisons = first.comparisons,
    matches = first.matches.length;
  const ts = [];
  for (let k = 0; k < repeats; k++) {
    let iters = 0;
    const t0 = performance.now();
    let el;
    do {
      fn(text, pattern);
      iters++;
      el = performance.now() - t0;
    } while (el < MIN_MS && iters < MAX_ITERS);
    ts.push(el / iters);
  }
  return { ms: median(ts), comparisons, matches };
}

export function runBench({
  sizes,
  m,
  mode,
  algos,
  repeats,
  text,
  pattern,
  impls = ALGOS,
  vary = "n",
  n: fixedN,
}) {
  if (!Array.isArray(sizes) || !sizes.every(posInt))
    throw new Error("sizes must be positive integers");
  const gut = text != null && pattern != null;
  const byM = !gut && vary === "m"; // sizes are then pattern lengths
  if (byM && !posInt(fixedN)) throw new Error("n must be a positive integer");
  if (!gut && !byM && !posInt(m))
    throw new Error("m must be a positive integer");
  const reps = posInt(repeats) ? repeats : 1;
  return sizes.map((size) => {
    const n = byM ? fixedN : size;
    if (gut && n > text.length)
      throw new Error(`n melebihi panjang teks (${text.length})`);
    const c = gut ? { text: text.slice(0, n), pattern } : genCase(n, byM ? size : m, mode);
    const row = byM ? { n, m: size } : { n };
    for (const a of algos) {
      if (a === "recursive" && n > MAX_RECURSIVE_N) {
        row[a] = { skipped: true };
        continue;
      }
      try {
        row[a] = time(impls[a], c.text, c.pattern, reps);
      } catch (e) {
        if (!(e instanceof RangeError)) throw e;
        row[a] = { skipped: true }; // stack overflow (worker stack may be smaller than Node's)
      }
    }
    return row;
  });
}
