# Plan 07 — Era Visual Identity + Cinematic Intro

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Each era has its own visual personality — unique font pairing, accent palette, and texture class. The ERA_INTRO becomes a cinematic experience (fullscreen, era-themed, with image and ambient text). The Dashboard is always accessible in a collapsible mini-mode that reflects the era's visual identity.

**Architecture:**
- `eraMeta` extended with `visualIdentity` (CSS variables / Tailwind tokens) and `mediaAssets` (image paths, playlist URLs)
- Era theming applied via CSS custom properties set on a root element per era — no Tailwind JIT purge issues
- Mini-Dashboard is a new collapsible panel that wraps the existing Dashboard tab content
- Cinematic intro is a new fullscreen state within `ERA_INTRO` phase

**Dependency:** None. Can be implemented independently.

**Media asset note:** All media references in `eraMeta` must degrade gracefully when assets don't exist yet. Image components use `onError` fallbacks. No media asset is required for the game to function.

---

## Task VI-1: Extend eraMeta with visual identity and media assets

**File:** `src/data/eraMeta.ts`

**Step 1:** Update the `EraDisplayMeta` interface:

```typescript
import type { LS } from '../types'

export interface EraVisualIdentity {
  accentColor: string          // primary hex color
  accentColorDim: string       // dimmed version for backgrounds
  textureClass: string         // Tailwind background class (e.g. 'bg-amber-950/30')
  fontHeading: string          // Google Fonts family name or system font
  fontMono: string             // monospace variant (usually kept as-is)
  gradientFrom: string         // CSS color for gradient start
  gradientTo: string           // CSS color for gradient end
}

export interface EraMediaAssets {
  heroImagePath: string | null         // path relative to /public, or null
  heroImageAlt: LS                     // accessible description
  ambientPlaylistUrl: string | null    // YouTube playlist or null
  keyFigureImages: {
    path: string
    captionKey: LS
  }[]
}

export interface EraDisplayMeta {
  icon: string
  accentColor: string          // keep for backward compat, mirrors visualIdentity.accentColor
  visualIdentity: EraVisualIdentity
  media: EraMediaAssets
  cinematicTagline: LS         // shown fullscreen during cinematic intro
}
```

**Step 2:** Update all 6 era entries with the new shape. Use defensive `null` for all media assets initially:

