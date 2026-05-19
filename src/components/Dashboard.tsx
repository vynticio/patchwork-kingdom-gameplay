import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { useGame } from '../store/GameContext'
import { Layout } from './Layout'
import { MetricsPanel } from './MetricsPanel'
import { InteractiveMap } from './InteractiveMap'
import { GlossaryText } from '../utils/glossary'

type Tab = 'overview' | 'charts' | 'map' | 'widgets'

export function Dashboard() {
  const { state, dispatch, t, currentEra } = useGame()
  const [activeTab, setActiveTab] = useState<Tab>('overview')

  const demographics = currentEra.era_dashboard.demographics

  const TABS: { key: Tab; label: string }[] = [
    { key: 'overview', label: t('demographics_tab') },
    { key: 'charts',   label: t('charts_tab') },
    { key: 'map',      label: t('map_tab') },
    { key: 'widgets',  label: t('widgets_tab') },
  ]

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 py-6">
        <div className="mb-4">
          <MetricsPanel />
        </div>

        {/* Tab bar */}
        <div className="flex gap-0 border-b border-ink-700 mb-6">
          {TABS.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`font-mono text-xs px-4 py-2 uppercase tracking-widest transition-colors border-b-2 -mb-px ${
                activeTab === tab.key
                  ? 'border-amber-500 text-amber-400'
                  : 'border-transparent text-ink-500 hover:text-ink-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-ink-900 border border-ink-700 p-5">
              <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-1">
                {t('infant_mortality')}
              </div>
              <div className="font-mono text-3xl font-bold text-white">
                {demographics.infant_mortality_rate}
              </div>
            </div>
            <div className="bg-ink-900 border border-ink-700 p-5">
              <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-1">
                {t('life_expectancy')}
              </div>
              <div className="font-mono text-3xl font-bold text-white">
                {demographics.life_expectancy_us}
              </div>
            </div>
            <div className="md:col-span-2 bg-ink-900 border border-ink-700 p-5">
              <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-3">
                {t('theme_label')}
              </div>
              <p className="font-mono text-sm text-ink-300 leading-relaxed">
                <GlossaryText text={currentEra.theme_description} />
              </p>
              <div className="mt-3 font-mono text-xs text-amber-600 italic">
                {t('clickable_hint')}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'charts' && (
          <div className="space-y-8">
            {Object.entries(state.chartData).map(([chartId, data]) => {
              const chartMeta = currentEra.era_dashboard.historical_charts[chartId]
              const title = chartMeta?.chart_title ?? chartId
              const xLabel = chartMeta?.axis_x_label ?? 'Year'
              const yLabel = chartMeta?.axis_y_label ?? 'Value'
              const sorted = [...data].sort((a, b) => a.year - b.year)

              return (
                <div key={chartId} className="bg-ink-900 border border-ink-700 p-5">
                  <div className="font-mono text-sm font-bold text-white mb-1">{title}</div>
                  <div className="font-mono text-xs text-ink-500 mb-4">
                    {xLabel} × {yLabel}
                  </div>
                  <ResponsiveContainer width="100%" height={220}>
                    <LineChart data={sorted} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                      <XAxis dataKey="year" stroke="#475569" tick={{ fontSize: 10, fontFamily: 'IBM Plex Mono' }} />
                      <YAxis stroke="#475569" tick={{ fontSize: 10, fontFamily: 'IBM Plex Mono' }} />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#0f2137', border: '1px solid #334e68', fontFamily: 'IBM Plex Mono', fontSize: 11 }}
                      />
                      <Legend wrapperStyle={{ fontFamily: 'IBM Plex Mono', fontSize: 11 }} />
                      <Line type="monotone" dataKey="us_value" name={t('us_data')} stroke="#f59e0b" strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="global_value" name={t('global_avg')} stroke="#64748b" strokeWidth={2} dot={false} strokeDasharray="4 2" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )
            })}
            {Object.keys(state.chartData).length === 0 && (
              <div className="text-ink-500 font-mono text-sm text-center py-10">
                No charts unlocked yet. Catalyst events unlock charts.
              </div>
            )}
          </div>
        )}

        {activeTab === 'map' && <InteractiveMap />}

        {activeTab === 'widgets' && (
          <div>
            {state.unlockedWidgets.length === 0 ? (
              <div className="text-ink-500 font-mono text-sm text-center py-10">
                No widgets unlocked yet. Catalyst events unlock widgets.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {state.unlockedWidgets.map(w => (
                  <div key={w.widget_id} className="bg-emerald-950 border border-emerald-800 p-5">
                    <div className="font-mono text-xs text-emerald-500 uppercase tracking-widest mb-2">
                      🔓 {w.type}
                    </div>
                    <div className="font-mono text-sm font-bold text-emerald-300 mb-2">
                      {w.title}
                    </div>
                    <div className="font-mono text-xs text-emerald-600">{w.description}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-ink-700">
          <button
            onClick={() => dispatch({ type: 'GO_TO_DILEMMA_SETUP' })}
            className="w-full bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase transition-colors"
          >
            {t('proceed_to_characters')} →
          </button>
        </div>
      </div>
    </Layout>
  )
}
