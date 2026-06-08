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

function MetricRow({ id, label, color, goodHigh }: {
  id: string; label: string; color: string; goodHigh?: boolean
}) {
  const { state } = useGame()
  const target = state.macroMetrics[id] ?? 0
  const prev = state.macroMetricsPrev[id]
  const hasDelta = prev != null && prev !== target
  const delta = hasDelta ? target - prev : 0

  const value = useCountUp(target, hasDelta ? prev : target)
  const isBad = goodHigh ? value < 30 : value > 70

  // Fade the delta badge out a few seconds after it appears.
  const [showDelta, setShowDelta] = useState(hasDelta)
  useEffect(() => {
    if (!hasDelta) return
    setShowDelta(true)
    const tmo = setTimeout(() => setShowDelta(false), 3200)
    return () => clearTimeout(tmo)
  }, [hasDelta, target])

  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <span className="font-mono text-xs text-ink-300">{label}</span>
        <span className="flex items-center gap-1.5">
          {hasDelta && (
            <span
              className="font-mono text-[10px] font-bold transition-opacity duration-700"
              style={{
                color: delta > 0 ? '#fcd34d' : '#fb7185',
                opacity: showDelta ? 1 : 0,
              }}
            >
              {delta > 0 ? `▲ +${delta}` : `▼ ${delta}`}
            </span>
          )}
          <span className="font-mono text-xs font-bold" style={{ color: isBad ? '#f43f5e' : color }}>
            {value}
          </span>
        </span>
      </div>
      <div className="h-1.5 bg-ink-700 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${value}%`, backgroundColor: color }}
        />
      </div>
    </div>
  )
}

export function MetricPanelWidget({ widget: _widget }: { widget: DashboardWidget }) {
  const { loc } = useGame()
  return (
    <div className="h-full flex flex-col">
      <div className="space-y-3">
        {listMetrics().map(({ id, label, color, goodHigh }) => (
          <MetricRow key={id} id={id} label={loc(label)} color={color} goodHigh={goodHigh} />
        ))}
      </div>
    </div>
  )
}
