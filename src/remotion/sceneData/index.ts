import { E_GILDED_ELEMENTS, E_GILDED_SPRITES } from './e_gilded'
import { E_PROGRESSIVE_ELEMENTS, E_PROGRESSIVE_SPRITES } from './e_progressive'
import { E_NEW_DEAL_ELEMENTS, E_NEW_DEAL_SPRITES } from './e_new_deal'
import { E_GREAT_SOCIETY_ELEMENTS, E_GREAT_SOCIETY_SPRITES } from './e_great_society'
import { E_MANAGED_CARE_ELEMENTS, E_MANAGED_CARE_SPRITES } from './e_managed_care'
import { E_ACA_ERA_ELEMENTS, E_ACA_ERA_SPRITES } from './e_aca_era'
import type { SceneElementConfig, SpriteWalkerConfig } from '../SceneElement'

export type SceneData = {
  elements: SceneElementConfig[]
  sprites: SpriteWalkerConfig[]
}

export const SCENE_DATA: Record<string, SceneData> = {
  E_GILDED:        { elements: E_GILDED_ELEMENTS,        sprites: E_GILDED_SPRITES },
  E_PROGRESSIVE:   { elements: E_PROGRESSIVE_ELEMENTS,   sprites: E_PROGRESSIVE_SPRITES },
  E_NEW_DEAL:      { elements: E_NEW_DEAL_ELEMENTS,      sprites: E_NEW_DEAL_SPRITES },
  E_GREAT_SOCIETY: { elements: E_GREAT_SOCIETY_ELEMENTS, sprites: E_GREAT_SOCIETY_SPRITES },
  E_MANAGED_CARE:  { elements: E_MANAGED_CARE_ELEMENTS,  sprites: E_MANAGED_CARE_SPRITES },
  E_ACA_ERA:       { elements: E_ACA_ERA_ELEMENTS,       sprites: E_ACA_ERA_SPRITES },
}
