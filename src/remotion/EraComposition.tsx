import React from 'react'
import { ParallaxScene } from './ParallaxScene'
import { SCENE_DATA } from './sceneData'
import {
  GildedScene,
  ProgressiveScene,
  NewDealScene,
  GreatSocietyScene,
  ManagedCareScene,
  AcaEraScene,
} from './compositions'

interface Props {
  eraId: string
  introMode?: boolean
}

export function EraComposition({ eraId, introMode = false }: Props) {
  if (SCENE_DATA[eraId]) {
    return <ParallaxScene eraId={eraId} introMode={introMode} />
  }
  // Legacy SVG fallback for eras not yet migrated
  switch (eraId) {
    case 'E_PROGRESSIVE':   return <ProgressiveScene />
    case 'E_NEW_DEAL':      return <NewDealScene />
    case 'E_GREAT_SOCIETY': return <GreatSocietyScene />
    case 'E_MANAGED_CARE':  return <ManagedCareScene />
    case 'E_ACA_ERA':       return <AcaEraScene />
    default:                return <GildedScene />
  }
}
