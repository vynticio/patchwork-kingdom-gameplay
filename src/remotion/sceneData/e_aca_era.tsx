import type { SceneElementConfig, SpriteWalkerConfig } from '../SceneElement'
import { ERA_PARALLAX_PALETTES } from '../../data/eraParallaxPalettes'
import { skyLayer, farLayer, midLayer, cobbleLayer, roadLayer, groundLayer, horseCartLayer, workerFigure } from '../proceduralScene'

const PAL = ERA_PARALLAX_PALETTES.E_ACA_ERA

export const E_ACA_ERA_ELEMENTS: SceneElementConfig[] = [
  {
    id: 'sky', label: 'Sky', artPrompt: 'procedural sky gradient with smog',
    layout: { x: 0, y: 0, w: 100, h: 65, zIndex: 0 },
    entrance: { type: 'slide-top', startFrame: 0, durationFrames: 40 },
    svgFallback: (w, h) => <>{skyLayer(w, h, PAL, 'aca')}</>,
  },
  {
    id: 'far', label: 'Far buildings', artPrompt: 'distant building silhouettes',
    layout: { x: -50, y: 8, w: 200, h: 65, zIndex: 1 },
    entrance: { type: 'slide-bottom', startFrame: 10, durationFrames: 50 },
    idle: { type: 'parallax', speed: 0.2 },
    svgFallback: (w, h) => <>{farLayer(w, h, PAL)}</>,
  },
  {
    id: 'mid', label: 'Mid buildings', artPrompt: 'mid-ground buildings with lit windows',
    layout: { x: -60, y: 28, w: 220, h: 55, zIndex: 2 },
    entrance: { type: 'slide-bottom', startFrame: 20, durationFrames: 50 },
    idle: { type: 'parallax', speed: 0.5 },
    svgFallback: (w, h) => <>{midLayer(w, h, PAL)}</>,
  },
  {
    id: 'cobbleL', label: 'Left sidewalk', artPrompt: 'cobblestone sidewalk',
    layout: { x: 0, y: 63, w: 15, h: 22, zIndex: 3 },
    entrance: { type: 'slide-bottom', startFrame: 5, durationFrames: 35 },
    svgFallback: (w, h) => <>{cobbleLayer(w, h, PAL)}</>,
  },
  {
    id: 'road', label: 'Road', artPrompt: 'street with wheel ruts',
    layout: { x: 15, y: 63, w: 70, h: 22, zIndex: 3 },
    entrance: { type: 'slide-bottom', startFrame: 5, durationFrames: 35 },
    svgFallback: (w, h) => <>{roadLayer(w, h, PAL)}</>,
  },
  {
    id: 'cobbleR', label: 'Right sidewalk', artPrompt: 'cobblestone sidewalk',
    layout: { x: 85, y: 63, w: 15, h: 22, zIndex: 3 },
    entrance: { type: 'slide-bottom', startFrame: 5, durationFrames: 35 },
    svgFallback: (w, h) => <>{cobbleLayer(w, h, PAL)}</>,
  },
  {
    id: 'ground', label: 'Ground', artPrompt: 'curb strip',
    layout: { x: 0, y: 83, w: 100, h: 17, zIndex: 7 },
    entrance: { type: 'slide-bottom', startFrame: 2, durationFrames: 30 },
    svgFallback: (w, h) => <>{groundLayer(w, h, PAL)}</>,
  },
  {
    id: 'horse', label: 'Vehicle silhouette', artPrompt: 'period-appropriate vehicle silhouette',
    layout: { x: 28, y: 60, w: 22, h: 24, zIndex: 5 },
    entrance: { type: 'slide-right', startFrame: 60, durationFrames: 45 },
    idle: { type: 'parallax', speed: 0.8 },
    svgFallback: (w, h) => <>{horseCartLayer(w, h, PAL)}</>,
  },
]

export const E_ACA_ERA_SPRITES: SpriteWalkerConfig[] = [
  { id: 'w1', label: 'Pedestrian', artPrompt: 'pedestrian silhouette', fallbackAspect: 0.45, svgFallback: (w, h) => <>{workerFigure(w, h, PAL.far[0])}</>, lane: { y: 64, h: 9, zIndex: 4 }, walk: { direction: 'right', speedPx: 0.55, startXPercent: 10, fadeEdgePx: 60 } },
  { id: 'w2', label: 'Pedestrian', artPrompt: 'pedestrian silhouette', fallbackAspect: 0.45, svgFallback: (w, h) => <>{workerFigure(w, h, PAL.far[0])}</>, lane: { y: 64, h: 9, zIndex: 4 }, walk: { direction: 'left', speedPx: 0.45, startXPercent: 68, fadeEdgePx: 60 } },
  { id: 'w3', label: 'Pedestrian', artPrompt: 'pedestrian silhouette', fallbackAspect: 0.45, svgFallback: (w, h) => <>{workerFigure(w, h, PAL.far[0])}</>, lane: { y: 68, h: 13, zIndex: 5 }, walk: { direction: 'right', speedPx: 1.1, startXPercent: 38, fadeEdgePx: 70 } },
  { id: 'w4', label: 'Pedestrian', artPrompt: 'pedestrian silhouette', fallbackAspect: 0.45, svgFallback: (w, h) => <>{workerFigure(w, h, PAL.far[0])}</>, lane: { y: 68, h: 13, zIndex: 5 }, walk: { direction: 'left', speedPx: 0.9, startXPercent: 82, fadeEdgePx: 70 } },
  { id: 'w5', label: 'Pedestrian', artPrompt: 'pedestrian silhouette', fallbackAspect: 0.45, svgFallback: (w, h) => <>{workerFigure(w, h, PAL.far[0])}</>, lane: { y: 73, h: 17, zIndex: 6 }, walk: { direction: 'right', speedPx: 1.9, startXPercent: 5, fadeEdgePx: 80 } },
]
