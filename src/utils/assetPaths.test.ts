import { describe, expect, test } from 'bun:test'
import { getDilemmaImagePath } from './assetPaths'

describe('getDilemmaImagePath', () => {
  test('lowercases the dilemma id into the generated-asset path', () => {
    expect(getDilemmaImagePath('D_E0_VAX')).toBe('/images/dilemmas/d_e0_vax.jpg')
  })
  test('handles multi-underscore ids', () => {
    expect(getDilemmaImagePath('D_E1_SHEPPARD_TOWNER')).toBe('/images/dilemmas/d_e1_sheppard_towner.jpg')
  })
})
