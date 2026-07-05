import type { SceneElementConfig } from '../SceneElement'
import { ERA_PARALLAX_PALETTES } from '../../data/eraParallaxPalettes'

const PAL = ERA_PARALLAX_PALETTES.E_GREAT_SOCIETY
const PREFIX = '/images/parallax/e_great_society'

const flatFallback = (color: string) => (w: number, h: number) =>
  <rect width={w} height={h} fill={color} />

export const E_GREAT_SOCIETY_ELEMENTS: SceneElementConfig[] = [
  {
    id: 'sky', label: 'Sky', artPrompt: 'panoramic sky plate',
    pngPath: `${PREFIX}_sky.png`,
    layout: { x: 0, y: 0, w: 100, h: 100, zIndex: 0 },
    entrance: { type: 'slide-top', startFrame: 0, durationFrames: 40 },
    idle: { type: 'parallax', speed: 0.05 },
    imageFit: 'cover', imagePosition: 'center top',
    svgFallback: flatFallback(PAL.sky[1]),
  },
  {
    id: 'farBg', label: 'Far background', artPrompt: 'panoramic far background plate',
    pngPath: `${PREFIX}_farBg.png`,
    layout: { x: -15, y: 4, w: 130, h: 96, zIndex: 1 },
    entrance: { type: 'slide-bottom', startFrame: 10, durationFrames: 50 },
    idle: { type: 'parallax', speed: 0.15 },
    imageFit: 'cover', imagePosition: 'center bottom',
    svgFallback: flatFallback(PAL.far[0]),
  },
  {
    id: 'midGround', label: 'Mid ground', artPrompt: 'panoramic mid-ground plate',
    pngPath: `${PREFIX}_midGround.png`,
    layout: { x: -18, y: 8, w: 136, h: 92, zIndex: 2 },
    entrance: { type: 'slide-bottom', startFrame: 20, durationFrames: 50 },
    idle: { type: 'parallax', speed: 0.35 },
    imageFit: 'cover', imagePosition: 'center bottom',
    svgFallback: flatFallback(PAL.mid[0]),
  },
  {
    id: 'foreground', label: 'Foreground', artPrompt: 'panoramic foreground plate',
    pngPath: `${PREFIX}_foreground.png`,
    layout: { x: -20, y: 14, w: 140, h: 86, zIndex: 4 },
    entrance: { type: 'slide-bottom', startFrame: 34, durationFrames: 48 },
    idle: { type: 'parallax', speed: 0.6 },
    imageFit: 'cover', imagePosition: 'center bottom',
    svgFallback: flatFallback(PAL.mid[1]),
  },
]

export const E_GREAT_SOCIETY_SPRITES = []
