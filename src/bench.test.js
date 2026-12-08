import { describe, it, expect } from 'vitest'
import { runBench, median } from './bench.js'
import { MAX_RECURSIVE_N } from './algo.js'

const base = { m: 3, mode: 'worst', algos: ['iterative', 'recursive'], repeats: 3 }

describe('runBench', () => {
  it('worst-case comparisons equal (n-2)*3', () => {
    const rows = runBench({ ...base, sizes: [10, 20] })
    expect(rows.map((r) => r.n)).toEqual([10, 20])
    for (const r of rows) {
      expect(r.iterative.comparisons).toBe((r.n - 2) * 3)
      expect(r.recursive.comparisons).toBe((r.n - 2) * 3)
    }
  })
  it('skips recursive above MAX_RECURSIVE_N', () => {
    const [r] = runBench({ ...base, sizes: [MAX_RECURSIVE_N + 1], algos: ['iterative', 'recursive'] })
    expect(r.recursive).toEqual({ skipped: true })
    expect(r.iterative.comparisons).toBeGreaterThan(0)
  })
  it('ms is non-negative number; absent algo key absent', () => {
    const [r] = runBench({ ...base, sizes: [50], algos: ['iterative'] })
    expect(r.iterative.ms).toBeGreaterThanOrEqual(0)
    expect('recursive' in r).toBe(false)
  })
  it('batching keeps counts and gives finite ms', () => {
    const [r] = runBench({ ...base, sizes: [10], mode: 'best', m: 3 })
    expect(Number.isFinite(r.iterative.ms)).toBe(true)
    expect(r.iterative.ms).toBeGreaterThanOrEqual(0)
    expect(r.iterative.comparisons).toBe(8)
    const [w] = runBench({ ...base, sizes: [10] })
    expect(w.iterative.comparisons).toBe(24)
    expect(w.iterative.matches).toBe(0)
  })
  it('RangeError in recursive becomes skipped row', () => {
    const impls = { iterative: () => ({ comparisons: 0, matches: [] }), recursive: () => { throw new RangeError('x') } }
    const [r] = runBench({ ...base, sizes: [10], impls })
    expect(r.recursive).toEqual({ skipped: true })
    expect(r.iterative.comparisons).toBe(0)
  })
  it('uses text/pattern slice in Gutenberg mode', () => {
    const [r] = runBench({ ...base, sizes: [6], text: 'abababab', pattern: 'ab' })
    expect(r.iterative.comparisons).toBe(iterCount())
  })
  it('Gutenberg mode: m optional, matches counted', () => {
    const [r] = runBench({ sizes: [6], algos: ['iterative', 'recursive'], text: 'abababab', pattern: 'ab' })
    expect(r.iterative.matches).toBe(3)
    expect(r.recursive.matches).toBe(3)
  })
  it('Gutenberg mode: n beyond text length rejects', () => {
    expect(() => runBench({ ...base, sizes: [9], text: 'abababab', pattern: 'ab' })).toThrow(/melebihi panjang teks \(8\)/)
  })
  it('vary m: sizes are pattern lengths, n stays fixed', () => {
    const rows = runBench({ ...base, sizes: [2, 5], vary: 'm', n: 20 })
    expect(rows.map((r) => [r.n, r.m])).toEqual([[20, 2], [20, 5]])
    expect(rows.map((r) => r.iterative.comparisons)).toEqual([19 * 2, 16 * 5])
    expect(() => runBench({ ...base, sizes: [2], vary: 'm', n: 0 })).toThrow(/n/)
  })
  it('rejects bad input', () => {
    expect(() => runBench({ ...base, sizes: [0] })).toThrow(/sizes/)
    expect(() => runBench({ ...base, sizes: [1.5] })).toThrow(/sizes/)
    expect(() => runBench({ ...base, sizes: [10], m: 0 })).toThrow(/m/)
  })
})
function iterCount() { // 'ababab' vs 'ab': 3 matches*2 + 2 mismatches*1
  return 8
}

describe('median', () => {
  it('odd length', () => expect(median([3, 1, 2])).toBe(2))
  it('even length averages middle two', () => expect(median([4, 1, 3, 2])).toBe(2.5))
})
