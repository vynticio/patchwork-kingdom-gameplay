// MediumChrome.test.tsx
import { describe, expect, test } from 'bun:test'
import { chromeParts } from './MediumChrome'

describe('chromeParts', () => {
  test('desktop declares a titlebar + taskbar', () => {
    const p = chromeParts('desktop', { title: 'Situation Report' })
    expect(p.hasTitlebar).toBe(true)
    expect(p.hasTaskbar).toBe(true)
  })
  test('newsprint declares a masthead, no taskbar', () => {
    const p = chromeParts('newsprint', { title: 'The Muckraker' })
    expect(p.hasMasthead).toBe(true)
    expect(p.hasTaskbar).toBe(false)
  })
  test('engraving/modern are frameless shells', () => {
    expect(chromeParts('engraving', {}).frameless).toBe(true)
    expect(chromeParts('modern', {}).frameless).toBe(true)
  })
})
