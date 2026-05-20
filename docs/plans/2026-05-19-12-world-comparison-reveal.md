# Plan 12 — World Comparison on Dilemma Reveal

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** After the historical truth is revealed during `DILEMMA_REVEAL`, show a comparative panel with 2–3 other countries that faced structurally similar decisions at comparable historical moments — and what paths they took. Players see not just what happened in the US, but how it diverged from alternatives that actually existed elsewhere.

**Why this matters:** The framework's core claim is that the US system is specifically different from what plausible alternatives would have produced. World comparison makes that claim concrete and comparative rather than abstract. "Canada chose X and got Y" is harder to dismiss than "things could have been different."

**Architecture:**
- `world_comparison` is a new optional field on `HistoricalTruthNode` — no changes to the main game flow if it's absent
- The reveal screen adds a collapsible comparison panel below the narrative reveal
- Data is authored directly in `gameData.ts` — no external API calls
- Comparison cards are rendered as a compact horizontal row below the reveal text

**Dependency:** None. Self-contained addition to the reveal phase. Works independently of all other plans.

---

## Task WC-1: Extend the data model with world comparison

**File:** `src/types/index.ts`

**Step 1:** Add `WorldComparisonEntry` and `WorldComparison` types:

```typescript
export interface WorldComparisonEntry {
  country_name: LS
  country_flag: string        // emoji flag
  years: string               // comparable historical moment e.g. "1911–1920"
  structural_choice: LS       // what they chose (parallel to the US dilemma)
  outcome_summary: LS         // what it produced — 1 sentence
  key_metric?: {
    label: LS
    us_value: string          // US metric at comparable time
    their_value: string       // their metric at comparable time
  }
}

export interface WorldComparison {
  framing: LS                           // intro sentence above the comparison cards
  entries: WorldComparisonEntry[]       // 2–3 countries
}
```

**Step 2:** Add `world_comparison` as optional to `HistoricalTruthNode`:

```typescript
export interface HistoricalTruthNode {
  historical_choice_id: string;
  narrative_reveal: LS;
  structural_debt_generated: StructuralDebt;
  world_comparison?: WorldComparison;    // add this line
}
```

**Step 3:** Type-check:
```bash
bun run build
```

**Step 4:** Commit:
```bash
git add src/types/index.ts
git commit -m "feat(world-compare): add WorldComparison type to HistoricalTruthNode"
```

---

## Task WC-2: Add world comparison data to gameData

**File:** `src/data/gameData.ts`

For each dilemma that has a meaningful international parallel, add the `world_comparison` block to its `historical_truth_node`. Not every dilemma needs one — only those with clear, well-sourced comparisons.

**Step 1:** Add world comparison to Era 1 (E_GILDED) dilemmas. Example for the Compulsory Vaccination dilemma:

```typescript
// Inside the vaccination dilemma's historical_truth_node:
world_comparison: {
  framing: {
    en: 'At the same moment, other industrialized nations faced the same vaccination question — and chose differently:',
    he: 'באותו רגע, מדינות מתועשות אחרות עמדו בפני אותה שאלת חיסון — ובחרו אחרת:',
  },
  entries: [
    {
      country_name: { en: 'United Kingdom', he: 'הממלכה המאוחדת' },
      country_flag: '🇬🇧',
      years: '1867–1898',
      structural_choice: {
        en: 'Enacted compulsory vaccination in 1867, then added a "conscientious objector" exemption in 1898 after sustained resistance.',
        he: 'חוקק חיסון חובה ב-1867, ואז הוסיף פטור "מתנגד מצפוני" ב-1898 לאחר התנגדות מתמשכת.',
      },
      outcome_summary: {
        en: 'Near-elimination of smallpox by 1900, but the exemption clause became a structural precedent for later anti-vaccination movements.',
        he: 'ביעור כמעט מוחלט של אבעבועות שחורות עד 1900, אך סעיף הפטור הפך לתקדים מבני לתנועות נגד חיסון מאוחרות יותר.',
      },
      key_metric: {
        label: { en: 'Smallpox mortality rate (per 100,000)', he: 'שיעור תמותה מאבעבועות שחורות (ל-100,000)' },
        us_value: '26.4',
        their_value: '8.1',
      },
    },
    {
      country_name: { en: 'Germany', he: 'גרמניה' },
      country_flag: '🇩🇪',
      years: '1874',
      structural_choice: {
        en: 'Imperial Germany passed the Vaccination Act of 1874 — universal, mandatory, state-enforced, with no exemptions.',
        he: 'גרמניה הקיסרית חוקקה את חוק החיסון של 1874 — אוניברסלי, חובה, מאכף על ידי המדינה, ללא פטורים.',
      },
      outcome_summary: {
        en: 'Smallpox was effectively eliminated in Prussia by 1886. The centralized enforcement model became the template for German social insurance two years later.',
        he: 'אבעבועות שחורות בוערו בפועל בפרוסיה עד 1886. מודל האכיפה הריכוזי הפך לתבנית לביטוח הסוציאלי הגרמני שנתיים לאחר מכן.',
      },
      key_metric: {
        label: { en: 'Smallpox mortality rate (per 100,000)', he: 'שיעור תמותה מאבעבועות שחורות (ל-100,000)' },
        us_value: '26.4',
        their_value: '1.3',
      },
    },
  ],
},
```

