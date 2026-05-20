# Plan 04 — Game Mechanic Walkthrough

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Add a skippable "How to Play" walkthrough shown once before the first ERA_INTRO. Players learn the 5 phases, scoring model, structural debt concept, and metric system — without reading a manual.

**Architecture:** A modal overlay driven by local component state (no new reducer actions needed). Shown once on first game start, skippable at any step, rememberable via `localStorage`.

**Dependency:** None. Implement this independently of other plans.

---

## Task WT-1: Add i18n strings for walkthrough content

**File:** `src/i18n/index.ts`

**Step 1:** Add the following keys to both `en` and `he` objects:

```typescript
// Walkthrough
walkthrough_skip: 'Skip Tutorial',
walkthrough_next: 'Next →',
walkthrough_done: 'Got It — Begin →',
walkthrough_step_label: 'Step {n} of {total}',

// Step 1: The Game
wt_s1_title: 'You Are a Historical Analyst',
wt_s1_body: 'Six eras. Fifteen real decisions. One system no one designed. Each turn, a genuine historical dilemma appears — a moment where the outcome was genuinely contested. You predict what actually happened. The historical record then reveals itself, unconditionally.',

// Step 2: The Phases
wt_s2_title: 'Each Round Has Five Phases',
wt_s2_phase_1_label: '1. Investigation',
wt_s2_phase_1_desc: 'Study the era dashboard — demographics, charts, political geography.',
wt_s2_phase_2_label: '2. Character Registry',
wt_s2_phase_2_desc: 'Examine how historical actors evolved. Deduce why they behave as they do.',
wt_s2_phase_3_label: '3. The Dilemma',
wt_s2_phase_3_desc: 'Read the historical dilemma. Each player casts a secret vote.',
wt_s2_phase_4_label: '4. Reveal',
wt_s2_phase_4_desc: 'The historical record reveals what actually happened. No exceptions.',
wt_s2_phase_5_label: '5. Score Report',
wt_s2_phase_5_desc: 'Points awarded for correct predictions. Structural debt accumulates regardless.',

// Step 3: Scoring
wt_s3_title: 'How Scoring Works',
wt_s3_correct: '+20 pts — Correct prediction',
wt_s3_wrong: '−10 to −15 pts — Wrong prediction (penalty varies by dilemma)',
wt_s3_deduction: '+20 pts — Correct character deduction',
wt_s3_glossary: '+10 pts — Clicking a highlighted term and answering correctly',
wt_s3_note: 'You cannot change history. You can only develop a better model of how it worked.',

// Step 4: Structural Debt
wt_s4_title: 'What is Structural Debt?',
wt_s4_body: 'Every resolved dilemma leaves a "patch" — an institutional residue that shapes what future actors can and cannot do. These patches accumulate across eras. By the end, the system you see today emerges not from any plan, but from the weight of accumulated patches.',

// Step 5: The Metrics
wt_s5_title: 'The Four National Metrics',
wt_s5_federal_label: 'Federal Authority',
wt_s5_federal_desc: 'How much centralized power the federal government holds over healthcare.',
wt_s5_labor_label: 'Labor Protection',
wt_s5_labor_desc: 'The strength of worker and patient-side bargaining power.',
wt_s5_market_label: 'Private Market Power',
wt_s5_market_desc: 'How dominant commercial and private actors are in the system.',
wt_s5_debt_label: 'Institutional Debt',
wt_s5_debt_desc: 'Accumulated structural weight from all patches applied so far.',
wt_s5_tension_note: 'No configuration makes all four metrics good simultaneously. That is the point.',
```

