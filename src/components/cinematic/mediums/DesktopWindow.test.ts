import { describe, expect, test } from 'bun:test'
import { desktopChromeConfig } from './DesktopWindow'

describe('desktopChromeConfig', () => {
  test('defaults: no menu, no desktop icon, both title buttons, not modal', () => {
    const c = desktopChromeConfig({})
    expect(c.showMenu).toBe(false)
    expect(c.desktopIcon).toBe(false)
    expect(c.buttons).toBe('both')
    expect(c.modal).toBe(false)
    expect(c.tabs).toBeUndefined()
  })
  test('dashboard opts into menu + desktop icon', () => {
    const c = desktopChromeConfig({ showMenu: true, desktopIcon: true })
    expect(c.showMenu).toBe(true)
    expect(c.desktopIcon).toBe(true)
  })
  test('literal title overrides the templated caption', () => {
    expect(desktopChromeConfig({ title: 'Decision Required — File #1 (1973)' }).titleText)
      .toBe('Decision Required — File #1 (1973)')
    expect(desktopChromeConfig({ caption: 'Situation Report' }).titleText)
      .toBe('Patchwork Kingdom — Situation Report [Managed Care]')
  })
  test('buttons="close" and "none" resolve to their glyph sets', () => {
    expect(desktopChromeConfig({ buttons: 'close' }).glyphs).toEqual(['✕'])
    expect(desktopChromeConfig({ buttons: 'none' }).glyphs).toEqual([])
    expect(desktopChromeConfig({ buttons: 'both' }).glyphs).toEqual(['_', '✕'])
  })
})
