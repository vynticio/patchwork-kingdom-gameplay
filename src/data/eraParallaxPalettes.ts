export interface EraParallaxPalette {
  bg: string
  sky: [string, string, string]
  glow: string
  smog: string
  far: [string, string, string, string]
  mid: [string, string, string, string]
  win: string
  road: string
  ground: string
}

// Ported verbatim from the design handoff (Cinematic Screens.dc.html, const PAL).
export const ERA_PARALLAX_PALETTES: Record<string, EraParallaxPalette> = {
  E_GILDED:        { bg: '#0d0600', sky: ['#060200', '#1a0a02', '#3a1e08'], glow: '#7c3a00', smog: '#2a1508', far: ['#1a0d06', '#1f1008', '#150b04', '#120903'], mid: ['#2a1308', '#301508', '#251005', '#1e0f06'], win: '#3a1a08', road: '#120a04', ground: '#1a0d06' },
  E_PROGRESSIVE:   { bg: '#06090f', sky: ['#04060c', '#0a1020', '#16233a'], glow: '#1a3a6e', smog: '#16233a', far: ['#0a1018', '#0e1626', '#080f1c', '#0a1220'], mid: ['#12203a', '#182a48', '#101c30', '#0e1828'], win: '#2a4a7a', road: '#0a1220', ground: '#0e1626' },
  E_NEW_DEAL:      { bg: '#060a06', sky: ['#030805', '#08160e', '#123a26'], glow: '#1a5a3a', smog: '#123a26', far: ['#08140d', '#0c1e14', '#06120c', '#0a1810'], mid: ['#123a26', '#164a30', '#0e2e1e', '#0c281a'], win: '#2a6a48', road: '#08160e', ground: '#0c1e14' },
  E_GREAT_SOCIETY: { bg: '#06060f', sky: ['#06040c', '#100a22', '#241640'], glow: '#3a1a6e', smog: '#241640', far: ['#0e0a18', '#140e26', '#0a081c', '#100c20'], mid: ['#241640', '#2e1c50', '#1a1030', '#180e2a'], win: '#4a2a7a', road: '#100c20', ground: '#140e26' },
  E_MANAGED_CARE:  { bg: '#0a0305', sky: ['#0a0305', '#1c080f', '#3a1420'], glow: '#7c2030', smog: '#3a1420', far: ['#180a10', '#1f0d14', '#12070c', '#1a090f'], mid: ['#3a1420', '#4a1a2a', '#2e1018', '#280e16'], win: '#7a2a3a', road: '#160609', ground: '#1c080f' },
  E_ACA_ERA:       { bg: '#000508', sky: ['#02080c', '#06161c', '#0e3440'], glow: '#1a5566', smog: '#0e3440', far: ['#08161a', '#0c2026', '#06121a', '#0a1c22'], mid: ['#0e3440', '#164450', '#0a2830', '#0a2028'], win: '#2a6678', road: '#010a0d', ground: '#06161c' },
}