```typescript
export const eraMeta: Record<string, EraDisplayMeta> = {
  E_GILDED: {
    icon: '⚙️',
    accentColor: '#f59e0b',
    visualIdentity: {
      accentColor: '#f59e0b',
      accentColorDim: '#78350f',
      textureClass: 'bg-amber-950/20',
      fontHeading: 'Playfair Display',
      fontMono: 'JetBrains Mono',
      gradientFrom: '#1c1008',
      gradientTo: '#0c0a09',
    },
    media: {
      heroImagePath: null,
      heroImageAlt: {
        en: 'A Gilded Age factory floor, circa 1885',
        he: 'רצפת מפעל מהעידן המוזהב, בערך 1885',
      },
      ambientPlaylistUrl: null,
      keyFigureImages: [],
    },
    cinematicTagline: {
      en: 'Before anyone knew what a "system" was, the pieces were already being assembled.',
      he: 'לפני שמישהו ידע מהי "מערכת", החלקים כבר הורכבו.',
    },
  },
  E_PROGRESSIVE: {
    icon: '📋',
    accentColor: '#3b82f6',
    visualIdentity: {
      accentColor: '#3b82f6',
      accentColorDim: '#1e3a8a',
      textureClass: 'bg-blue-950/20',
      fontHeading: 'Merriweather',
      fontMono: 'JetBrains Mono',
      gradientFrom: '#0a0f1e',
      gradientTo: '#09090b',
    },
    media: {
      heroImagePath: null,
      heroImageAlt: {
        en: 'Progressive Era reformers meeting, circa 1910',
        he: 'מפגש רפורמטורים מהעידן הפרוגרסיבי, בערך 1910',
      },
      ambientPlaylistUrl: null,
      keyFigureImages: [],
    },
    cinematicTagline: {
      en: 'The reformers arrived with blueprints. The incumbents arrived first.',
      he: 'הרפורמטורים הגיעו עם תוכניות. האחרים הגיעו קודם.',
    },
  },
  E_NEW_DEAL: {
    icon: '🏛️',
    accentColor: '#10b981',
    visualIdentity: {
      accentColor: '#10b981',
      accentColorDim: '#064e3b',
      textureClass: 'bg-emerald-950/20',
      fontHeading: 'Libre Baskerville',
      fontMono: 'JetBrains Mono',
      gradientFrom: '#040f0b',
      gradientTo: '#09090b',
    },
    media: {
      heroImagePath: null,
      heroImageAlt: {
        en: 'New Deal-era public works project, 1935',
        he: 'פרויקט עבודות ציבוריות מתקופת הניו דיל, 1935',
      },
      ambientPlaylistUrl: null,
      keyFigureImages: [],
    },
    cinematicTagline: {
      en: 'The government learned it could reach. It never quite reached far enough.',
      he: 'הממשלה למדה שהיא יכולה להושיט יד. היא לא הושיטה מספיק רחוק.',
    },
  },
  E_GREAT_SOCIETY: {
    icon: '🤝',
    accentColor: '#8b5cf6',
    visualIdentity: {
      accentColor: '#8b5cf6',
      accentColorDim: '#3b0764',
      textureClass: 'bg-violet-950/20',
      fontHeading: 'Lora',
      fontMono: 'JetBrains Mono',
      gradientFrom: '#0e0818',
      gradientTo: '#09090b',
    },
    media: {
      heroImagePath: null,
      heroImageAlt: {
        en: 'President Johnson signing Medicare legislation, 1965',
        he: 'הנשיא ג\'ונסון חותם על חקיקת מדיקר, 1965',
      },
      ambientPlaylistUrl: null,
      keyFigureImages: [],
    },
    cinematicTagline: {
      en: 'The Great Society built the floor. It could not fix the ceiling.',
      he: 'החברה הגדולה בנתה את הרצפה. היא לא יכלה לתקן את התקרה.',
    },
  },
  E_MANAGED_CARE: {
    icon: '💊',
    accentColor: '#f43f5e',
    visualIdentity: {
      accentColor: '#f43f5e',
      accentColorDim: '#881337',
      textureClass: 'bg-rose-950/20',
      fontHeading: 'IBM Plex Serif',
      fontMono: 'JetBrains Mono',
      gradientFrom: '#1a0509',
      gradientTo: '#09090b',
    },
    media: {
      heroImagePath: null,
      heroImageAlt: {
        en: 'HMO brochure design, circa 1985',
        he: 'עיצוב חוברת HMO, בערך 1985',
      },
      ambientPlaylistUrl: null,
      keyFigureImages: [],
    },
    cinematicTagline: {
      en: 'They called it managed care. The management was the product.',
      he: 'הם קראו לזה טיפול מנוהל. הניהול היה המוצר.',
    },
  },
  E_ACA_ERA: {
    icon: '📜',
    accentColor: '#06b6d4',
    visualIdentity: {
      accentColor: '#06b6d4',
      accentColorDim: '#164e63',
      textureClass: 'bg-cyan-950/20',
      fontHeading: 'Source Serif 4',
      fontMono: 'JetBrains Mono',
      gradientFrom: '#020c10',
      gradientTo: '#09090b',
    },
    media: {
      heroImagePath: null,
      heroImageAlt: {
        en: 'Affordable Care Act signing ceremony, 2010',
        he: 'טקס חתימת חוק הטיפול הסביר, 2010',
      },
      ambientPlaylistUrl: null,
      keyFigureImages: [],
    },
    cinematicTagline: {
      en: 'The patches had accumulated for a century. The ACA tried to patch the patches.',
      he: 'הטלאים הצטברו מאה שנה. חוק הטיפול הסביר ניסה לטלא את הטלאים.',
    },
  },
}
```

**Step 3:** Type-check:
```bash
bun run build
```

**Step 4:** Commit:
```bash
git add src/data/eraMeta.ts src/types/index.ts
git commit -m "feat(era-identity): extend eraMeta with visualIdentity, media, and cinematicTagline"
```

---

## Task VI-2: Apply era theming via CSS custom properties

**Step 1:** In `src/index.css` (or `src/App.css`), define the CSS custom properties that era theming will set:

```css
:root {
  --era-accent: #f59e0b;
  --era-accent-dim: #78350f;
  --era-gradient-from: #1c1008;
  --era-gradient-to: #0c0a09;
}

.era-themed-bg {
  background: linear-gradient(135deg, var(--era-gradient-from), var(--era-gradient-to));
}
```

**Step 2:** Create `src/hooks/useEraTheme.ts`:

```typescript
import { useEffect } from 'react'
import type { EraVisualIdentity } from '../data/eraMeta'

export function useEraTheme(identity: EraVisualIdentity) {
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--era-accent', identity.accentColor)
    root.style.setProperty('--era-accent-dim', identity.accentColorDim)
    root.style.setProperty('--era-gradient-from', identity.gradientFrom)
    root.style.setProperty('--era-gradient-to', identity.gradientTo)
    return () => {
      // Reset to defaults on unmount (e.g. when going back to game over / restart)
      root.style.removeProperty('--era-accent')
      root.style.removeProperty('--era-accent-dim')
      root.style.removeProperty('--era-gradient-from')
      root.style.removeProperty('--era-gradient-to')
    }
  }, [identity.accentColor])
}
```

