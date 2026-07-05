import { describe, expect, test } from 'bun:test'
import { toRoman } from './roman'

describe('toRoman', () => {
  test('converts era chapter numbers 1-6 to roman numerals', () => {
    expect(toRoman(1)).toBe('I')
    expect(toRoman(4)).toBe('IV')
    expect(toRoman(6)).toBe('VI')
  })
})
