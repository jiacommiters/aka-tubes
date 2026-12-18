import {
  iterative,
  recursive,
  cariDiJudul,
  genCase,
} from "./algo.js";

const ALGOS = { iterative, recursive };
const TITLE_ALGOS = {
  iterative: (titles, pattern) => cariDiJudul(titles, pattern, iterative),
  recursive: (titles, pattern) => cariDiJudul(titles, pattern, recursive),
};
const posInt = (x) => Number.isInteger(x) && x > 0;

export function median(arr) {
  const s = [...arr].sort((a, b) => a - b);
  const h = s.length >> 1;
  return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2;
}

const MIN_MS = 5,
  MAX_ITERS = 1e6;

function time(fn, text, pattern, repeats) {
  const first = fn(text, pattern);
  const comparisons = first.comparisons, matches = first.matches.length;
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
  titles,
  impls = titles ? TITLE_ALGOS : ALGOS,
  vary = "n",
  n: fixedN,
}) {
  if (!Array.isArray(sizes) || !sizes.every(posInt))
    throw new Error("sizes must be positive integers");
  const gut = titles != null || (text != null && pattern != null);
  const byM = !gut && vary === "m";
  if (byM && !posInt(fixedN)) throw new Error("n must be a positive integer");
  if (!gut && !byM && !posInt(m))
    throw new Error("m must be a positive integer");
  const reps = posInt(repeats) ? repeats : 1;
  return sizes.map((size) => {
    const n = byM ? fixedN : size;
    if (titles && n > titles.length)
      throw new Error(`n melebihi jumlah judul (${titles.length})`);
    if (!titles && gut && n > text.length)
      throw new Error(`n melebihi panjang teks (${text.length})`);
    const c = gut
      ? { text: (titles ?? text).slice(0, n), pattern }
      : genCase(n, byM ? size : m, mode);
    const row = byM ? { n, m: size } : titles ? { n, unit: "judul" } : { n };
    for (const a of algos) {
      try {
        row[a] = time(impls[a], c.text, c.pattern, reps);
      } catch (e) {
        if (!(e instanceof RangeError)) throw e;
        row[a] = { skipped: true };
      }
    }
    return row;
  });
}
