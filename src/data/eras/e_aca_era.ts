import type { Era } from '../../types'

export const E_ACA_ERA: Era = {
  id: 'E_ACA_ERA',
  name: { en: 'The ACA Era', he: 'עידן חוק הטיפול הסביר' },
  years: '2009 – 2020',
  theme_description: {
    en: "Obama passes the Affordable Care Act using the only available template: a 1989 Republican Heritage Foundation framework. Republicans call it socialism and partially repeal it in 2017. COVID-19 stress-tests every structural weakness simultaneously: 27 million uninsured people face a pandemic, and an estimated 5.4 million workers lose employer coverage in two months as unemployment spikes.",
    he: "אובמה מעביר את חוק הטיפול הסביר באמצעות התבנית היחידה הזמינה: מסגרת קרן הריטג' הרפובליקנית משנת 1989. הרפובליקנים מכנים זאת סוציאליזם ומבטלים אותו חלקית ב-2017. COVID-19 בוחן את כל חולשה מבנית בו-זמנית: 27 מיליון לא-מבוטחים עומדים בפני מגפה, ולפי הערכות כ-5.4 מיליון עובדים מאבדים כיסוי מעסיק בשני חודשים כאשר האבטלה מזנקת.",
  },

  era_dashboard: {
    demographics: {
      infant_mortality_rate: { en: '5.6 per 1,000 live births (2019)', he: '5.6 לכל 1,000 לידות חי (2019)' },
      life_expectancy_us: { en: '78.8 years (2019) / 77.0 (2020 — COVID)', he: '78.8 שנים (2019) / 77.0 (2020 — COVID)' },
    },
    historical_charts: {
      CHART_LIFE_EXP: {
        chart_title: { en: 'US Life Expectancy vs. Global Average (Years)', he: 'תוחלת חיים בארה"ב לעומת ממוצע עולמי (שנים)' },
        axis_x_label: { en: 'Year', he: 'שנה' },
        axis_y_label: { en: 'Life Expectancy (Years)', he: 'תוחלת חיים (שנים)' },
        data_sources: [
          {
            citation: {
              en: 'CDC/NCHS National Vital Statistics System — US life tables (1900+).',
              he: 'CDC/NCHS National Vital Statistics System — לוחות תוחלת חיים לארה"ב (1900+).',
            },
            url: 'https://www.cdc.gov/nchs/nvss/life-expectancy.htm',
            tier: 'A',
          },
          {
            citation: {
              en: 'Human Mortality Database — peer-reviewed life-table reconstruction (Berkeley / MPIDR).',
              he: 'Human Mortality Database — שחזור לוחות תמותה עם ביקורת עמיתים (Berkeley / MPIDR).',
            },
            url: 'https://www.mortality.org/',
            tier: 'B',
          },
          {
            citation: {
              en: 'Our World in Data — life-expectancy series, compiling independent long-run estimates.',
              he: 'Our World in Data — סדרת תוחלת חיים, המרכזת אומדנים עצמאיים לטווח ארוך.',
            },
            url: 'https://ourworldindata.org/life-expectancy',
            tier: 'B',
          },
        ],
        historical_data_up_to_now: {
          1940: { us_value: 62.9, global_value: 44 },
          1970: { us_value: 70.8, global_value: 57 },
          1993: { us_value: 75.5, global_value: 66 },
          2000: { us_value: 76.8, global_value: 68 },
          2005: { us_value: 77.4, global_value: 69 },
          2010: { us_value: 78.7, global_value: 70 },
          2015: { us_value: 78.8, global_value: 71.4 },
          2019: { us_value: 78.8, global_value: 72.6 },
          2020: { us_value: 77.0, global_value: 72.0 },
        },
      },
      CHART_INFANT_MORT: {
        chart_title: { en: 'Infant Mortality Rate (per 1,000 live births)', he: 'שיעור תמותת תינוקות (לכל 1,000 לידות חי)' },
        axis_x_label: { en: 'Year', he: 'שנה' },
        axis_y_label: { en: 'Deaths per 1,000', he: 'מקרי מוות לכל 1,000' },
        data_sources: [
          {
            citation: {
              en: 'CDC/NCHS — Vital Statistics of the US 1890–1938 & MMWR "Healthier Mothers and Babies" (infant-mortality series).',
              he: 'CDC/NCHS — סטטיסטיקה חיונית של ארה"ב 1890–1938 ו-MMWR "אמהות ותינוקות בריאים יותר" (סדרת תמותת תינוקות).',
            },
            url: 'https://www.cdc.gov/nchs/products/vsus/vsus_1890_1938.htm',
            tier: 'A',
          },
          {
            citation: {
              en: 'Our World in Data — infant-mortality-rate series, compiling independent long-run estimates.',
              he: 'Our World in Data — סדרת שיעור תמותת תינוקות, המרכזת אומדנים עצמאיים לטווח ארוך.',
            },
            url: 'https://ourworldindata.org/child-mortality',
            tier: 'B',
          },
          {
            citation: {
              en: 'Historical reconstruction of pre-1933 US infant mortality (peer-reviewed, PMC6487507).',
              he: 'שחזור היסטורי של תמותת תינוקות בארה"ב לפני 1933 (עם ביקורת עמיתים, PMC6487507).',
            },
            url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6487507/',
            tier: 'C',
          },
        ],
        historical_data_up_to_now: {
          1970: { us_value: 20.0, global_value: 72 },
          1990: { us_value: 9.2, global_value: 44 },
          2000: { us_value: 6.9, global_value: 35 },
          2005: { us_value: 6.9, global_value: 31 },
          2010: { us_value: 6.1, global_value: 27 },
          2015: { us_value: 5.9, global_value: 24 },
          2019: { us_value: 5.6, global_value: 21 },
        },
      },
      CHART_UNINSURED: {
        chart_title: { en: 'Share of Americans Without Health Insurance (%)', he: 'חלק האמריקאים ללא ביטוח בריאות (%)' },
        axis_x_label: { en: 'Year', he: 'שנה' },
        axis_y_label: { en: 'Uninsured (%)', he: 'לא מבוטחים (%)' },
        data_sources: [
          {
            citation: {
              en: 'US Census Bureau — CPS ASEC health-insurance coverage tables.',
              he: 'לשכת המפקד של ארה"ב — טבלאות כיסוי ביטוח בריאות של CPS ASEC.',
            },
            url: 'https://www.census.gov/library/publications/2021/demo/p60-274.html',
            tier: 'A',
          },
          {
            citation: {
              en: 'CDC/NCHS — National Health Interview Survey (NHIS) uninsured-rate estimates.',
              he: 'CDC/NCHS — אומדני שיעור לא-מבוטחים מהסקר הלאומי לראיונות בריאות (NHIS).',
            },
            url: 'https://www.cdc.gov/nchs/nhis/healthinsurancecoverage.htm',
            tier: 'A',
          },
          {
            citation: {
              en: 'KFF — "Key Facts about the Uninsured Population" (analysis of NHIS/ACS).',
              he: 'KFF — "עובדות מפתח על אוכלוסיית הלא-מבוטחים" (ניתוח NHIS/ACS).',
            },
            url: 'https://www.kff.org/uninsured/health-policy-101-the-uninsured-population-and-health-coverage/',
            tier: 'B',
          },
        ],
        historical_data_up_to_now: {
          2008: { us_value: 15.4, global_value: 0 },
          2010: { us_value: 15.8, global_value: 0 },
          2013: { us_value: 14.5, global_value: 0 },
          2014: { us_value: 13.3, global_value: 0 },
          2016: { us_value: 8.8, global_value: 0 },
          2017: { us_value: 8.8, global_value: 0 },
          2019: { us_value: 9.2, global_value: 0 },
          2020: { us_value: 8.6, global_value: 0 },
        },
      },
    },
    geo_distribution: {
      state_political_geography: {
        MA: {
          state_name: { en: 'Massachusetts', he: "מסצ'וסטס" },
          political_control: 'DEM',
          fill_color_hex: '#3b82f6',
          active_local_regulations: [
            {
              reg_id: 'MA_ROMNEYCARE',
              title: { en: 'RomneyCare — The ACA Template (2006)', he: 'תוכנית רומנייקר — תבנית חוק הטיפול הסביר (2006)' },
              impact_description: {
                en: "Republican Gov. Mitt Romney signs Massachusetts health reform: individual mandate, state exchange, Medicaid expansion to 300% FPL. Economist Jonathan Gruber is the key architect. The ACA uses this as its structural template. Romney will call the ACA a government takeover — despite having signed its model six years earlier.",
                he: "המושל הרפובליקני מיט רומני חותם על רפורמת הבריאות במסצ'וסטס: מנדט יחיד, בורסה ממלכתית, הרחבת מדיקייד ל-300% FPL. הכלכלן ג'ונתן גרובר הוא האדריכל המרכזי. חוק הטיפול הסביר משתמש בזה כתבנית מבנית. רומני יכנה את חוק הטיפול הסביר השתלטות ממשלתית — למרות שחתם על המודל שלו שש שנים קודם לכן.",
              },
            },
          ],
        },
        FL: {
          state_name: { en: 'Florida', he: 'פלורידה' },
          political_control: 'REP',
          fill_color_hex: '#ef4444',
          active_local_regulations: [
            {
              reg_id: 'FL_NO_EXPANSION',
              title: { en: 'Florida Refuses Medicaid Expansion Through 2022', he: 'פלורידה מסרבת להרחבת מדיקייד עד 2022' },
              impact_description: {
                en: "Gov. Rick Scott — former Columbia/HCA CEO — leads Florida's refusal to expand Medicaid. Approximately 800,000 Floridians fall into the Medicaid gap: too poor to qualify for ACA subsidies (which start at 100% FPL) but not poor enough for Florida's narrow Medicaid. Federal expansion funds cover 90% of the cost; Florida leaves $50B in federal matching funds on the table over a decade.",
                he: "המושל ריק סקוט — מנכ\"ל לשעבר של Columbia/HCA — מוביל את סירובה של פלורידה להרחיב את מדיקייד. כ-800,000 פלורידיאנים נופלים לפער מדיקייד: עניים מדי לזכות בסבסוד חוק הטיפול הסביר (שמתחיל ב-100% FPL) אבל לא מספיק עניים למדיקייד הצר של פלורידה. כספי ההרחבה הפדרליים מכסים 90% מהעלות; פלורידה משאירה 50 מיליארד דולר בכספי מיסוי פדרליים על השולחן על פני עשור.",
              },
            },
          ],
        },
        MS: {
          state_name: { en: 'Mississippi', he: 'מיסיסיפי' },
          political_control: 'REP',
          fill_color_hex: '#ef4444',
          active_local_regulations: [
            {
              reg_id: 'MS_MEDICAID_GAP',
              title: { en: 'Medicaid Gap — Poorest State, Narrowest Coverage', he: 'פער מדיקייד — המדינה הענייה ביותר, הכיסוי הצר ביותר' },
              impact_description: {
                en: "Mississippi does not expand Medicaid. The state with the highest poverty rate and worst health outcomes in the US has the narrowest Medicaid eligibility. This is P_DUAL_SYSTEM's direct consequence: state control of eligibility allows the poorest states to provide the least coverage to the poorest residents.",
                he: "מיסיסיפי לא מרחיבה מדיקייד. המדינה עם שיעור העוני הגבוה ביותר ותוצאות הבריאות הגרועות ביותר בארה\"ב מחזיקה בזכאות מדיקייד הצרה ביותר. זוהי התוצאה הישירה של P_DUAL_SYSTEM: שליטת המדינה בזכאות מאפשרת למדינות הענייה ביותר לספק את הכיסוי הפחות ביותר לתושבים הענייים ביותר.",
              },
            },
          ],
        },
        CA: {
          state_name: { en: 'California', he: 'קליפורניה' },
          political_control: 'DEM',
          fill_color_hex: '#3b82f6',
          active_local_regulations: [
            {
              reg_id: 'CA_COVERED_CALIFORNIA',
              title: { en: 'Covered California — Full ACA Implementation', he: 'כיסוי קליפורניה — יישום מלא של חוק הטיפול הסביר' },
              impact_description: {
                en: "California builds a functional exchange (Covered California), expands Medicaid (Medi-Cal) to the ACA maximum, and aggressively outreaches to uninsured populations. By 2019, California's uninsured rate falls to 6.8% — among the lowest for large states. The result shows what full implementation produces.",
                he: "קליפורניה בונה בורסה פונקציונלית (Covered California), מרחיבה את מדיקייד (Medi-Cal) למקסימום של חוק הטיפול הסביר, ופונה באופן אגרסיבי לאוכלוסיות לא-מבוטחות. עד 2019, שיעור חסרי הביטוח בקליפורניה יורד ל-6.8% — מהנמוכים ביותר במדינות גדולות. התוצאה מראה מה יישום מלא מייצר.",
              },
            },
          ],
        },
        TX: {
          state_name: { en: 'Texas', he: 'טקסס' },
          political_control: 'REP',
          fill_color_hex: '#ef4444',
          active_local_regulations: [
            {
              reg_id: 'TX_NO_EXPANSION_2',
              title: { en: 'Texas Leads Lawsuit + Refuses Expansion', he: 'טקסס מובילה תביעה + מסרבת להרחבה' },
              impact_description: {
                en: "Texas leads the 26-state coalition that sues to overturn the ACA in NFIB v. Sebelius (2012), and does not expand Medicaid. Texas has the highest uninsured rate in the US throughout the ACA era — 1 in 5 Texans lacks coverage. 'The Baylor Plan state' becomes the state that most resists universal coverage.",
                he: "טקסס מובילה את קואליציית 26 המדינות שתובעת לביטול חוק הטיפול הסביר ב-NFIB נ' סבליוס (2012), ולא מרחיבה את מדיקייד. לטקסס שיעור חסרי הביטוח הגבוה ביותר בארה\"ב לאורך עידן חוק הטיפול הסביר — 1 מכל 5 טקסנים חסר כיסוי. 'מדינת תוכנית בייטלור' הופכת למדינה שמתנגדת ביותר לכיסוי אוניברסלי.",
              },
            },
          ],
        },
        VA: {
          state_name: { en: 'Virginia', he: 'וירג\'יניה' },
          political_control: 'MIX',
          fill_color_hex: '#8b5cf6',
          active_local_regulations: [
            {
              reg_id: 'VA_EXPANSION_BALLOT',
              title: { en: 'Virginia Expands Medicaid (2018)', he: 'וירג\'יניה מרחיבה מדיקייד (2018)' },
              impact_description: {
                en: "Virginia, a former non-expansion state, expands Medicaid by ordinary legislation in May 2018 — a Republican-majority legislature yields after Democrats' sweeping 2017 gains. 400,000 Virginians gain coverage. In other holdouts — Maine, Idaho, Nebraska, Utah — voters forced expansion by ballot initiative. SCOTUS's 'optional expansion' ruling created a long-term structural delay, not a permanent block.",
                he: "וירג'יניה, מדינה שבעבר לא הרחיבה, מרחיבה את מדיקייד בחקיקה רגילה במאי 2018 — בית מחוקקים ברוב רפובליקני נכנע לאחר רווחי הדמוקרטים המרשימים ב-2017. 400,000 וירג'יניאנים זוכים בכיסוי. במדינות מתנגדות אחרות — מיין, איידהו, נברסקה, יוטה — המצביעים כפו הרחבה דרך יוזמת מצביעים. פסיקת בית המשפט העליון בדבר 'הרחבה אופציונלית' יצרה עיכוב מבני ארוך-טווח, לא חסימה קבועה.",
              },
            },
          ],
        },
      },
      map_markers: [
        {
          marker_id: 'M_ACA_SIGNING',
          location_name: { en: 'Washington D.C.', he: 'וושינגטון ד.ס.' },
          marker_type: 'legislation',
          title: { en: 'ACA Signed (March 23, 2010)', he: 'חוק הטיפול הסביר חתום (23 במרץ 2010)' },
          description: {
            en: "Obama signs the ACA — no Republican votes. The bill requires everyone to buy insurance (individual mandate), creates state exchanges, expands Medicaid, requires employers to cover workers, and prohibits denial for pre-existing conditions. The Heritage Foundation had floated the individual-mandate idea behind it back in 1989.",
            he: "אובמה חותם על חוק הטיפול הסביר — ללא קולות רפובליקניים. הצעת החוק מחייבת כולם לקנות ביטוח (מנדט יחיד), יוצרת בורסות ממלכתיות, מרחיבה מדיקייד, מחייבת מעסיקים לכסות עובדים, ואוסרת על דחייה בגין מצבים קיימים. קרן הריטג' העלתה את רעיון המנדט היחיד שביסודה כבר ב-1989.",
          },
        },
        {
          marker_id: 'M_SCOTUS_ACA',
          location_name: { en: 'Washington D.C.', he: 'וושינגטון ד.ס.' },
          marker_type: 'institution',
          title: { en: 'NFIB v. Sebelius — Medicaid Expansion Made Optional (June 28, 2012)', he: 'NFIB נ\' סבליוס — הרחבת מדיקייד הופכת לאופציונלית (28 ביוני 2012)' },
          description: {
            en: "Chief Justice Roberts upholds the ACA (5-4), but strikes down mandatory Medicaid expansion — states can choose. Roughly two dozen states initially refuse; 14 were still holding out years later, creating the Medicaid gap. Roberts' ruling reactivates P_DUAL_SYSTEM: state control of Medicaid eligibility, locked in at Great Society, prevents the ACA from achieving its universal coverage design.",
            he: "השופט הראשי רוברטס מקיים את חוק הטיפול הסביר (5-4), אבל מוחק הרחבת מדיקייד חובה — מדינות יכולות לבחור. כעשרים מדינות בערך מסרבות בתחילה; 14 עדיין מסרבות שנים לאחר מכן, ויוצרות את פער מדיקייד. פסיקת רוברטס מפעילה מחדש את P_DUAL_SYSTEM: שליטת המדינה בזכאות מדיקייד, שננעלה בחברה הגדולה, מונעת מחוק הטיפול הסביר להשיג את עיצוב הכיסוי האוניברסלי שלו.",
          },
        },
      ],
    },
  },

  catalyst_events: {
    CE_ACA_SIGNING: {
      id: 'CE_ACA_SIGNING',
      title: { en: 'BULLETIN: The ACA Is Signed — A Century of Patches Gets a Patch', he: 'עדכון: חוק הטיפול הסביר חתום — מאה שנות טלאים מקבלים טלאי' },
      year: 2010,
      narrative_context: {
        en: "March 23, 2010. Obama signs the Affordable Care Act. The bill's architecture is a descendant of the individual-mandate idea the Heritage Foundation floated in 1989, adopted by Mitt Romney in Massachusetts in 2006, modified by Obama's team in 2009. The industry deals were cut before the bill was written: hospitals agreed to $155B in Medicare payment reductions in exchange for more insured patients; PhRMA agreed to $80B in drug discounts in exchange for preserving Medicare's ban on government drug price negotiation; the insurance industry (AHIP) quietly routed $86 million through the Chamber of Commerce in 2009 to fund opposition ads while publicly negotiating — they accepted the pre-existing condition rule in exchange for the individual mandate (guaranteed customers) and no public option (no competition). AMA — reversing 60 years of opposition — supports the bill in exchange for a 'doc fix' on Medicare payment rates. The ACA is not a government takeover. It is a government requirement that everyone participate in a private market, shaped by the industry interests that would have defeated it had they not been co-opted.",
        he: "23 במרץ 2010. אובמה חותם על חוק הטיפול הסביר. הארכיטקטורה של הצעת החוק היא צאצא של רעיון המנדט היחיד שקרן הריטג' העלתה ב-1989, שאומץ על ידי מיט רומני במסצ'וסטס ב-2006, שונה על ידי צוות אובמה ב-2009. עסקאות התעשייה נחתמו לפני כתיבת הצעת החוק: בתי חולים הסכימו לצמצומי תשלום מדיקר של 155 מיליארד דולר תמורת יותר מטופלים מבוטחים; PhRMA הסכימה ל-80 מיליארד דולר בהנחות תרופות תמורת שמירת האיסור של מדיקר על משא ומתן ממשלתי על מחיר תרופות; תעשיית הביטוח (AHIP) העבירה בשקט 86 מיליון דולר דרך לשכת המסחר ב-2009 למימון פרסומות התנגדות בזמן שניהלה משא ומתן בפומבי — היא קיבלה את כלל המצב הקיים תמורת מנדט יחיד (לקוחות מובטחים) ולא אפשרות ציבורית (ללא תחרות). ה-AMA — הופכת 60 שנות התנגדות — תומכת בהצעת החוק תמורת 'תיקון תיעוד' על תעריפי תשלום מדיקר. חוק הטיפול הסביר אינו השתלטות ממשלתית. זהו דרישה ממשלתית שכולם ישתתפו בשוק פרטי, שעוצב על ידי אינטרסי תעשייה שהיו מביסים אותו לו לא גויסו.",
      },
      widget_unlock: {
        widget_id: 'WIDGET_UNINSURED',
        type: 'LINE_CHART',
        title: { en: 'Share of Americans Without Insurance (%)', he: 'חלק האמריקאים ללא ביטוח (%)' },
        description: { en: 'Tracks the uninsured rate from 2008 through 2020, including COVID impact', he: 'עוקב אחר שיעור חסרי הביטוח מ-2008 עד 2020, כולל השפעת COVID' },
      },
      graph_progression_update: {
        target_chart_id: 'CHART_UNINSURED',
        new_data_points: [
          { year: 2010, us_value: 15.8, global_value: 0, note: 'ACA signed — exchanges and Medicaid expansion not yet active' },
          { year: 2014, us_value: 13.3, global_value: 0, note: 'ACA exchanges open; Medicaid expansion begins in 26 states' },
          { year: 2016, us_value: 8.8, global_value: 0, note: 'Peak ACA enrollment; individual mandate still enforceable' },
        ],
      },
      connected_patch_ids: ['P_ACA_PASSED'],
    },
    CE_MANDATE_ZEROED: {
      id: 'CE_MANDATE_ZEROED',
      title: { en: 'BULLETIN: Individual Mandate Penalty Zeroed Out', he: 'עדכון: קנס מנדט יחיד מתאפס' },
      year: 2017,
      narrative_context: {
        en: "December 2017. The Tax Cuts and Jobs Act reduces the individual mandate penalty to $0 — effectively gutting the enforcement mechanism that insurers demanded as the price of accepting pre-existing conditions. This is the only piece of ACA 'repeal' that passes — three full repeal attempts failed in 2017, including the famous John McCain 'thumbs down' vote. Without the mandate, healthy people are no longer required to participate in insurance pools. Adverse selection dynamics return. The actuarial logic of the ACA's private insurance design is undermined. In practice: marketplace enrollment drifted down through 2020 — the collapse economists feared never came — and then grew sharply after the American Rescue Plan's 2021 subsidy expansion. The system now relies on subsidies, not legal compulsion, to hold the risk pool together. The structural instability is real — it just hasn't triggered yet.",
        he: "דצמבר 2017. חוק קיצוצי מס ומשרות מפחית את קנס המנדט היחיד ל-0 דולר — ומחסל בפועל מנגנון האכיפה שהמבטחים דרשו כמחיר לקבלת מצבים קיימים. זהו החלק היחיד של 'ביטול' חוק הטיפול הסביר שעובר — שלוש ניסיונות ביטול מלא נכשלו ב-2017, כולל הצבעת 'אגודל למטה' המפורסמת של ג'ון מקיין. ללא המנדט, אנשים בריאים אינם נדרשים עוד להשתתף בקופות ביטוח. דינמיקות ברירה שלילית חוזרות. ההיגיון האקטוארי של עיצוב הביטוח הפרטי של חוק הטיפול הסביר נפגע. בפועל: ההרשמה לבורסות ירדה בהדרגה עד 2020 — הקריסה שהכלכלנים חששו ממנה מעולם לא הגיעה — ואז גדלה בחדות לאחר הרחבת הסבסוד של תוכנית ההצלה האמריקאית ב-2021. המערכת כעת מסתמכת על סבסוד, לא על כפייה משפטית, להחזקת קופת הסיכון יחד. חוסר היציבות המבני אמיתי — הוא פשוט לא הופעל עדיין.",
      },
      widget_unlock: {
        widget_id: 'WIDGET_MANDATE_ZERO',
        type: 'patch_card',
        title: { en: 'Individual Mandate Gutted — Adverse Selection Risk Returns', he: 'מנדט יחיד מרוקן — סיכון ברירה שלילית חוזר' },
        description: { en: 'The ACA loses its enforcement backbone — the structural stability of its risk pools now depends on subsidies rather than compulsion', he: 'חוק הטיפול הסביר מאבד את עמוד השדרה האכיפתי שלו — היציבות המבנית של קופות הסיכון שלו תלויה כיום בסבסוד ולא בכפייה' },
      },
      graph_progression_update: {
        target_chart_id: 'CHART_UNINSURED',
        new_data_points: [
          { year: 2017, us_value: 8.8, global_value: 0, note: 'Mandate penalty zeroed — adverse selection risk increases' },
          { year: 2019, us_value: 9.2, global_value: 0, note: 'Slight uninsured increase post-mandate zeroing' },
          { year: 2020, us_value: 8.6, global_value: 0, note: 'COVID: an estimated 5.4M lose employer coverage; Medicaid enrollment surges' },
        ],
      },
      connected_patch_ids: ['P_MANDATE_GUTTED'],
    },
  },

  dilemmas: {
    D_E5_PUBLIC_OPTION: {
      id: 'D_E5_PUBLIC_OPTION',
      year: 2009,
      topic: { en: 'Should the ACA Include a Public Option?', he: 'האם חוק הטיפול הסביר צריך לכלול אפשרות ציבורית?' },
      characters_involved: [],
      revealed_relationships: [
        { from: 'POL_OBAMA', to: 'LAW_ACA', type: 'enacted' },
        { from: 'ORG_PRIVATE_INSURERS', to: 'LAW_ACA', type: 'profited_from' },
      ],
      the_historical_dilemma: {
        en: "Year: 2009. The ACA is being drafted. Progressive Democrats — led by Senators Rockefeller, Sherrod Brown, and Bernie Sanders — push for a government-run insurance plan ('public option') to compete with private insurers on the exchanges. The insurance industry has already agreed to accept pre-existing conditions in exchange for an individual mandate. A public option would undermine their position by offering price competition they couldn't match. Conservative Democrats Ben Nelson (NE) and Joe Lieberman (CT) threaten to filibuster any bill with a public option. What happened?",
        he: 'שנה: 2009. חוק הטיפול הסביר מנוסח. הדמוקרטים המתקדמים — בהובלת הסנטורים רוקפלר, שרוד בראון וברני סנדרס — דוחפים לתוכנית ביטוח מנוהלת-ממשלה ("אפשרות ציבורית") להתחרות עם מבטחים פרטיים בבורסות. תעשיית הביטוח כבר הסכימה לקבל מצבים קיימים בתמורה למנדט יחיד. אפשרות ציבורית תפגע במצבם על ידי הצעת תחרות מחירים שלא תוכל להתאים. הדמוקרטים השמרנים בן נלסון (NE) וג\'ו ליברמן (CT) מאיימים בפיליבוסטר על כל הצעת חוק עם אפשרות ציבורית. מה קרה?',
      },
      options: {
        O_WITH_PUBLIC_OPTION: {
          title: { en: 'Include a Government-Run Public Option', he: 'כלול אפשרות ציבורית מנוהלת-ממשלה' },
          represented_interest: { en: "Progressive Democrats, AFL-CIO, Sen. Sanders", he: 'דמוקרטים מתקדמים, AFL-CIO, סן. סנדרס' },
        },
        O_NO_PUBLIC_OPTION: {
          title: { en: 'ACA Without Public Option — Private Exchanges Only', he: 'חוק הטיפול הסביר ללא אפשרות ציבורית — בורסות פרטיות בלבד' },
          represented_interest: { en: 'Insurance Industry, Nelson, Lieberman, Obama Administration', he: 'תעשיית הביטוח, נלסון, ליברמן, ממשל אובמה' },
        },
      },
      party_positions: {
        labor_consumer: {
          advocated_option_id: 'O_WITH_PUBLIC_OPTION',
          rationale: {
            en: "AFL-CIO and progressive unions backed the public option as a competitive alternative to employer-sponsored insurance. A government plan competing on the exchanges would drive down premiums through administrative efficiency — Medicare runs at 2–3% overhead versus roughly 12–14% for private insurers. For workers without union-negotiated coverage, the public option was a lifeline that didn't depend on which employer you happened to have.",
            he: "ה-AFL-CIO ואיגודים מתקדמים תמכו באפשרות הציבורית כחלופה תחרותית לביטוח המעסיק. תוכנית ממשלתית שמתחרה בבורסות הייתה מורידה פרמיות דרך יעילות ניהולית — מדיקר פועל עם 2–3% תקורה לעומת כ-12–14% במבטחים פרטיים. לעובדים ללא כיסוי שנשא-ומותן על ידי איגוד, האפשרות הציבורית הייתה חבל הצלה שלא תלוי בקביעת המעסיק.",
          },
        },
        medical_profession: {
          advocated_option_id: 'O_NO_PUBLIC_OPTION',
          rationale: {
            en: "The AMA and hospital associations feared a public option would set reimbursement rates at Medicare levels — approximately 80 cents on the dollar compared to commercial rates. Medicare already paid below cost for many procedures. A public option that expanded Medicare-level pricing to working-age patients would compress physician incomes without adding administrative efficiency gains to providers. Hospitals preferred private exchange patients who paid commercial rates.",
            he: "ה-AMA ואיגודי בתי החולים חששו שאפשרות ציבורית תקבע שיעורי החזר ברמות מדיקר — בערך 80 סנט לדולר בהשוואה לתעריפים מסחריים. מדיקר כבר שילם מתחת לעלות עבור הליכים רבים. אפשרות ציבורית שתרחיב תמחור ברמת מדיקר למטופלים בגיל עבודה הייתה מכווצת הכנסות רופאים מבלי להוסיף רווחי יעילות ניהולית לספקים. בתי החולים העדיפו מטופלי בורסה פרטיים ששילמו תעריפים מסחריים.",
          },
        },
        private_industry: {
          advocated_option_id: 'O_NO_PUBLIC_OPTION',
          rationale: {
            en: "AHIP (America's Health Insurance Plans) made the public option their red line. Insurers could accept the individual mandate — a captive market of legally required customers — but a public competitor with Medicare's administrative efficiency would attract healthy enrollees, destabilize private risk pools, and create a glide path toward single payer. The industry quietly routed $86 million through the Chamber of Commerce in 2009 to oppose the public option while publicly cooperating with ACA negotiations.",
            he: "AHIP (תוכניות ביטוח הבריאות של אמריקה) הפכו את האפשרות הציבורית לקו האדום שלהם. המבטחים יכלו לקבל את המנדט היחיד — שוק שבוי של לקוחות הנדרשים בחוק — אך מתחרה ציבורי עם יעילות ניהולית של מדיקר היה מושך נרשמים בריאים, מערער קופות סיכון פרטיות, ויוצר מסלול להחלקה לשלם-יחיד. התעשייה העבירה בשקט 86 מיליון דולר דרך לשכת המסחר ב-2009 להתנגדות לאפשרות הציבורית תוך שיתוף פעולה פומבי עם משא ומתן על החוק.",
          },
        },
        public_health: {
          advocated_option_id: 'O_WITH_PUBLIC_OPTION',
          rationale: {
            en: "Public health researchers demonstrated that a public option would reduce administrative waste — private insurers spent up to 15–20% of premiums on administration and profit before the ACA's medical-loss-ratio floor, versus 2–3% for Medicare — and serve rural markets private insurers avoided as unprofitable. Without a public option, exchanges would remain fragile in thin markets where no private insurer could offer actuarially sound coverage at affordable premiums. The public option was the mechanism that would have made universal coverage structurally stable.",
            he: "חוקרי בריאות הציבור הדגימו שאפשרות ציבורית תפחית בזבוז ניהולי — מבטחים פרטיים הוציאו עד 15-20% מהפרמיות על ניהול ורווח לפני רצפת יחס-ההוצאה-הרפואית של החוק, לעומת 2–3% במדיקר — ותשרת שווקים כפריים שמבטחים פרטיים הימנעו מהם כבלתי רווחיים. ללא אפשרות ציבורית, הבורסות היו נשארות שבריריות בשווקים דקים שבהם אף מבטח פרטי לא יכול להציע כיסוי אקטוארי סביר בפרמיות נגישות.",
          },
        },
      },
      party_deductions: {
        labor_consumer: {
          question: {
            en: "The ACA was built on a private-market template rather than a public one. Which earlier structural patch explains why labor unions — despite supporting the public option — lacked the political leverage to force its inclusion?",
            he: "חוק הטיפול הסביר נבנה על תבנית שוק פרטי ולא ציבורית. איזה טלאי מבני קודם מסביר מדוע לאיגודי העבודה — למרות שתמכו באפשרות הציבורית — חסרה הייתה ההשפעה הפוליטית לכפות את הכללתה?",
          },
          options: [
            {
              thesis_id: 'lc_po_a',
              text: {
                en: "P_ERISA_PREEMPTION fragmented labor's healthcare interests — unions in large employer plans were already insulated from the exchange market, reducing their incentive to fight for a public option that mainly helped non-union workers.",
                he: "P_ERISA_PREEMPTION פיצל את האינטרסים הבריאותיים של העבודה — איגודים בתוכניות מעסיקים גדולים כבר היו מבודדים משוק הבורסה, מה שהפחית את תמריצם להילחם על אפשרות ציבורית שעיקרה עזרה לעובדים לא-מאוגדים.",
              },
              is_correct_if_patch_present: 'P_ERISA_PREEMPTION',
            },
            {
              thesis_id: 'lc_po_b',
              text: {
                en: "Labor unions had formally withdrawn from ACA negotiations in 2008, leaving progressive advocates without institutional backing for the public option fight.",
                he: "איגודי עבודה נסוגו רשמית ממשא ומתן חוק הטיפול הסביר ב-2008, והשאירו את התומכים המתקדמים ללא גיבוי מוסדי למאבק על האפשרות הציבורית.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'lc_po_c',
              text: {
                en: "Union membership had collapsed so sharply after World War II that by 2009, organized labor represented fewer than 5% of private-sector workers and could not mount an effective lobbying campaign.",
                he: "חברות האיגוד קרסה כל כך חדות לאחר מלחמת העולם השנייה שעד 2009, העבודה המאורגנת ייצגה פחות מ-5% מעובדי המגזר הפרטי ולא יכלה לנהל קמפיין לובי אפקטיבי.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        medical_profession: {
          question: {
            en: "The AMA opposed the public option in 2009. Which prior structural patch had already locked in the physician payment logic that made a Medicare-rate public option so threatening to the medical profession?",
            he: "ה-AMA התנגדה לאפשרות הציבורית ב-2009. איזה טלאי מבני קודם כבר נעל את לוגיקת תשלום הרופאים שהפכה אפשרות ציבורית בשיעורי מדיקר למאיימת כל כך על המקצוע הרפואי?",
          },
          options: [
            {
              thesis_id: 'mp_po_a',
              text: {
                en: "P_FEE_FOR_SERVICE locked physician income to per-procedure commercial rates — a public option paying Medicare rates (80 cents on the dollar) would directly compress physician incomes through the same billing logic that made fee-for-service so lucrative.",
                he: "P_FEE_FOR_SERVICE נעל את הכנסת הרופאים לתעריפים מסחריים לפי פרוצדורה — אפשרות ציבורית המשלמת תעריפי מדיקר (80 סנט לדולר) הייתה מכווצת ישירות את הכנסות הרופאים דרך אותה לוגיקת חיוב שהפכה שכר-לשירות כל כך משתלם.",
              },
              is_correct_if_patch_present: 'P_FEE_FOR_SERVICE',
            },
            {
              thesis_id: 'mp_po_b',
              text: {
                en: "P_HMO_ACT had already demonstrated that government-designed managed care plans always paid physicians at below-market rates, giving doctors historical evidence that a public option would follow the same pattern.",
                he: "P_HMO_ACT כבר הדגים שתוכניות טיפול מנוהל בעיצוב ממשלתי תמיד שילמו לרופאים בתעריפים מתחת לשוק, ונתן לרופאים עדות היסטורית שאפשרות ציבורית תמשיך את אותו דפוס.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'mp_po_c',
              text: {
                en: "The AMA's opposition was driven primarily by ideology — physicians had opposed all government health programs since the 1930s regardless of payment rates, and the public option was simply the latest iteration of that principled stance.",
                he: "התנגדות ה-AMA הייתה מונעת בעיקר מאידיאולוגיה — רופאים התנגדו לכל תוכניות הבריאות הממשלתיות מאז שנות ה-30 ללא קשר לתעריפי תשלום, והאפשרות הציבורית הייתה פשוט החזרה האחרונה של אותה עמדה עקרונית.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        private_industry: {
          question: {
            en: "Private insurers treated the public option as an existential threat — not merely a competitor. Which prior structural patch explains why a public option with Medicare-level administrative efficiency was so threatening to their business model?",
            he: "מבטחים פרטיים ראו באפשרות הציבורית איום קיומי — לא רק מתחרה. איזה טלאי מבני קודם מסביר מדוע אפשרות ציבורית עם יעילות ניהולית ברמת מדיקר הייתה כל כך מאיימת על מודל העסקים שלהם?",
          },
          options: [
            {
              thesis_id: 'pi_po_a',
              text: {
                en: "P_CLINTONCARE_FAIL had demonstrated that the insurance industry could successfully block universal coverage proposals — but only when unified. A public option embedded in legislation that already passed would not be blockable by the same outside-pressure strategy.",
                he: "P_CLINTONCARE_FAIL הדגים שתעשיית הביטוח יכולה לחסום בהצלחה הצעות כיסוי אוניברסלי — אך רק כאשר מאוחדת. אפשרות ציבורית משובצת בחקיקה שכבר עברה לא תהיה ניתנת לחסימה באותה אסטרטגיית לחץ חיצוני.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'pi_po_b',
              text: {
                en: "P_ERISA_PREEMPTION had built private insurer dominance of employer-sponsored coverage into federal law — a public option threatening that market would undermine the regulatory moat ERISA had created around the most profitable insurance segment.",
                he: "P_ERISA_PREEMPTION בנה את הדומיננטיות של מבטחים פרטיים בכיסוי הממומן על ידי המעסיק לתוך החוק הפדרלי — אפשרות ציבורית שמאיימת על שוק זה הייתה פוגעת בחפיר הרגולטורי שארי'סא יצרה סביב מגזר הביטוח הרווחי ביותר.",
              },
              is_correct_if_patch_present: 'P_ERISA_PREEMPTION',
            },
            {
              thesis_id: 'pi_po_c',
              text: {
                en: "Private insurers feared the public option would eventually expand to cover all Americans, eliminating the private market entirely — but this concern was speculative and not grounded in any prior legislative pattern.",
                he: "מבטחים פרטיים חששו שהאפשרות הציבורית תתרחב בסופו של דבר לכסות את כל האמריקאים, ותבטל את השוק הפרטי לחלוטין — אך חשש זה היה ספקולטיבי ולא מבוסס על שום דפוס חקיקתי קודם.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        public_health: {
          question: {
            en: "Public health researchers argued the public option would solve coverage fragility in rural and thin markets. Which prior patch had created those thin markets in the first place — making the public option structurally necessary?",
            he: "חוקרי בריאות הציבור טענו שהאפשרות הציבורית תפתור את שבריריות הכיסוי בשווקים כפריים ודקים. איזה טלאי קודם יצר את אותם שווקים דקים מלכתחילה — והפך את האפשרות הציבורית לנחוצה מבחינה מבנית?",
          },
          options: [
            {
              thesis_id: 'ph_po_a',
              text: {
                en: "P_DUAL_SYSTEM gave states control of Medicaid eligibility — states that kept Medicaid narrow left large pools of near-poor residents uninsured, creating thin exchange markets where private insurers couldn't price premiums actuarially.",
                he: "P_DUAL_SYSTEM נתן למדינות שליטה על זכאות מדיקייד — מדינות שהשאירו את מדיקייד צר השאירו מאגרים גדולים של תושבים עניים-כמעט ללא ביטוח, מה שיצר שווקי בורסה דקים שבהם מבטחים פרטיים לא יכלו לתמחר פרמיות אקטוארית.",
              },
              is_correct_if_patch_present: 'P_DUAL_SYSTEM',
            },
            {
              thesis_id: 'ph_po_b',
              text: {
                en: "P_HMO_ACT had concentrated private insurance in urban markets by design — HMO legislation incentivized dense-population coverage and structurally excluded rural markets from the start.",
                he: "P_HMO_ACT ריכז ביטוח פרטי בשווקים עירוניים לפי עיצוב — חקיקת HMO עודדה כיסוי אוכלוסייה צפופה ומלכתחילה אילצה שווקים כפריים מחוץ לתמונה.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'ph_po_c',
              text: {
                en: "P_FEE_FOR_SERVICE pushed physicians toward specialty practice in urban hospitals, leaving rural areas with physician shortages that made any insurance product — public or private — difficult to sustain.",
                he: "P_FEE_FOR_SERVICE דחף רופאים לרפואה התמחותית בבתי חולים עירוניים, והשאיר אזורים כפריים עם מחסור ברופאים שהפך כל מוצר ביטוח — ציבורי או פרטי — לקשה לקיום.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
      },
      historical_truth_node: {
        historical_choice_id: 'O_NO_PUBLIC_OPTION',
        narrative_reveal: {
          en: "The public option was stripped from the Senate bill. The insurance industry quietly routed $86 million through the US Chamber of Commerce in 2009 to oppose the public option while publicly cooperating with ACA negotiations. The industry understood that a public option would be a glide path to single payer — Medicare's administrative efficiency (2–3% overhead vs. roughly 12–14% for private insurers) would make it a price competitive alternative that attracted healthy enrollees, destabilizing the private market. Without the public option, the ACA created a captive market: private insurers are required to accept everyone, but face no public competition. The individual mandate requiring everyone to buy their product was, from the industry's perspective, a more valuable outcome than the ACA's defeat.",
          he: "האפשרות הציבורית הוסרה מהצעת החוק של הסנאט. תעשיית הביטוח העבירה בשקט 86 מיליון דולר דרך לשכת המסחר האמריקאית ב-2009 להתנגד לאפשרות הציבורית בזמן שיתוף פעולה פומבי עם משא ומתן חוק הטיפול הסביר. התעשייה הבינה שאפשרות ציבורית תהיה מסלול החלקה לשלם-יחיד — יעילות הניהול של מדיקר (2-3% תקורה לעומת כ-12-14% אצל מבטחים פרטיים) יהפוך אותה לחלופה מתחרת מחיר שמושכת נרשמים בריאים, ומערערת את השוק הפרטי. ללא האפשרות הציבורית, חוק הטיפול הסביר יצר שוק שבוי: מבטחים פרטיים נדרשים לקבל את כולם, אבל אינם ניצבים בפני תחרות ציבורית. מנדט יחיד המחייב כולם לקנות את מוצרם היה, מנקודת מבט התעשייה, תוצאה בעלת ערך גבוה יותר מתבוסת חוק הטיפול הסביר.",
        },
        structural_debt_generated: {
          patch_id: 'P_ACA_PASSED',
          patch_name: { en: 'ACA Private Market Mandate (2010)', he: 'מנדט שוק פרטי חוק הטיפול הסביר (2010)' },
          penalty_points: 10,
          metrics_modifiers: {
            social_cohesion_or_labor_protection: +15,
            market_capitalization_private: +10,
            royal_treasury_or_federal_power: +8,
            institutional_debt_index: +10,
          },
        },
        world_comparison: {
          framing: {
            en: 'Nations that built universal coverage with public-private competition show very different cost trajectories:',
            he: 'מדינות שבנו כיסוי אוניברסלי עם תחרות ציבורית-פרטית מציגות מסלולי עלויות שונים מאוד:',
          },
          entries: [
            {
              country_name: { en: 'France', he: 'צרפת' },
              country_flag: '🇫🇷',
              years: '1945–present',
              structural_choice: {
                en: "France's Assurance Maladie provides universal baseline coverage as a public insurer; voluntary private complementary insurance covers gaps. The public insurer sets provider fee schedules that private supplementary plans must also accept.",
                he: "ה-Assurance Maladie הצרפתי מספק כיסוי בסיסי אוניברסלי כמבטח ציבורי; ביטוח פרטי משלים וולונטרי מכסה פערים. המבטח הציבורי קובע לוחות שכר ספקים שתוכניות ביטוח פרטיות משלימות חייבות גם לקבל.",
              },
              outcome_summary: {
                en: "France spends 11.2% of GDP on healthcare and achieves higher life expectancy (82.3 years) than the US (78.8 years, 2019) while covering 100% of residents. Administrative overhead: 6% vs. 34% in the US.",
                he: "צרפת מוציאה 11.2% מהתוצר הלאומי הגולמי על שירותי בריאות ומשיגה תוחלת חיים גבוהה יותר (82.3 שנים) מארה\"ב (78.8 שנים, 2019) תוך כיסוי 100% מהתושבים. תקורה מנהלית: 6% לעומת 34% בארה\"ב.",
              },
              key_metric: {
                label: { en: 'Life expectancy (years, 2019)', he: 'תוחלת חיים (שנים, 2019)' },
                us_value: '78.8',
                their_value: '82.3',
              },
            },
          ],
        },
      },
    },

    D_E5_MEDICAID_OPTIONAL: {
      id: 'D_E5_MEDICAID_OPTIONAL',
      year: 2012,
      topic: { en: 'Should Medicaid Expansion Be Mandatory or Optional?', he: 'האם הרחבת מדיקייד צריכה להיות חובה או אופציונלית?' },
      characters_involved: [],
      revealed_relationships: [
        { from: 'POL_OBAMA', to: 'LAW_ACA', type: 'enacted' },
      ],
      the_historical_dilemma: {
        en: "Year: 2012. The Supreme Court (NFIB v. Sebelius) must rule on the ACA's mandatory Medicaid expansion to 138% FPL. 26 states challenge it. Chief Justice Roberts must decide: can Congress use existing Medicaid funding as leverage to force states to expand? What did Roberts rule?",
        he: 'שנה: 2012. בית המשפט העליון (NFIB נ\' סבליוס) חייב לפסוק על הרחבת מדיקייד החובה של חוק הטיפול הסביר ל-138% FPL. 26 מדינות מאתגרות אותה. השופט הראשי רוברטס חייב להחליט: האם הקונגרס יכול להשתמש במימון מדיקייד הקיים כמינוף לכפות מדינות להרחיב? מה רוברטס פסק?',
      },
      options: {
        O_MANDATORY_EXPANSION: {
          title: { en: 'Medicaid Expansion Is Mandatory — As Congress Intended', he: 'הרחבת מדיקייד היא חובה — כפי שהקונגרס התכוון' },
          represented_interest: { en: 'Obama Administration, 24 states, ACA supporters', he: 'ממשל אובמה, 24 מדינות, תומכי חוק הטיפול הסביר' },
        },
        O_OPTIONAL_EXPANSION: {
          title: { en: 'Medicaid Expansion Is Optional — States May Refuse', he: 'הרחבת מדיקייד היא אופציונלית — מדינות רשאיות לסרב' },
          represented_interest: { en: '26 State Attorneys General, Republican Governors', he: "פרקליטי מדינה של 26 מדינות, מושלים רפובליקניים" },
        },
      },
      party_positions: {
        labor_consumer: {
          advocated_option_id: 'O_MANDATORY_EXPANSION',
          rationale: {
            en: "Workers in non-expansion states — disproportionately Black, Latino, and rural — fell directly into the coverage gap: earning too little for exchange subsidies, too much for existing Medicaid. Unions in Southern and Midwestern non-expansion states saw members and their families lose coverage. The geographic coverage gap was a class issue as much as a legal one — it mapped almost perfectly onto where union density was lowest and employer coverage most sparse.",
            he: "עובדים במדינות שלא הרחיבו — באופן לא פרופורציונלי שחורים, לטינים וכפריים — נפלו ישירות לפער הכיסוי: מרוויחים מדי מעט לסבסוד בורסה, יותר מדי למדיקייד הקיים. איגודים במדינות שלא הרחיבו בדרום ובמערב התיכון ראו חברים ומשפחותיהם מאבדים כיסוי. פער הכיסוי הגיאוגרפי היה בעיית מעמד לא פחות מבעיה משפטית — הוא מיפה כמעט בצורה מושלמת היכן שצפיפות האיגוד הייתה נמוכה ביותר וכיסוי המעסיק דל ביותר.",
          },
        },
        medical_profession: {
          advocated_option_id: 'O_MANDATORY_EXPANSION',
          rationale: {
            en: "Hospitals in non-expansion states faced the worst fiscal scenario: the ACA had cut Disproportionate Share Hospital (DSH) payments — federal funds compensating hospitals for uncompensated care — on the assumption that expansion would cover the formerly uninsured. When states refused expansion, hospitals absorbed the DSH cuts without getting the expansion patients. Rural hospitals in non-expansion states began closing within two years of the ruling. The AMA and hospital associations supported mandatory expansion as a financial survival issue.",
            he: "בתי חולים במדינות שלא הרחיבו עמדו בפני התרחיש הפיסקלי הגרוע ביותר: חוק הטיפול הסביר קיצץ בתשלומי בית חולים לחלק לא פרופורציונלי (DSH) — כספים פדרליים המפצים בתי חולים על טיפול ללא פיצוי — בהנחה שהרחבה תכסה את מי שלא היה מבוטח. כאשר מדינות סירבו להרחיב, בתי החולים ספגו את קיצוצי DSH מבלי לקבל את מטופלי ההרחבה. בתי חולים כפריים במדינות שלא הרחיבו החלו להיסגר תוך שנתיים מהפסיקה.",
          },
        },
        private_industry: {
          advocated_option_id: 'O_OPTIONAL_EXPANSION',
          rationale: {
            en: "Conservative business groups and state chambers of commerce in Republican-controlled states backed the legal challenge on federalism grounds. Practically, their members — small and medium businesses — preferred states with lower regulatory burdens and payroll costs. Keeping low-income workers off Medicaid maintained pressure on those workers to accept lower wages and employer-free arrangements. The 'constitutional' argument was ideologically sincere but converged with labor cost interests.",
            he: "קבוצות עסקיות שמרניות ולשכות מסחר ממלכתיות במדינות בשליטה רפובליקנית תמכו באתגר המשפטי על בסיס פדרליזם. בפועל, החברים שלהם — עסקים קטנים ובינוניים — העדיפו מדינות עם נטל רגולטורי ועלויות שכר נמוכות יותר. שמירת עובדים בהכנסה נמוכה מחוץ למדיקייד שמרה על לחץ על אותם עובדים לקבל שכר נמוך יותר וסידורים ללא מעסיק.",
          },
        },
        public_health: {
          advocated_option_id: 'O_MANDATORY_EXPANSION',
          rationale: {
            en: "Epidemiological modeling projected that mandatory expansion across all states would prevent an estimated 17,000 deaths per year compared to the optional scenario. Every state that delayed expansion showed measurable increases in uncompensated care costs, preventable hospitalizations, and mortality from treatable conditions. Public health researchers also identified the 'coverage gap' as a direct descendant of the Great Society's dual federalism — a 1965 architectural choice was about to create a 2012 coverage failure.",
            he: "מודלים אפידמיולוגיים חזו שהרחבה חובה בכל המדינות תמנע כ-17,000 מקרי מוות בשנה בהשוואה לתרחיש האופציונלי. כל מדינה שעיכבה הרחבה הראתה עלייה מדידה בעלויות טיפול ללא פיצוי, אשפוז שניתן היה למנוע, ותמותה ממצבים ניתנים לטיפול. חוקרי בריאות הציבור גם זיהו את 'פער הכיסוי' כצאצא ישיר של הפדרליזם הכפול של החברה הגדולה — בחירה ארכיטקטונית משנת 1965 עמדה ליצור כישלון כיסוי ב-2012.",
          },
        },
      },
      party_deductions: {
        labor_consumer: {
          question: {
            en: "Workers in non-expansion states ended up in the coverage gap — too poor for exchange subsidies, not poor enough for their state's Medicaid. Which prior structural patch had already locked in this specific failure mode?",
            he: "עובדים במדינות שלא הרחיבו הסתיימו בפער הכיסוי — עניים מדי לסבסוד בורסה, לא מספיק עניים למדיקייד של מדינתם. איזה טלאי מבני קודם כבר נעל את מצב הכישלון הספציפי הזה?",
          },
          options: [
            {
              thesis_id: 'lc_mo_a',
              text: {
                en: "P_ACA_PASSED tied exchange subsidies to 100% FPL as a floor — because it assumed Medicaid would cover everyone below that line. When states could opt out of Medicaid expansion, the floor became a trap door.",
                he: "P_ACA_PASSED קשר את סבסוד הבורסה ל-100% FPL כרצפה — כי הוא הניח שמדיקייד יכסה את כולם מתחת לקו זה. כאשר מדינות יכלו לבחור לצאת מהרחבת מדיקייד, הרצפה הפכה לדלת מלכודת.",
              },
              is_correct: true,
            },
            {
              thesis_id: 'lc_mo_b',
              text: {
                en: "P_ERISA_PREEMPTION had already created a two-tier coverage system where workers in employer plans were insulated from state Medicaid decisions — leaving only the self-employed and unemployed exposed to state-level eligibility choices.",
                he: "P_ERISA_PREEMPTION כבר יצר מערכת כיסוי דו-שכבתית שבה עובדים בתוכניות מעסיקים היו מבודדים מהחלטות מדיקייד ממלכתיות — והשאיר רק עצמאיים ומובטלים חשופים לבחירות זכאות ברמת המדינה.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'lc_mo_c',
              text: {
                en: "P_CLINTONCARE_FAIL had established that any federal health coverage mandate would face constitutional challenge — so the ACA designers knew from the start that Medicaid expansion would eventually be struck down.",
                he: "P_CLINTONCARE_FAIL קבע שכל מנדט כיסוי בריאות פדרלי יעמוד בפני אתגר חוקתי — כך שמעצבי חוק הטיפול הסביר ידעו מהתחלה שהרחבת מדיקייד תבוטל בסופו של דבר.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        medical_profession: {
          question: {
            en: "Hospitals in non-expansion states faced DSH payment cuts without the offsetting expansion enrollment. Which prior structural patch explains why hospitals were so financially exposed to this specific scenario?",
            he: "בתי חולים במדינות שלא הרחיבו עמדו בפני קיצוצי DSH ללא הרשמת ההרחבה המפצה. איזה טלאי מבני קודם מסביר מדוע בתי החולים היו כל כך חשופים פיננסית לתרחיש הספציפי הזה?",
          },
          options: [
            {
              thesis_id: 'mp_mo_a',
              text: {
                en: "P_FEE_FOR_SERVICE had structured hospital revenue around insured-patient volume — a payment model that made uncompensated care a direct balance-sheet loss rather than a shared social cost, maximizing exposure when the coverage gap expanded.",
                he: "P_FEE_FOR_SERVICE מבנה את הכנסות בית החולים סביב נפח מטופלים מבוטחים — מודל תשלום שהפך טיפול ללא פיצוי להפסד ישיר במאזן ולא לעלות חברתית משותפת, ומיקסם את החשיפה כאשר פער הכיסוי התרחב.",
              },
              is_correct_if_patch_present: 'P_FEE_FOR_SERVICE',
            },
            {
              thesis_id: 'mp_mo_b',
              text: {
                en: "P_DUAL_SYSTEM had forced hospitals to operate in states with narrow Medicaid — meaning rural hospitals had always carried high uncompensated care loads and were already financially marginal before the ACA's DSH cuts.",
                he: "P_DUAL_SYSTEM אלץ בתי חולים לפעול במדינות עם מדיקייד צר — כלומר בתי חולים כפריים תמיד נשאו עומסי טיפול גבוהים ללא פיצוי והיו כבר שוליים פיננסית לפני קיצוצי DSH של חוק הטיפול הסביר.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'mp_mo_c',
              text: {
                en: "P_HMO_ACT had concentrated managed care enrollment in urban areas, leaving rural hospitals without managed care contracts and therefore fully dependent on fee-for-service Medicare and Medicaid rates that the ACA then cut.",
                he: "P_HMO_ACT ריכז הרשמת טיפול מנוהל באזורים עירוניים, והשאיר בתי חולים כפריים ללא חוזי טיפול מנוהל ולכן תלויים לחלוטין בתעריפי מדיקר ומדיקייד לפי שכר-לשירות שחוק הטיפול הסביר אז קיצץ.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        private_industry: {
          question: {
            en: "Conservative business groups backed the legal challenge to mandatory Medicaid expansion on federalism grounds. Which earlier structural patch had established the legal precedent they were building on — that states could maintain independent eligibility standards?",
            he: "קבוצות עסקיות שמרניות תמכו באתגר המשפטי להרחבת מדיקייד חובה על בסיס פדרליזם. איזה טלאי מבני קודם קבע את התקדים המשפטי שעליו הם בנו — שמדינות יכולות לשמור על תקני זכאות עצמאיים?",
          },
          options: [
            {
              thesis_id: 'pi_mo_a',
              text: {
                en: "P_DUAL_SYSTEM — the 1965 decision to structure Medicaid as a federal-state partnership with state-set eligibility — was the constitutional load-bearing foundation that Roberts' ruling reinforced: Congress had always shared Medicaid control with states, so coercing them now exceeded its authority.",
                he: "P_DUAL_SYSTEM — החלטת 1965 לבנות מדיקייד כשותפות פדרלית-ממלכתית עם זכאות שנקבעת על ידי המדינה — הייתה יסוד הנשיאה החוקתי שפסיקת רוברטס חיזקה: הקונגרס תמיד חלק שליטת מדיקייד עם המדינות, אז לכפות אותן עכשיו חרגה מסמכותו.",
              },
              is_correct_if_patch_present: 'P_DUAL_SYSTEM',
            },
            {
              thesis_id: 'pi_mo_b',
              text: {
                en: "P_CLINTONCARE_FAIL had established that employer mandates exceeded federal commerce power — business groups applied the same constitutional logic to Medicaid expansion as another form of government overreach into state economic decisions.",
                he: "P_CLINTONCARE_FAIL קבע שמנדטי מעסיקים חרגו מסמכות המסחר הפדרלית — קבוצות עסקיות החילו את אותה הגיון חוקתי על הרחבת מדיקייד כצורה אחרת של חדירה ממשלתית להחלטות כלכליות ממלכתיות.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'pi_mo_c',
              text: {
                en: "P_ERISA_PREEMPTION had created a federal supremacy precedent in employer health benefits — business groups argued that the same federal supremacy logic that protected employer plans from state regulation should also protect states from federal Medicaid mandates.",
                he: "P_ERISA_PREEMPTION יצר תקדים עליונות פדרלית בהטבות בריאות של מעסיקים — קבוצות עסקיות טענו שאותה הגיון עליונות פדרלית שהגן על תוכניות מעסיקים מרגולציה ממלכתית צריך גם להגן על מדינות ממנדטי מדיקייד פדרליים.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        public_health: {
          question: {
            en: "Public health researchers identified the Medicaid coverage gap as a direct descendant of a prior era's structural decision. Which patch made it structurally predictable — before NFIB v. Sebelius was ever argued — that some states would choose to leave poor residents uncovered?",
            he: "חוקרי בריאות הציבור זיהו את פער כיסוי מדיקייד כצאצא ישיר של החלטה מבנית מעידן קודם. איזה טלאי הפך מבחינה מבנית לצפוי — לפני שNFIB נ' סבליוס הועלתה כלל — שמדינות מסוימות יבחרו להשאיר תושבים עניים ללא כיסוי?",
          },
          options: [
            {
              thesis_id: 'ph_mo_a',
              text: {
                en: "P_DUAL_SYSTEM embedded state discretion over Medicaid eligibility into the program's founding structure — 45 years of states setting their own income thresholds made it structurally predictable that states with political incentives to keep Medicaid narrow would exercise that option when expansion became voluntary.",
                he: "P_DUAL_SYSTEM שיבץ את שיקול דעת המדינה על זכאות מדיקייד לתוך המבנה המייסד של התוכנית — 45 שנים של מדינות שקובעות סף הכנסה משלהן הפכו מבחינה מבנית לצפוי שמדינות עם תמריצים פוליטיים לשמור את מדיקייד צר ינצלו את האפשרות הזו כאשר ההרחבה תהפוך לוולונטרית.",
              },
              is_correct_if_patch_present: 'P_DUAL_SYSTEM',
            },
            {
              thesis_id: 'ph_mo_b',
              text: {
                en: "P_ACA_PASSED had created the exchange subsidy floor at 100% FPL as a design error — the architects knew states might refuse expansion but included no fallback coverage mechanism for the gap population.",
                he: "P_ACA_PASSED יצר את רצפת סבסוד הבורסה ב-100% FPL כטעות עיצוב — האדריכלים ידעו שמדינות עשויות לסרב להרחבה אבל לא כללו מנגנון כיסוי חלופי לאוכלוסיית הפער.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'ph_mo_c',
              text: {
                en: "P_HMO_ACT had established that states could opt out of federally-encouraged managed care models — Southern states used that precedent to justify opting out of Medicaid expansion under the same voluntary participation logic.",
                he: "P_HMO_ACT קבע שמדינות יכולות לבחור לצאת ממודלי טיפול מנוהל שהמשתמש הפדרלי עודד — מדינות דרומיות השתמשו בתקדים זה להצדקת בחירה לצאת מהרחבת מדיקייד תחת אותה לוגיקת השתתפות וולונטרית.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
      },
      historical_truth_node: {
        historical_choice_id: 'O_OPTIONAL_EXPANSION',
        narrative_reveal: {
          en: "Roberts upheld the ACA but struck down mandatory Medicaid expansion as unconstitutionally coercive — Congress cannot withdraw existing Medicaid funding to force states to participate in new expansion. Roughly two dozen states initially refused to expand; 14 were still holding out years later. This created the 'Medicaid gap': approximately 2 million people with incomes between 0-100% FPL live in non-expansion states. They are too poor to qualify for ACA exchange subsidies (which start at 100% FPL) but their state's Medicaid eligibility is too narrow to cover them. This gap is the direct structural descendant of P_DUAL_SYSTEM — the 1965 decision to give states control of Medicaid eligibility. A 47-year-old architectural choice created a coverage gap in a 2010 law designed to close that gap.",
          he: "רוברטס קיים את חוק הטיפול הסביר אבל ביטל הרחבת מדיקייד חובה כמכריחה באופן בלתי חוקתי — הקונגרס לא יכול לסגת ממימון מדיקייד הקיים לכפות מדינות להשתתף בהרחבה חדשה. כעשרים מדינות בערך סירבו בתחילה להרחיב; 14 עדיין סירבו שנים לאחר מכן. זה יצר את 'פער מדיקייד': כ-2 מיליון אנשים עם הכנסות בין 0-100% FPL גרים במדינות שאינן מרחיבות. הם עניים מדי לזכות בסבסוד בורסת חוק הטיפול הסביר (שמתחיל ב-100% FPL) אבל זכאות מדיקייד של מדינתם צרה מדי לכסות אותם. פער זה הוא הצאצא המבני הישיר של P_DUAL_SYSTEM — החלטת 1965 לתת למדינות שליטה על זכאות מדיקייד. בחירה ארכיטקטונית בת 47 שנה יצרה פער כיסוי בחוק 2010 שנועד לסגור פער זה.",
        },
        structural_debt_generated: {
          patch_id: 'P_MEDICAID_GAP',
          patch_name: { en: 'Medicaid Coverage Gap — Optional Expansion (2012)', he: 'פער כיסוי מדיקייד — הרחבה אופציונלית (2012)' },
          penalty_points: 15,
          metrics_modifiers: {
            social_cohesion_or_labor_protection: -15,
            royal_treasury_or_federal_power: -8,
            institutional_debt_index: +15,
          },
        },
      },
    },

    D_E5_MANDATE: {
      id: 'D_E5_MANDATE',
      year: 2017,
      topic: { en: 'Should the Individual Mandate Have Real Teeth?', he: 'האם למנדט היחיד צריכות להיות שיניים אמיתיות?' },
      characters_involved: [],
      revealed_relationships: [
        { from: 'ORG_PRIVATE_INSURERS', to: 'LAW_ACA', type: 'supported' },
      ],
      the_historical_dilemma: {
        en: "Year: 2017. The Republican-controlled Congress has failed three times to repeal the ACA outright. The last viable option: zero out the individual mandate penalty in the Tax Cuts and Jobs Act. Without a penalty, healthy people can choose not to buy insurance. Actuarial theory predicts adverse selection — only sick people remain in pools, premiums spiral upward, death spiral. Or maybe subsidies will compensate. What happened?",
        he: 'שנה: 2017. הקונגרס בשליטה רפובליקנית נכשל שלוש פעמים לבטל את חוק הטיפול הסביר לחלוטין. האפשרות האחרונה הכדאית: ביטול קנס המנדט היחיד בחוק קיצוצי מס ומשרות. ללא קנס, אנשים בריאים יכולים לבחור שלא לקנות ביטוח. תיאוריה אקטוארית חוזה ברירה שלילית — רק אנשים חולים נשארים בקופות, הפרמיות מסתחררות כלפי מעלה, ספירה מוות. או אולי הסבסוד יפצה. מה קרה?',
      },
      options: {
        O_KEEP_MANDATE: {
          title: { en: 'Preserve the Individual Mandate Penalty', he: 'שמר את קנס המנדט היחיד' },
          represented_interest: { en: 'Insurance Industry, ACA Supporters', he: 'תעשיית הביטוח, תומכי חוק הטיפול הסביר' },
        },
        O_ZERO_MANDATE: {
          title: { en: 'Zero Out the Mandate Penalty (Tax Cuts and Jobs Act)', he: 'בטל את קנס המנדט (חוק קיצוצי מס ומשרות)' },
          represented_interest: { en: 'Republican Congressional Majority', he: 'רוב קונגרסיונאלי רפובליקני' },
        },
      },
      party_positions: {
        labor_consumer: {
          advocated_option_id: 'O_KEEP_MANDATE',
          rationale: {
            en: "Labor economists warned that zeroing the mandate would destabilize ACA exchanges and hit hardest the workers least protected by unions: the self-employed, gig workers, and part-timers buying coverage on their own. While large union shops with employer coverage were insulated, the AFL-CIO supported the mandate as the structural backbone that made coverage affordable for the growing share of workers outside employer plans — the segment unionization had failed to reach.",
            he: "כלכלני עבודה הזהירו שביטול המנדט יערער בורסות חוק הטיפול הסביר ויפגע קשה ביותר בעובדים הפחות מוגנים על ידי איגודים: עצמאיים, עובדי ג'יג ועובדים במשרה חלקית שקונים כיסוי בכוחות עצמם. בעוד שחנויות איגוד גדולות עם כיסוי מעסיק היו מבודדות, ה-AFL-CIO תמך במנדט כעמוד השדרה המבני שהפך כיסוי לנגיש לחלק הגדל של העובדים מחוץ לתוכניות מעסיקים.",
          },
        },
        medical_profession: {
          advocated_option_id: 'O_KEEP_MANDATE',
          rationale: {
            en: "The AMA supported preserving the mandate because without it, adverse selection would deteriorate the exchange risk pool — leaving a sicker, more expensive insured population that drives up premiums, drives out coverage, and ultimately sends more uninsured patients to emergency rooms and physician practices unable to pay. The mandate was the mechanism that converted the ACA's pre-existing condition protections into a sustainable insurance market rather than a death spiral.",
            he: "ה-AMA תמכה בשמירת המנדט כי בלעדיו, ברירה שלילית תידרדר את קופת הסיכון של הבורסה — ותשאיר אוכלוסייה מבוטחת חולה יותר ויקרה יותר שמעלה פרמיות, מסלקת כיסוי, ובסופו של דבר שולחת מטופלים לא-מבוטחים יותר לחדרי מיון ולפרקטיקות רופאים שאינם מסוגלים לשלם.",
          },
        },
        private_industry: {
          advocated_option_id: 'O_ZERO_MANDATE',
          rationale: {
            en: "Small insurers in thin exchange markets wanted exit — the mandate was compelling them to price in risk pools they couldn't profitably serve. Large Republican donors and the Koch network viewed the mandate as unconstitutional government coercion — the philosophical objection to being required to purchase a private product. The TCJA gave the GOP its only viable ACA repeal option after three full repeal bills failed. Zeroing the mandate was the achievable compromise: ACA stays on the books, but its enforcement backbone is removed.",
            he: "מבטחים קטנים בשווקי בורסה דקים רצו לצאת — המנדט כפה עליהם לתמחר בקופות סיכון שלא יכלו לשרת ברווחיות. תורמים רפובליקניים גדולים ורשת קוך ראו את המנדט ככפייה ממשלתית בלתי חוקתית — ההתנגדות הפילוסופית לכך שמחייבים לרכוש מוצר פרטי. חוק הורדת המסים נתן לרפובליקנים את אפשרות הביטול היחידה הכדאית לחוק הטיפול הסביר לאחר שלוש הצעות ביטול מלא נכשלו.",
          },
        },
        public_health: {
          advocated_option_id: 'O_KEEP_MANDATE',
          rationale: {
            en: "CBO projected that zeroing the mandate would result in 13 million more uninsured Americans by 2027 through adverse selection spiraling. Actuaries confirmed the mechanism: without a penalty for staying out, healthy people would rationally exit the risk pool, raising premiums for remaining enrollees, driving more healthy people out, and repeating until only the very sick remained. The AMA, APHA, American Cancer Society, and American Heart Association all submitted statements to Congress urging preservation of the mandate as a public health necessity.",
            he: "ה-CBO חזה שביטול המנדט יביא ל-13 מיליון אמריקאים לא-מבוטחים יותר עד 2027 דרך סיחרור ברירה שלילית. אקטוארים אישרו את המנגנון: ללא קנס על הישארות מחוץ, אנשים בריאים יצאו באופן רציונלי מקופת הסיכון, יעלו פרמיות עבור הנרשמים הנותרים, ידחפו עוד אנשים בריאים החוצה, ויחזרו על כך עד שרק החולים מאוד ישארו.",
          },
        },
      },
      party_deductions: {
        labor_consumer: {
          question: {
            en: "Labor unions supported keeping the mandate, but their members in large employer plans were already insulated from the exchange market. Which prior patch explains why gig workers and the self-employed — the workers most exposed to mandate zeroing — fell outside union protection in the first place?",
            he: "איגודי עבודה תמכו בשמירת המנדט, אך חבריהם בתוכניות מעסיקים גדולות כבר היו מבודדים משוק הבורסה. איזה טלאי קודם מסביר מדוע עובדי ג'יג ועצמאיים — העובדים החשופים ביותר לביטול המנדט — נפלו מחוץ להגנת האיגוד מלכתחילה?",
          },
          options: [
            {
              thesis_id: 'lc_mn_a',
              text: {
                en: "P_ERISA_PREEMPTION had locked employer-based coverage into a federal framework that favored large, stable employment relationships — gig and self-employed workers, excluded from ERISA's protections, were structurally unorganizable and thus unprotected by union bargaining.",
                he: "P_ERISA_PREEMPTION נעל כיסוי מבוסס-מעסיק למסגרת פדרלית שהעדיפה יחסי העסקה גדולים ויציבים — עובדי ג'יג ועצמאיים, שהוצאו מהגנות ERISA, לא היו ניתנים מבחינה מבנית לאירגון ולכן לא היו מוגנים על ידי מיקוח איגודי.",
              },
              is_correct_if_patch_present: 'P_ERISA_PREEMPTION',
            },
            {
              thesis_id: 'lc_mn_b',
              text: {
                en: "P_MEDICAID_GAP had already demonstrated that the coverage system failed non-standard workers — gig workers who fell into the coverage gap showed that the structural fragility predated the mandate fight.",
                he: "P_MEDICAID_GAP כבר הדגים שמערכת הכיסוי כשלה לעובדים לא-סטנדרטיים — עובדי ג'יג שנפלו לפער הכיסוי הראו שהשבריריות המבנית קדמה למאבק על המנדט.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'lc_mn_c',
              text: {
                en: "P_ACA_PASSED had included a provision requiring gig platforms to classify workers as independent contractors, explicitly excluding them from employer-sponsored coverage and leaving them dependent on exchange markets.",
                he: "P_ACA_PASSED כלל הוראה המחייבת פלטפורמות ג'יג לסווג עובדים כקבלנים עצמאיים, ובאופן מפורש הוציאה אותם מכיסוי ממומן על ידי מעסיק והשאירה אותם תלויים בשווקי הבורסה.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        medical_profession: {
          question: {
            en: "The AMA warned that zeroing the mandate would cause adverse selection and premium spiraling. Which earlier structural patch had already made ACA exchange markets uniquely vulnerable to adverse selection compared to employer-plan markets?",
            he: "ה-AMA הזהירה שביטול המנדט יגרום לברירה שלילית ולסיחרור פרמיות. איזה טלאי מבני קודם כבר הפך את שווקי הבורסה של חוק הטיפול הסביר לפגיעים באופן ייחודי לברירה שלילית בהשוואה לשווקי תוכניות מעסיקים?",
          },
          options: [
            {
              thesis_id: 'mp_mn_a',
              text: {
                en: "P_ERISA_PREEMPTION had kept healthy workers in stable employer pools — the exchange market inherited only those left outside employer coverage, a systematically sicker and less stable pool that required the mandate to remain actuarially viable.",
                he: "P_ERISA_PREEMPTION שמר על עובדים בריאים בקופות מעסיק יציבות — שוק הבורסה ירש רק את אלה שנשארו מחוץ לכיסוי המעסיק, קופה חולה ופחות יציבה באופן שיטתי שדרשה את המנדט להישאר בת-קיימא אקטוארית.",
              },
              is_correct_if_patch_present: 'P_ERISA_PREEMPTION',
            },
            {
              thesis_id: 'mp_mn_b',
              text: {
                en: "P_ACA_PASSED had required insurers to accept all pre-existing conditions without actuarial pricing — this rule, without an offsetting mandate, was inherently unstable and the AMA knew from the signing date that the mandate was the linchpin.",
                he: "P_ACA_PASSED חייב מבטחים לקבל את כל המצבים הקיימים ללא תמחור אקטוארי — כלל זה, ללא מנדט מאזן, היה מעצם טבעו לא יציב וה-AMA ידעה מיום החתימה שהמנדט הוא נקודת הציר.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'mp_mn_c',
              text: {
                en: "P_MEDICAID_GAP had already removed the lowest-income enrollees from ACA exchanges in non-expansion states — leaving a demographic profile on exchanges that was already sicker and costlier than the ACA designers had assumed.",
                he: "P_MEDICAID_GAP כבר הסיר את הנרשמים בהכנסה הנמוכה ביותר מבורסות חוק הטיפול הסביר במדינות שלא הרחיבו — ומשאיר פרופיל דמוגרפי בבורסות שהיה כבר חולה ויקר יותר ממה שמעצבי חוק הטיפול הסביר הניחו.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        private_industry: {
          question: {
            en: "Private insurers had actually lobbied FOR the individual mandate in 2009 — they needed it to make pre-existing condition acceptance actuarially viable. By 2017, some smaller insurers WANTED the mandate zeroed. Which patch explains what changed their position?",
            he: "מבטחים פרטיים למעשה עשו לובי בעד המנדט היחיד ב-2009 — הם היו צריכים אותו כדי שקבלת מצב קיים תהיה בת-קיימא אקטוארית. עד 2017, כמה מבטחים קטנים יותר רצו שהמנדט יתאפס. איזה טלאי מסביר מה שינה את עמדתם?",
          },
          options: [
            {
              thesis_id: 'pi_mn_a',
              text: {
                en: "P_MEDICAID_GAP had made thin-market exchanges unviable for small insurers — the coverage gap removed the lowest-risk enrollees (working poor who are healthier on average) from exchange pools, making those pools too costly to serve profitably with or without the mandate.",
                he: "P_MEDICAID_GAP הפך בורסות בשוק דק לבלתי קיימות עבור מבטחים קטנים — פער הכיסוי הסיר את הנרשמים בסיכון הנמוך ביותר (עניים עובדים שבריאים יותר בממוצע) מקופות הבורסה, והפך אותן ליקרות מדי לשירות ברווחיות עם או בלי המנדט.",
              },
              is_correct: true,
            },
            {
              thesis_id: 'pi_mn_b',
              text: {
                en: "P_ACA_PASSED had set minimum loss ratio requirements that prevented insurers from adjusting premiums fast enough to respond to adverse selection — so small insurers preferred exit over continued losses, even though the mandate had originally made entry viable.",
                he: "P_ACA_PASSED קבע דרישות יחס הפסד מינימלי שמנעו ממבטחים להתאים פרמיות מהר מספיק להגיב לברירה שלילית — כך שמבטחים קטנים העדיפו יציאה על פני הפסדים מתמשכים, למרות שהמנדט מלכתחילה הפך כניסה לכדאית.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'pi_mn_c',
              text: {
                en: "P_HMO_ACT precedent showed that government-administered insurance markets always eventually collapsed without private market pricing flexibility — small insurers cited this historical pattern to justify their 2017 position change.",
                he: "תקדים P_HMO_ACT הראה שמוני ביטוח המנוהלים על ידי הממשלה תמיד קורסים בסופו של דבר ללא גמישות תמחור בשוק הפרטי — מבטחים קטנים ציינו את הדפוס ההיסטורי הזה להצדקת שינוי עמדתם ב-2017.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        public_health: {
          question: {
            en: "Public health organizations projected a 13-million increase in uninsured if the mandate was zeroed. Which prior patch had already made ACA exchanges structurally fragile enough that removing the mandate enforcement was projected to have such a large cascading effect?",
            he: "ארגוני בריאות ציבור חזו עלייה של 13 מיליון לא-מבוטחים אם המנדט יתאפס. איזה טלאי קודם כבר הפך את בורסות חוק הטיפול הסביר לשבריריות מבנית מספיק שהסרת אכיפת המנדט חוזתה שתגרום להשפעת אדווה כל כך גדולה?",
          },
          options: [
            {
              thesis_id: 'ph_mn_a',
              text: {
                en: "P_MEDICAID_GAP had already removed the lowest-income, often-younger and healthier enrollees from exchange risk pools in non-expansion states — the exchange risk pool was already partially depleted, so removing the mandate's healthy-enrollee compulsion threatened to cascade a pool that was already thinner than intended. This depletion was already visible in 2017 enrollment data — three years before COVID-19 would separately stress-test the same fragile pools. The pandemic didn't create this vulnerability; it only later confirmed a weakness the Medicaid gap had already built in.",
                he: "P_MEDICAID_GAP כבר הסיר את הנרשמים בהכנסה הנמוכה ביותר, לעתים קרובות צעירים ובריאים יותר, מקופות סיכון הבורסה במדינות שלא הרחיבו — קופת הסיכון של הבורסה כבר הייתה מדוללת חלקית, כך שהסרת כפיית הנרשמים הבריאים של המנדט איימה להסחף קופה שכבר הייתה דקה יותר ממה שנועד. דלדול זה כבר היה נראה בנתוני ההרשמה של 2017 — שלוש שנים לפני שקוביד-19 יבחן בנפרד את עמידותן של אותן קופות שבריריות. המגפה לא יצרה את הפגיעות הזו; היא רק אישרה מאוחר יותר חולשה שפער המדיקייד כבר בנה מראש.",
              },
              is_correct: true,
            },
            {
              thesis_id: 'ph_mn_b',
              text: {
                en: "P_ACA_PASSED had set premium subsidy caps at 400% FPL — meaning middle-income enrollees above that threshold faced full unsubsidized premiums and would be the first to exit if prices rose, triggering the adverse selection cascade that public health organizations projected.",
                he: "P_ACA_PASSED קבע תקרות סבסוד פרמיה ב-400% FPL — כלומר נרשמים בהכנסה בינונית מעל הסף הזה עמדו בפני פרמיות מלאות ללא סבסוד והיו הראשונים לצאת אם מחירים יעלו, ומפעיל את מפל הברירה השלילית שארגוני בריאות הציבור חזו.",
              },
              is_correct: false,
            },
            {
              // TRAP (exemplar, Phase B): sounds plausible because COVID-19 really did
              // stress-test thin exchange risk pools — but that stress test (P_COVID_EXPOSED,
              // 2020) happens three years AFTER this 2017 mandate-zeroing dilemma, and no
              // dilemma in this era ever generates P_COVID_EXPOSED as structural debt — it
              // never enters activePatchIds. A public-health researcher in 2017 could not
              // have cited a pandemic that hadn't happened; rejecting this option requires
              // tracking that the patch simply isn't on the board yet (and never will be).
              thesis_id: 'ph_mn_c',
              text: {
                en: "P_COVID_EXPOSED had already demonstrated that thin, subsidy-dependent insurance markets collapse under systemic shock — public health researchers cited the pandemic's stress-test of exchange risk pools as the empirical basis for their 13-million-uninsured projection.",
                he: "P_COVID_EXPOSED כבר הדגים ששווקי ביטוח דקים ותלויי-סבסוד קורסים תחת זעזוע מערכתי — חוקרי בריאות הציבור ציטטו את מבחן הלחץ של המגפה על קופות סיכון הבורסה כבסיס האמפירי לתחזית 13 מיליון הלא-מבוטחים שלהם.",
              },
              trap_patch_id: 'P_COVID_EXPOSED',
            },
          ],
          points_value: 20,
        },
      },
      historical_truth_node: {
        historical_choice_id: 'O_ZERO_MANDATE',
        narrative_reveal: {
          en: "The Tax Cuts and Jobs Act (December 2017) reduced the individual mandate penalty to $0, effective 2019. Economists expected adverse selection and premium spiraling. What actually happened: marketplace enrollment drifted down through 2020, then grew sharply after Congress expanded premium subsidies through the American Rescue Plan in 2021 — four years after the mandate was zeroed. But the theoretical adverse selection risk didn't disappear — it was masked by spending. The deeper structural lesson: the ACA's private market design is inherently fragile. Its stability depends on a specific legislative configuration (mandate + subsidies + regulations all in place). Each piece can be independently removed. The mandate was the enforcement backbone the insurance industry demanded in exchange for accepting pre-existing conditions. Without it, the exchange between the industry and the government becomes asymmetric: insurers must accept everyone, but cannot guarantee a stable risk pool.",
          he: "חוק קיצוצי מס ומשרות (דצמבר 2017) הפחית את קנס המנדט היחיד ל-0 דולר, בתוקף מ-2019. כלכלנים ציפו לברירה שלילית ולסיחרור פרמיות. מה שקרה בפועל: ההרשמה לבורסות ירדה בהדרגה עד 2020, ואז גדלה בחדות לאחר שהקונגרס הרחיב את סבסוד הפרמיות דרך תוכנית ההצלה האמריקאית ב-2021 — ארבע שנים לאחר שהמנדט אופס. אבל סיכון הברירה השלילית התיאורטי לא נעלם — הוא הוסתר על ידי הוצאות. השיעור המבני העמוק יותר: עיצוב השוק הפרטי של חוק הטיפול הסביר הוא מעצם טבעו שביר. יציבותו תלויה בתצורה חקיקתית ספציפית (מנדט + סבסוד + תקנות כולם במקום). כל חלק יכול להיות מוסר באופן עצמאי. המנדט היה עמוד השדרה האכיפתי שתעשיית הביטוח דרשה תמורת קבלת מצבים קיימים. בלעדיו, ההחלפה בין התעשייה לממשלה הופכת לאסימטרית: מבטחים חייבים לקבל את כולם, אבל לא יכולים להבטיח קופת סיכון יציבה.",
        },
        structural_debt_generated: {
          patch_id: 'P_MANDATE_GUTTED',
          patch_name: { en: 'Individual Mandate Zeroed — ACA Structural Fragility (2017)', he: 'מנדט יחיד מתאפס — שבריריות מבנית של חוק הטיפול הסביר (2017)' },
          penalty_points: 12,
          metrics_modifiers: {
            social_cohesion_or_labor_protection: -10,
            market_capitalization_private: +8,
            institutional_debt_index: +12,
          },
        },
      },
    },
  },
}
