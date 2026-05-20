import type { Party } from '../types'

export const playerColors = ['#f59e0b', '#10b981', '#3b82f6'];
export const maxPlayers = 3;
export const minPlayers = 1;

export const parties: Party[] = [
  {
    id: 'labor_consumer',
    name: { en: 'Labor & Consumer', he: 'עבודה וצרכנים' },
    description: {
      en: 'You represent workers and patients. Federal authority and broad coverage are your structural interests.',
      he: 'אתה מייצג עובדים ומטופלים. סמכות פדרלית וכיסוי רחב הם האינטרסים המבניים שלך.',
    },
    color: '#10b981',
    icon: '⚖️',
  },
  {
    id: 'medical_profession',
    name: { en: 'Medical Profession', he: 'מקצוע הרפואה' },
    description: {
      en: 'You represent organized medicine. Professional autonomy and fee-for-service are your structural interests.',
      he: 'אתה מייצג רפואה מאורגנת. אוטונומיה מקצועית ותשלום לפי שירות הם האינטרסים המבניים שלך.',
    },
    color: '#3b82f6',
    icon: '🏥',
  },
  {
    id: 'private_industry',
    name: { en: 'Private Industry', he: 'תעשייה פרטית' },
    description: {
      en: 'You represent insurers and employers. Market growth and employer-based models are your structural interests.',
      he: 'אתה מייצג מבטחים ומעסיקים. צמיחת שוק ומודלים מבוססי מעסיק הם האינטרסים המבניים שלך.',
    },
    color: '#f59e0b',
    icon: '🏦',
  },
  {
    id: 'public_health',
    name: { en: 'Public Health Reform', he: 'רפורמה בבריאות הציבור' },
    description: {
      en: 'You represent epidemiologists and reformers. Population outcomes and equity are your structural interests.',
      he: 'אתה מייצג אפידמיולוגים ורפורמים. תוצאות אוכלוסייה ושוויון הם האינטרסים המבניים שלך.',
    },
    color: '#8b5cf6',
    icon: '📊',
  },
]
