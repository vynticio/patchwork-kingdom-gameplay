import { describe, expect, test } from 'bun:test'
import { federalChromeConfig } from './FederalFolder'

describe('federalChromeConfig', () => {
  // (a) defaults — back-compat: no opts means the current hardcoded fallbacks
  // (FederalFolder.tsx:37-38 pre-config), variant 'seal'
  test('defaults: seal variant with byte-compatible tab/caption fallbacks', () => {
    const c = federalChromeConfig({})
    expect(c.variant).toBe('seal')
    expect(c.tabLabel).toBe('Case File')
    expect(c.captionLabel).toBe('FORM PWK-2 (REV. 1940)')
  })

  // (b) explicit title/caption still map through unchanged (current behaviour)
  test('explicit title/caption map through unchanged', () => {
    const c = federalChromeConfig({ title: 'National Situation Schedule', caption: 'FILE №2 · 1943' })
    expect(c.variant).toBe('seal')
    expect(c.tabLabel).toBe('National Situation Schedule')
    expect(c.captionLabel).toBe('FILE №2 · 1943')
  })

  // (c) variant:'plain' still resolves tabLabel/captionLabel (unused by the
  // render in that mode, but the descriptor stays total)
  test('plain variant still resolves tabLabel/captionLabel', () => {
    const c = federalChromeConfig({ variant: 'plain' })
    expect(c.variant).toBe('plain')
    expect(c.tabLabel).toBe('Case File')
    expect(c.captionLabel).toBe('FORM PWK-2 (REV. 1940)')
  })

  // (d) variant defaults to 'seal' when omitted, 'plain' passes through explicitly
  test('variant defaults to seal when omitted, plain passes through explicitly', () => {
    expect(federalChromeConfig({}).variant).toBe('seal')
    expect(federalChromeConfig({ variant: 'plain' }).variant).toBe('plain')
    expect(federalChromeConfig({ variant: 'seal' }).variant).toBe('seal')
  })
})
