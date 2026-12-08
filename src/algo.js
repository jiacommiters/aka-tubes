// Recursion depth is ~ n-m+1; a browser worker (Edge) overflowed near n = 4000 on some runs.
export const MAX_RECURSIVE_N = 3000

const empty = (t, p) => !p || p.length > t.length

export function iterative(text, pattern) {
  const matches = []
  let comparisons = 0
  if (empty(text, pattern)) return { matches, comparisons }
  const n = text.length, m = pattern.length
  for (let i = 0; i <= n - m; i++) {
    let j = 0
    while (j < m) {
      comparisons++
      if (text[i + j] !== pattern[j]) break
      j++
    }
    if (j === m) matches.push(i)
  }
  return { matches, comparisons }
}

export function recursive(text, pattern) {
  const matches = []
  let comparisons = 0
  if (empty(text, pattern)) return { matches, comparisons }
  const n = text.length, m = pattern.length
  const go = (i) => {
    if (i > n - m) return
    let j = 0
    while (j < m) {
      comparisons++
      if (text[i + j] !== pattern[j]) break
      j++
    }
    if (j === m) matches.push(i)
    go(i + 1)
  }
  go(0)
  return { matches, comparisons }
}

export function genCase(n, m, mode) {
  if (mode === 'worst') return { text: 'A'.repeat(n), pattern: 'A'.repeat(m - 1) + 'B' }
  if (mode === 'best') return { text: 'A'.repeat(n), pattern: 'B' + 'A'.repeat(m - 1) }
  const r = (len) => Array.from({ length: len }, () => 'AB'[Math.random() * 2 | 0]).join('')
  return { text: r(n), pattern: r(m) }
}
