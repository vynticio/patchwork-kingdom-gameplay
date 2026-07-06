import { useState } from 'react'
import { useGame } from '../store/GameContext'
import { useScrollLock } from '../hooks/useScrollLock'

const TOTAL_STEPS = 5

interface Props {
  onDone: () => void
}

export function WalkthroughModal({ onDone }: Props) {
  const { t } = useGame()
  const [step, setStep] = useState(1)

  const isLast = step === TOTAL_STEPS
  const advance = () => isLast ? onDone() : setStep(s => s + 1)

  useScrollLock(true)   // this modal is only mounted while open — freeze the page behind

  return (
    // The overlay itself is the ONE scroll container so a wordy tutorial step scrolls
    // in place on short viewports instead of clipping while the page behind scrolls
    // unnoticed. overscroll-contain stops that scroll chaining past the edges.
    <div className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-ink-950/90 px-4">
      <div className="min-h-full flex items-center justify-center py-8">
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
    </div>
  )
}

// ─── Step sub-components ───────────────────────────────────────────────────────

// eslint-disable-next-line @typescript-eslint/no-explicit-any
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
