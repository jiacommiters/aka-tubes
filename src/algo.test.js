import { describe, it, expect } from 'vitest'
import { iterative, recursive, cariDiJudul, genCase, normalize } from './algo.js'

const algos = { iterative, recursive }

describe('algo', () => {
  it('iterative worst comparisons', () => {
    expect(iterative('AAAAA', 'AAB')).toEqual({ matches: [], comparisons: 9 })
  })
  for (const [name, f] of Object.entries(algos)) {
    it(`${name} worst/best generator counts`, () => {
      const w = genCase(100, 5, 'worst')
      expect(f(w.text, w.pattern).comparisons).toBe((100 - 5 + 1) * 5)
      const b = genCase(100, 5, 'best')
      expect(f(b.text, b.pattern).comparisons).toBe(100 - 5 + 1)
    })
    it(`${name} overlapping matches`, () => {
      expect(f('AAAAA', 'AAA').matches).toEqual([0, 1, 2])
    })
    it(`${name} degenerate inputs`, () => {
      const e = { matches: [], comparisons: 0 }
      expect(f('AB', 'ABC')).toEqual(e)
      expect(f('AB', '')).toEqual(e)
      expect(f('', 'A')).toEqual(e)
    })
  }
  it('recursive equals iterative on random cases', () => {
    for (let k = 0; k < 50; k++) {
      const { text, pattern } = genCase(30, 3, 'random')
      expect(recursive(text, pattern)).toEqual(iterative(text, pattern))
    }
  })
  it('recursive overflows the stack on a text as long as the book', () => {
    const { text, pattern } = genCase(750000, 3, 'worst')
    expect(() => recursive(text, pattern)).toThrow(RangeError)
  })
})

describe('pencarian per judul', () => {
  const titles = ['abab', 'x', 'ab']
  for (const [name, f] of Object.entries(algos)) {
    it(`${name} sums comparisons and occurrences over titles`, () => {
      const r = cariDiJudul(titles, 'ab', f)
      expect(r.comparisons).toBe(7)
      expect(r.matches.length).toBe(3)
    })
  }
  it('recursion handles 91017 titles and an empty list', () => {
    expect(cariDiJudul(Array(91017).fill('abc'), 'ab', recursive).matches.length).toBe(91017)
    expect(cariDiJudul([], 'ab', recursive)).toEqual({ matches: [], comparisons: 0 })
  })
})

describe('normalize', () => {
  it('matches straight quotes and phrases split across lines', () => {
    const book = normalize('said Mr.\nBennet’s wife,\n\n“Mr. Bennet’s”')
    expect(iterative(book, normalize("Mr. Bennet's")).matches.length).toBe(2)
    expect(iterative(book, normalize('Mr. Bennet’s')).matches.length).toBe(2)
    expect(book).toBe('said Mr. Bennet\'s wife, "Mr. Bennet\'s"')
  })
})
