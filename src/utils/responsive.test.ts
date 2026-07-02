import { describe, expect, test } from 'bun:test'
import { clamp, fitCellSize } from './responsive'

describe('clamp', () => {
  test('returns the value when already in range', () => {
    expect(clamp(5, 0, 10)).toBe(5)
  })
  test('raises values below min', () => {
    expect(clamp(-3, 0, 10)).toBe(0)
  })
  test('lowers values above max', () => {
    expect(clamp(42, 0, 10)).toBe(10)
  })
})

describe('fitCellSize', () => {
  test('divides the container width across the columns', () => {
    // 13 US-map columns across ~360px of content → 27px cells (floor of 27.6)
    expect(fitCellSize(360, 13, { min: 24, max: 42 })).toBe(27)
  })
  test('never exceeds max on a wide desktop container', () => {
    expect(fitCellSize(2000, 13, { min: 24, max: 42 })).toBe(42)
  })
  test('never drops below min on a very narrow container', () => {
    expect(fitCellSize(120, 13, { min: 24, max: 42 })).toBe(24)
  })
  test('falls back to max before the container is measured (width 0)', () => {
    expect(fitCellSize(0, 13, { min: 24, max: 42 })).toBe(42)
  })
})
