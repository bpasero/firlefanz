// © 2026 Benjamin Pasero. All rights reserved.
// https://github.com/bpasero/firlefanz

import { describe, it, expect } from 'vitest'
import { christmasGreeting, isChristmasSeason } from './christmas'

describe('isChristmasSeason', () => {
  it('runs from 1 December through 6 January', () => {
    expect(isChristmasSeason(new Date(2026, 10, 30, 23, 59))).toBe(false)
    expect(isChristmasSeason(new Date(2026, 11, 1))).toBe(true)
    expect(isChristmasSeason(new Date(2026, 11, 31))).toBe(true)
    expect(isChristmasSeason(new Date(2027, 0, 6, 23, 59))).toBe(true)
    expect(isChristmasSeason(new Date(2027, 0, 7))).toBe(false)
  })
})

describe('christmasGreeting', () => {
  it('greets with Advent, then Christmas, then falls back', () => {
    expect(christmasGreeting('de', new Date(2026, 11, 23))).toMatch(/Adventszeit/)
    expect(christmasGreeting('de', new Date(2026, 11, 24))).toMatch(/Frohe Weihnachten/)
    expect(christmasGreeting('en', new Date(2026, 11, 26))).toMatch(/Merry Christmas/)
    expect(christmasGreeting('de', new Date(2026, 11, 27))).toBeNull()
    expect(christmasGreeting('de', new Date(2026, 6, 24))).toBeNull()
  })
})
