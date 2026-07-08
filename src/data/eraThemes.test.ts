import { describe, expect, test } from 'bun:test'
import { mediumKind, ERA_THEMES } from './eraThemes'

describe('mediumKind', () => {
  test('maps each era id to its medium kind', () => {
    expect(mediumKind('E_GILDED')).toBe('engraving')
    expect(mediumKind('E_PROGRESSIVE')).toBe('newsprint')
    expect(mediumKind('E_NEW_DEAL')).toBe('federal')
    expect(mediumKind('E_GREAT_SOCIETY')).toBe('greenbar')
    expect(mediumKind('E_MANAGED_CARE')).toBe('desktop')
    expect(mediumKind('E_ACA_ERA')).toBe('modern')
  })

  test('falls back to engraving for unknown ids', () => {
    expect(mediumKind('NOPE')).toBe('engraving')
  })

  test('every theme declares a kind that matches its mediumClass', () => {
    for (const t of Object.values(ERA_THEMES)) {
      expect(t.mediumClass).toBe(`pk-m-${t.kind}`)
    }
  })
})
