import { useEffect, useRef, useState } from 'react'
import { useGame } from '../../store/GameContext'
import { listMetrics } from '../../data/metrics'
import type { DashboardWidget } from '../../types'

/** Ease-out count from `from` to `to` over `ms`, respecting reduced-motion. */
function useCountUp(to: number, from: number, ms = 700): number {
  const [val, setVal] = useState(from)
  const raf = useRef<number>()
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce || from === to) { setVal(to); return }
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / ms)
      const eased = 1 - Math.pow(1 - p, 3)
      setVal(Math.round(from + (to - from) * eased))
      if (p < 1) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => { if (raf.current) cancelAnimationFrame(raf.current) }
  }, [to, from, ms])
  return val
}

/** Cinematic metric card (design handoff §3): color dot + label, big display
 *  number + /100, progress bar, and a delta note vs `state.macroMetricsPrev`. */
function MetricCard({ id, label, color, goodHigh }: {
  id: string; label: string; color: string; goodHigh?: boolean
}) {
  const { state } = useGame()
  const target = state.macroMetrics[id] ?? 0
  const prev = state.macroMetricsPrev[id]
  const hasDelta = prev != null && prev !== target
  const delta = hasDelta ? target - prev : 0

  const value = useCountUp(target, hasDelta ? prev : target)
  const isBad = goodHigh ? value < 30 : value > 70

  // Emphasise the delta note briefly after it appears, then keep it dimmed.
  const [freshDelta, setFreshDelta] = useState(hasDelta)
  useEffect(() => {
    if (!hasDelta) return
    setFreshDelta(true)
    const tmo = setTimeout(() => setFreshDelta(false), 3200)
    return () => clearTimeout(tmo)
  }, [hasDelta, target])

  return (
    <div
      className="border p-2.5 flex flex-col"
      style={{ borderColor: color + '35', backgroundColor: color + '0d', borderRadius: 'var(--pk-radius, 0px)' }}
    >
      <div className="flex items-center gap-1.5">
        <span className="w-[7px] h-[7px] rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
        <span
          className="font-mono text-[9.5px] uppercase tracking-wider leading-tight truncate"
          style={{ color: 'var(--pk-ink, #d6d3d1)', opacity: 0.75 }}
        >
          {label}
        </span>
      </div>
      <div
        className="pk-figure font-bold leading-none mt-2 mb-1.5"
        style={{
          fontFamily: 'var(--pk-font-display, "Playfair Display", serif)',
          fontSize: 30,
          color: isBad ? '#f43f5e' : 'var(--pk-ink, #f5efe0)',
        }}
      >
        {value}
        <span className="text-[13px]" style={{ color: 'var(--pk-ink, #7c6746)', opacity: 0.5 }}>/100</span>
      </div>
      <div className="h-1 overflow-hidden" style={{ backgroundColor: color + '22' }}>
        <div
          className="h-full transition-all duration-700"
          style={{ width: `${value}%`, backgroundColor: color }}
        />
      </div>
      <div className="mt-1.5 min-h-[14px]">
        {hasDelta && (
          <span
            className="font-mono text-[10px] font-bold transition-opacity duration-700"
            style={{
              color: delta > 0 ? '#fcd34d' : '#fb7185',
              opacity: freshDelta ? 1 : 0.7,
            }}
          >
            {delta > 0 ? `▲ +${delta}` : `▼ ${delta}`}
          </span>
        )}
      </div>
    </div>
  )
}

export function MetricPanelWidget({ widget: _widget }: { widget: DashboardWidget }) {
  const { loc } = useGame()
  return (
    <div className="h-full flex flex-col">
      <div className="grid grid-cols-2 gap-2">
        {listMetrics().map(({ id, label, color, goodHigh }) => (
          <MetricCard key={id} id={id} label={loc(label)} color={color} goodHigh={goodHigh} />
        ))}
      </div>
    </div>
  )
}
