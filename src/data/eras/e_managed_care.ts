import type { Era } from '../../types'

export const E_MANAGED_CARE: Era = {
  id: 'E_MANAGED_CARE',
  name: { en: 'The Managed Care Era', he: 'עידן הטיפול המנוהל' },
  years: '1973 – 1993',
  theme_description: {
    en: "Healthcare costs explode and the political system tries four different approaches — HMOs, deregulation, market competition, comprehensive reform — all failing. Nixon uses markets; Reagan uses deregulation; the AIDS crisis exposes what happens when coverage gaps meet catastrophic illness; Hillary Clinton attempts the most ambitious reform since 1935 and is defeated by the industry she tried to regulate.",
    he: "עלויות שירותי הבריאות מתפוצצות והמערכת הפוליטית מנסה ארבע גישות שונות — HMOs, דה-רגולציה, תחרות בשוק, רפורמה מקיפה — כולן נכשלות. ניקסון משתמש בשווקים; רייגן משתמש בדה-רגולציה; משבר האיידס חושף מה קורה כאשר פערי כיסוי פוגשים מחלה קטסטרופלית; הילרי קלינטון מנסה את הרפורמה השאפתנית ביותר מאז 1935 ומובסת על ידי התעשייה שניסתה להסדיר.",
  },

  era_dashboard: {
    demographics: {
      infant_mortality_rate: { en: '8.4 per 1,000 live births (1993)', he: '8.4 לכל 1,000 לידות חי (1993)' },
      life_expectancy_us: { en: '75.5 years (1993)', he: '75.5 שנים (1993)' },
    },
    historical_charts: {
      CHART_LIFE_EXP: {
        chart_title: { en: 'US Life Expectancy vs. Global Average (Years)', he: 'תוחלת חיים בארה"ב לעומת ממוצע עולמי (שנים)' },
        axis_x_label: { en: 'Year', he: 'שנה' },
        axis_y_label: { en: 'Life Expectancy (Years)', he: 'תוחלת חיים (שנים)' },
        historical_data_up_to_now: {
          1940: { us_value: 62.9, global_value: 44 },
          1960: { us_value: 69.7, global_value: 52 },
          1968: { us_value: 70.5, global_value: 55 },
          1970: { us_value: 70.8, global_value: 57 },
          1975: { us_value: 72.6, global_value: 59 },
          1980: { us_value: 73.7, global_value: 61 },
          1985: { us_value: 74.7, global_value: 63 },
          1990: { us_value: 75.4, global_value: 65 },
          1993: { us_value: 75.5, global_value: 66 },
        },
      },
      CHART_INFANT_MORT: {
        chart_title: { en: 'Infant Mortality Rate (per 1,000 live births)', he: 'שיעור תמותת תינוקות (לכל 1,000 לידות חי)' },
        axis_x_label: { en: 'Year', he: 'שנה' },
        axis_y_label: { en: 'Deaths per 1,000', he: 'מקרי מוות לכל 1,000' },
        historical_data_up_to_now: {
          1945: { us_value: 39, global_value: 120 },
          1960: { us_value: 26.0, global_value: 85 },
          1970: { us_value: 20.0, global_value: 72 },
          1975: { us_value: 16.1, global_value: 64 },
          1980: { us_value: 12.6, global_value: 56 },
          1985: { us_value: 10.6, global_value: 50 },
          1990: { us_value: 9.2, global_value: 44 },
          1993: { us_value: 8.4, global_value: 41 },
        },
      },
      CHART_HEALTH_SPEND_GDP: {
        chart_title: { en: 'US Healthcare Spending as % of GDP', he: 'הוצאות שירותי בריאות בארה"ב כ-% מהתוצר הלאומי הגולמי' },
        axis_x_label: { en: 'Year', he: 'שנה' },
        axis_y_label: { en: '% of GDP', he: '% מהתוצר הלאומי הגולמי' },
        historical_data_up_to_now: {
          1965: { us_value: 5.9, global_value: 5.1 },
          1970: { us_value: 7.2, global_value: 5.5 },
          1975: { us_value: 8.0, global_value: 5.9 },
          1980: { us_value: 9.1, global_value: 6.2 },
          1985: { us_value: 10.5, global_value: 6.5 },
          1990: { us_value: 12.2, global_value: 6.8 },
          1993: { us_value: 13.4, global_value: 7.1 },
        },
      },
    },
    geo_distribution: {
      state_political_geography: {
        CA: {
          state_name: { en: 'California', he: 'קליפורניה' },
          political_control: 'DEM',
          fill_color_hex: '#3b82f6',
          active_local_regulations: [
            {
              reg_id: 'CA_KAISER',
              title: { en: 'Kaiser Permanente — Original HMO Model', he: 'קייזר פרמננטה — מודל ה-HMO המקורי' },
              impact_description: {
                en: 'Kaiser Permanente, founded 1945, is the model Nixon\'s advisers study when designing the HMO Act. By 1976 Kaiser reaches 3 million members. The irony: Kaiser is a non-profit — the HMO Act was so strictly written that Kaiser itself didn\'t initially qualify as a federally-qualified HMO.',
                he: "קייזר פרמננטה, שנוסדה ב-1945, הוא המודל שיועצי ניקסון חוקרים בעת תכנון חוק ה-HMO. עד 1976 קייזר מגיעה ל-3 מיליון חברים. האירוניה: קייזר הוא ללא-למטרות-רווח — חוק ה-HMO נכתב בצורה כה קפדנית עד שקייזר עצמה לא עמדה בתחילה בתנאי ה-HMO המאושר פדרלית.",
              },
            },
          ],
        },
        TN: {
          state_name: { en: 'Tennessee', he: 'טנסי' },
          political_control: 'REP',
          fill_color_hex: '#ef4444',
          active_local_regulations: [
            {
              reg_id: 'TN_COLUMBIA_HCA',
              title: { en: 'Columbia/HCA — 343 Hospitals at Peak', he: 'Columbia/HCA — 343 בתי חולים בשיא' },
              impact_description: {
                en: "Columbia Healthcare and HCA merge in 1994 to form Columbia/HCA — at its peak the largest private employer in the US. CEO Rick Scott resigns in 1997 amid a $1.7 billion Medicare fraud investigation — the largest healthcare fraud settlement in US history at the time.",
                he: "קולומביה הלת'קר ו-HCA מתמזגות ב-1994 ליצירת Columbia/HCA — בשיאה המעסיק הפרטי הגדול ביותר בארה\"ב. המנכ\"ל ריק סקוט מתפטר ב-1997 בעיצומה של חקירת הונאת מדיקר בשווי 1.7 מיליארד דולר — הסדר הונאת שירותי הבריאות הגדול ביותר בהיסטוריה האמריקאית באותה עת.",
              },
            },
          ],
        },
        NY: {
          state_name: { en: 'New York', he: 'ניו יורק' },
          political_control: 'DEM',
          fill_color_hex: '#3b82f6',
          active_local_regulations: [
            {
              reg_id: 'NY_AIDS_EPICENTER',
              title: { en: 'AIDS Epidemic — Insurance System Failure (1981–)', he: 'מגפת האיידס — כשל מערכת הביטוח (1981–)' },
              impact_description: {
                en: "New York is the US epicenter of AIDS. People with AIDS lose private insurance when too sick to work; Medicaid requires near-total asset spend-down; Medicare has a 24-month waiting period after disability. The coverage gap between employment and poverty is lethal. Ryan White CARE Act (1990) creates emergency federal funding — a patch on a structural failure.",
                he: "ניו יורק היא מוקד האיידס בארה\"ב. אנשים הלוקים באיידס מאבדים ביטוח פרטי כאשר הם חולים מדי לעבוד; מדיקייד דורש כמעט בזבוז כולל של נכסים; למדיקר יש תקופת המתנה של 24 חודשים לאחר נכות. פער הכיסוי בין תעסוקה ועוני הוא קטלני. חוק הטיפול ראיין ווייט (1990) יוצר מימון פדרלי חירום — טלאי על כשל מבני.",
              },
            },
          ],
        },
        WA: {
          state_name: { en: 'Washington', he: 'וושינגטון' },
          political_control: 'DEM',
          fill_color_hex: '#3b82f6',
          active_local_regulations: [
            {
              reg_id: 'WA_CLINTONCARE_LAUNCH',
              title: { en: "Clinton Health Security Act — First Presentation (1993)", he: 'חוק ביטחון הבריאות של קלינטון — מצגת ראשונה (1993)' },
              impact_description: {
                en: "Hillary Clinton presents the 1,342-page Health Security Act to Congress. The bill uses 'managed competition' — private insurance competing within regulated health alliances. The Heritage Foundation proposed a nearly identical framework in 1989. It will receive zero Republican votes.",
                he: "הילרי קלינטון מציגה לקונגרס את חוק ביטחון הבריאות בן 1,342 העמודים. הצעת החוק משתמשת ב'תחרות מנוהלת' — ביטוח פרטי המתחרה בתוך ברית בריאות מוסדרת. קרן הריטג' הציעה מסגרת כמעט זהה ב-1989. היא לא תקבל שום קולות רפובליקניים.",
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
              reg_id: 'FL_RICK_SCOTT',
              title: { en: 'Rick Scott Resigns from Columbia/HCA (1997)', he: 'ריק סקוט מתפטר מ-Columbia/HCA (1997)' },
              impact_description: {
                en: "Rick Scott resigns as CEO of Columbia/HCA during the Medicare fraud investigation. He receives a $300M payout. He will use this to run for Governor of Florida in 2010 (wins), then US Senate in 2018 (wins). His company committed the largest healthcare fraud in US history; he faces no personal charges.",
                he: "ריק סקוט מתפטר מתפקיד מנכ\"ל Columbia/HCA בעיצומה של חקירת הונאת המדיקר. הוא מקבל תשלום של 300 מיליון דולר. הוא ישתמש בזה כדי לרוץ לתפקיד מושל פלורידה ב-2010 (מנצח), ואחר כך לסנאט האמריקאי ב-2018 (מנצח). חברתו ביצעה את הונאת שירותי הבריאות הגדולה ביותר בהיסטוריה האמריקאית; הוא אינו מואשם אישית.",
              },
            },
          ],
        },
        MA: {
          state_name: { en: 'Massachusetts', he: "מסצ'וסטס" },
          political_control: 'DEM',
          fill_color_hex: '#3b82f6',
          active_local_regulations: [
            {
              reg_id: 'MA_ERISA_IMPACT',
              title: { en: 'ERISA Preemption Prevents State Benefit Mandates', he: 'פטור ERISA מונע מנדטי הטבות ממלכתיים' },
              impact_description: {
                en: "Massachusetts passes mental health parity laws requiring insurance to cover mental illness equally with physical illness — but ERISA's preemption of self-insured employer plans means 65% of MA workers (in self-insured plans) are exempt from the state requirement. The law's reach is structurally limited.",
                he: "מסצ'וסטס מעבירה חוקי שוויון בריאות נפשית המחייבים ביטוח לכסות מחלת נפש באופן שווה למחלה פיזית — אבל פטור ERISA מתוכניות מעסיק שמבטחות-עצמן פירושו ש-65% מעובדי MA (בתוכניות שמבטחות-עצמן) פטורים מהדרישה הממלכתית. הגעת החוק מוגבלת מבנית.",
              },
            },
          ],
        },
      },
      map_markers: [
        {
          marker_id: 'M_HMO_ACT_SIGNING',
          location_name: { en: 'Washington D.C.', he: 'וושינגטון ד.ס.' },
          marker_type: 'legislation',
          title: { en: 'Nixon Signs the HMO Act (December 29, 1973)', he: 'ניקסון חותם על חוק ה-HMO (29 בדצמבר 1973)' },
          description: {
            en: "Nixon signs the HMO Act after aide Ehrlichman explains that HMOs profit by providing 'less care.' The Act requires employers with 25+ employees to offer an HMO option. It accidentally funds for-profit HMOs over the Kaiser non-profit model — the managed care backlash of the 1990s follows.",
            he: "ניקסון חותם על חוק ה-HMO לאחר שהסייע ארליכמן מסביר שה-HMOs מרוויחים על ידי מתן 'פחות טיפול.' החוק מחייב מעסיקים עם 25+ עובדים להציע אפשרות HMO. הוא בטעות מממן HMOs למטרות-רווח על פני המודל הלא-למטרות-רווח של קייזר — תגובת הנגד על הטיפול המנוהל של שנות ה-90 עוקבת.",
          },
        },
        {
          marker_id: 'M_HARRY_LOUISE',
          location_name: { en: 'National TV Broadcast', he: 'שידור טלוויזיה לאומי' },
          marker_type: 'document',
          title: { en: '"Harry and Louise" Ads Kill Clintoncare (1993–1994)', he: 'פרסומות "הארי ולואיז" הורגות את תוכנית קלינטון (1993–1994)' },
          description: {
            en: "The Health Insurance Association of America spends $14-20 million on TV ads featuring a fictional middle-class couple despairing over Clinton's bill. 'There's got to be a better way.' The ads generate enormous public uncertainty. Clintoncare is declared dead September 26, 1994.",
            he: "עמותת ביטוח הבריאות של אמריקה מוציאה 14-20 מיליון דולר על פרסומות טלוויזיה המציגות זוג מעמד ביניים בדיוני המיואש מהצעת קלינטון. 'חייב להיות דרך טובה יותר.' הפרסומות יוצרות אי-ודאות ציבורית עצומה. תוכנית קלינטון מוכרזת כמתה ב-26 בספטמבר 1994.",
          },
        },
      ],
    },
  },

  catalyst_events: {
    CE_HMO_ACT: {
      id: 'CE_HMO_ACT',
      title: { en: 'BULLETIN: Nixon Signs the HMO Act', he: 'עדכון: ניקסון חותם על חוק ה-HMO' },
      year: 1973,
      narrative_context: {
        en: "February 1971: Nixon aide John Ehrlichman briefs the president on a new idea — 'Health Maintenance Organizations.' The key feature, Ehrlichman explains on tape: they profit by keeping people healthy and providing less care. 'That's the right kind of incentive,' Nixon responds. December 29, 1973: Nixon signs the HMO Act, requiring employers with 25+ workers to offer an HMO option. The Act provides federal grants and overrides state laws restricting HMOs. Within the bill lies a critical structural choice: it allows for-profit HMOs to compete alongside non-profits. The Kaiser Permanente model — 30 years old, non-profit, with a demonstrated track record — is the template. But the Act's standards were written so strictly that Kaiser itself initially doesn't qualify. The structural irony: the legislation named after the non-profit model accidentally advantages the for-profit version.",
        he: "פברואר 1971: הסייע של ניקסון ג'ון ארליכמן מבריף את הנשיא על רעיון חדש — 'ארגוני שמירת בריאות.' התכונה המרכזית, ארליכמן מסביר על קלטת: הם מרוויחים על ידי שמירה על בריאות אנשים ומתן פחות טיפול. 'זה הסוג הנכון של תמריץ,' ניקסון משיב. 29 בדצמבר 1973: ניקסון חותם על חוק ה-HMO, המחייב מעסיקים עם 25+ עובדים להציע אפשרות HMO. החוק מספק מענקים פדרליים ומבטל חוקי מדינה המגבילים HMOs. בתוך הצעת החוק טמונה בחירה מבנית קריטית: היא מאפשרת ל-HMOs למטרות-רווח להתחרות לצד ארגונים לא-למטרות-רווח. מודל קייזר פרמננטה — בן 30, לא-למטרות-רווח, עם רקורד מוכח — הוא התבנית. אבל תקני החוק נכתבו בצורה כה קפדנית עד שקייזר עצמה אינה עומדת בתחילה בתנאי. האירוניה המבנית: החקיקה הנקראת על שם המודל הלא-למטרות-רווח מעדיפה בטעות את הגרסה למטרות-רווח.",
      },
      widget_unlock: {
        widget_id: 'WIDGET_HEALTH_GDP',
        type: 'LINE_CHART',
        title: { en: 'Healthcare Spending as % of GDP', he: 'הוצאות שירותי בריאות כ-% מהתוצר הלאומי הגולמי' },
        description: { en: 'Tracks US healthcare costs vs. global average — divergence becomes dramatic after 1973', he: 'עוקב אחר עלויות שירותי הבריאות בארה"ב לעומת הממוצע הגלובלי — הפיצול הופך לדרמטי לאחר 1973' },
      },
      graph_progression_update: {
        target_chart_id: 'CHART_HEALTH_SPEND_GDP',
        new_data_points: [
          { year: 1973, us_value: 7.6, global_value: 5.7, note: 'HMO Act — market competition as cost control strategy' },
          { year: 1976, us_value: 8.5, global_value: 5.9, note: 'HMO enrollment reaches 6M; costs continue rising' },
          { year: 1980, us_value: 9.1, global_value: 6.2, note: 'HMOs have not bent the cost curve' },
        ],
      },
    },
    CE_HARRY_LOUISE: {
      id: 'CE_HARRY_LOUISE',
      title: { en: 'BULLETIN: "Harry and Louise" Airs — Clintoncare in Peril', he: 'עדכון: "הארי ולואיז" משודר — תוכנית קלינטון בסכנה' },
      year: 1993,
      narrative_context: {
        en: "September 1993. The Health Insurance Association of America (HIAA) launches the 'Harry and Louise' advertising campaign — a fictional middle-class couple poring over the Clinton health plan with increasing despair. 'This is the part where they choose.' 'They choose.' 'We lose.' The tagline: 'There's got to be a better way.' Over 14 months, HIAA spends $14-20 million running the ads. The campaign generates enormous public uncertainty and galvanizes opposition. What the ads don't mention: the Clinton plan preserved private insurance. HIAA's member companies faced a future as regulated utilities under managed competition — and they knew it. September 26, 1994: Senate Majority Leader George Mitchell declares the bill dead. Health reform disappears from the legislative agenda for 15 years.",
        he: "ספטמבר 1993. עמותת ביטוח הבריאות של אמריקה (HIAA) משיקה את קמפיין הפרסום 'הארי ולואיז' — זוג מעמד ביניים בדיוני שעוסק בתוכנית הבריאות של קלינטון עם ייאוש הולך וגדל. 'זה החלק שבו הם בוחרים.' 'הם בוחרים.' 'אנחנו מפסידים.' הסלוגן: 'חייב להיות דרך טובה יותר.' במשך 14 חודשים, HIAA מוציאה 14-20 מיליון דולר להפעלת הפרסומות. הקמפיין יוצר אי-ודאות ציבורית עצומה ומגייס התנגדות. מה שהפרסומות לא מזכירות: תוכנית קלינטון שמרה על ביטוח פרטי. חברות חברות HIAA עמדו בפני עתיד כחברות שירות מוסדרות תחת תחרות מנוהלת — והן ידעו זאת. 26 בספטמבר 1994: מנהיג רוב הסנאט ג'ורג' מיטשל מכריז שהצעת החוק מתה. רפורמת שירותי הבריאות נעלמת מסדר היום החקיקתי למשך 15 שנה.",
      },
      widget_unlock: {
        widget_id: 'WIDGET_CLINTONCARE',
        type: 'catalyst_card',
        title: { en: 'The Clintoncare Defeat — 15 Years of Reform Paralysis', he: 'תבוסת תוכנית קלינטון — 15 שנות שיתוק רפורמה' },
        description: { en: "The Health Security Act's defeat locks in 'comprehensive reform is impossible' as Washington orthodoxy until 2009", he: "תבוסת חוק ביטחון הבריאות נועלת 'רפורמה מקיפה בלתי אפשרית' כאורתודוקסיה בוושינגטון עד 2009" },
      },
      graph_progression_update: {
        target_chart_id: 'CHART_HEALTH_SPEND_GDP',
        new_data_points: [
          { year: 1993, us_value: 13.4, global_value: 7.1, note: 'Clintoncare defeated — cost escalation continues unchecked' },
        ],
      },
    },
  },

  dilemmas: {
    D_E4_HMO_FORPROFIT: {
      id: 'D_E4_HMO_FORPROFIT',
      year: 1973,
      topic: { en: 'Should the HMO Act Allow For-Profit HMOs?', he: 'האם חוק ה-HMO צריך לאפשר HMOs למטרות-רווח?' },
      characters_involved: ['C_PATENT_DOC', 'C_RAILROAD_CORP'],
      the_historical_dilemma: {
        en: "Year: 1973. The HMO Act is being drafted. Senator Ted Kennedy, the bill's main Senate sponsor, wants only non-profit HMOs to qualify for federal support — citing Kaiser Permanente's 30-year non-profit track record. The Nixon administration wants for-profit HMOs to compete freely. The structural question: does investor ownership create incentives to deny care? What did Congress decide?",
        he: 'שנה: 1973. חוק ה-HMO מנוסח. הסנטור טד קנדי, הנותן הראשי בסנאט להצעת החוק, רוצה שרק HMOs לא-למטרות-רווח יזכו לתמיכה פדרלית — בציינו את רקורד קייזר פרמננטה לא-למטרות-רווח בן 30 השנה. ממשל ניקסון רוצה ש-HMOs למטרות-רווח יתחרו בחופשיות. השאלה המבנית: האם בעלות על ידי משקיעים יוצרת תמריצים לסרב טיפול? מה הקונגרס החליט?',
      },
      options: {
        O_NONPROFIT_ONLY: {
          title: { en: 'Federal Support for Non-Profit HMOs Only (Kaiser Model)', he: 'תמיכה פדרלית ל-HMOs לא-למטרות-רווח בלבד (מודל קייזר)' },
          represented_interest: { en: 'Sen. Kennedy, Consumer Groups', he: 'סן. קנדי, קבוצות צרכנים' },
        },
        O_FORPROFIT_ALLOWED: {
          title: { en: 'For-Profit HMOs Compete Freely with Non-Profits', he: 'HMOs למטרות-רווח מתחרים בחופשיות עם ארגונים לא-למטרות-רווח' },
          represented_interest: { en: 'Nixon Administration, Business Community', he: 'ממשל ניקסון, קהילת העסקים' },
        },
      },
      historical_truth_node: {
        historical_choice_id: 'O_FORPROFIT_ALLOWED',
        narrative_reveal: {
          en: "For-profit HMOs were allowed and eventually dominated the market. By the 1990s, the original logic — capitated payments align incentives with keeping patients healthy — had been replaced by a different logic: denying care is more profitable than providing it. The 'managed care backlash' of the mid-1990s was specifically about for-profit insurer decisions: denial of coverage for hospital stays, prior authorization requirements for specialist visits, 'gag clauses' preventing doctors from telling patients about non-covered treatments. This backlash drove the political opening that made Clintoncare possible — and its failure set the stage for the ACA.",
          he: "ה-HMOs למטרות-רווח הורשו ובסופו של דבר שלטו בשוק. עד שנות ה-90, ההיגיון המקורי — תשלומי קפיטציה מתאימים תמריצים לשמירה על בריאות מטופלים — הוחלף בהיגיון שונה: סירוב טיפול רווחי יותר ממתן טיפול. 'תגובת הנגד על הטיפול המנוהל' של אמצע שנות ה-90 הייתה ספציפית לגבי החלטות מבטח למטרות-רווח: סירוב כיסוי לאשפוז בבית חולים, דרישות אישור מוקדם לביקורי מומחים, 'סעיפי השתקה' המונעים מרופאים לספר למטופלים על טיפולים שאינם מכוסים. תגובת הנגד זו הניעה את הפתיחה הפוליטית שהפכה את תוכנית קלינטון לאפשרית — וכישלונה הניח את הבסיס לחוק הטיפול הסביר.",
        },
        structural_debt_generated: {
          patch_id: 'P_HMO_ACT',
          patch_name: { en: 'For-Profit HMO Market (HMO Act 1973)', he: 'שוק HMO למטרות-רווח (חוק HMO 1973)' },
          penalty_points: 12,
          metrics_modifiers: {
            market_capitalization_private: +15,
            social_cohesion_or_labor_protection: -10,
            institutional_debt_index: +12,
          },
        },
      },
    },

    D_E4_ERISA: {
      id: 'D_E4_ERISA',
      year: 1974,
      topic: { en: 'Should ERISA Preempt State Regulation of Self-Insured Plans?', he: 'האם ERISA צריך לבטל רגולציה ממלכתית על תוכניות שמבטחות-עצמן?' },
      characters_involved: ['C_RAILROAD_CORP', 'C_LABOR_LEADER'],
      the_historical_dilemma: {
        en: "Year: 1974. The Employee Retirement Income Security Act (ERISA) is primarily a pension protection law — triggered by the Studebaker auto company pension collapse. But Section 514 contains a sweeping preemption of state laws for employer benefit plans. The question nobody voted on explicitly: should this preemption extend to employer health plans, shielding self-insured employers from state insurance regulations? What happened?",
        he: 'שנה: 1974. חוק ביטחון הכנסת פנסיה לעובדים (ERISA) הוא בעיקר חוק הגנת פנסיה — שהופעל על ידי קריסת פנסיית חברת מכוניות סטיידבייקר. אבל סעיף 514 מכיל ביטול נרחב של חוקי מדינה לתוכניות הטבות מעסיק. השאלה שאף אחד לא הצביע עליה במפורש: האם ביטול זה צריך להתרחב לתוכניות בריאות מעסיק, ולהגן על מעסיקים שמבטחים-עצמם מרגולציות ביטוח ממלכתיות? מה קרה?',
      },
      options: {
        O_STATE_AUTHORITY: {
          title: { en: 'States Retain Authority to Regulate All Employer Health Plans', he: 'מדינות שומרות על סמכות לוויסות כל תוכניות בריאות המעסיק' },
          represented_interest: { en: 'State Insurance Commissioners, Labor Groups (after 1974)', he: 'נציבי ביטוח ממלכתיים, קבוצות עבודה (לאחר 1974)' },
        },
        O_ERISA_PREEMPT: {
          title: { en: 'ERISA Preempts All State Regulation of Self-Insured Plans', he: 'ERISA מבטל את כל הרגולציה הממלכתית על תוכניות שמבטחות-עצמן' },
          represented_interest: { en: 'Large Employer Lobby (unintended consequence of pension protection)', he: 'לובי מעסיקים גדולים (תוצאה בלתי מכוונת של הגנת פנסיה)' },
        },
      },
      historical_truth_node: {
        historical_choice_id: 'O_ERISA_PREEMPT',
        narrative_reveal: {
          en: "ERISA's Section 514 preemption was intended for pension plans — its application to health plans was an unintended consequence nobody debated. The result: large employers who 'self-insure' (pay claims directly from company funds rather than buying insurance) are completely exempt from state insurance regulations. States cannot require self-insured plans to cover mental health, substance abuse treatment, maternity care, contraception, or any other mandated benefit. By 2023, 65% of covered workers are in self-insured plans subject only to federal ERISA — not state insurance law. This is why every state that tries to require comprehensive benefits achieves only partial coverage: the majority of workers escape the mandate.",
          he: "פטור סעיף 514 של ERISA יועד לתוכניות פנסיה — יישומו לתוכניות בריאות היה תוצאה בלתי מכוונת שאף אחד לא דן בה. התוצאה: מעסיקים גדולים ש'מבטחים-עצמם' (משלמים תביעות ישירות מקרנות החברה במקום לקנות ביטוח) פטורים לחלוטין מרגולציות ביטוח ממלכתיות. מדינות אינן יכולות לדרוש מתוכניות שמבטחות-עצמן לכסות בריאות נפשית, טיפול בשימוש בסמים, טיפול בהיריון, אמצעי מניעה, או כל הטבה מנדטורית אחרת. עד 2023, 65% מהעובדים המכוסים נמצאים בתוכניות שמבטחות-עצמן הכפופות רק ל-ERISA הפדרלי — לא לחוק ביטוח ממלכתי. זו הסיבה שכל מדינה שמנסה לדרוש הטבות מקיפות משיגה כיסוי חלקי בלבד: רוב העובדים נמלטים מהמנדט.",
        },
        structural_debt_generated: {
          patch_id: 'P_ERISA_PREEMPTION',
          patch_name: { en: 'ERISA Self-Insured Plan Preemption (1974)', he: 'פטור תוכנית שמבטחת-עצמה ERISA (1974)' },
          penalty_points: 15,
          metrics_modifiers: {
            market_capitalization_private: +12,
            social_cohesion_or_labor_protection: -12,
            royal_treasury_or_federal_power: -8,
            institutional_debt_index: +15,
          },
        },
        world_comparison: {
          framing: {
            en: 'In most peer nations, all employers regardless of size face the same benefit and coverage rules — ERISA-style carve-outs do not exist:',
            he: 'ברוב המדינות השוות-מעמד, כל המעסיקים ללא קשר לגודל עומדים בפני אותם כללי הטבות וכיסוי — פטורים בסגנון ERISA אינם קיימים:',
          },
          entries: [
            {
              country_name: { en: 'Netherlands', he: 'הולנד' },
              country_flag: '🇳🇱',
              years: '2006',
              structural_choice: {
                en: 'Dutch Health Insurance Act (2006): all residents covered by competing private insurers with identical mandated benefits packages — employer size creates no exemptions from coverage requirements.',
                he: 'חוק ביטוח הבריאות הולנדי (2006): כל התושבים מכוסים על ידי מבטחים פרטיים מתחרים עם חבילות הטבות מנדטוריות זהות — גודל המעסיק אינו יוצר פטורים מדרישות כיסוי.',
              },
              outcome_summary: {
                en: 'Near-universal coverage; insurers must accept all applicants and charge the same premium regardless of health status. Employer exemptions do not exist.',
                he: 'כיסוי כמעט-אוניברסלי; מבטחים חייבים לקבל את כל המועמדים ולגבות את אותה פרמיה ללא קשר למצב הבריאות. פטורים מעסיקים אינם קיימים.',
              },
              key_metric: {
                label: { en: 'Workers exempt from coverage mandates due to employer structure (%)', he: 'עובדים הפטורים ממנדטי כיסוי בגלל מבנה מעסיק (%)' },
                us_value: '~65%',
                their_value: '0%',
              },
            },
          ],
        },
      },
    },

    D_E4_CLINTONCARE: {
      id: 'D_E4_CLINTONCARE',
      year: 1993,
      topic: { en: 'Should the Health Security Act Pass?', he: 'האם חוק ביטחון הבריאות צריך לעבור?' },
      characters_involved: ['C_PATENT_DOC', 'C_LABOR_LEADER', 'C_RAILROAD_CORP'],
      the_historical_dilemma: {
        en: "Year: 1993. The Clinton Health Security Act proposes universal coverage through 'managed competition' — everyone joins regional health alliances that purchase from competing private insurers; individual mandate; employer mandate. The Heritage Foundation proposed nearly the same framework in 1989. Every major interest group initially signals openness. Then the industry coalitions mobilize. What actually happened?",
        he: 'שנה: 1993. חוק ביטחון הבריאות של קלינטון מציע כיסוי אוניברסלי דרך "תחרות מנוהלת" — כולם מצטרפים לברית בריאות אזורית שרוכשת ממבטחים פרטיים מתחרים; מנדט יחיד; מנדט מעסיק. קרן הריטג\' הציעה כמעט אותה מסגרת ב-1989. כל קבוצת אינטרס ראשית מסמנת פתיחות תחילה. ואחר כך קואליציות התעשייה מגייסות. מה קרה בפועל?',
      },
      options: {
        O_PASS_CLINTONCARE: {
          title: { en: 'Pass the Health Security Act', he: 'העבר את חוק ביטחון הבריאות' },
          represented_interest: { en: 'Clinton Administration, AFL-CIO, AARP, Most Liberal Democrats', he: 'ממשל קלינטון, AFL-CIO, AARP, רוב הדמוקרטים הליברלים' },
        },
        O_KILL_CLINTONCARE: {
          title: { en: "Kill the Bill — 'There's Got to Be a Better Way'", he: 'הרוג את הצעת החוק — "חייב להיות דרך טובה יותר"' },
          represented_interest: { en: "HIAA, NFIB, Gingrich GOP, 'Harry and Louise' Campaign", he: 'HIAA, NFIB, המפלגה הרפובליקנית של גינגריץ', },
        },
      },
      historical_truth_node: {
        historical_choice_id: 'O_KILL_CLINTONCARE',
        narrative_reveal: {
          en: "The Health Security Act died September 26, 1994 — never brought to a floor vote. The HIAA spent $14-20 million on 'Harry and Louise.' NFIB mobilized small businesses against the employer mandate. Gingrich made opposition to Clintoncare a cornerstone of the 1994 Contract with America. AMA (which initially stayed neutral) ultimately opposed the global budget caps. The 1994 midterm elections produce a historic GOP wave — 54 House seats flip. Health reform disappears from the legislative agenda for 15 years. The defeat normalizes 'comprehensive reform is impossible' as Washington orthodoxy. When Obama attempts reform in 2009, his team's first lesson from Clintoncare: negotiate with the industry rather than confront it.",
          he: "חוק ביטחון הבריאות מת ב-26 בספטמבר 1994 — מעולם לא הובא להצבעת קומה. ה-HIAA הוציאה 14-20 מיליון דולר על 'הארי ולואיז.' ה-NFIB גייסה עסקים קטנים נגד מנדט המעסיק. גינגריץ' הפך את ההתנגדות לתוכנית קלינטון לאבן פינה של חוזה 1994 עם אמריקה. ה-AMA (שנותרה ניטרלית בתחילה) התנגד בסופו של דבר לתקרות התקציב הגלובלי. בחירות אמצע הכהונה של 1994 מייצרות גל רפובליקני היסטורי — 54 מושבים בבית הנבחרים מתהפכים. רפורמת שירותי הבריאות נעלמת מסדר היום החקיקתי למשך 15 שנה. התבוסה מנרמלת 'רפורמה מקיפה בלתי אפשרית' כאורתודוקסיה בוושינגטון. כאשר אובמה מנסה רפורמה ב-2009, השיעור הראשון של הצוות שלו מתוכנית קלינטון: נהל משא ומתן עם התעשייה במקום להתעמת איתה.",
        },
        structural_debt_generated: {
          patch_id: 'P_CLINTONCARE_FAIL',
          patch_name: { en: 'Clintoncare Defeat — Reform Paralysis (1994)', he: 'תבוסת תוכנית קלינטון — שיתוק רפורמה (1994)' },
          penalty_points: 18,
          metrics_modifiers: {
            royal_treasury_or_federal_power: -20,
            social_cohesion_or_labor_protection: -10,
            market_capitalization_private: +15,
            institutional_debt_index: +18,
          },
        },
      },
    },
  },
}
