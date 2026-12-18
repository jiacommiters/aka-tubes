import { describe, it, expect } from 'vitest'
import { fpbIteratif, fpbRekursif, kpk } from './kpk.js'

describe('kpk', () => {
  it.each([['iteratif', fpbIteratif], ['rekursif', fpbRekursif]])('finds FPB %s and KPK from it', (_, fpb) => {
    const steps = []
    expect(fpb(48, 18, steps)).toBe(6)
    expect(steps).toEqual([[48, 18, 12], [18, 12, 6], [12, 6, 0]])
    expect(kpk(48, 18, 6)).toBe(144)
    expect(fpb(18, 48)).toBe(6)
    expect(fpb(7, 7)).toBe(7)
    expect(kpk(1, 10000000, fpb(1, 10000000))).toBe(10000000)
  })
})
