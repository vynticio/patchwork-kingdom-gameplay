import type { LS } from '../types'

export interface EraVisualIdentity {
  accentColor: string
  accentColorDim: string
  textureClass: string
  fontHeading: string
  gradientFrom: string
  gradientTo: string
}

export interface EraMediaAssets {
  heroImagePath: string | null
  heroImageAlt: LS
  ambientPlaylistUrl: string | null
  keyFigureImages: { path: string; captionKey: LS }[]
}

export interface EraPromptMeta {
  heroSubject: string
  heroMood: string
  characterStyle: string
  illustrationStyle: string
}

export interface EraDisplayMeta {
  icon: string
  accentColor: string          // shortcut — mirrors visualIdentity.accentColor
  gradientFrom: string         // shortcut — mirrors visualIdentity.gradientFrom
  visualIdentity: EraVisualIdentity
  media: EraMediaAssets
  cinematicTagline: LS
  promptMeta: EraPromptMeta
}

export const eraMeta: Record<string, EraDisplayMeta> = {
  E_GILDED: {
    icon: '⚙️',
    accentColor: '#f59e0b',
    gradientFrom: '#1c1008',
    visualIdentity: {
      accentColor: '#f59e0b',
      accentColorDim: '#78350f',
      textureClass: 'bg-amber-950/20',
      fontHeading: 'Playfair Display',
      gradientFrom: '#1c1008',
      gradientTo: '#0c0a09',
    },
    media: {
      heroImagePath: '/images/eras/e_gilded_hero.jpg',
      heroImageAlt: { en: 'A Gilded Age factory floor, circa 1885', he: 'רצפת מפעל מהעידן המוזהב, בערך 1885' },
      ambientPlaylistUrl: null,
      keyFigureImages: [],
    },
    cinematicTagline: {
      en: 'Before anyone knew what a "system" was, the pieces were already being assembled.',
      he: 'לפני שמישהו ידע מהי "מערכת", החלקים כבר הורכבו.',
    },
    promptMeta: {
      heroSubject: 'an industrial factory floor with workers, steam machinery, and patent medicine advertisements on the walls',
      heroMood: 'gritty, smoky, industrial optimism shadowed by exploitation',
      characterStyle: 'formal Victorian portrait, gaslight shadows, heavy wool and silk',
      illustrationStyle: 'steel engraving, cross-hatching, monochrome with amber highlights',
    },
  },
  E_PROGRESSIVE: {
    icon: '📋',
    accentColor: '#3b82f6',
    gradientFrom: '#0a0f1e',
    visualIdentity: {
      accentColor: '#3b82f6',
      accentColorDim: '#1e3a8a',
      textureClass: 'bg-blue-950/20',
      fontHeading: 'Merriweather',
      gradientFrom: '#0a0f1e',
      gradientTo: '#09090b',
    },
    media: {
      heroImagePath: '/images/eras/e_progressive_hero.jpg',
      heroImageAlt: { en: 'Progressive Era reformers meeting, circa 1910', he: "מפגש רפורמטורים מהעידן הפרוגרסיבי, בערך 1910" },
      ambientPlaylistUrl: null,
      keyFigureImages: [],
    },
    cinematicTagline: {
      en: 'The reformers arrived with blueprints. The incumbents arrived first.',
      he: 'הרפורמטורים הגיעו עם תוכניות. האחרים הגיעו קודם.',
    },
    promptMeta: {
      heroSubject: "a reformers' meeting hall with charts, graphs, and newspaper headlines about public health",
      heroMood: 'earnest, institutional, urgent but hopeful',
      characterStyle: 'Edwardian formal, high collar, wire-rim glasses, civic gravitas',
      illustrationStyle: 'halftone newspaper illustration, sepia-toned, documentary realism',
    },
  },
  E_NEW_DEAL: {
    icon: '🏛️',
    accentColor: '#10b981',
    gradientFrom: '#040f0b',
    visualIdentity: {
      accentColor: '#10b981',
      accentColorDim: '#064e3b',
      textureClass: 'bg-emerald-950/20',
      fontHeading: 'Libre Baskerville',
      gradientFrom: '#040f0b',
      gradientTo: '#09090b',
    },
    media: {
      heroImagePath: '/images/eras/e_new_deal_hero.jpg',
      heroImageAlt: { en: 'New Deal-era public works project, 1935', he: 'פרויקט עבודות ציבוריות מתקופת הניו דיל, 1935' },
      ambientPlaylistUrl: null,
      keyFigureImages: [],
    },
    cinematicTagline: {
      en: 'The government learned it could reach. It never quite reached far enough.',
      he: 'הממשלה למדה שהיא יכולה להושיט יד. היא לא הושיטה מספיק רחוק.',
    },
    promptMeta: {
      heroSubject: 'a government public works building under construction, WPA mural style, workers and bureaucrats side by side',
      heroMood: 'monumental, collective determination, cautious optimism',
      characterStyle: 'Depression-era formal wear, determined expression, utilitarian',
      illustrationStyle: 'WPA poster art, flat bold colors, geometric forms, heroic scale',
    },
  },
  E_GREAT_SOCIETY: {
    icon: '🤝',
    accentColor: '#8b5cf6',
    gradientFrom: '#0e0818',
    visualIdentity: {
      accentColor: '#8b5cf6',
      accentColorDim: '#3b0764',
      textureClass: 'bg-violet-950/20',
      fontHeading: 'Lora',
      gradientFrom: '#0e0818',
      gradientTo: '#09090b',
    },
    media: {
      heroImagePath: '/images/eras/e_great_society_hero.jpg',
      heroImageAlt: { en: 'President Johnson signing Medicare legislation, 1965', he: "הנשיא ג'ונסון חותם על חקיקת מדיקר, 1965" },
      ambientPlaylistUrl: null,
      keyFigureImages: [],
    },
    cinematicTagline: {
      en: 'The Great Society built the floor. It could not fix the ceiling.',
      he: 'החברה הגדולה בנתה את הרצפה. היא לא יכלה לתקן את התקרה.',
    },
    promptMeta: {
      heroSubject: 'a congressional signing ceremony with civil rights leaders and elderly citizens looking on',
      heroMood: 'triumphant but incomplete, the gap between promise and delivery visible',
      characterStyle: '1960s business formal, optimistic affect, civil-era idealism',
      illustrationStyle: 'mid-century modernism, clean lines, editorial illustration style',
    },
  },
  E_MANAGED_CARE: {
    icon: '💊',
    accentColor: '#f43f5e',
    gradientFrom: '#1a0509',
    visualIdentity: {
      accentColor: '#f43f5e',
      accentColorDim: '#881337',
      textureClass: 'bg-rose-950/20',
      fontHeading: 'IBM Plex Serif',
      gradientFrom: '#1a0509',
      gradientTo: '#09090b',
    },
    media: {
      heroImagePath: '/images/eras/e_managed_care_hero.jpg',
      heroImageAlt: { en: 'HMO brochure design, circa 1985', he: 'עיצוב חוברת HMO, בערך 1985' },
      ambientPlaylistUrl: null,
      keyFigureImages: [],
    },
    cinematicTagline: {
      en: 'They called it managed care. The management was the product.',
      he: 'הם קראו לזה טיפול מנוהל. הניהול היה המוצר.',
    },
    promptMeta: {
      heroSubject: 'a corporate boardroom with insurance actuarial charts, HMO brochures, and cost-benefit spreadsheets',
      heroMood: 'clinical efficiency masking human cost, the aesthetics of managerial rationality',
      characterStyle: '1980s power suit, confident and numerical, slightly predatory',
      illustrationStyle: 'corporate graphic design circa 1985, teal and burgundy, sans-serif precision',
    },
  },
  E_ACA_ERA: {
    icon: '📜',
    accentColor: '#06b6d4',
    gradientFrom: '#020c10',
    visualIdentity: {
      accentColor: '#06b6d4',
      accentColorDim: '#164e63',
      textureClass: 'bg-cyan-950/20',
      fontHeading: 'Source Serif 4',
      gradientFrom: '#020c10',
      gradientTo: '#09090b',
    },
    media: {
      heroImagePath: '/images/eras/e_aca_era_hero.jpg',
      heroImageAlt: { en: 'Affordable Care Act signing ceremony, 2010', he: 'טקס חתימת חוק הטיפול הסביר, 2010' },
      ambientPlaylistUrl: null,
      keyFigureImages: [],
    },
    cinematicTagline: {
      en: 'The patches had accumulated for a century. The ACA tried to patch the patches.',
      he: 'הטלאים הצטברו מאה שנה. חוק הטיפול הסביר ניסה לטלא את הטלאים.',
    },
    promptMeta: {
      heroSubject: 'a healthcare.gov webpage alongside a protest sign and a hospital billing statement — three things existing at once',
      heroMood: 'fragmented optimism, bureaucratic complexity barely contained',
      characterStyle: 'contemporary professional, diverse, exhausted idealism',
      illustrationStyle: 'flat digital illustration, contemporary icon aesthetic, muted modern palette',
    },
  },
}
