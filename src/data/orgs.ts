/**
 * Authored dataset of institutional entities: organizations, interest groups,
 * politicians, and landmark laws. Shown as org_card widgets on the dashboard
 * for eras in which they have a `presence` entry.
 *
 * Authoring constraints:
 * - Historically accurate; sourced from docs/vault/players/ and era files.
 * - Structural framing (CLAUDE.md methodology): describe each entity by the
 *   structural interest its position serves, shaped by active patches.
 * - ≤5 cards per era.
 * - Bilingual EN/HE for every LS field.
 */

import type { InstitutionalEntity } from '../types';

export const institutionalEntities: Record<string, InstitutionalEntity> = {

  // ─── Organizations ───────────────────────────────────────────────────────────

  ORG_AMA: {
    id: 'ORG_AMA',
    kind: 'organization',
    name: { en: 'American Medical Association', he: 'ההסתדרות הרפואית האמריקאית' },
    emoji: '🏥',
    interest: { en: 'Protect physician autonomy and control over medical licensing, pricing, and practice.', he: 'להגן על האוטונומיה של הרופאים והשליטה ברישוי, בתמחור ובעיסוק הרפואי.' },
    presence: {
      E_PROGRESSIVE: {
        role: { en: 'Gatekeeper of the profession', he: 'שומרת הסף של המקצוע' },
        blurb: {
          en: 'After the 1910 Flexner Report, the AMA controls medical-school accreditation, shrinks physician supply, and blocks the AALL\'s 1915 compulsory-insurance bill — framing any state-managed health scheme as a threat to professional autonomy.',
          he: 'אחרי דוח פלקסנר (1910), ה-AMA שולטת באקרדיטציה של בתי הספר לרפואה, מצמצמת את היצע הרופאים ומחסמת את הצעת הביטוח הכפוי של AALL (1915) — ומציגה כל תוכנית בריאות ממלכתית כאיום על האוטונומיה המקצועית.',
        },
      },
      E_NEW_DEAL: {
        role: { en: 'Lobby that blocked health from the New Deal', he: 'לובי שחסם בריאות מהניו-דיל' },
        blurb: {
          en: 'The AMA\'s credible threat to oppose the Social Security Act in 1935 persuades FDR to drop health coverage from the bill entirely, embedding the absence of public health insurance as a structural default for decades.',
          he: 'האיום המהימן של ה-AMA להתנגד לחוק הביטוח הסוציאלי ב-1935 משכנע את רוזוולט להשמיט לחלוטין את כיסוי הבריאות מהצעת החוק — ומבסס את היעדר ביטוח הבריאות הציבורי כברירת מחדל מבנית לעשורים.',
        },
      },
      E_GREAT_SOCIETY: {
        role: { en: 'Opponent of public insurance', he: 'מתנגדת לביטוח ציבורי' },
        blurb: {
          en: 'Runs "Operation Coffee Cup" (1961) featuring Ronald Reagan against Medicare, then — once Medicare passes — successfully demands that the fee-for-service payment structure mirror private billing, locking in cost-escalation incentives.',
          he: 'מנהלת את "מבצע ספל הקפה" (1961) עם רונלד רייגן נגד מדיקייר, ולאחר אישורו דורשת בהצלחה שמבנה תשלום שירות-עבור-שירות ישקף את החיוב הפרטי — ומבסס תמריצים להסלמת עלויות.',
        },
      },
      E_MANAGED_CARE: {
        role: { en: 'Adapting to managed care — reluctantly', he: 'מסתגלת לטיפול מנוהל — בלית ברירה' },
        blurb: {
          en: 'With P_FEE_FOR_SERVICE already locked in, the AMA resists HMO capitation models but cannot stop the 1973 HMO Act. Its institutional power shifts toward CPT code ownership — controlling how physician work is priced across all payers.',
          he: 'עם P_FEE_FOR_SERVICE כבר נעול, ה-AMA מתנגדת למודלי קפיטציה של HMO אך אינה יכולה לעצור את חוק ה-HMO ב-1973. כוחה המוסדי עובר לבעלות על קודי CPT — ושליטה על תמחור עבודת הרופאים אצל כל המשלמים.',
        },
      },
    },
  },

  ORG_BLUE_CROSS: {
    id: 'ORG_BLUE_CROSS',
    kind: 'organization',
    name: { en: 'Blue Cross / Blue Shield', he: 'בלו קרוס / בלו שילד' },
    emoji: '🔵',
    interest: { en: 'Keep hospital financing privately administered before government fills the gap.', he: 'לשמור על מימון בתי החולים בניהול פרטי לפני שהממשלה תמלא את החלל.' },
    presence: {
      E_NEW_DEAL: {
        role: { en: 'Inventor of pre-payment hospital insurance', he: 'ממציאת ביטוח בית-חולים מראש' },
        blurb: {
          en: 'The 1929 Baylor University Hospital pre-payment plan becomes the Blue Cross model: employer-grouped coverage that competes with public alternatives by offering a private solution before government acts, seeding the employer-tied insurance patch.',
          he: 'תוכנית התשלום מראש של בית-חולים ביילור (1929) הופכת למודל בלו קרוס: כיסוי מקובץ-מעסיק שמתחרה בחלופות ציבוריות על-ידי הצעת פתרון פרטי לפני שהממשלה פועלת — וזורע את תיקון הביטוח הקשור-למעסיק.',
        },
      },
      E_GREAT_SOCIETY: {
        role: { en: 'Fiscal intermediary for Medicare', he: 'מתווכת פיסקלית למדיקייר' },
        blurb: {
          en: 'Rather than being displaced by Medicare, Blue Cross is contracted by the federal government to administer Medicare Part A claims — converting a potential competitor into a gatekeeper with a structural interest in the existing fee-for-service billing system.',
          he: 'במקום להידחק על-ידי מדיקייר, בלו קרוס מוזמנת על-ידי הממשלה הפדרלית לנהל תביעות מדיקייר חלק א — והופכת מתחרה פוטנציאלית לשוערת בעלת אינטרס מבני במערכת החיוב שירות-עבור-שירות הקיימת.',
        },
      },
    },
  },

  ORG_PRIVATE_INSURERS: {
    id: 'ORG_PRIVATE_INSURERS',
    kind: 'organization',
    name: { en: 'Commercial Health Insurers', he: 'חברות ביטוח בריאות מסחריות' },
    emoji: '💼',
    interest: { en: 'Grow market share within the employer-tied, ERISA-shielded insurance system.', he: 'להרחיב נתח שוק בתוך מערכת הביטוח הקשורה-למעסיק המוגנת על ידי ERISA.' },
    presence: {
      E_MANAGED_CARE: {
        role: { en: 'Beneficiaries of the employer-tied, ERISA-preempted market', he: 'המרוויחות מהשוק הקשור-למעסיק, ה-ERISA' },
        blurb: {
          en: 'ERISA (1974) prevents states from mandating coverage or regulating self-insured employer plans, fragmenting the risk pool and protecting commercial insurers from state-level competition rules — structurally advantaging for-profit carriers over community-rated plans.',
          he: 'ERISA (1974) מונעת ממדינות לחייב כיסוי או להסדיר תוכניות מעסיק עצמיות, מפצלת את מאגר הסיכונים ומגינה על מבטחים מסחריים מכללי תחרות ברמת המדינה — ומעניקה יתרון מבני לספקים ציבוריים על פני תוכניות תעריף-קהילה.',
        },
      },
      E_ACA_ERA: {
        role: { en: 'Co-architects of the individual mandate', he: 'שותפות בעיצוב המנדט האישי' },
        blurb: {
          en: 'AHIP (America\'s Health Insurance Plans) secretly negotiates with the White House in 2009 to accept guaranteed issue and community rating — in exchange for the individual mandate that expands their customer base. The mandate is their structural prize; its later zeroing-out (2017) exposes the fragility of the deal.',
          he: 'AHIP (תוכניות ביטוח הבריאות האמריקאיות) מנהלת משא ומתן סודי עם הבית הלבן ב-2009 לקבל הנפקה מובטחת ותעריף קהילה — בתמורה למנדט האישי שמרחיב את בסיס לקוחותיה. המנדט הוא הפרס המבני שלהן; ביטולו המאוחר (2017) חושף את שבירותה של העסקה.',
        },
      },
    },
  },

  ORG_LEGITIMATE_MED: {
    id: 'ORG_LEGITIMATE_MED',
    kind: 'organization',
    name: { en: 'Legitimate Medical Market', he: 'השוק הרפואי הלגיטימי' },
    emoji: '⚕️',
    interest: { en: 'Secure a regulatory floor that separates credentialed medicine from fraudulent competitors.', he: 'להבטיח רצפה רגולטורית המפרידה בין רפואה מוסמכת למתחרים מזויפים.' },
    presence: {
      E_GILDED: {
        role: { en: 'Competing for credibility without regulatory backing', he: 'מתחרה על אמינות ללא גיבוי רגולטורי' },
        blurb: {
          en: 'Trained physicians and early pharmaceutical manufacturers operate alongside patent-medicine peddlers with no federal standard separating them. Without labeling requirements or pre-market review, legitimate products cannot distinguish themselves from fraudulent ones — creating the regulatory vacuum the 1906 Pure Food and Drug Act will partially fill.',
          he: 'רופאים מוסמכים ויצרני תרופות מוקדמים פועלים לצד מוכרי תרופות פטנט ללא תקן פדרלי המפריד ביניהם. ללא דרישות תיוג או סקירה לפני השוק, מוצרים לגיטימיים אינם יכולים להבדיל את עצמם מכוזבים — ויוצרים את הוואקום הרגולטורי שחוק המזון והתרופות הטהורות (1906) ימלא חלקית.',
        },
      },
      E_PROGRESSIVE: {
        role: { en: 'Beneficiary of the 1906 regulatory floor', he: 'נהנה מרצפת הרגולציה של 1906' },
        blurb: {
          en: 'The Pure Food and Drug Act (1906) creates a federal baseline that legitimate manufacturers can clear while patent-medicine producers cannot. The regulatory floor concentrates pharmaceutical production and empowers AMA-licensed physicians as the gatekeepers of prescribing authority — converting market competition into professional monopoly.',
          he: 'חוק המזון והתרופות הטהורות (1906) יוצר רצפת בסיס פדרלית שיצרנים לגיטימיים יכולים לעמוד בה בעוד יצרני תרופות פטנט אינם יכולים. הרצפת רגולציה מרכזת ייצור תרופות ומעצימה רופאים מורשי AMA כשוערים של סמכות המרשם — ומהפכת תחרות בשוק למונופול מקצועי.',
        },
      },
    },
  },

  ORG_PATENT_MED: {
    id: 'ORG_PATENT_MED',
    kind: 'organization',
    name: { en: 'Patent Medicine Industry', he: 'תעשיית התרופות הקניין' },
    emoji: '🧪',
    interest: { en: 'Preserve an unregulated market for proprietary remedies, free of labeling or safety review.', he: 'לשמר שוק בלתי-מוסדר לתרופות קנייניות, ללא חובת תיוג או ביקורת בטיחות.' },
    presence: {
      E_GILDED: {
        role: { en: 'Unregulated market dominant', he: 'מובילת שוק בלתי-מוסדר' },
        blurb: {
          en: 'Soothing syrups with morphine, cocaine toothache drops, and tonics with 40% alcohol are sold without disclosure or regulatory review. The industry\'s lobbying blocks federal labeling requirements, creating a regulatory void that will eventually make the AMA\'s licensing monopoly structurally necessary.',
          he: 'סירופים מרגיעים עם מורפיום, טיפות כאב שיניים עם קוקאין ותמציות עם 40% אלכוהול נמכרות ללא גילוי נאות או ביקורת. לובי התעשייה חוסם דרישות תיוג פדרליות ויוצר חלל רגולטורי שבסופו של דבר יהפוך את מונופול הרישוי של ה-AMA למחויב מבנית.',
        },
      },
      E_PROGRESSIVE: {
        role: { en: 'Target of federal regulation', he: 'יעד של רגולציה פדרלית' },
        blurb: {
          en: 'The Pure Food and Drug Act (1906) and muckraker journalism dismantle the industry\'s regulatory void. The resulting contraction concentrates legitimate pharmaceutical production — a precondition for the Flexner-era physician monopoly over prescribing authority.',
          he: 'חוק המזון והתרופות הטהורות (1906) ועיתונות ה"מאנקרייקרים" מפרקים את החלל הרגולטורי של התעשייה. ההתכנסות המתקבלת מרכזת ייצור תרופות לגיטימי — תנאי מוקדם למונופול הרופאים בעידן פלקסנר על סמכות המרשם.',
        },
      },
    },
  },

  ORG_RAILROADS: {
    id: 'ORG_RAILROADS',
    kind: 'organization',
    name: { en: 'Railroad Corporations', he: 'תאגידי הרכבות' },
    emoji: '🚂',
    interest: {
      en: 'Keep injury costs off the balance sheet — company-controlled medicine beats courts, unions, and federal law.',
      he: 'להרחיק עלויות פציעה מהמאזן — רפואה בשליטת החברה עדיפה על בתי משפט, איגודים וחוק פדרלי.',
    },
    presence: {
      E_GILDED: {
        role: { en: 'Employer of company doctors, opponent of federal liability law', he: 'מעסיק רופאי חברה, מתנגד לחוק אחריות פדרלי' },
        blurb: {
          en: 'Railroads employ company physicians on retainer to certify workers fit for return — keeping injury costs internal and insulated from courts, unions, and any federal compensation mandate.',
          he: 'הרכבות מעסיקות רופאי חברה בריטיינר כדי לאשר עובדים כשירים לחזור לעבודה — ומשאירות את עלויות הפציעה פנימיות ומבודדות מבתי משפט, איגודים וכל חובת פיצוי פדרלית.',
        },
      },
    },
  },

  // ─── Interest Groups ─────────────────────────────────────────────────────────

  IG_LABOR: {
    id: 'IG_LABOR',
    kind: 'interest_group',
    name: { en: 'Organized Labor (AFL / AFL-CIO)', he: 'איגודי עובדים (AFL / AFL-CIO)' },
    emoji: '✊',
    interest: { en: 'Win health coverage for workers — increasingly through employer contracts rather than public policy.', he: 'להשיג כיסוי בריאות לעובדים — יותר ויותר דרך חוזי מעסיקים ולא מדיניות ציבורית.' },
    presence: {
      E_NEW_DEAL: {
        role: { en: 'Advocate for public health insurance — then abandoned', he: 'סנגורית ביטוח בריאות ציבורי — שנטשה' },
        blurb: {
          en: 'The Congress of Industrial Organizations (CIO) lobbies for national health insurance in the late 1930s and early 1940s. But the WWII wage freeze (1942) makes employer-provided health benefits the only way to compensate workers without violating controls — trapping labor in an employer-based system it did not choose.',
          he: 'הקונגרס של ארגוני התעשייה (CIO) עושה לובי לביטוח בריאות לאומי בסוף שנות ה-30 ותחילת ה-40. אך הקפאת השכר בתקופת המלחמה (1942) הופכת את הטבות הבריאות ממעסיק לדרך היחידה לפצות עובדים ללא הפרת הבקרות — ולוכדת את האיגוד במערכת מבוססת-מעסיק שלא בחר בה.',
        },
      },
      E_GREAT_SOCIETY: {
        role: { en: 'Coalition partner for Medicare', he: 'שותפה בקואליציה למדיקייר' },
        blurb: {
          en: 'AFL-CIO is a key coalition partner for Medicare\'s passage in 1965. But its primary structural interest — employer-negotiated benefits — means labor has less incentive to push for universal coverage than for improvements to the existing employer-based patch it inhabits.',
          he: 'ה-AFL-CIO היא שותפה מרכזית בקואליציה לאישור מדיקייר ב-1965. אך האינטרס המבני העיקרי שלה — הטבות שנוגעות בשיג ושיח עם המעסיק — אומר שלאיגוד יש פחות תמריץ לדחוף לכיסוי אוניברסלי מאשר לשיפורים בתיקון מבוסס-המעסיק הקיים.',
        },
      },
      E_MANAGED_CARE: {
        role: { en: 'Declining leverage as union membership falls', he: 'השפעה פוחתת עם ירידת חברות האיגוד' },
        blurb: {
          en: 'Union membership falls from 35% (1954) toward 15% by the mid-1990s. The structural trap deepens: as fewer workers are covered by union contracts, the employer-tied patch serves a shrinking share of the workforce — but labor\'s political power to replace it weakens in proportion.',
          he: 'חברות האיגוד יורדת מ-35% (1954) לכ-15% באמצע שנות ה-90. המלכודת המבנית מעמיקה: ככל שפחות עובדים מכוסים בחוזי איגוד, תיקון הקשור-למעסיק משרת חלק מצטמצם של כוח העבודה — אך הכוח הפוליטי של האיגוד להחליפו פוחת בהתאם.',
        },
      },
    },
  },

  IG_BUSINESS: {
    id: 'IG_BUSINESS',
    kind: 'interest_group',
    name: { en: 'Business Interest Groups (NAM / US Chamber)', he: 'קבוצות אינטרס עסקיות (NAM / לשכת המסחר)' },
    emoji: '🏦',
    interest: { en: 'Minimize employer mandates and contribution costs in any health-financing scheme.', he: 'למזער חובות מעסיקים ועלויות תרומה בכל תוכנית מימון בריאות.' },
    presence: {
      E_PROGRESSIVE: {
        role: { en: 'Opponents of compulsory health insurance', he: 'מתנגדים לביטוח בריאות כפוי' },
        blurb: {
          en: 'The National Association of Manufacturers and allied business groups lobby against the AALL\'s 1915 compulsory insurance bill, framing employer contributions as an unfair tax on competitiveness — a structural position that recurs in every subsequent reform debate.',
          he: 'האיגוד הלאומי של יצרנים וקבוצות עסקיות בעלות-ברית עושות לובי נגד הצעת הביטוח הכפוי של AALL ב-1915, ומציגות תרומות מעסיקים כמס בלתי-הוגן על תחרותיות — עמדה מבנית שחוזרת בכל ויכוח רפורמה עוקב.',
        },
      },
    },
  },

  // ─── Politicians ─────────────────────────────────────────────────────────────

  POL_FDR: {
    id: 'POL_FDR',
    kind: 'politician',
    name: { en: 'Franklin D. Roosevelt', he: 'פרנקלין ד. רוזוולט' },
    emoji: '🎩',
    interest: { en: 'Build the welfare state\'s core programs without provoking a fight he cannot win.', he: 'לבנות את תוכניות הליבה של מדינת הרווחה בלי לעורר קרב שאין לו סיכוי לנצח בו.' },
    presence: {
      E_NEW_DEAL: {
        role: { en: 'Architect of structural exclusion', he: 'אדריכל ההדרה המבנית' },
        blurb: {
          en: 'FDR drops health insurance from the Social Security Act (1935) after the AMA signals it will campaign against the entire bill. The decision is not ideological: it is strategic. The patch created — absence of public health coverage — outlasts the political calculation that produced it by eight decades.',
          he: 'רוזוולט מוחק ביטוח בריאות מחוק הביטוח הסוציאלי (1935) לאחר שה-AMA מסמנת שתסע נגד כל הצעת החוק. ההחלטה אינה אידיאולוגית — היא אסטרטגית. התיקון שנוצר — היעדר כיסוי בריאות ציבורי — מאריך את החיים שמונים שנה מעבר לחישוב הפוליטי שיצר אותו.',
        },
      },
    },
  },

  POL_LBJ: {
    id: 'POL_LBJ',
    kind: 'politician',
    name: { en: 'Lyndon B. Johnson', he: 'לינדון ב. ג\'ונסון' },
    emoji: '🤠',
    interest: { en: 'Deliver landmark public coverage while keeping the legislative coalition that can pass it intact.', he: 'לספק כיסוי ציבורי פורץ דרך תוך שמירה על הקואליציה המחוקקת שיכולה להעביר אותו.' },
    presence: {
      E_GREAT_SOCIETY: {
        role: { en: 'Enactor of Medicare and Medicaid', he: 'מחוקק מדיקייר ומדיקייד' },
        blurb: {
          en: 'LBJ signs Medicare and Medicaid into law in July 1965, using his legendary legislative mastery to overcome AMA opposition. But to secure passage he accepts the AMA\'s demand for fee-for-service billing — making Medicare structurally dependent on a payment model that will generate cost overruns within four years.',
          he: 'LBJ חותם על מדיקייר ומדיקייד ביולי 1965, תוך שימוש בכישוריו הפרלמנטריים האגדיים לגבור על התנגדות ה-AMA. אך כדי להבטיח את האישור הוא מקבל את דרישת ה-AMA לחיוב שירות-עבור-שירות — מה שהופך את מדיקייר תלויה מבנית במודל תשלום שייצור חריגות עלות תוך ארבע שנים.',
        },
      },
    },
  },

  POL_NIXON: {
    id: 'POL_NIXON',
    kind: 'politician',
    name: { en: 'Richard Nixon', he: 'ריצ\'רד ניקסון' },
    emoji: '🇺🇸',
    interest: { en: 'Control federal health spending growth through market-based mechanisms rather than direct regulation.', he: 'לשלוט בצמיחת ההוצאה הפדרלית על בריאות באמצעות מנגנוני שוק ולא רגולציה ישירה.' },
    presence: {
      E_MANAGED_CARE: {
        role: { en: 'Accidental architect of managed care', he: 'אדריכל מקרי של הטיפול המנוהל' },
        blurb: {
          en: 'Nixon signs the HMO Act (1973) after aide John Ehrlichman frames HMOs as cost-control tools — not as expanded access. By opening HMO incentives to for-profit entities (over Ted Kennedy\'s non-profit preference), Nixon\'s signature sets the structural path toward hospital chains and investor-owned managed care.',
          he: 'ניקסון חותם על חוק ה-HMO (1973) לאחר שעוזרו ג\'ון ארליכמן מציג HMOs ככלי בקרת עלויות — לא כהרחבת גישה. בכך שהוא פותח את תמריצי ה-HMO לגופים מסחריים (בניגוד להעדפת טד קנדי לגופים ללא-כוונת רווח), חתימת ניקסון קובעת את המסלול המבני לקראת רשתות בתי-חולים וטיפול מנוהל בבעלות משקיעים.',
        },
      },
    },
  },

  POL_OBAMA: {
    id: 'POL_OBAMA',
    kind: 'politician',
    name: { en: 'Barack Obama', he: 'ברק אובמה' },
    emoji: '🌟',
    interest: { en: 'Expand coverage as far as the accumulated structural constraints allow, without replacing them.', he: 'להרחיב כיסוי עד כמה שהאילוצים המבניים שנצברו מאפשרים, בלי להחליף אותם.' },
    presence: {
      E_ACA_ERA: {
        role: { en: 'Enactor of the ACA within structural constraints', he: 'מחוקק ה-ACA בתוך אילוצים מבניים' },
        blurb: {
          en: 'Obama signs the Affordable Care Act (2010) — built on the Heritage Foundation\'s 1989 individual-mandate model — after the accumulated patches (P_NHI_DEFEAT, P_EMPLOYER_TIE, P_ERISA_PREEMPTION) close off single-payer or employer-mandate alternatives. The ACA expands coverage significantly but operates within, rather than replacing, the structural debt chain.',
          he: 'אובמה חותם על חוק הטיפול הסביר (2010) — שנבנה על מודל המנדט האישי של מוסד ה-Heritage ב-1989 — לאחר שהתיקונים שנצברו (P_NHI_DEFEAT, P_EMPLOYER_TIE, P_ERISA_PREEMPTION) חוסמים חלופות תשלום יחיד או חובת מעסיק. ה-ACA מרחיב כיסוי משמעותית אך פועל בתוך שרשרת החוב המבנית, לא מחליף אותה.',
        },
      },
    },
  },

  // ─── Laws ─────────────────────────────────────────────────────────────────────

  LAW_PURE_FOOD_DRUG: {
    id: 'LAW_PURE_FOOD_DRUG',
    kind: 'law',
    name: { en: 'Pure Food and Drug Act (1906)', he: 'חוק המזון והתרופות הטהורות (1906)' },
    emoji: '⚖️',
    interest: { en: 'Close the regulatory void that let unregulated remedies compete with legitimate medicine.', he: 'לסגור את הוואקום הרגולטורי שאיפשר לתרופות בלתי-מוסדרות להתחרות ברפואה לגיטימית.' },
    presence: {
      E_PROGRESSIVE: {
        role: { en: 'First federal health product regulation', he: 'הרגולציה הפדרלית הראשונה על מוצרי בריאות' },
        blurb: {
          en: 'The 1906 Act ends the patent-medicine industry\'s regulatory void, requiring accurate labeling of ingredients and banning adulterated foods and drugs. It creates the federal regulatory capacity that later enables the AMA\'s licensing monopoly to function as the dominant safety standard — closing the market space the patent-medicine void had occupied.',
          he: 'חוק 1906 מסיים את החלל הרגולטורי של תעשיית התרופות הקניין, מחייב תיוג מדויק של רכיבים ואוסר על מזון ותרופות מזויפים. הוא יוצר יכולת רגולטורית פדרלית שמאוחר יותר מאפשרת למונופול הרישוי של ה-AMA לתפקד כסטנדרט הבטיחות הדומיננטי — וסוגר את מרחב השוק שאותו מילא החלל של התרופות הקניין.',
        },
      },
    },
    related_patch_id: 'P_PATENT_MED_VOID',
  },

  LAW_SHEPPARD_TOWNER: {
    id: 'LAW_SHEPPARD_TOWNER',
    kind: 'law',
    name: { en: 'Sheppard-Towner Act (1921)', he: 'חוק שפרד-טאונר (1921)' },
    emoji: '⚖️',
    interest: { en: 'Prove that federal grants can deliver preventive maternal and infant care directly.', he: 'להוכיח שמענקים פדרליים יכולים לספק טיפול מונע לאמהות ולתינוקות באופן ישיר.' },
    presence: {
      E_PROGRESSIVE: {
        role: { en: 'First federal foray into direct health service delivery', he: 'הכניסה הפדרלית הראשונה לאספקת שירותי בריאות ישירה' },
        blurb: {
          en: 'The 1921 Act funds public health nurses, prenatal clinics, and maternal health education through federal grants to states — the first federal program delivering health services directly. The AMA brands it "state medicine" and campaigns against renewal until funding lapses in 1929, dismantling the clinics and establishing that organized medicine can kill a federal health program even after it becomes law.',
          he: 'חוק 1921 מממן אחיות בריאות הציבור, מרפאות טרום-לידה וחינוך לבריאות אמהות באמצעות מענקים פדרליים למדינות — התוכנית הפדרלית הראשונה המספקת שירותי בריאות ישירות. ה-AMA מתייג אותה כ"רפואת מדינה" ומנהל קמפיין נגד חידושה עד שהמימון פוקע ב-1929, מפרק את המרפאות וקובע שהרפואה המאורגנת יכולה לחסל תוכנית בריאות פדרלית גם לאחר שהפכה לחוק.',
        },
      },
    },
    related_patch_id: 'P_SHEPPARD_TOWNER_KILLED',
  },

  LAW_SSA: {
    id: 'LAW_SSA',
    kind: 'law',
    name: { en: 'Social Security Act (1935)', he: 'חוק הביטוח הסוציאלי (1935)' },
    emoji: '📋',
    interest: { en: 'Establish federal social insurance — at the price of excluding health coverage entirely.', he: 'לבסס ביטוח סוציאלי פדרלי — במחיר הדרה מוחלטת של כיסוי בריאות.' },
    presence: {
      E_NEW_DEAL: {
        role: { en: 'Foundation of the welfare state — without health', he: 'יסוד מדינת הרווחה — בלי בריאות' },
        blurb: {
          en: 'The Social Security Act establishes old-age insurance and unemployment compensation, but health coverage is stripped from the bill before passage. The gap is not accidental: it is a concession to AMA opposition. The absence becomes a structural default — future reformers inherit a system where old-age benefits and health coverage are structurally separated.',
          he: 'חוק הביטוח הסוציאלי מבסס ביטוח לגיל הזקנה ופיצויי אבטלה, אך כיסוי הבריאות נגזר מהצעת החוק לפני האישור. הפער אינו מקרי: הוא ויתור להתנגדות ה-AMA. ההיעדר הופך לברירת מחדל מבנית — מתקני רפורמה עתידיים יורשים מערכת שבה הטבות גיל הזקנה וכיסוי הבריאות מופרדים מבנית.',
        },
      },
    },
    related_patch_id: 'P_SOCIAL_SEC_NO_HEALTH',
  },

  LAW_MEDICARE: {
    id: 'LAW_MEDICARE',
    kind: 'law',
    name: { en: 'Medicare and Medicaid (1965)', he: 'מדיקייר ומדיקייד (1965)' },
    emoji: '🏛️',
    interest: { en: 'Extend public coverage to the elderly and poor, on payment terms organized medicine accepts.', he: 'להרחיב כיסוי ציבורי לקשישים ולעניים, בתנאי תשלום שהרפואה המאורגנת מקבלת.' },
    presence: {
      E_GREAT_SOCIETY: {
        role: { en: 'Breakthrough public coverage — on AMA terms', he: 'כיסוי ציבורי פורץ דרך — בתנאי ה-AMA' },
        blurb: {
          en: 'Medicare covers the elderly and Medicaid the categorically poor — partial public coverage after thirty years of structural exclusion. The AMA\'s fee-for-service payment demand is accepted as the price of passage. Hospital spending runs far past every projection: by 1990, Medicare hospital costs reach $67 billion against the $9 billion forecast made in 1965 — demonstrating how structural patches shape outcomes regardless of the enacting coalition\'s intent.',
          he: 'מדיקייר מכסה את הקשישים ומדיקייד את העניים הקטגוריים — כיסוי ציבורי חלקי לאחר שלושים שנות הדרה מבנית. דרישת ה-AMA לתשלום שירות-עבור-שירות מתקבלת כמחיר האישור. הוצאות בתי החולים חורגות הרחק מכל תחזית: עד 1990, עלויות האשפוז של מדיקייר מגיעות ל-67 מיליארד דולר לעומת תחזית של 9 מיליארד דולר שנקבעה ב-1965 — ומדגימות כיצד תיקונים מבניים מעצבים תוצאות ללא קשר לכוונת הקואליציה המחוקקת.',
        },
      },
    },
    related_patch_id: 'P_MEDICARE_MEDICAID',
  },

  LAW_HMO_ACT: {
    id: 'LAW_HMO_ACT',
    kind: 'law',
    name: { en: 'HMO Act (1973)', he: 'חוק ה-HMO (1973)' },
    emoji: '📑',
    interest: { en: 'Open managed care to the market, without restricting it to non-profit operators.', he: 'לפתוח את הטיפול המנוהל לשוק, בלי להגביל אותו למפעילים ללא-כוונת-רווח.' },
    presence: {
      E_MANAGED_CARE: {
        role: { en: 'Catalyst for managed care and for-profit chains', he: 'קטליזטור לטיפול מנוהל ורשתות מסחריות' },
        blurb: {
          en: 'The HMO Act federally preempts state barriers to HMOs and requires employers with 25+ workers to offer an HMO option. By not restricting HMOs to non-profit structures, it opens the field to investor-owned managed-care companies — enabling the hospital-chain patch (P_HOSPITAL_CORP) and accelerating consolidation across the 1980s and 1990s.',
          he: 'חוק ה-HMO מבטל פדרלית מחסומי מדינה ל-HMOs ומחייב מעסיקים עם 25+ עובדים להציע אפשרות HMO. על-ידי אי-הגבלת HMOs למבנים ללא-כוונת רווח, הוא פותח את השדה לחברות טיפול מנוהל בבעלות משקיעים — מאפשר את תיקון רשת בתי-החולים (P_HOSPITAL_CORP) ומאיץ איחוד לאורך שנות ה-80 וה-90.',
        },
      },
    },
    related_patch_id: 'P_HMO_ACT',
  },

  LAW_ACA: {
    id: 'LAW_ACA',
    kind: 'law',
    name: { en: 'Affordable Care Act (2010)', he: 'חוק הטיפול הסביר (2010)' },
    emoji: '📜',
    interest: { en: 'Expand coverage through regulated private markets rather than replacing the employer-based core.', he: 'להרחיב כיסוי דרך שווקים פרטיים מוסדרים במקום להחליף את הליבה מבוססת-המעסיק.' },
    presence: {
      E_ACA_ERA: {
        role: { en: 'Largest coverage expansion since 1965 — within the existing structure', he: 'הרחבת הכיסוי הגדולה ביותר מאז 1965 — בתוך המבנה הקיים' },
        blurb: {
          en: 'The ACA adds 20+ million insured through Medicaid expansion and regulated marketplaces, but does not replace the employer-based, ERISA-preempted, fee-for-service core. The individual mandate (the structural prize for insurers) is zeroed out in 2017 (Tax Cuts and Jobs Act), and the SCOTUS Medicaid ruling (2012) makes expansion optional — creating a coverage gap of approximately 2 million people in non-expansion states.',
          he: 'ה-ACA מוסיף 20+ מיליון מבוטחים באמצעות הרחבת מדיקייד ושווקים מוסדרים, אך אינו מחליף את הליבה מבוססת-המעסיק, ERISA-מוקדמת, שירות-עבור-שירות. המנדט האישי (הפרס המבני עבור המבטחים) מתאפס ב-2017 (חוק הפחתות המס ומשרות), ופסיקת SCOTUS בנוגע למדיקייד (2012) הופכת הרחבה לאופציונלית — ויוצרת פער כיסוי של כ-2 מיליון אנשים במדינות שלא הרחיבו.',
        },
      },
    },
    related_patch_id: 'P_ACA_PASSED',
  },
};
