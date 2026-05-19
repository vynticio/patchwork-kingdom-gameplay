export interface EraDisplayMeta {
  icon: string;
  accentColor: string;
}

export const eraMeta: Record<string, EraDisplayMeta> = {
  E_GILDED:        { icon: '⚙️',  accentColor: '#f59e0b' },
  E_PROGRESSIVE:   { icon: '📋', accentColor: '#3b82f6' },
  E_NEW_DEAL:      { icon: '🏛️', accentColor: '#10b981' },
  E_GREAT_SOCIETY: { icon: '🤝', accentColor: '#8b5cf6' },
  E_MANAGED_CARE:  { icon: '💊', accentColor: '#f43f5e' },
  E_ACA_ERA:       { icon: '📜', accentColor: '#06b6d4' },
};