**Hebrew translations** (add matching entries under `he`):
```typescript
walkthrough_skip: 'דלג על מדריך',
walkthrough_next: 'הבא →',
walkthrough_done: 'הבנתי — התחל →',
walkthrough_step_label: 'שלב {n} מתוך {total}',
wt_s1_title: 'אתה אנליסט היסטורי',
wt_s1_body: 'שישה עידנים. חמישה עשר החלטות אמיתיות. מערכת אחת שאף אחד לא תכנן. בכל תור מופיעה דילמה היסטורית אמיתית — רגע שבו התוצאה הייתה שנויה במחלוקת. אתה מנבא מה שקרה בפועל. הרשומה ההיסטורית מתגלה, ללא תנאי.',
wt_s2_title: 'כל סיבוב כולל חמישה שלבים',
wt_s2_phase_1_label: '1. חקירה',
wt_s2_phase_1_desc: 'עיין בלוח הבקרה של העידן — דמוגרפיה, גרפים, גיאוגרפיה פוליטית.',
wt_s2_phase_2_label: '2. מאגר דמויות',
wt_s2_phase_2_desc: 'בחן כיצד שחקנים היסטוריים התפתחו. נכה מדוע הם מתנהגים כפי שהם מתנהגים.',
wt_s2_phase_3_label: '3. הדילמה',
wt_s2_phase_3_desc: 'קרא את הדילמה ההיסטורית. כל שחקן מצביע בהצבעה סודית.',
wt_s2_phase_4_label: '4. גילוי',
wt_s2_phase_4_desc: 'הרשומה ההיסטורית מגלה מה שקרה בפועל. ללא יוצאים מן הכלל.',
wt_s2_phase_5_label: '5. דוח ניקוד',
wt_s2_phase_5_desc: 'נקודות מוענקות על תחזיות נכונות. חוב מבני מצטבר ללא קשר.',
wt_s3_title: 'איך הניקוד עובד',
wt_s3_correct: '+20 נקודות — תחזית נכונה',
wt_s3_wrong: '−10 עד −15 נקודות — תחזית שגויה (הקנס משתנה לפי הדילמה)',
wt_s3_deduction: '+20 נקודות — ניכוי דמות נכון',
wt_s3_glossary: '+10 נקודות — לחיצה על מונח מסומן ומענה נכון',
wt_s3_note: 'לא ניתן לשנות את ההיסטוריה. ניתן רק לפתח מודל טוב יותר של האופן שבו היא פעלה.',
wt_s4_title: 'מהו חוב מבני?',
wt_s4_body: 'כל דילמה שנפתרת משאירה "טלאי" — שאריות מוסדיות המעצבות מה שיכולים ולא יכולים לעשות שחקנים עתידיים. הטלאים הללו מצטברים לאורך עידנים. בסוף, המערכת שאנו רואים היום צמחה לא מתוך תוכנית כלשהי, אלא מכובד הטלאים שהצטברו.',
wt_s5_title: 'ארבעת המדדים הלאומיים',
wt_s5_federal_label: 'סמכות פדרלית',
wt_s5_federal_desc: 'כמה כוח מרכזי מחזיקה הממשלה הפדרלית על הבריאות.',
wt_s5_labor_label: 'הגנת עבודה',
wt_s5_labor_desc: 'עוצמת כוח המיקוח מצד עובדים ומטופלים.',
wt_s5_market_label: 'כוח שוק פרטי',
wt_s5_market_desc: 'עד כמה שחקנים מסחריים ופרטיים שולטים במערכת.',
wt_s5_debt_label: 'חוב מבני',
wt_s5_debt_desc: 'משקל מבני מצטבר מכל הטלאים שהוחלו עד כה.',
wt_s5_tension_note: 'אין תצורה שבה כל ארבעת המדדים טובים בו-זמנית. זה הנקודה.',
```

**Step 2:** Type-check:
```bash
bun run build
```
Expected: 0 errors.

**Step 3:** Commit:
```bash
git add src/i18n/index.ts
git commit -m "feat(walkthrough): add i18n strings for all 5 tutorial steps"
```

---

## Task WT-2: Create the WalkthroughModal component

**File:** Create `src/components/WalkthroughModal.tsx`

The walkthrough is a 5-step modal overlay. Each step has a title + body content. Steps 2 and 5 use structured lists. It is skippable at any point and dismissible after the last step.

**Step 1:** Create the component:

