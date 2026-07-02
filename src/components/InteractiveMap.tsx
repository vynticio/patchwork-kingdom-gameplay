import { useGame } from '../store/GameContext'
import { stateGrid, mapCellSize, mapGap } from '../data/map'
import { useElementWidth } from '../hooks/useElementWidth'
import { fitCellSize } from '../utils/responsive'

export function InteractiveMap() {
  const { state, dispatch, t, loc, currentEra } = useGame()
  const geoData = currentEra.era_dashboard.geo_distribution
  const stateGeo = geoData.state_political_geography

  const [mapRef, mapW] = useElementWidth<HTMLDivElement>()
  const cell = fitCellSize(mapW, 13, { min: 22, max: mapCellSize })
  const svgW = 13 * cell
  const svgH = 9 * cell
  const size = cell - mapGap * 2

  const selectedInfo = state.selectedStateCode
    ? stateGeo[state.selectedStateCode]
    : null

  return (
    <div className="flex flex-col lg:flex-row gap-4">
      <div ref={mapRef} className="flex-1 min-w-0">
        <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full" style={{ maxHeight: 380 }}>
          {Object.entries(stateGrid).map(([code, [col, row]]) => {
            const info = stateGeo[code]
            const fill = info?.fill_color_hex ?? '#1e293b'
            const isSelected = state.selectedStateCode === code
            const x = col * cell + mapGap
            const y = row * cell + mapGap

            return (
              <g
                key={code}
                onClick={() => dispatch({ type: 'SELECT_STATE', code: isSelected ? null : code })}
              >
                <rect
                  x={x} y={y}
                  width={size} height={size}
                  fill={fill}
                  stroke={isSelected ? '#fbbf24' : '#334e68'}
                  strokeWidth={isSelected ? 2 : 1}
                  className="cursor-pointer hover:opacity-80 transition-opacity"
                />
                <text
                  x={x + size / 2}
                  y={y + size / 2 + 4}
                  textAnchor="middle"
                  fill="white"
                  fontSize="8"
                  fontFamily="IBM Plex Mono, monospace"
                  className="pointer-events-none select-none"
                >
                  {code}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      <div className="lg:w-64 flex-shrink-0">
        {selectedInfo ? (
          <div className="bg-ink-900 border border-ink-700 p-4">
            <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-1">
              {t('state_info_title')}
            </div>
            <h3 className="font-mono text-white font-bold text-lg mb-1">{loc(selectedInfo.state_name)}</h3>
            <div className="font-mono text-xs text-ink-400 mb-3">
              {t('political_control')}: <span className="text-amber-400">{selectedInfo.political_control}</span>
            </div>
            {selectedInfo.active_local_regulations.length > 0 && (
              <div>
                <div className="font-mono text-xs text-ink-500 uppercase tracking-widest mb-2">
                  {t('local_regulations')}
                </div>
                <div className="space-y-2">
                  {selectedInfo.active_local_regulations.map(reg => (
                    <div key={reg.reg_id} className="border-l-2 border-amber-600 pl-2">
                      <div className="font-mono text-xs text-amber-400">{loc(reg.title)}</div>
                      <div className="font-mono text-xs text-ink-400 mt-0.5">{loc(reg.impact_description)}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-ink-900 border border-ink-700 p-4 text-ink-500 font-mono text-xs">
            {t('no_state_selected')}
          </div>
        )}

        {geoData.map_markers.length > 0 && (
          <div className="mt-3 bg-ink-900 border border-ink-700 p-4">
            <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-2">
              {t('map_markers_label')}
            </div>
            <div className="space-y-2">
              {geoData.map_markers.map(m => (
                <div key={m.marker_id}>
                  <div className="font-mono text-xs text-amber-400">{loc(m.title)}</div>
                  <div className="font-mono text-xs text-ink-500">{loc(m.location_name)}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
