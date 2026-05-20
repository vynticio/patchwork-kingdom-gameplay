import React from 'react'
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
}

export function EraComposition({ eraId }: Props) {
  switch (eraId) {
    case 'E_GILDED':        return <GildedScene />
    case 'E_PROGRESSIVE':   return <ProgressiveScene />
    case 'E_NEW_DEAL':      return <NewDealScene />
    case 'E_GREAT_SOCIETY': return <GreatSocietyScene />
    case 'E_MANAGED_CARE':  return <ManagedCareScene />
    case 'E_ACA_ERA':       return <AcaEraScene />
    default:                return <GildedScene />
  }
}
