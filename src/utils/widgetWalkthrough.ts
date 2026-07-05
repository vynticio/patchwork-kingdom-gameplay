import type { DashboardWidget, LS, DataSourceRef, DataDot } from '../types'
import { gameData } from '../data/gameData'

export interface ResolvedWalkthrough {
  why: LS
  how: LS
  axes: LS | null
  sources: DataSourceRef[]      // NEW — empty array if none
  dots: DataDot[]               // NEW — empty array if none
}

/** Generic fallback copy for chart widgets that don't carry authored walkthrough text.
 *  Phrased structurally (read the slope / the gap), never as factual recall. */
const DEFAULT_CHART_WHY: LS = {
  en: 'This chart is part of the dashboard for the current era. Read it before the era\'s dilemmas — it is the baseline the upcoming decisions are reacting to.',
  he: 'התרשים הזה הוא חלק מלוח הבקרה של העידן הנוכחי. קראו אותו לפני הדילמות של העידן — זהו קו הבסיס שאליו מגיבות ההכרעות הקרובות.',
}
const DEFAULT_CHART_HOW: LS = {
  en: 'Watch the slope and the gap between the US line and the global average. A widening gap is structural divergence — the accumulating effect of the patches already in play, not a one-off event.',
  he: 'עקבו אחר השיפוע ואחר הפער בין קו ארה"ב לממוצע העולמי. פער שמתרחב הוא סטייה מבנית — האפקט המצטבר של הטלאים שכבר פעילים, לא אירוע חד-פעמי.',
}

function findChart(chartId: string) {
  for (const era of Object.values(gameData.timeline.eras)) {
    const chart = era.era_dashboard.historical_charts[chartId]
    if (chart) return chart
  }
  return null
}

function combineAxes(x: LS, y: LS): LS {
  return {
    en: `X: ${x.en}  ·  Y: ${y.en}`,
    he: `X: ${x.he}  ·  Y: ${y.he}`,
  }
}

/** True when a widget should participate in the walkthrough system (auto-modal + ⓘ button).
 *  Only analytical widgets qualify: stat figures, and charts (which always resolve, via the
 *  authored or the generic default). Patch / character / catalyst cards never qualify. */
export function widgetHasWalkthrough(w: DashboardWidget): boolean {
  return w.walkthrough != null || w.type === 'stat_chart'
}

/** Resolve the why / how / axes content shown in the walkthrough for a widget, or null if the
 *  widget type carries no walkthrough. Charts derive their axes from the chart's axis labels. */
export function resolveWidgetWalkthrough(widget: DashboardWidget): ResolvedWalkthrough | null {
  if (widget.type === 'stat_chart' && widget.chartData) {
    const chart = findChart(widget.chartData.chartId)
    if (!chart) return null
    const axes = widget.walkthrough?.axes ?? combineAxes(chart.axis_x_label, chart.axis_y_label)
    const how = widget.walkthrough?.how ?? chart.walkthrough?.how ?? DEFAULT_CHART_HOW  // no source append
    const sources: DataSourceRef[] = chart.data_sources
      ?? (chart.data_source ? [{ citation: chart.data_source.citation, url: chart.data_source.url, tier: 'B' }] : [])
    return {
      why: widget.walkthrough?.why ?? chart.walkthrough?.why ?? DEFAULT_CHART_WHY,
      how,
      axes,
      sources,
      dots: chart.data_dots ?? [],
    }
  }
  if (widget.walkthrough) {
    return {
      why: widget.walkthrough.why,
      how: widget.walkthrough.how,
      axes: widget.walkthrough.axes ?? null,
      sources: [],
      dots: [],
    }
  }
  return null
}

/** Resolve a catalyst/dilemma id to its localised label for the info popup's Marks list. */
export function resolveEventTitle(ref: string): LS | null {
  for (const era of Object.values(gameData.timeline.eras)) {
    if (era.catalyst_events[ref]) return era.catalyst_events[ref].title
    if (era.dilemmas[ref]) return era.dilemmas[ref].topic   // dilemmas carry `topic`, catalysts `title`
  }
  return null
}
