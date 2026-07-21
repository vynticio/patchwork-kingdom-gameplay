import { useState } from 'react'
import {
  ComposedChart, Line, XAxis, YAxis, ReferenceDot,
  ReferenceArea, ResponsiveContainer, Tooltip,
} from 'recharts'
import { useGame } from '../store/GameContext'
import { eraMeta } from '../data/eraMeta'
import { eraThemeVars } from '../data/eraThemes'
import { parseEraYears } from '../utils/eraYears'

const DOT_Y_CATALYST = 93
const DOT_Y_DILEMMA  = 86

export function TimelineFooter() {
  const {
    state, dispatch, actions, t, loc,
    eraList,
    revealedTimelineEvents,
    timelineChartSeries,
  } = useGame()

  const [expanded, setExpanded] = useState(false)

  const hidden =
    state.phase === 'ERA_INTRO' ||
    state.phase === 'PARTY_VOTE'
  if (hidden) return null

  const viewingIdx = state.viewingEraIndex ?? state.currentEraIndex

  // Same fix as Layout.tsx's header: this footer is a persistent chrome bar
  // that was hardcoded dark regardless of era, which clashed with light
  // mediums (e.g. ACA's "modern" theme). Follow whichever era's dashboard is
  // currently being viewed (viewingIdx), same era the header above reflects
  // when reviewing a past era.
  const themeVars = eraThemeVars(eraList[viewingIdx]?.id ?? eraList[0].id)

  // Era year ranges for bands + click handling
  const eraRanges = eraList.map((era, idx) => {
    const { start, end } = parseEraYears(era.years)
    return { eraId: era.id, idx, start: start ?? 0, end: end ?? 0 }
  })

  // Unified year-keyed dataset for Recharts
  const yearSet = new Set<number>()
  for (const s of timelineChartSeries) s.points.forEach(p => yearSet.add(p.year))
  const years = Array.from(yearSet).sort((a, b) => a - b)

  const chartData = years.map(year => {
    const row: Record<string, number | null> = { year }
    for (const s of timelineChartSeries) {
      const pt = s.points.find(p => p.year === year)
      row[s.chartId + '_' + s.column] = pt?.value ?? null
    }
    return row
  })

  const handleChartClick = (data: { activeLabel?: string | number } | null) => {
    if (!data?.activeLabel) return
    const clickedYear = Number(data.activeLabel)
    const era = eraRanges.find(e => clickedYear >= e.start && clickedYear <= e.end)
    if (!era || era.idx > state.currentEraIndex) return
    if (era.idx === state.currentEraIndex && state.viewingEraIndex === null) return
    if (era.idx === state.currentEraIndex) {
      dispatch({ type: 'EXIT_ERA_REVIEW' })
    } else {
      dispatch({ type: 'JUMP_TO_ERA_REVIEW', eraIndex: era.idx })
    }
  }

  const hasData = timelineChartSeries.length > 0

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-20 backdrop-blur"
      style={{
        ...themeVars,
        background: 'color-mix(in srgb, var(--pk-surface) 95%, transparent)',
        borderTop: '1px solid color-mix(in srgb, var(--pk-ink) 20%, transparent)',
        color: 'var(--pk-ink)',
      }}
    >

      {/* Toolbar row — always visible */}
      <div className="flex items-center gap-2 px-3 py-1.5">
        {/* Glossary button */}
        <button
          onClick={() => actions.toggleGlossaryPanel()}
          className={`flex items-center gap-1 font-mono text-[10px] px-2 py-1 border transition-colors ${
            state.glossaryPanelOpen
              ? 'border-amber-500 text-amber-400 bg-amber-950/40'
              : 'hover:border-amber-500 hover:text-amber-400'
          }`}
          style={
            state.glossaryPanelOpen
              ? undefined
              : {
                  borderColor: 'color-mix(in srgb, var(--pk-ink) 25%, transparent)',
                  color: 'color-mix(in srgb, var(--pk-ink) 55%, transparent)',
                }
          }
        >
          <span>📖</span>
          <span className="hidden sm:inline">{t('glossary_panel_toggle')}</span>
        </button>

        {/* Case Board dock tab */}
        <button
          onClick={() => actions.toggleCaseBoard()}
          className="flex items-center justify-center gap-1 font-mono text-[10px] min-h-[44px] min-w-[44px] px-2 py-1 sm:min-h-0 sm:min-w-0 border transition-opacity hover:opacity-80"
          style={{
            background: 'linear-gradient(180deg,#1e1206,#140d06)',
            borderColor: '#7a5a1f',
            color: '#f0b23c',
            letterSpacing: '.12em',
            textTransform: 'uppercase',
          }}
        >
          <span>📌</span>
          <span className="hidden sm:inline">{t('case_board_toggle')}</span>
        </button>

        {/* Viewing era indicator */}
        {state.viewingEraIndex !== null && (
          <>
            <span className="font-mono text-[9px] text-amber-400 ms-1">
              reviewing {loc(eraList[state.viewingEraIndex]?.name ?? { en: '', he: '' })}
            </span>
            <button
              onClick={() => dispatch({ type: 'EXIT_ERA_REVIEW' })}
              className="font-mono text-[9px] px-1.5 py-0.5 border border-amber-700 text-amber-500 hover:bg-amber-950"
            >
              ← back
            </button>
          </>
        )}

        <div className="flex-1" />

        {/* Expand/collapse toggle — only when there's chart data */}
        {hasData && (
          <button
            onClick={() => setExpanded(e => !e)}
            className="font-mono text-[9px] px-2 py-1 border hover:opacity-80 transition-colors"
            style={{
              borderColor: 'color-mix(in srgb, var(--pk-ink) 25%, transparent)',
              color: 'color-mix(in srgb, var(--pk-ink) 50%, transparent)',
            }}
            title={expanded ? 'Collapse timeline' : 'Expand timeline'}
          >
            {expanded ? '▼ timeline' : '▲ timeline'}
          </button>
        )}
      </div>

      {/* Chart + legend — only when expanded */}
      {expanded && hasData && (
        <>
          <div
            className="border-t"
            style={{
              height: 'clamp(96px, 18vh, 150px)',
              borderColor: 'color-mix(in srgb, var(--pk-ink) 12%, transparent)',
            }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={chartData}
                margin={{ top: 4, right: 8, bottom: 4, left: 0 }}
                onClick={handleChartClick}
                style={{ cursor: 'crosshair' }}
              >
                <XAxis
                  dataKey="year"
                  type="number"
                  domain={['dataMin', 'dataMax']}
                  tick={{ fontSize: 8, fontFamily: 'monospace', fill: '#4b5563' }}
                  tickCount={12}
                  tickFormatter={(y: number) => String(y)}
                  axisLine={{ stroke: '#374151' }}
                  tickLine={false}
                />
                <YAxis domain={[0, 100]} hide />
                <Tooltip
                  contentStyle={{
                    background: '#0c0a09',
                    border: '1px solid #374151',
                    fontFamily: 'monospace',
                    fontSize: 10,
                  }}
                  labelFormatter={(y: number) => `Year: ${y}`}
                  formatter={(val: number | string, name: string) => [
                    typeof val === 'number' ? val.toFixed(1) : String(val),
                    name,
                  ] as [string, string]}
                />

                {/* Era bands */}
                {eraRanges.map(({ eraId, idx, start, end }) => {
                  const meta = eraMeta[eraId]
                  const isViewing = idx === viewingIdx
                  const isLocked  = idx > state.currentEraIndex
                  if (!start || !end) return null
                  return (
                    <ReferenceArea
                      key={eraId}
                      x1={start}
                      x2={end}
                      fill={meta?.accentColor ?? '#fbbf24'}
                      fillOpacity={isLocked ? 0.03 : isViewing ? 0.18 : 0.07}
                      strokeOpacity={0}
                      ifOverflow="visible"
                    />
                  )
                })}

                {/* Data lines */}
                {timelineChartSeries.map(s => (
                  <Line
                    key={s.chartId + '_' + s.column}
                    type="monotone"
                    dataKey={s.chartId + '_' + s.column}
                    stroke={s.color}
                    strokeWidth={s.column === 'global_value' ? 1 : 1.5}
                    dot={false}
                    connectNulls
                    name={loc(s.label)}
                    strokeDasharray={s.column === 'global_value' ? '3 3' : undefined}
                    isAnimationActive={false}
                  />
                ))}

                {/* Event dots */}
                {revealedTimelineEvents.map(evt => {
                  const meta = eraMeta[evt.eraId]
                  const dotColor = meta?.accentColor ?? '#fbbf24'
                  const y = evt.type === 'catalyst' ? DOT_Y_CATALYST : DOT_Y_DILEMMA
                  return (
                    <ReferenceDot
                      key={evt.id}
                      x={evt.year}
                      y={y}
                      r={3}
                      fill={dotColor}
                      stroke={evt.type === 'catalyst' ? '#fff' : dotColor}
                      strokeWidth={1}
                      ifOverflow="visible"
                      isFront
                    >
                      <title>{loc(evt.title)} ({evt.year})</title>
                    </ReferenceDot>
                  )
                })}
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          {/* Legend row */}
          <div
            className="flex items-center gap-3 px-3 pb-1.5 overflow-x-auto border-t"
            style={{ borderColor: 'color-mix(in srgb, var(--pk-ink) 12%, transparent)' }}
          >
            {timelineChartSeries.map(s => (
              <div key={s.chartId + '_' + s.column} className="flex items-center gap-1 flex-shrink-0">
                <div className="w-3 h-0.5" style={{ backgroundColor: s.color }} />
                <span className="font-mono text-[9px]" style={{ color: 'color-mix(in srgb, var(--pk-ink) 45%, transparent)' }}>{loc(s.label)}</span>
              </div>
            ))}
            <div className="flex items-center gap-1 flex-shrink-0">
              <div className="w-2 h-2 rounded-full bg-amber-500 opacity-70" />
              <span className="font-mono text-[9px]" style={{ color: 'color-mix(in srgb, var(--pk-ink) 45%, transparent)' }}>catalyst</span>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              <div className="w-2 h-2 rounded-full bg-rose-500 opacity-70" />
              <span className="font-mono text-[9px]" style={{ color: 'color-mix(in srgb, var(--pk-ink) 45%, transparent)' }}>dilemma</span>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
