import { describe, expect, test } from 'bun:test'
import { skyLayer } from './proceduralScene'
import { ERA_PARALLAX_PALETTES } from '../data/eraParallaxPalettes'

describe('skyLayer', () => {
  test('renders gradient stops using the given palette colors', () => {
    const nodes = skyLayer(400, 260, ERA_PARALLAX_PALETTES.E_ACA_ERA, 'test')
    // nodes is an array of React elements; find the gradient <stop> children by walking props.
    const stopColors = nodes
      .flatMap(n => (n.props?.children ?? []))
      .flat()
      .filter((c: any) => c?.type === 'stop')
      .map((c: any) => c.props['stop-color'])
    expect(stopColors).toContain('#02080c')  // E_ACA_ERA sky[0]
    expect(stopColors).toContain('#0e3440')  // E_ACA_ERA sky[2]
  })
})