```typescript
import { useState } from 'react'
import { useGame } from '../store/GameContext'

const TOTAL_STEPS = 5

interface Props {
  onDone: () => void
}

export function WalkthroughModal({ onDone }: Props) {
  const { t } = useGame()
  const [step, setStep] = useState(1)

  const isLast = step === TOTAL_STEPS
  const advance = () => isLast ? onDone() : setStep(s => s + 1)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/90 px-4">
      <div className="bg-ink-900 border border-ink-700 w-full max-w-xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-4 pb-2 border-b border-ink-700">
          <span className="font-mono text-xs text-ink-500 uppercase tracking-widest">
            {t('walkthrough_step_label', { n: step, total: TOTAL_STEPS })}
          </span>
          <button
            onClick={onDone}
            className="font-mono text-xs text-ink-500 hover:text-ink-300 transition-colors"
          >
            {t('walkthrough_skip')}
          </button>
        </div>

        {/* Step content */}
        <div className="px-5 py-6 flex-1 min-h-[320px]">
          {step === 1 && <StepAnalyst t={t} />}
          {step === 2 && <StepPhases t={t} />}
          {step === 3 && <StepScoring t={t} />}
          {step === 4 && <StepDebt t={t} />}
          {step === 5 && <StepMetrics t={t} />}
        </div>

        {/* Progress dots + CTA */}
        <div className="flex items-center justify-between px-5 pb-5">
          <div className="flex gap-1.5">
            {Array.from({ length: TOTAL_STEPS }, (_, i) => (
              <div
                key={i}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  i + 1 === step ? 'bg-amber-500' : 'bg-ink-700'
                }`}
              />
            ))}
          </div>
          <button
            onClick={advance}
            className="bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold px-5 py-2 text-sm tracking-wider uppercase transition-colors"
          >
            {isLast ? t('walkthrough_done') : t('walkthrough_next')}
          </button>
        </div>
      </div>
    </div>
  )
}
```

**Step 2:** Add the 5 step sub-components at the bottom of the same file:

```typescript
type TFn = (key: any, vars?: any) => string

function StepAnalyst({ t }: { t: TFn }) {
  return (
    <div>
      <h2 className="font-mono text-xl font-bold text-white mb-4">{t('wt_s1_title')}</h2>
      <p className="font-mono text-sm text-ink-300 leading-relaxed">{t('wt_s1_body')}</p>
    </div>
  )
}

