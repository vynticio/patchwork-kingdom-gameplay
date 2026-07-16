import { describe, expect, test } from 'bun:test'
import { newsprintChromeConfig } from './NewsprintMasthead'

describe('newsprintChromeConfig', () => {
  // (a) defaults — back-compat: no opts means the full Clarion nameplate
  test('defaults: nameplate variant with untemplated dateline labels', () => {
    const c = newsprintChromeConfig({})
    expect(c.variant).toBe('nameplate')
    expect(c.volumeLabel).toBe('Vol. II')
    expect(c.reportLabel).toBe('Situation Report')
    expect(c.kicker).toBeUndefined()
    expect(c.headline).toBeUndefined()
    expect(c.fileLine).toBeUndefined()
    expect(c.sectionTitle).toBeUndefined()
  })

  // (b) legacy title/caption still template the dateline labels (byte-compatible
  // with the pre-config NewsprintMasthead behaviour)
  test('legacy title/caption map to templated dateline labels', () => {
    const c = newsprintChromeConfig({ title: 'The Progressive Era', caption: '1915' })
    expect(c.variant).toBe('nameplate')
    expect(c.volumeLabel).toBe('Vol. II — The Progressive Era')
    expect(c.reportLabel).toBe('Situation Report · 1915')
  })

  // (c) explicit volume/report override the templated labels
  test('explicit volume/report override the legacy templating', () => {
    const c = newsprintChromeConfig({
      title: 'ignored-title',
      caption: 'ignored-caption',
      volume: 'Vol. II — The Progressive Era',
      report: 'Situation Report · 1912',
    })
    expect(c.volumeLabel).toBe('Vol. II — The Progressive Era')
    expect(c.reportLabel).toBe('Situation Report · 1912')
  })

  // (d) each variant passes its fields through
  test('desk variant passes kicker/headline/fileLine through', () => {
    const c = newsprintChromeConfig({
      variant: 'desk',
      kicker: 'The Patchwork Clarion · Political Desk',
      headline: 'Declare Your Interest',
      fileLine: 'File №1 · 1912 · Who Controls Medical Licensing?',
    })
    expect(c.variant).toBe('desk')
    expect(c.kicker).toBe('The Patchwork Clarion · Political Desk')
    expect(c.headline).toBe('Declare Your Interest')
    expect(c.fileLine).toBe('File №1 · 1912 · Who Controls Medical Licensing?')
  })

  test('section variant passes sectionTitle/fileLine through', () => {
    const c = newsprintChromeConfig({
      variant: 'section',
      sectionTitle: 'Editorial & Opinion',
      fileLine: 'File №1 · 1912 · The Question Before Us',
    })
    expect(c.variant).toBe('section')
    expect(c.sectionTitle).toBe('Editorial & Opinion')
    expect(c.fileLine).toBe('File №1 · 1912 · The Question Before Us')
  })

  test('extra variant passes kicker/headline/fileLine through', () => {
    const c = newsprintChromeConfig({
      variant: 'extra',
      kicker: '— EXTRA · EXTRA —',
      headline: 'The Record Reveals',
      fileLine: 'What Actually Happened · Medical Licensing · 1912',
    })
    expect(c.variant).toBe('extra')
    expect(c.kicker).toBe('— EXTRA · EXTRA —')
    expect(c.headline).toBe('The Record Reveals')
    expect(c.fileLine).toBe('What Actually Happened · Medical Licensing · 1912')
  })

  // (e) plain carries no masthead fields
  test('plain variant carries no masthead fields', () => {
    const c = newsprintChromeConfig({ variant: 'plain' })
    expect(c.variant).toBe('plain')
    expect(c.kicker).toBeUndefined()
    expect(c.headline).toBeUndefined()
    expect(c.fileLine).toBeUndefined()
    expect(c.sectionTitle).toBeUndefined()
  })
})
