import { iterative, recursive, genCase, MAX_RECURSIVE_N } from './algo.js'

const ALGOS = { iterative, recursive }
const posInt = (x) => Number.isInteger(x) && x > 0

export function median(arr) {
  const s = [...arr].sort((a, b) => a - b)
  const h = s.length >> 1
  return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2
}

function time(fn, text, pattern, repeats) {
  const ts = []
  let comparisons = 0, matches = 0
  for (let k = 0; k < repeats; k++) {
    const t0 = performance.now()
    const r = fn(text, pattern)
    comparisons = r.comparisons
    matches = r.matches.length
    ts.push(performance.now() - t0)
  }
  return { ms: median(ts), comparisons, matches }
}

export function runBench({ sizes, m, mode, algos, repeats, text, pattern }) {
  if (!Array.isArray(sizes) || !sizes.every(posInt)) throw new Error('sizes must be positive integers')
  const gut = text != null && pattern != null
  if (!gut && !posInt(m)) throw new Error('m must be a positive integer')
  const reps = posInt(repeats) ? repeats : 1
  return sizes.map((n) => {
    if (gut && n > text.length) throw new Error(`n melebihi panjang teks (${text.length})`)
    const c = gut ? { text: text.slice(0, n), pattern } : genCase(n, m, mode)
    const row = { n }
    for (const a of algos) {
      row[a] = a === 'recursive' && n > MAX_RECURSIVE_N ? { skipped: true } : time(ALGOS[a], c.text, c.pattern, reps)
    }
    return row
  })
}
