import { describe, expect, test } from 'bun:test'
import { computeCameraX } from './ParallaxScene'

describe('computeCameraX', () => {
  test('scales pan distance proportionally to scene width, not a fixed pixel value', () => {
    // Design spec: MAX_PAN = 240 at a 1200-wide design canvas → ratio 0.2
    // At loopedFrame === AMBIENT_LOOP_FRAMES (end of one pan loop), cameraX should
    // equal exactly width * 0.2, regardless of what the actual rendered width is.
    expect(computeCameraX(1075, 1075, 1200)).toBeCloseTo(240, 1)
    expect(computeCameraX(1075, 1075, 600)).toBeCloseTo(120, 1)
    expect(computeCameraX(0, 1075, 1200)).toBe(0)
  })
})