**Step 3:** Call `useEraTheme` in `App.tsx` at the top level so the theme is always set for the current era:

```typescript
import { useEraTheme } from './hooks/useEraTheme'
import { eraMeta } from './data/eraMeta'

// Inside App():
const { currentEra } = useGame()
const meta = eraMeta[currentEra.id]
useEraTheme(meta.visualIdentity)
```

**Step 4:** Update Layout's header to use `var(--era-accent)` for era name text:

In `src/components/Layout.tsx`, change:
```typescript
// Before
<span className="font-mono text-ink-300 text-xs truncate">{loc(currentEra.name)}</span>

// After — add inline style for era accent
<span className="font-mono text-xs truncate" style={{ color: 'var(--era-accent)' }}>
  {loc(currentEra.name)}
</span>
```

**Step 5:** Type-check and commit:
```bash
bun run build
git add src/hooks/useEraTheme.ts src/App.tsx src/components/Layout.tsx src/index.css
git commit -m "feat(era-identity): apply era visual identity via CSS custom properties"
```

---

## Task VI-3: Cinematic ERA_INTRO

The current ERA_INTRO shows a text card. Replace it with a two-phase cinematic experience:
1. **Cinematic phase** — fullscreen, era background gradient, large tagline, era icon, slow fade-in animation
2. **Info phase** — current text card with era name, years, theme description (same as today but era-themed)

**Step 1:** Add `cinematicDone` local state to `EraIntro.tsx`:

```typescript
const [cinematicDone, setCinematicDone] = useState(false)
```

**Step 2:** When `!cinematicDone`, render the cinematic view:

```typescript
if (!cinematicDone) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center era-themed-bg px-8 cursor-pointer"
      onClick={() => setCinematicDone(true)}
    >
      <div className="text-center max-w-2xl animate-fadeIn">
        {/* Era icon */}
        <div className="text-6xl mb-8" role="img" aria-label={loc(currentEra.name)}>
          {meta.icon}
        </div>

        {/* Era label */}
        <div className="font-mono text-xs uppercase tracking-widest mb-3" style={{ color: 'var(--era-accent)' }}>
          {t('era_label')} {state.currentEraIndex + 1} · {currentEra.years}
        </div>

        {/* Era name */}
        <h1
          className="font-mono text-5xl font-bold text-white mb-6"
          style={{ color: 'var(--era-accent)' }}
        >
          {loc(currentEra.name)}
        </h1>

        {/* Cinematic tagline */}
        <p className="font-mono text-lg text-ink-300 leading-relaxed italic mb-12">
          "{loc(meta.cinematicTagline)}"
        </p>

        {/* Hero image (if available) */}
        {meta.media.heroImagePath && (
          <img
            src={meta.media.heroImagePath}
            alt={loc(meta.media.heroImageAlt)}
            className="w-full max-w-md mx-auto opacity-60 mb-12 object-cover"
            onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
          />
        )}

        {/* Tap to continue */}
        <div className="font-mono text-xs text-ink-600 animate-pulse">
          {t('cinematic_tap_to_continue')}
        </div>
      </div>
    </div>
  )
}
```

**Step 3:** Add `animate-fadeIn` to `tailwind.config.js` (or `tailwind.config.ts`):

```javascript
theme: {
  extend: {
    animation: {
      fadeIn: 'fadeIn 1.2s ease-out forwards',
    },
    keyframes: {
      fadeIn: {
        '0%': { opacity: '0', transform: 'translateY(12px)' },
        '100%': { opacity: '1', transform: 'translateY(0)' },
      },
    },
  },
},
```

**Step 4:** Add i18n strings:
```typescript
// en
cinematic_tap_to_continue: 'Tap anywhere to continue',
// he
cinematic_tap_to_continue: 'הקש בכל מקום להמשך',
```

**Step 5:** Apply `era-themed-bg` to the info phase card background (the existing `EraIntro` card) for continuity:

Add `className="era-themed-bg"` to the outer wrapper div of the info phase.

**Step 6:** Type-check and commit:
```bash
bun run build
git add src/components/EraIntro.tsx src/i18n/index.ts tailwind.config.ts
git commit -m "feat(era-identity): cinematic fullscreen intro before era info card"
```

---

## Task VI-4: Always-accessible mini-Dashboard

The Dashboard is currently only visible during the `DASHBOARD` phase. Add a collapsible mini-Dashboard panel accessible from any non-vote phase, showing the metric bars and era name.

**Step 1:** Add `miniDashboardOpen` to `GameState` in `src/types/index.ts`:

```typescript
miniDashboardOpen: boolean
```

Add to `initialState`:
```typescript
miniDashboardOpen: false,
```

