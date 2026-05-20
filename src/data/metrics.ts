import type { LS } from '../types';

export interface MetricConfig {
  id: string;
  label: LS;
  description: LS;
  color: string;
  goodHigh?: boolean;
  founder?: boolean;
}

const _registry: Map<string, MetricConfig> = new Map();

export function registerMetric(config: MetricConfig): void {
  if (!_registry.has(config.id)) _registry.set(config.id, config);
}

export function getMetricConfig(id: string): MetricConfig | undefined {
  return _registry.get(id);
}

export function listMetrics(): MetricConfig[] {
  return Array.from(_registry.values());
}

// ── Founders (registered eagerly at module load) ──────────────────────────────
const founders: MetricConfig[] = [
  {
    id: 'royal_treasury_or_federal_power',
    label: { en: 'Federal Authority', he: 'סמכות פדרלית' },
    description: { en: 'The capacity of federal institutions to regulate and fund healthcare.', he: 'יכולת המוסדות הפדרליים להסדיר ולממן בריאות.' },
    color: '#3b82f6',
    goodHigh: true,
    founder: true,
  },
  {
    id: 'social_cohesion_or_labor_protection',
    label: { en: 'Labor Protection', he: 'הגנת עבודה' },
    description: { en: 'Strength of worker protections and collective bargaining in healthcare access.', he: 'עוצמת הגנות העובדים ומשא ומתן קולקטיבי בגישה לבריאות.' },
    color: '#10b981',
    goodHigh: true,
    founder: true,
  },
  {
    id: 'market_capitalization_private',
    label: { en: 'Private Market Power', he: 'כוח שוק פרטי' },
    description: { en: 'Concentration of private insurance and hospital market power.', he: 'ריכוז כוח שוק הביטוח הפרטי ובתי החולים.' },
    color: '#f59e0b',
    goodHigh: false,
    founder: true,
  },
  {
    id: 'institutional_debt_index',
    label: { en: 'Institutional Debt', he: 'חוב מבני' },
    description: { en: 'Accumulated structural constraints inherited from past policy decisions.', he: 'אילוצים מבניים שנצברו מהחלטות מדיניות עבר.' },
    color: '#f43f5e',
    goodHigh: false,
    founder: true,
  },
];
founders.forEach(registerMetric);
