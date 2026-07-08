// Paste this into the browser console while the dev server (Vite Preview MCP,
// port 3002) is showing any themed screen (Dashboard, PartyPick, PartyVote,
// PartyDeduction, DilemmaModal, ScoreBoard). Then call e.g. __pkApply('desktop')
// to re-skin the live screen to any era's medium WITHOUT playing through six
// eras — useful for reviewing chrome/CSS work per medium at every breakpoint.
//
// Values below are copied verbatim from src/data/eraThemes.ts ERA_THEMES.
// If ERA_THEMES changes, re-sync this file by hand (it is a dev QA helper,
// not imported by the app).
window.__pkThemes = {
  engraving: { cls: 'pk-m-engraving', bg: '#0b0805', surface: '#15100a', ink: '#e8dcc4', accent: '#f0b23c', accent2: '#c9a45f', danger: '#fb7185', body: '"IBM Plex Mono", monospace', disp: '"Playfair Display", serif', r: '0px' },
  newsprint: { cls: 'pk-m-newsprint', bg: '#e4ddca', surface: '#ece6d4', ink: '#221c12', accent: '#a3202c', accent2: '#a3202c', danger: '#a3202c', body: '"IBM Plex Mono", monospace', disp: '"Playfair Display", serif', r: '0px' },
  federal: { cls: 'pk-m-federal', bg: '#d7cbad', surface: '#e0d6bc', ink: '#2a241a', accent: '#2e5d3a', accent2: '#8f2c22', danger: '#8f2c22', body: '"IBM Plex Mono", monospace', disp: '"Playfair Display", serif', r: '0px' },
  greenbar: { cls: 'pk-m-greenbar', bg: '#dae7cd', surface: '#edf3e6', ink: '#1e2a1c', accent: '#2f7d32', accent2: '#2f7d32', danger: '#a83232', body: '"IBM Plex Mono", monospace', disp: 'VT323, monospace', r: '0px' },
  desktop: { cls: 'pk-m-desktop', bg: '#0f8a8a', surface: '#c3c3c3', ink: '#000000', accent: '#000080', accent2: '#007000', danger: '#c00000', body: 'Tahoma, "Segoe UI", "Helvetica Neue", Arial, sans-serif', disp: 'Tahoma, "Segoe UI", "Helvetica Neue", Arial, sans-serif', r: '0px' },
  modern: { cls: 'pk-m-modern', bg: '#f1f5f9', surface: '#ffffff', ink: '#0f172a', accent: '#2563eb', accent2: '#7c3aed', danger: '#dc2626', body: '-apple-system, "Segoe UI", "Helvetica Neue", Arial, sans-serif', disp: '-apple-system, "Segoe UI", "Helvetica Neue", Arial, sans-serif', r: '12px' },
}

window.__pkApply = function (name) {
  const t = window.__pkThemes[name]
  if (!t) { console.error('Unknown medium:', name, '— valid:', Object.keys(window.__pkThemes)); return null }
  const el = document.querySelector('[class*="pk-m-"]')
  if (!el) { console.error('No element with a pk-m-* class found on this screen'); return null }
  el.className = el.className.replace(/pk-m-\S+/, '').trim() + ' ' + t.cls
  const s = el.style
  s.setProperty('--pk-bg', t.bg)
  s.setProperty('--pk-surface', t.surface)
  s.setProperty('--pk-ink', t.ink)
  s.setProperty('--pk-accent', t.accent)
  s.setProperty('--pk-accent2', t.accent2)
  s.setProperty('--pk-danger', t.danger)
  s.setProperty('--pk-font-body', t.body)
  s.setProperty('--pk-font-display', t.disp)
  s.setProperty('--pk-radius', t.r)
  return el.className
}

console.log('__pkApply ready. Try: __pkApply(\'desktop\')  — valid names:', Object.keys(window.__pkThemes))
