import { describe, it, expect } from 'vitest'
import { parseSizes } from './parseSizes.js'

describe('parseSizes', () => {
  it('parses valid list', () => expect(parseSizes('1, 10,20')).toEqual({ sizes: [1, 10, 20] }))
  it('dedupes and sorts ascending', () => expect(parseSizes('20,5,20,1,5')).toEqual({ sizes: [1, 5, 20] }))
  it.each(['', '1,,2', '0', '-5', '1.5', 'abc', '1,x'])('rejects %j', (s) => expect(parseSizes(s).error).toBeTruthy())
})
