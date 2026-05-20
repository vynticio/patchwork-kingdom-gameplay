export interface LayerConfig {
  speed: number
}

export interface SceneConfig {
  eraId: string
  skyColor: string
  groundColor: string
  accentColor: string
  totalFrames: number
  layers: {
    sky: LayerConfig
    farBg: LayerConfig
    midGround: LayerConfig
    foreground: LayerConfig
  }
}

export const SCENE_CONFIGS: Record<string, SceneConfig> = {
  E_GILDED: {
    eraId: 'E_GILDED',
    skyColor: '#1a0a00',
    groundColor: '#2d1a0a',
    accentColor: '#f97316',
    totalFrames: 1200,
    layers: {
      sky:        { speed: 0.08 },
      farBg:      { speed: 0.2  },
      midGround:  { speed: 0.5  },
      foreground: { speed: 0.9  },
    },
  },
  E_PROGRESSIVE: {
    eraId: 'E_PROGRESSIVE',
    skyColor: '#0a0f1a',
    groundColor: '#1a2030',
    accentColor: '#60a5fa',
    totalFrames: 1200,
    layers: {
      sky:        { speed: 0.08 },
      farBg:      { speed: 0.2  },
      midGround:  { speed: 0.5  },
      foreground: { speed: 0.9  },
    },
  },
  E_NEW_DEAL: {
    eraId: 'E_NEW_DEAL',
    skyColor: '#0a0f0a',
    groundColor: '#1a2a1a',
    accentColor: '#4ade80',
    totalFrames: 1200,
    layers: {
      sky:        { speed: 0.08 },
      farBg:      { speed: 0.2  },
      midGround:  { speed: 0.5  },
      foreground: { speed: 0.9  },
    },
  },
  E_GREAT_SOCIETY: {
    eraId: 'E_GREAT_SOCIETY',
    skyColor: '#0a0a1a',
    groundColor: '#1a1a30',
    accentColor: '#a78bfa',
    totalFrames: 1200,
    layers: {
      sky:        { speed: 0.08 },
      farBg:      { speed: 0.2  },
      midGround:  { speed: 0.5  },
      foreground: { speed: 0.9  },
    },
  },
  E_MANAGED_CARE: {
    eraId: 'E_MANAGED_CARE',
    skyColor: '#050510',
    groundColor: '#0a0a20',
    accentColor: '#38bdf8',
    totalFrames: 1200,
    layers: {
      sky:        { speed: 0.08 },
      farBg:      { speed: 0.2  },
      midGround:  { speed: 0.5  },
      foreground: { speed: 0.9  },
    },
  },
  E_ACA_ERA: {
    eraId: 'E_ACA_ERA',
    skyColor: '#00080a',
    groundColor: '#001015',
    accentColor: '#2dd4bf',
    totalFrames: 1200,
    layers: {
      sky:        { speed: 0.08 },
      farBg:      { speed: 0.2  },
      midGround:  { speed: 0.5  },
      foreground: { speed: 0.9  },
    },
  },
}
