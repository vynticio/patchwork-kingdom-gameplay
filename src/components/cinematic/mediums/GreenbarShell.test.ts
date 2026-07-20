import { describe, expect, test } from 'bun:test'
import { greenbarChromeConfig } from './GreenbarShell'

describe('greenbarChromeConfig', () => {
  // (a) defaults — back-compat: no opts means the current hardcoded fallbacks
  // (GreenbarShell.tsx pre-config: title ?? 'System Status Report', caption ??
  // 'Job 0965 · Page 001'), variant 'report', no boxRight.
  test('defaults: report variant with byte-compatible reportTitle/runLine, no boxRight', () => {
    const c = greenbarChromeConfig({})
    expect(c.variant).toBe('report')
    expect(c.reportTitle).toBe('System Status Report')
    expect(c.runLine).toBe('PATCHWORK KINGDOM /// IBM SYSTEM/360 /// JOB 0965 · PAGE 001')
    expect(c.boxRight).toBeUndefined()
  })

  // (b) explicit title/caption still map through unchanged (current behaviour) —
  // runLine composes from the explicit caption when no runLine override is given.
  test('explicit title/caption map through unchanged; runLine composes from explicit caption', () => {
    const c = greenbarChromeConfig({ title: 'System Status Report', caption: 'Job 0965 · Page 002' })
    expect(c.variant).toBe('report')
    expect(c.reportTitle).toBe('System Status Report')
    expect(c.runLine).toBe('PATCHWORK KINGDOM /// IBM SYSTEM/360 /// JOB 0965 · PAGE 002')
    expect(c.boxRight).toBeUndefined()
  })

  // (c) explicit runLine/boxRight values pass through unchanged when given,
  // overriding the composed default.
  test('explicit runLine/boxRight pass through unchanged, overriding the composed default', () => {
    const c = greenbarChromeConfig({
      title: 'Choose Your Party',
      caption: 'Operator Login',
      runLine: 'JOB 0965 /// PARTY ASSIGNMENT /// SELECT BLOC [1-4] /// OPERATOR: ADA',
      boxRight: 'STATUS: OK',
    })
    expect(c.reportTitle).toBe('Choose Your Party')
    expect(c.runLine).toBe('JOB 0965 /// PARTY ASSIGNMENT /// SELECT BLOC [1-4] /// OPERATOR: ADA')
    expect(c.boxRight).toBe('STATUS: OK')
  })

  // (d) variant:'plain' still resolves reportTitle/runLine (unused by the
  // render in that mode, but the descriptor stays total).
  test('plain variant still resolves reportTitle/runLine', () => {
    const c = greenbarChromeConfig({ variant: 'plain' })
    expect(c.variant).toBe('plain')
    expect(c.reportTitle).toBe('System Status Report')
    expect(c.runLine).toBe('PATCHWORK KINGDOM /// IBM SYSTEM/360 /// JOB 0965 · PAGE 001')
  })

  // (e) variant defaults to 'report' when omitted, 'plain' passes through explicitly
  test('variant defaults to report when omitted, plain passes through explicitly', () => {
    expect(greenbarChromeConfig({}).variant).toBe('report')
    expect(greenbarChromeConfig({ variant: 'plain' }).variant).toBe('plain')
    expect(greenbarChromeConfig({ variant: 'report' }).variant).toBe('report')
  })
})