**Step 2:** Add world comparison to at least 2 more dilemmas across the eras. Use this framework for sourcing:
- Find the equivalent structural moment in 2–3 peer nations
- Source the outcome metric from WHO historical data, or academic comparative health policy literature
- Keep `outcome_summary` to one sentence — the comparison card is small

**Research sources to reference:**
- Paul Starr, *The Social Transformation of American Medicine* (for US baseline context)
- Detlev Zöllner, "Germany" in *The Evolution of Social Insurance* (for German comparisons)
- Rudolf Klein, *The New Politics of the NHS* (for UK comparisons)
- C. David Naylor, *Private Practice, Public Payment* (for Canadian comparisons)

**Step 3:** Type-check:
```bash
bun run build
```

**Step 4:** Commit:
```bash
git add src/data/gameData.ts
git commit -m "feat(world-compare): add world_comparison data to Era 1 dilemmas"
```

---

## Task WC-3: Build the WorldComparison component

**File:** Create `src/components/WorldComparison.tsx`

The component renders a collapsible section below the narrative reveal. Collapsed by default — one click expands to show all comparison cards.

```typescript
import { useState } from 'react'
import { useGame } from '../store/GameContext'
import type { WorldComparison as WorldComparisonData } from '../types'

interface Props {
  comparison: WorldComparisonData
}

export function WorldComparison({ comparison }: Props) {
  const { loc, t } = useGame()
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="border-t border-ink-700 mt-4 pt-4">
      {/* Toggle header */}
      <button
        onClick={() => setExpanded(e => !e)}
        className="w-full flex items-center justify-between group"
      >
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-ink-500 uppercase tracking-widest">
            {t('world_compare_title')}
          </span>
          <span className="font-mono text-xs text-ink-600">
            ({comparison.entries.length} {t('world_compare_countries')})
          </span>
        </div>
        <span className="font-mono text-xs text-ink-500 group-hover:text-ink-300 transition-colors">
          {expanded ? '▲' : '▼'}
        </span>
      </button>

      {expanded && (
        <div className="mt-3">
          {/* Framing sentence */}
          <p className="font-mono text-xs text-ink-400 italic mb-4">
            {loc(comparison.framing)}
          </p>

          {/* Country cards */}
          <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${comparison.entries.length}, 1fr)` }}>
            {comparison.entries.map((entry, i) => (
              <div
                key={i}
                className="bg-ink-800 border border-ink-700 p-3 flex flex-col gap-2"
              >
                {/* Country header */}
                <div className="flex items-center gap-2">
                  <span className="text-xl">{entry.country_flag}</span>
                  <div>
                    <div className="font-mono text-xs font-bold text-white">
                      {loc(entry.country_name)}
                    </div>
                    <div className="font-mono text-xs text-ink-600">{entry.years}</div>
                  </div>
                </div>

                {/* What they chose */}
                <div>
                  <div className="font-mono text-xs text-ink-500 uppercase tracking-widest mb-1">
                    {t('world_compare_their_choice')}
                  </div>
                  <p className="font-mono text-xs text-ink-300 leading-relaxed">
                    {loc(entry.structural_choice)}
                  </p>
                </div>

                {/* Outcome */}
                <div>
                  <div className="font-mono text-xs text-ink-500 uppercase tracking-widest mb-1">
                    {t('world_compare_outcome')}
                  </div>
                  <p className="font-mono text-xs text-ink-400 leading-relaxed">
                    {loc(entry.outcome_summary)}
                  </p>
                </div>

                {/* Key metric comparison */}
                {entry.key_metric && (
                  <div className="border-t border-ink-700 pt-2 mt-1">
                    <div className="font-mono text-xs text-ink-500 mb-1.5">
                      {loc(entry.key_metric.label)}
                    </div>
                    <div className="flex gap-3">
                      <div className="text-center flex-1">
                        <div className="font-mono text-base font-bold text-rose-400">
                          {entry.key_metric.us_value}
                        </div>
                        <div className="font-mono text-xs text-ink-600">{t('world_compare_us')}</div>
                      </div>
                      <div className="font-mono text-xs text-ink-700 self-center">vs</div>
                      <div className="text-center flex-1">
                        <div className="font-mono text-base font-bold text-emerald-400">
                          {entry.key_metric.their_value}
                        </div>
                        <div className="font-mono text-xs text-ink-600">
                          {loc(entry.country_name)}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
```

**Step 2:** Add i18n strings to `src/i18n/index.ts`:

```typescript
// en
world_compare_title: 'International Comparison',
world_compare_countries: 'countries',
world_compare_their_choice: 'Their Path',
world_compare_outcome: 'What It Produced',
world_compare_us: 'United States',

// he
world_compare_title: 'השוואה בינלאומית',
world_compare_countries: 'מדינות',
world_compare_their_choice: 'המסלול שלהם',
world_compare_outcome: 'מה שהוא הניב',
world_compare_us: 'ארצות הברית',
```

**Step 3:** Type-check:
```bash
bun run build
```

**Step 4:** Commit:
```bash
git add src/components/WorldComparison.tsx src/i18n/index.ts
git commit -m "feat(world-compare): WorldComparison collapsible component with country cards"
```

---

## Task WC-4: Wire WorldComparison into the Reveal screen

**File:** `src/components/DilemmaModal.tsx`

The reveal screen (rendered when `state.phase === 'DILEMMA_REVEAL'`) already shows:
1. The narrative reveal text
2. The structural debt applied
3. Metric changes

Add the world comparison below step 3, only if `truth.world_comparison` exists.

**Step 1:** In the `RevealScreen` sub-component (or wherever `narrative_reveal` is rendered), add after the metrics section:

```typescript
import { WorldComparison } from './WorldComparison'

// After the metrics display:
{truth.world_comparison && (
  <WorldComparison comparison={truth.world_comparison} />
)}
```

**Step 2:** Type-check:
```bash
bun run build
```

**Step 3:** Commit:
```bash
git add src/components/DilemmaModal.tsx
git commit -m "feat(world-compare): wire WorldComparison into DilemmaModal reveal screen"
```

---

## Task WC-5: Browser verification

**Step 1:** Start dev server:
```bash
bun run dev
```

**Step 2:** Play through Era 1 and complete the vaccination dilemma. On the reveal screen, verify:
- The "International Comparison" section appears below the structural debt panel, collapsed by default.
- Clicking expands it.
- Framing sentence renders above the country cards.
- Germany and UK cards render with flag, years, choice, outcome, and metric comparison.
- Metric numbers show US value in rose and comparison value in emerald.

**Step 3:** Verify a dilemma with no `world_comparison` shows nothing — no comparison section at all.

**Step 4:** Toggle to Hebrew. Verify all comparison text, metric labels, and section headers render in Hebrew RTL.

**Step 5:** On a narrow viewport (mobile width), verify country cards stack vertically (single column grid).

**Step 6:** Verify clicking "Next Dilemma" / "End of Era" after viewing the comparison works normally — no state corruption.

**Final commit if corrections needed:**
```bash
git add src/
git commit -m "fix(world-compare): browser test corrections"
```