function StepPhases({ t }: { t: TFn }) {
  const phases = [1, 2, 3, 4, 5] as const
  return (
    <div>
      <h2 className="font-mono text-xl font-bold text-white mb-4">{t('wt_s2_title')}</h2>
      <div className="space-y-3">
        {phases.map(n => (
          <div key={n} className="flex gap-3">
            <span className="font-mono text-xs font-bold text-amber-500 w-32 flex-shrink-0 pt-0.5">
              {t(`wt_s2_phase_${n}_label` as any)}
            </span>
            <span className="font-mono text-xs text-ink-300">
              {t(`wt_s2_phase_${n}_desc` as any)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function StepScoring({ t }: { t: TFn }) {
  const lines = ['correct', 'wrong', 'deduction', 'glossary'] as const
  const colors: Record<string, string> = {
    correct: 'text-emerald-400',
    wrong: 'text-rose-400',
    deduction: 'text-amber-400',
    glossary: 'text-amber-400',
  }
  return (
    <div>
      <h2 className="font-mono text-xl font-bold text-white mb-4">{t('wt_s3_title')}</h2>
      <div className="space-y-2 mb-4">
        {lines.map(k => (
          <div key={k} className={`font-mono text-sm ${colors[k]}`}>
            {t(`wt_s3_${k}` as any)}
          </div>
        ))}
      </div>
      <p className="font-mono text-xs text-ink-500 border-t border-ink-700 pt-3">{t('wt_s3_note')}</p>
    </div>
  )
}

function StepDebt({ t }: { t: TFn }) {
  return (
    <div>
      <h2 className="font-mono text-xl font-bold text-white mb-4">{t('wt_s4_title')}</h2>
      <p className="font-mono text-sm text-ink-300 leading-relaxed">{t('wt_s4_body')}</p>
    </div>
  )
}

function StepMetrics({ t }: { t: TFn }) {
  const metrics = ['federal', 'labor', 'market', 'debt'] as const
  const colors: Record<string, string> = {
    federal: '#3b82f6',
    labor: '#10b981',
    market: '#f59e0b',
    debt: '#f43f5e',
  }
  return (
    <div>
      <h2 className="font-mono text-xl font-bold text-white mb-4">{t('wt_s5_title')}</h2>
      <div className="space-y-3 mb-4">
        {metrics.map(k => (
          <div key={k} className="flex gap-3 items-start">
            <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: colors[k] }} />
            <div>
              <div className="font-mono text-xs font-bold text-white">{t(`wt_s5_${k}_label` as any)}</div>
              <div className="font-mono text-xs text-ink-400">{t(`wt_s5_${k}_desc` as any)}</div>
            </div>
          </div>
        ))}
      </div>
      <p className="font-mono text-xs text-ink-500 border-t border-ink-700 pt-3">{t('wt_s5_tension_note')}</p>
    </div>
  )
}
```

**Step 3:** Type-check:
```bash
bun run build
```
Expected: 0 errors.

**Step 4:** Commit:
```bash
git add src/components/WalkthroughModal.tsx
git commit -m "feat(walkthrough): create WalkthroughModal with 5 educational steps"
```

---

## Task WT-3: Wire walkthrough into App.tsx with localStorage skip

The walkthrough appears once, before ERA_INTRO, and stores its "seen" state in localStorage so it never shows again on the same device.

**File:** `src/App.tsx`

**Step 1:** Read the current App.tsx to understand the phase router structure, then add walkthrough logic.

**Step 2:** Add a `showWalkthrough` state at the top of `App`:

```typescript
import { useState, useEffect } from 'react'
import { WalkthroughModal } from './components/WalkthroughModal'

// Inside App():
const [showWalkthrough, setShowWalkthrough] = useState(() => {
  return localStorage.getItem('pk_walkthrough_seen') !== 'true'
})

const dismissWalkthrough = () => {
  localStorage.setItem('pk_walkthrough_seen', 'true')
  setShowWalkthrough(false)
}
```

**Step 3:** Render the walkthrough overlay before any phase content. It overlays the current phase — players still see the ERA_INTRO beneath it, which reinforces context:

```typescript
return (
  <>
    {showWalkthrough && <WalkthroughModal onDone={dismissWalkthrough} />}
    {/* existing phase router JSX below */}
    ...
  </>
)
```

**Step 4:** Add a "Replay Tutorial" link to the GameOver screen's bottom row. In `src/components/GameOver.tsx`, add a small text button:

```typescript
<button
  onClick={() => {
    localStorage.removeItem('pk_walkthrough_seen')
    window.location.reload()
  }}
  className="font-mono text-xs text-ink-600 hover:text-ink-400 transition-colors underline"
>
  {t('replay_tutorial')}
</button>
```

Add `replay_tutorial` to `src/i18n/index.ts`:
```typescript
// en
replay_tutorial: 'Replay Tutorial',
// he
replay_tutorial: 'הצג מדריך מחדש',
```

**Step 5:** Type-check:
```bash
bun run build
```
Expected: 0 errors.

**Step 6:** Commit:
```bash
git add src/App.tsx src/components/GameOver.tsx src/i18n/index.ts
git commit -m "feat(walkthrough): wire WalkthroughModal into App with localStorage persistence"
```

---

## Task WT-4: Verify in browser

**Step 1:** Start dev server:
```bash
bun run dev
```

**Step 2:** Open http://localhost:3000 — walkthrough should appear immediately over ERA_INTRO.

**Step 3:** Click through all 5 steps. Verify:
- Progress dots advance
- Each step renders correct content (phases list, scoring list, metrics list)
- "Skip Tutorial" dismisses immediately
- "Got It — Begin →" on last step dismisses

**Step 4:** Refresh — walkthrough should NOT reappear (localStorage `pk_walkthrough_seen` is set).

**Step 5:** Open DevTools → Application → Local Storage → delete `pk_walkthrough_seen` → refresh — walkthrough should reappear.

**Step 6:** Toggle language to Hebrew. Verify all 5 steps render in Hebrew with RTL layout correct.

**Step 7:** Navigate to Game Over screen, verify "Replay Tutorial" link appears and resets walkthrough on reload.

**Final commit (if any fixes needed after browser test):**
```bash
git add src/
git commit -m "fix(walkthrough): browser test corrections"
```
