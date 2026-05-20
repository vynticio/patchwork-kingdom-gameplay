import type { Era } from '../../types'

export const E_ACA_ERA: Era = {
  id: 'E_ACA_ERA',
  name: { en: 'The ACA Era', he: 'עידן חוק הטיפול הסביר' },
  years: '2009 – 2020',
  theme_description: {
    en: "Obama passes the Affordable Care Act using the only available template: a 1989 Republican Heritage Foundation framework. Republicans call it socialism and partially repeal it in 2017. COVID-19 stress-tests every structural weakness simultaneously: 27 million uninsured people face a pandemic, 5.4 million workers lose employer coverage in two months as unemployment spikes.",
    he: "אובמה מעביר את חוק הטיפול הסביר באמצעות התבנית היחידה הזמינה: מסגרת קרן הריטג' הרפובליקנית משנת 1989. הרפובליקנים מכנים זאת סוציאליזם ומבטלים אותו חלקית ב-2017. COVID-19 בוחן את כל חולשה מבנית בו-זמנית: 27 מיליון לא-מבוטחים עומדים בפני מגפה, 5.4 מיליון עובדים מאבדים כיסוי מעסיק בשני חודשים כאשר האבטלה מזנקת.",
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
              title: { en: 'Virginia Expands Medicaid via Ballot Initiative (2018)', he: 'וירג\'יניה מרחיבה מדיקייד דרך יוזמת מצביעים (2018)' },
              impact_description: {
                en: "Virginia, a former non-expansion state, expands Medicaid in 2018 after the Democratic takeover of the state legislature. 400,000 Virginians gain coverage. The pattern — holdout states eventually expanding after political pressure or ballot initiatives — illustrates that SCOTUS's 'optional expansion' ruling created a long-term structural delay, not a permanent block.",
                he: "וירג'יניה, מדינה שבעבר לא הרחיבה, מרחיבה את מדיקייד ב-2018 לאחר השתלטות הדמוקרטים על בית המחוקקים הממלכתי. 400,000 וירג'יניאנים זוכים בכיסוי. הדפוס — מדינות שמתנגדות ובסופו של דבר מרחיבות לאחר לחץ פוליטי או יוזמות מצביעים — ממחיש שפסיקת בית המשפט העליון בדבר 'הרחבה אופציונלית' יצרה עיכוב מבני ארוך-טווח, לא חסימה קבועה.",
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
            en: "Obama signs the ACA — no Republican votes. The bill requires everyone to buy insurance (individual mandate), creates state exchanges, expands Medicaid, requires employers to cover workers, and prohibits denial for pre-existing conditions. The Heritage Foundation proposed essentially the same structure in 1989.",
            he: "אובמה חותם על חוק הטיפול הסביר — ללא קולות רפובליקניים. הצעת החוק מחייבת כולם לקנות ביטוח (מנדט יחיד), יוצרת בורסות ממלכתיות, מרחיבה מדיקייד, מחייבת מעסיקים לכסות עובדים, ואוסרת על דחייה בגין מצבים קיימים. קרן הריטג' הציעה בעצם את אותה מבנה ב-1989.",
          },
        },
        {
          marker_id: 'M_SCOTUS_ACA',
          location_name: { en: 'Washington D.C.', he: 'וושינגטון ד.ס.' },
          marker_type: 'institution',
          title: { en: 'NFIB v. Sebelius — Medicaid Expansion Made Optional (June 28, 2012)', he: 'NFIB נ\' סבליוס — הרחבת מדיקייד הופכת לאופציונלית (28 ביוני 2012)' },
          description: {
            en: "Chief Justice Roberts upholds the ACA (5-4), but strikes down mandatory Medicaid expansion — states can choose. 14 states immediately refuse, creating the Medicaid gap. Roberts' ruling reactivates P_DUAL_SYSTEM: state control of Medicaid eligibility, locked in at Great Society, prevents the ACA from achieving its universal coverage design.",
            he: "השופט הראשי רוברטס מקיים את חוק הטיפול הסביר (5-4), אבל מוחק הרחבת מדיקייד חובה — מדינות יכולות לבחור. 14 מדינות מסרבות מיד, ויוצרות את פער מדיקייד. פסיקת רוברטס מפעילה מחדש את P_DUAL_SYSTEM: שליטת המדינה בזכאות מדיקייד, שננעלה בחברה הגדולה, מונעת מחוק הטיפול הסביר להשיג את עיצוב הכיסוי האוניברסלי שלו.",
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
        en: "March 23, 2010. Obama signs the Affordable Care Act. The bill's architecture is a direct descendant of a 1989 Heritage Foundation proposal, adopted by Mitt Romney in Massachusetts in 2006, modified by Obama's team in 2009. The industry deals were cut before the bill was written: hospitals agreed to $155B in Medicare payment reductions in exchange for more insured patients; PhRMA agreed to $80B in drug discounts in exchange for preserving Medicare's ban on government drug price negotiation; the insurance industry (AHIP) secretly funded $100M+ in opposition ads while publicly negotiating — they accepted the pre-existing condition rule in exchange for the individual mandate (guaranteed customers) and no public option (no competition). AMA — reversing 60 years of opposition — supports the bill in exchange for a 'doc fix' on Medicare payment rates. The ACA is not a government takeover. It is a government requirement that everyone participate in a private market, shaped by the industry interests that would have defeated it had they not been co-opted.",
        he: "23 במרץ 2010. אובמה חותם על חוק הטיפול הסביר. הארכיטקטורה של הצעת החוק היא צאצא ישיר של הצעת קרן הריטג' משנת 1989, שאומצה על ידי מיט רומני במסצ'וסטס ב-2006, שונתה על ידי צוות אובמה ב-2009. עסקאות התעשייה נחתמו לפני כתיבת הצעת החוק: בתי חולים הסכימו לצמצומי תשלום מדיקר של 155 מיליארד דולר תמורת יותר מטופלים מבוטחים; PhRMA הסכימה ל-80 מיליארד דולר בהנחות תרופות תמורת שמירת האיסור של מדיקר על משא ומתן ממשלתי על מחיר תרופות; תעשיית הביטוח (AHIP) מימנה בסתר 100 מיליון דולר+ בפרסומות התנגדות בזמן שניהלה משא ומתן בפומבי — היא קיבלה את כלל המצב הקיים תמורת מנדט יחיד (לקוחות מובטחים) ולא אפשרות ציבורית (ללא תחרות). ה-AMA — הופכת 60 שנות התנגדות — תומכת בהצעת החוק תמורת 'תיקון תיעוד' על תעריפי תשלום מדיקר. חוק הטיפול הסביר אינו השתלטות ממשלתית. זהו דרישה ממשלתית שכולם ישתתפו בשוק פרטי, שעוצב על ידי אינטרסי תעשייה שהיו מביסים אותו לו לא גויסו.",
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
    },
    CE_MANDATE_ZEROED: {
      id: 'CE_MANDATE_ZEROED',
      title: { en: 'BULLETIN: Individual Mandate Penalty Zeroed Out', he: 'עדכון: קנס מנדט יחיד מתאפס' },
      year: 2017,
      narrative_context: {
        en: "December 2017. The Tax Cuts and Jobs Act reduces the individual mandate penalty to $0 — effectively gutting the enforcement mechanism that insurers demanded as the price of accepting pre-existing conditions. This is the only piece of ACA 'repeal' that passes — three full repeal attempts failed in 2017, including the famous John McCain 'thumbs down' vote. Without the mandate, healthy people are no longer required to participate in insurance pools. Adverse selection dynamics return. The actuarial logic of the ACA's private insurance design is undermined. In practice: ACA enrollment actually grew after zeroing the mandate, partly because Congress simultaneously increased subsidies. But the structural logic had changed: the system now relies on subsidies to hold the risk pool together rather than legal compulsion. The structural instability is real — it just hasn't triggered yet.",
        he: "דצמבר 2017. חוק קיצוצי מס ומשרות מפחית את קנס המנדט היחיד ל-0 דולר — ומחסל בפועל מנגנון האכיפה שהמבטחים דרשו כמחיר לקבלת מצבים קיימים. זהו החלק היחיד של 'ביטול' חוק הטיפול הסביר שעובר — שלוש ניסיונות ביטול מלא נכשלו ב-2017, כולל הצבעת 'אגודל למטה' המפורסמת של ג'ון מקיין. ללא המנדט, אנשים בריאים אינם נדרשים עוד להשתתף בקופות ביטוח. דינמיקות ברירה שלילית חוזרות. ההיגיון האקטוארי של עיצוב הביטוח הפרטי של חוק הטיפול הסביר נפגע. בפועל: הרשמה לחוק הטיפול הסביר בפועל גדלה לאחר ביטול המנדט, חלקית מכיוון שהקונגרס הגדיל בו-זמנית את הסבסוד. אבל ההיגיון המבני השתנה: המערכת כעת מסתמכת על סבסוד להחזקת קופת הסיכון יחד במקום כפייה משפטית. חוסר היציבות המבני אמיתי — הוא פשוט לא הופעל עדיין.",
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
          { year: 2020, us_value: 8.6, global_value: 0, note: 'COVID: 5.4M lose employer coverage; Medicaid enrollment surges' },
        ],
      },
    },
  },

  dilemmas: {
    D_E5_PUBLIC_OPTION: {
      id: 'D_E5_PUBLIC_OPTION',
      year: 2009,
      topic: { en: 'Should the ACA Include a Public Option?', he: 'האם חוק הטיפול הסביר צריך לכלול אפשרות ציבורית?' },
      characters_involved: ['C_PATENT_DOC', 'C_LABOR_LEADER'],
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
      historical_truth_node: {
        historical_choice_id: 'O_NO_PUBLIC_OPTION',
        narrative_reveal: {
          en: "The public option was stripped from the Senate bill. The insurance industry secretly funneled $100M+ through the US Chamber of Commerce to oppose the public option while publicly cooperating with ACA negotiations. The industry understood that a public option would be a glide path to single payer — Medicare's administrative efficiency (3% overhead vs. 14% private insurer overhead) would make it a price competitive alternative that attracted healthy enrollees, destabilizing the private market. Without the public option, the ACA created a captive market: private insurers are required to accept everyone, but face no public competition. The individual mandate requiring everyone to buy their product was, from the industry's perspective, a more valuable outcome than the ACA's defeat.",
          he: "האפשרות הציבורית הוסרה מהצעת החוק של הסנאט. תעשיית הביטוח הזרימה בסתר 100 מיליון דולר+ דרך לשכת המסחר האמריקאית להתנגד לאפשרות הציבורית בזמן שיתוף פעולה פומבי עם משא ומתן חוק הטיפול הסביר. התעשייה הבינה שאפשרות ציבורית תהיה מסלול החלקה לשלם-יחיד — יעילות הניהול של מדיקר (3% תקורה לעומת 14% תקורת מבטח פרטי) יהפוך אותה לחלופה מתחרת מחיר שמושכת נרשמים בריאים, ומערערת את השוק הפרטי. ללא האפשרות הציבורית, חוק הטיפול הסביר יצר שוק שבוי: מבטחים פרטיים נדרשים לקבל את כולם, אבל אינם ניצבים בפני תחרות ציבורית. מנדט יחיד המחייב כולם לקנות את מוצרם היה, מנקודת מבט התעשייה, תוצאה בעלת ערך גבוה יותר מתבוסת חוק הטיפול הסביר.",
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
      characters_involved: ['C_RAILROAD_CORP', 'C_LABOR_LEADER'],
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
      historical_truth_node: {
        historical_choice_id: 'O_OPTIONAL_EXPANSION',
        narrative_reveal: {
          en: "Roberts upheld the ACA but struck down mandatory Medicaid expansion as unconstitutionally coercive — Congress cannot withdraw existing Medicaid funding to force states to participate in new expansion. 14 states immediately refused to expand. This created the 'Medicaid gap': approximately 2 million people with incomes between 0-100% FPL live in non-expansion states. They are too poor to qualify for ACA exchange subsidies (which start at 100% FPL) but their state's Medicaid eligibility is too narrow to cover them. This gap is the direct structural descendant of P_DUAL_SYSTEM — the 1965 decision to give states control of Medicaid eligibility. A 58-year-old architectural choice created a coverage gap in a 2010 law designed to close that gap.",
          he: "רוברטס קיים את חוק הטיפול הסביר אבל ביטל הרחבת מדיקייד חובה כמכריחה באופן בלתי חוקתי — הקונגרס לא יכול לסגת ממימון מדיקייד הקיים לכפות מדינות להשתתף בהרחבה חדשה. 14 מדינות סירבו מיד להרחיב. זה יצר את 'פער מדיקייד': כ-2 מיליון אנשים עם הכנסות בין 0-100% FPL גרים במדינות שאינן מרחיבות. הם עניים מדי לזכות בסבסוד בורסת חוק הטיפול הסביר (שמתחיל ב-100% FPL) אבל זכאות מדיקייד של מדינתם צרה מדי לכסות אותם. פער זה הוא הצאצא המבני הישיר של P_DUAL_SYSTEM — החלטת 1965 לתת למדינות שליטה על זכאות מדיקייד. בחירה ארכיטקטונית בת 58 שנה יצרה פער כיסוי בחוק 2010 שנועד לסגור פער זה.",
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
      characters_involved: ['C_PATENT_DOC', 'C_RAILROAD_CORP'],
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
      historical_truth_node: {
        historical_choice_id: 'O_ZERO_MANDATE',
        narrative_reveal: {
          en: "The Tax Cuts and Jobs Act (December 2017) reduced the individual mandate penalty to $0, effective 2019. Economists expected adverse selection and premium spiraling. What actually happened: ACA enrollment grew because Congress simultaneously increased premium subsidies. But the theoretical adverse selection risk didn't disappear — it was masked by spending. The deeper structural lesson: the ACA's private market design is inherently fragile. Its stability depends on a specific legislative configuration (mandate + subsidies + regulations all in place). Each piece can be independently removed. The mandate was the enforcement backbone the insurance industry demanded in exchange for accepting pre-existing conditions. Without it, the exchange between the industry and the government becomes asymmetric: insurers must accept everyone, but cannot guarantee a stable risk pool.",
          he: "חוק קיצוצי מס ומשרות (דצמבר 2017) הפחית את קנס המנדט היחיד ל-0 דולר, בתוקף מ-2019. כלכלנים ציפו לברירה שלילית ולסיחרור פרמיות. מה שקרה בפועל: הרשמה לחוק הטיפול הסביר גדלה כי הקונגרס הגדיל בו-זמנית את סבסוד הפרמיות. אבל סיכון הברירה השלילית התיאורטי לא נעלם — הוא הוסתר על ידי הוצאות. השיעור המבני העמוק יותר: עיצוב השוק הפרטי של חוק הטיפול הסביר הוא מעצם טבעו שביר. יציבותו תלויה בתצורה חקיקתית ספציפית (מנדט + סבסוד + תקנות כולם במקום). כל חלק יכול להיות מוסר באופן עצמאי. המנדט היה עמוד השדרה האכיפתי שתעשיית הביטוח דרשה תמורת קבלת מצבים קיימים. בלעדיו, ההחלפה בין התעשייה לממשלה הופכת לאסימטרית: מבטחים חייבים לקבל את כולם, אבל לא יכולים להבטיח קופת סיכון יציבה.",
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
