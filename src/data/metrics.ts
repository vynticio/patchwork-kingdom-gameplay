import type { TranslationKey } from '../i18n';

export interface MetricConfig {
  key:
    | 'royal_treasury_or_federal_power'
    | 'social_cohesion_or_labor_protection'
    | 'market_capitalization_private'
    | 'institutional_debt_index';
  labelKey: TranslationKey;
  color: string;
  goodHigh: boolean;
}

export const metricConfig: MetricConfig[] = [
  { key: 'royal_treasury_or_federal_power',    labelKey: 'federal_power',    color: '#3b82f6', goodHigh: true  },
  { key: 'social_cohesion_or_labor_protection', labelKey: 'labor_protection', color: '#10b981', goodHigh: true  },
  { key: 'market_capitalization_private',        labelKey: 'market_cap',       color: '#f59e0b', goodHigh: false },
  { key: 'institutional_debt_index',             labelKey: 'debt_index',       color: '#f43f5e', goodHigh: false },
];
