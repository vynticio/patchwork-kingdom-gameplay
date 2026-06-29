import { E_GILDED_ELEMENTS, E_GILDED_SPRITES } from './e_gilded'
import type { SceneElementConfig, SpriteWalkerConfig } from '../SceneElement'

export type SceneData = {
  elements: SceneElementConfig[]
  sprites: SpriteWalkerConfig[]
}

export const SCENE_DATA: Record<string, SceneData> = {
  E_GILDED: { elements: E_GILDED_ELEMENTS, sprites: E_GILDED_SPRITES },
}
