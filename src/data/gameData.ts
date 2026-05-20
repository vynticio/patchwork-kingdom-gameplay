import type { GameData } from '../types';
import { E_GILDED }        from './eras/e_gilded'
import { E_PROGRESSIVE }   from './eras/e_progressive'
import { E_NEW_DEAL }      from './eras/e_new_deal'
import { E_GREAT_SOCIETY } from './eras/e_great_society'
import { E_MANAGED_CARE }  from './eras/e_managed_care'
import { E_ACA_ERA }       from './eras/e_aca_era'
import { characters }      from './characters'
import { glossaryTerms }   from './glossary'

export const gameData: GameData = {
  registry: { characters },

  timeline: {
    eras: { E_GILDED, E_PROGRESSIVE, E_NEW_DEAL, E_GREAT_SOCIETY, E_MANAGED_CARE, E_ACA_ERA },
  },

  glossary: { clickable_terms: glossaryTerms },
};

export const eraOrder = ['E_GILDED', 'E_PROGRESSIVE', 'E_NEW_DEAL', 'E_GREAT_SOCIETY', 'E_MANAGED_CARE', 'E_ACA_ERA'] as const;
export type EraId = typeof eraOrder[number];