Add action:
```typescript
| { type: 'TOGGLE_MINI_DASHBOARD' }

case 'TOGGLE_MINI_DASHBOARD':
  return { ...state, miniDashboardOpen: !state.miniDashboardOpen }
```

Expose in context actions:
```typescript
toggleMiniDashboard() {
  dispatch({ type: 'TOGGLE_MINI_DASHBOARD' })
},
```

**Step 2:** Create `src/components/MiniDashboard.tsx`

The mini-dashboard is a fixed panel on the left side (or bottom on mobile) showing:
- Era name + icon
- The 4 metric bars (reuse `MetricsPanel` content)
- Active patches count
- A toggle button

```typescript
import { useGame } from '../store/GameContext'
import { MetricsPanel } from './MetricsPanel'
import { eraMeta } from '../data/eraMeta'

export function MiniDashboard() {
  const { state, actions, t, loc, currentEra } = useGame()
  const meta = eraMeta[currentEra.id]

  // Hidden during voting
  if (state.phase === 'DILEMMA_VOTE') return null

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => actions.toggleMiniDashboard()}
        className="fixed bottom-4 start-4 z-30 bg-ink-800 border border-ink-700 hover:border-amber-500 hover:text-amber-400 text-ink-400 font-mono text-xs px-3 py-2 transition-colors flex items-center gap-1.5"
        style={{ borderColor: state.miniDashboardOpen ? 'var(--era-accent)' : undefined }}
      >
        <span>{meta.icon}</span>
        <span className="hidden sm:inline">{t('mini_dashboard_toggle')}</span>
      </button>

      {/* Panel */}
      <div
        className={`fixed bottom-16 start-4 z-30 w-72 bg-ink-900 border border-ink-700 transition-all duration-300 ${
          state.miniDashboardOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        style={{ borderColor: 'var(--era-accent)' }}
      >
        {/* Era header */}
        <div className="px-3 py-2 border-b border-ink-700 flex items-center gap-2">
          <span className="text-sm">{meta.icon}</span>
          <span className="font-mono text-xs font-bold" style={{ color: 'var(--era-accent)' }}>
            {loc(currentEra.name)}
          </span>
          <span className="font-mono text-xs text-ink-600">{currentEra.years}</span>
        </div>
        {/* Metrics */}
        <div className="p-3">
          <MetricsPanel compact />
        </div>
      </div>
    </>
  )
}
```

**Step 3:** Update `MetricsPanel` to accept a `compact?: boolean` prop that suppresses the active patches section (keeps the mini-dashboard small):

In `src/components/MetricsPanel.tsx`:
```typescript
export function MetricsPanel({ compact = false }: { compact?: boolean }) {
  // ... existing code ...
  return (
    <div className={compact ? '' : 'bg-ink-900 border border-ink-700 p-4'}>
      {!compact && (
        <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-3">
          {t('metrics_title')}
        </div>
      )}
      {/* metric bars — same as before */}
      {!compact && activePatchDetails.length > 0 && (
        /* active patches section */
      )}
    </div>
  )
}
```

**Step 4:** Add i18n strings:
```typescript
// en
mini_dashboard_toggle: 'Dashboard',
// he
mini_dashboard_toggle: 'לוח בקרה',
```

**Step 5:** Wire `MiniDashboard` into `App.tsx`:
```typescript
import { MiniDashboard } from './components/MiniDashboard'
// In App return, alongside GlossaryPanel:
<MiniDashboard />
```

**Step 6:** Type-check and commit:
```bash
bun run build
git add src/components/MiniDashboard.tsx src/components/MetricsPanel.tsx src/store/gameReducer.ts src/store/GameContext.tsx src/App.tsx src/i18n/index.ts src/types/index.ts
git commit -m "feat(era-identity): always-accessible mini-Dashboard panel with era theming"
```

---

## Task VI-5: Browser verification

**Step 1:** Start dev server:
```bash
bun run dev
```

**Step 2:** ERA_INTRO — verify cinematic fullscreen appears first. Tap to advance to info card. Verify era gradient background on both views. Verify `var(--era-accent)` colors the era name.

**Step 3:** Layout header — verify era name color changes to era accent.

**Step 4:** Open mini-Dashboard — verify it shows metric bars with current values. Verify era icon and name in the header strip. Verify it is hidden during `DILEMMA_VOTE`.

**Step 5:** If more than one era is implemented in game data, test with Era 2 to confirm theming switches correctly.

**Step 6:** Toggle to Hebrew. Verify cinematic tagline, all new strings, and RTL layout correct.

**Step 7:** Verify hero image fallback: add a broken `heroImagePath` to one era temporarily and confirm `onError` hides the image gracefully.

**Final commit if corrections needed:**
```bash
git add src/
git commit -m "fix(era-identity): browser test corrections"
```
