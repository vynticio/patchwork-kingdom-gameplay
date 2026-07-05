/**
 * Structural patch dependency graph.
 * Each patch names which patches it requires (preconditions) and enables (consequences).
 * This drives the PatchChain visualization in the Dashboard.
 */

export interface PatchNode {
  label: string
  /** Hebrew label — only needed for static-chain nodes no dilemma generates
   *  (dilemma-generated patches supply their own bilingual patch_name). */
  label_he?: string
  era: string
  requires?: string[]
  enables?: string[]
}

export const PATCH_DEPENDENCIES: Record<string, PatchNode> = {
  P_VAX_MANDATE: {
    label: 'State Police Power over Public Health (1809–1905)',
    era: 'E_GILDED',
    enables: ['P_FLEXNER_MONOPOLY'],
  },
  P_EMPLOYER_TIE: {
    label: 'Employment-Tied Healthcare (1887)',
    era: 'E_GILDED',
    enables: ['P_WAGE_FREEZE_TAX', 'P_ERISA_PREEMPTION', 'P_CLINTONCARE_FAIL'],
  },
  P_PATENT_MED_VOID: {
    label: 'Drug Disclosure Without Safety Approval (1906)',
    era: 'E_GILDED',
    enables: ['P_FLEXNER_MONOPOLY'],
  },
  P_FLEXNER_MONOPOLY: {
    label: 'AMA Licensing Monopoly (1912)',
    era: 'E_PROGRESSIVE',
    requires: ['P_PATENT_MED_VOID'],
    enables: ['P_SOCIAL_SEC_NO_HEALTH'],
  },
  P_NHI_DEFEAT: {
    label: 'National Health Insurance Defeat (1917)',
    era: 'E_PROGRESSIVE',
    requires: ['P_EMPLOYER_TIE', 'P_FLEXNER_MONOPOLY'],
    enables: ['P_SOCIAL_SEC_NO_HEALTH', 'P_CLINTONCARE_FAIL'],
  },
  P_SHEPPARD_TOWNER_KILLED: {
    label: 'Maternal Health Infrastructure Dismantled (1929)',
    era: 'E_PROGRESSIVE',
    requires: ['P_NHI_DEFEAT'],
    enables: ['P_SOCIAL_SEC_NO_HEALTH'],
  },
  P_SOCIAL_SEC_NO_HEALTH: {
    label: 'Health Excluded from Social Security (1935)',
    era: 'E_NEW_DEAL',
    requires: ['P_NHI_DEFEAT'],
    enables: ['P_DUAL_SYSTEM'],
  },
  P_BLUECROSS_BIRTH: {
    label: 'Blue Cross Pre-payment Plans (1929–1939)',
    label_he: 'תוכניות התשלום-מראש של בלו קרוס (1929–1939)',
    era: 'E_NEW_DEAL',
    enables: ['P_WAGE_FREEZE_TAX'],
  },
  P_WAGE_FREEZE_TAX: {
    label: 'WWII Tax Exclusion for Benefits (1942)',
    era: 'E_NEW_DEAL',
    requires: ['P_EMPLOYER_TIE'],
    enables: ['P_DUAL_SYSTEM', 'P_ERISA_PREEMPTION'],
  },
  P_MEDICARE_MEDICAID: {
    label: 'Medicare/Medicaid Enacted (1965)',
    label_he: 'חקיקת מדיקייר/מדיקייד (1965)',
    era: 'E_GREAT_SOCIETY',
    enables: ['P_FEE_FOR_SERVICE', 'P_DUAL_SYSTEM'],
  },
  P_FEE_FOR_SERVICE: {
    label: 'Fee-for-Service Medicare (1965)',
    era: 'E_GREAT_SOCIETY',
    requires: ['P_MEDICARE_MEDICAID'],
    enables: ['P_HOSPITAL_CORP', 'P_HMO_ACT'],
  },
  P_DUAL_SYSTEM: {
    label: 'Two-Tier Public/Private System',
    era: 'E_GREAT_SOCIETY',
    requires: ['P_WAGE_FREEZE_TAX', 'P_SOCIAL_SEC_NO_HEALTH'],
    enables: ['P_ERISA_PREEMPTION', 'P_MEDICAID_GAP'],
  },
  P_HMO_ACT: {
    label: 'HMO Act 1973',
    era: 'E_MANAGED_CARE',
    requires: ['P_FEE_FOR_SERVICE'],
    enables: ['P_CLINTONCARE_FAIL'],
  },
  P_ERISA_PREEMPTION: {
    label: 'ERISA Preempts State Insurance Law (1974)',
    era: 'E_MANAGED_CARE',
    requires: ['P_EMPLOYER_TIE', 'P_WAGE_FREEZE_TAX'],
    enables: ['P_CLINTONCARE_FAIL'],
  },
  P_HOSPITAL_CORP: {
    label: 'For-Profit Hospital Chains',
    label_he: 'רשתות בתי חולים למטרות רווח',
    era: 'E_MANAGED_CARE',
    requires: ['P_FEE_FOR_SERVICE'],
  },
  P_CLINTONCARE_FAIL: {
    label: 'Clinton Health Security Act Defeated (1994)',
    era: 'E_MANAGED_CARE',
    requires: ['P_NHI_DEFEAT', 'P_EMPLOYER_TIE'],
    enables: ['P_ACA_PASSED'],
  },
  P_ACA_PASSED: {
    label: 'Affordable Care Act (2010)',
    era: 'E_ACA_ERA',
    enables: ['P_MANDATE_GUTTED', 'P_MEDICAID_GAP'],
  },
  P_MANDATE_GUTTED: {
    label: 'Individual Mandate Zeroed Out (2017)',
    era: 'E_ACA_ERA',
    requires: ['P_ACA_PASSED'],
  },
  P_MEDICAID_GAP: {
    label: 'Medicaid Expansion Gap (SCOTUS 2012)',
    era: 'E_ACA_ERA',
    requires: ['P_ACA_PASSED', 'P_DUAL_SYSTEM'],
  },
  P_COVID_EXPOSED: {
    label: 'COVID-19 Exposes Structural Fragility (2020)',
    label_he: 'קוביד-19 חושף שבריריות מבנית (2020)',
    era: 'E_ACA_ERA',
  },
}

export const ERA_ORDER_ALL = [
  'E_GILDED',
  'E_PROGRESSIVE',
  'E_NEW_DEAL',
  'E_GREAT_SOCIETY',
  'E_MANAGED_CARE',
  'E_ACA_ERA',
] as const
