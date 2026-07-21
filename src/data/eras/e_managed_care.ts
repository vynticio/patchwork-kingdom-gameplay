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
        data_sources: [
          {
            citation: {
              en: 'CMS National Health Expenditure Accounts (NHEA), historical series 1960–present.',
              he: 'חשבונות הוצאות בריאות לאומיות של CMS (NHEA), סדרה היסטורית 1960–עד כה.',
            },
            url: 'https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data/historical',
            tier: 'A',
          },
          {
            citation: {
              en: 'OECD Health Statistics — health expenditure as % of GDP (international comparison).',
              he: 'נתוני בריאות OECD — הוצאות בריאות כ-% מהתוצר (השוואה בינלאומית).',
            },
            url: 'https://www.oecd.org/en/data/datasets/oecd-health-statistics.html',
            tier: 'A',
          },
          {
            citation: {
              en: 'Peterson-KFF Health System Tracker — US health spending as share of GDP.',
              he: 'Peterson-KFF Health System Tracker — הוצאות בריאות בארה"ב כחלק מהתוצר.',
            },
            url: 'https://www.healthsystemtracker.org/',
            tier: 'B',
          },
        ],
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
                en: "Columbia Healthcare and HCA merge in 1994 to form Columbia/HCA — at its peak one of the largest hospital operators in the country. CEO Rick Scott resigns in 1997 amid a $1.7 billion Medicare fraud investigation — the largest healthcare fraud settlement in US history at the time.",
                he: "קולומביה הלת'קר ו-HCA מתמזגות ב-1994 ליצירת Columbia/HCA — בשיאה אחת מרשתות בתי החולים הגדולות במדינה. המנכ\"ל ריק סקוט מתפטר ב-1997 בעיצומה של חקירת הונאת מדיקר בשווי 1.7 מיליארד דולר — הסדר הונאת שירותי הבריאות הגדול ביותר בהיסטוריה האמריקאית באותה עת.",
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
                en: "Hillary Clinton presents the 1,342-page Health Security Act to Congress. The bill uses 'managed competition' — private insurance competing within regulated health alliances. The Heritage Foundation had proposed its own mandate-based framework in 1989 — different in structure, but built on the same individual-mandate idea. Whether it can survive the coming industry mobilization is undecided.",
                he: "הילרי קלינטון מציגה לקונגרס את חוק ביטחון הבריאות בן 1,342 העמודים. הצעת החוק משתמשת ב'תחרות מנוהלת' — ביטוח פרטי המתחרה בתוך ברית בריאות מוסדרת. קרן הריטג' הציעה מסגרת מבוססת-מנדט משלה ב-1989 — שונה במבנה, אך בנויה על אותו רעיון של מנדט יחיד. האם היא תוכל לשרוד את גיוס התעשייה המתקרב עדיין לא ידוע.",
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
            en: "Nixon signs the HMO Act after aide Ehrlichman explains that HMOs profit by providing 'less care.' The Act requires employers with 25+ employees to offer an HMO option and provides federal grants — its certification standard, deciding whether non-profit and for-profit sponsors compete on the same terms, will define the shape of the HMO market for decades to come.",
            he: "ניקסון חותם על חוק ה-HMO לאחר שהסייע ארליכמן מסביר שה-HMOs מרוויחים על ידי מתן 'פחות טיפול.' החוק מחייב מעסיקים עם 25+ עובדים להציע אפשרות HMO ומספק מענקים פדרליים — תקן ההסמכה שלו, הקובע האם חסויות לא-למטרות-רווח ולמטרות-רווח מתחרות באותם תנאים, יעצב את שוק ה-HMO לדורות הבאים.",
          },
        },
        {
          marker_id: 'M_HARRY_LOUISE',
          location_name: { en: 'National TV Broadcast', he: 'שידור טלוויזיה לאומי' },
          marker_type: 'document',
          title: { en: '"Harry and Louise" Ads Target Clintoncare (1993–1994)', he: 'פרסומות "הארי ולואיז" מכוונות נגד תוכנית קלינטון (1993–1994)' },
          description: {
            en: "The Health Insurance Association of America spends $14-20 million on TV ads featuring a fictional middle-class couple despairing over Clinton's bill. 'There's got to be a better way.' The ads become the defining outside pressure on the bill.",
            he: "עמותת ביטוח הבריאות של אמריקה מוציאה 14-20 מיליון דולר על פרסומות טלוויזיה המציגות זוג מעמד ביניים בדיוני המיואש מהצעת קלינטון. 'חייב להיות דרך טובה יותר.' הפרסומות הופכות ללחץ החיצוני המכריע על הצעת החוק.",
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
        en: "February 1971: Nixon aide John Ehrlichman briefs the president on a new idea — 'Health Maintenance Organizations.' The key feature, Ehrlichman explains on tape: they profit by keeping people healthy and providing less care. 'Fine,' Nixon responds — 'not bad.' It's Ehrlichman who names the logic: 'the incentives run the right way.' For two years, Congress fights over how the bill should certify HMOs for federal support: Senator Kennedy, pointing to Kaiser Permanente's 30-year non-profit track record, pushes for federal grants and preemption of state HMO restrictions to go to non-profit sponsors only. The Nixon administration and the insurance industry want investor-owned, for-profit HMOs to qualify on the same terms. December 29, 1973: Nixon signs the HMO Act, requiring employers with 25+ workers to offer an HMO option. Whether the signed bill's certification standard favors Kennedy's non-profit-only model or opens federal support to Wall Street capital is the question its final text answers.",
        he: "פברואר 1971: הסייע של ניקסון ג'ון ארליכמן מבריף את הנשיא על רעיון חדש — 'ארגוני שמירת בריאות.' התכונה המרכזית, ארליכמן מסביר על קלטת: הם מרוויחים על ידי שמירה על בריאות אנשים ומתן פחות טיפול. 'בסדר,' ניקסון משיב — 'לא רע.' ארליכמן הוא זה שמנסח את ההיגיון: 'התמריצים פועלים בכיוון הנכון.' במשך שנתיים, הקונגרס נאבק על האופן שבו הצעת החוק צריכה להסמיך HMOs לתמיכה פדרלית: הסנטור קנדי, בהצביעו על רקורד קייזר פרמננטה הלא-למטרות-רווח בן 30 השנה, דוחף שמענקים פדרליים וביטול חוקי מדינה המגבילים HMOs יינתנו לחסויות לא-למטרות-רווח בלבד. ממשל ניקסון ותעשיית הביטוח רוצים ש-HMOs בבעלות משקיעים, למטרות-רווח, יהיו זכאים באותם תנאים. 29 בדצמבר 1973: ניקסון חותם על חוק ה-HMO, המחייב מעסיקים עם 25+ עובדים להציע אפשרות HMO. האם תקן ההסמכה של הצעת החוק החתומה מעדיף את מודל קנדי הלא-למטרות-רווח-בלבד או פותח את התמיכה הפדרלית להון וול סטריט הוא השאלה שהטקסט הסופי שלה עונה עליה.",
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
          { year: 1980, us_value: 9.1, global_value: 6.2, note: 'HMO enrollment continues to grow nationwide' },
        ],
      },
      connected_patch_ids: ['P_HMO_ACT'],
    },
    CE_HARRY_LOUISE: {
      id: 'CE_HARRY_LOUISE',
      title: { en: 'BULLETIN: Insurance Industry Launches $14M TV Campaign Against Healthcare Reform', he: 'עדכון: תעשיית הביטוח משיקה קמפיין טלוויזיה של 14 מיליון דולר נגד רפורמת הבריאות' },
      year: 1993,
      narrative_context: {
        en: "September 1993. The Health Insurance Association of America (HIAA) launches the 'Harry and Louise' advertising campaign — a fictional middle-class couple poring over the Clinton health plan with increasing despair. 'This is the part where they choose.' 'They choose.' 'We lose.' The tagline: 'There's got to be a better way.' Over 14 months, HIAA spends $14-20 million running the ads. The campaign generates enormous public uncertainty and galvanizes opposition. What the ads don't mention: the Clinton plan preserved private insurance. HIAA's member companies face a future as regulated utilities under managed competition — and they are spending accordingly. Whether the campaign actually stops the bill is the question now in play.",
        he: "ספטמבר 1993. עמותת ביטוח הבריאות של אמריקה (HIAA) משיקה את קמפיין הפרסום 'הארי ולואיז' — זוג מעמד ביניים בדיוני שעוסק בתוכנית הבריאות של קלינטון עם ייאוש הולך וגדל. 'זה החלק שבו הם בוחרים.' 'הם בוחרים.' 'אנחנו מפסידים.' הסלוגן: 'חייב להיות דרך טובה יותר.' במשך 14 חודשים, HIAA מוציאה 14-20 מיליון דולר להפעלת הפרסומות. הקמפיין יוצר אי-ודאות ציבורית עצומה ומגייס התנגדות. מה שהפרסומות לא מזכירות: תוכנית קלינטון שמרה על ביטוח פרטי. חברות חברות HIAA עומדות בפני עתיד כחברות שירות מוסדרות תחת תחרות מנוהלת — והן משקיעות בהתאם. האם הקמפיין אכן יעצור את הצעת החוק היא השאלה הפתוחה כעת.",
      },
      widget_unlock: {
        widget_id: 'WIDGET_CLINTONCARE',
        type: 'catalyst_card',
        title: { en: "The 'Harry and Louise' Campaign — $14M to Shape Public Opinion", he: "קמפיין 'הארי ולואיז' — 14 מיליון דולר לעיצוב דעת הקהל" },
        description: { en: 'The Health Insurance Association of America runs 30-second ads in swing districts — a template for defeating federal health reform through targeted media', he: 'האגודה האמריקאית לביטוח בריאות משדרת מודעות של 30 שניות ב-districts תנודתיים — תבנית לתבוסת רפורמת בריאות פדרלית דרך מדיה ממוקדת' },
      },
      graph_progression_update: {
        target_chart_id: 'CHART_HEALTH_SPEND_GDP',
        new_data_points: [
          { year: 1993, us_value: 13.4, global_value: 7.1, note: 'Clintoncare under contest — outcome pending' },
        ],
      },
      connected_patch_ids: ['P_CLINTONCARE_FAIL'],
    },
  },

  dilemmas: {
    D_E4_HMO_FORPROFIT: {
      id: 'D_E4_HMO_FORPROFIT',
      year: 1973,
      topic: { en: 'Should the HMO Act Allow For-Profit HMOs?', he: 'האם חוק ה-HMO צריך לאפשר HMOs למטרות-רווח?' },
      characters_involved: [],
      revealed_relationships: [
        { from: 'POL_NIXON', to: 'LAW_HMO_ACT', type: 'enacted' },
        { from: 'ORG_AMA', to: 'LAW_HMO_ACT', type: 'opposed' },
      ],
      the_historical_dilemma: {
        en: "Year: 1973. The HMO Act is being drafted. Senator Ted Kennedy, the bill's main Senate sponsor, favors the non-profit, comprehensive model and larger federal support — citing Kaiser Permanente's 30-year non-profit track record. The Nixon administration wants for-profit HMOs to qualify and compete. The structural question: does investor ownership create incentives to deny care? What did Congress decide?",
        he: 'שנה: 1973. חוק ה-HMO מנוסח. הסנטור טד קנדי, הנותן הראשי בסנאט להצעת החוק, מעדיף את המודל המקיף לא-למטרות-רווח ותמיכה פדרלית גדולה יותר — בציינו את רקורד קייזר פרמננטה לא-למטרות-רווח בן 30 השנה. ממשל ניקסון רוצה ש-HMOs למטרות-רווח יהיו זכאים ויתחרו. השאלה המבנית: האם בעלות על ידי משקיעים יוצרת תמריצים לסרב טיפול? מה הקונגרס החליט?',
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
      party_positions: {
        labor_consumer: {
          advocated_option_id: 'O_NONPROFIT_ONLY',
          rationale: {
            en: 'Unions had built or joined nonprofit prepaid group plans — Kaiser, GHA, HIP — precisely because nonprofit governance gave enrollees a voice that shareholders would not. The UAW testified in Congress against the for-profit provisions: when an HMO answers to Wall Street, the incentive to deny care is structural, not incidental.',
            he: 'האיגודים בנו תוכניות קבוצתיות שאינן למטרות רווח — Kaiser, GHA, HIP — בדיוק משום שניהול ללא כוונת רווח נתן לעמיתים קול שבעלי מניות לא היו נותנים. ה-UAW העיד בקונגרס נגד ההוראות הרווחיות: כאשר HMO מדווח לוול סטריט, התמריץ לדחות טיפול הוא מבני, לא מקרי.',
          },
        },
        medical_profession: {
          advocated_option_id: 'O_NONPROFIT_ONLY',
          rationale: {
            en: 'The AMA opposed all HMOs, but if managed care was coming regardless, physicians preferred nonprofit structures where clinical governance remained partly in physician hands. For-profit HMOs had a financial incentive to second-guess physician judgment on every costly procedure — a structural threat to professional autonomy the AMA could not ignore.',
            he: 'ה-AMA התנגדה לכל HMOs, אך אם הטיפול המנוהל היה מגיע בכל מקרה, רופאים העדיפו מבנים ללא כוונת רווח שבהם הניהול הקליני נשאר בחלקו בידי הרופאים. ל-HMOs הרווחיים היה תמריץ כלכלי לפקפק בשיקול הדעת הרפואי בכל הליך יקר — איום מבני על האוטונומיה המקצועית.',
          },
        },
        private_industry: {
          advocated_option_id: 'O_FORPROFIT_ALLOWED',
          rationale: {
            en: 'Insurance companies saw for-profit HMOs as the vehicle to enter managed care and access federal startup funds. Wall Street capital could build physician networks and hospital contracts far faster than nonprofit cooperatives. The Act as drafted permitted for-profit entities to qualify for federal certification and grants alongside non-profits — a permission the insurance lobby fought to preserve against Kennedy\'s push for a non-profit-focused, larger-scale federal program.',
            he: 'חברות ביטוח ראו ב-HMOs הרווחיים את הכלי להיכנס לטיפול המנוהל ולגשת לכספי ההפעלה הפדרליים. הון של וול סטריט יכול לבנות רשתות רופאים וחוזי בתי חולים הרבה יותר מהר מאגודות שיתופיות ללא כוונת רווח. החוק כפי שנוסח אפשר לגופים רווחיים להיות זכאים לאישור פדרלי ומענקים לצד ארגונים לא-למטרות-רווח — היתר שלובי הביטוח נאבק לשמר מול דחיפתו של קנדי לתוכנית פדרלית ממוקדת-מוסדות-ללא-כוונת-רווח ורחבה יותר בהיקפה.',
          },
        },
        public_health: {
          advocated_option_id: 'O_NONPROFIT_ONLY',
          rationale: {
            en: 'Paul Ellwood\'s original HMO concept — the "health maintenance organization" coinage — was built around prepaid group practice modeled on Kaiser Permanente. Public health researchers showed nonprofit HMOs produced better preventive care outcomes and lower administrative costs than fee-for-service. The public health community\'s preference for nonprofit models was unambiguous, and it was overridden.',
            he: 'הקונספט המקורי של Paul Ellwood — המונח "ארגון תחזוקת בריאות" — נבנה סביב תרגול קבוצתי משולם מראש בדגם Kaiser Permanente. חוקרי בריאות הציבור הראו ש-HMOs ללא כוונת רווח הפיקו תוצאות טיפול מניעתי טובות יותר ועלויות ניהול נמוכות יותר. העדפת קהילת בריאות הציבור למודלים ללא כוונת רווח הייתה חד משמעית — ונדחתה.',
          },
        },
      },
      party_deductions: {
        labor_consumer: {
          question: {
            en: 'Union members had employer-sponsored insurance through collective bargaining. Why did they still care whether HMOs were for-profit or nonprofit?',
            he: 'לחברי האיגוד היה ביטוח בחסות המעסיק דרך משא ומתן קיבוצי. מדוע בכל זאת אכפת להם אם ה-HMOs הם רווחיים או לא?',
          },
          options: [
            {
              thesis_id: 'lc_hmo_a',
              text: {
                en: 'The WAGE_FREEZE_TAX patch locked health benefits into the employment relationship — so whoever controlled the HMO structure controlled what workers\' negotiated benefits could actually purchase.',
                he: 'טלאי WAGE_FREEZE_TAX נעל הטבות בריאות לתוך קשר התעסוקה — כך שמי ששלט במבנה ה-HMO שלט במה שהטבות המשא ומתן של העובדים יכלו לרכוש בפועל.',
              },
              is_correct_if_patch_present: 'P_WAGE_FREEZE_TAX',
            },
            {
              thesis_id: 'lc_hmo_b',
              text: {
                en: 'Labor unions were philosophically opposed to private profit in any sector of the economy and applied that principle consistently to healthcare.',
                he: 'איגודי עבודה התנגדו פילוסופית לרווח פרטי בכל מגזר של הכלכלה והחילו עיקרון זה באופן עקבי על שירותי הבריאות.',
              },
              is_correct: false,
            },
            {
              thesis_id: 'lc_hmo_c',
              text: {
                en: 'Union leaders had personal investments in nonprofit healthcare cooperatives and stood to lose financially if for-profit HMOs displaced them.',
                he: 'מנהיגי האיגודים השקיעו אישית באגודות שיתופיות ללא כוונת רווח בתחום הבריאות ועמדו להפסיד כלכלית אם HMOs רווחיים ידחקו אותם.',
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        medical_profession: {
          question: {
            en: 'Given that the AMA had always opposed prepaid group practice, why would physicians prefer nonprofit HMOs over for-profit HMOs in 1973?',
            he: 'בהתחשב בכך שה-AMA תמיד התנגדה לתרגול קבוצתי משולם מראש, מדוע היו רופאים מעדיפים HMOs ללא כוונת רווח על פני HMOs רווחיים ב-1973?',
          },
          options: [
            {
              thesis_id: 'mp_hmo_a',
              text: {
                en: 'The FEE_FOR_SERVICE patch had made physician income inseparable from procedure volume — for-profit HMOs threatened that income stream by substituting utilization review for clinical judgment.',
                he: 'טלאי FEE_FOR_SERVICE הפך את הכנסת הרופא לבלתי נפרדת מנפח ההליכים — HMOs רווחיים איימו על זרם הכנסה זה על ידי החלפת בדיקת ניצול בשיקול דעת קליני.',
              },
              is_correct_if_patch_present: 'P_FEE_FOR_SERVICE',
            },
            {
              thesis_id: 'mp_hmo_b',
              text: {
                en: 'Physicians had philanthropic commitments to serving poor patients and believed nonprofit HMOs would cross-subsidize charity care more reliably.',
                he: 'לרופאים היו מחויבויות פילנתרופיות לשרת מטופלים עניים והאמינו ש-HMOs ללא כוונת רווח יסבסדו טיפול צדקה בצורה אמינה יותר.',
              },
              is_correct: false,
            },
            {
              thesis_id: 'mp_hmo_c',
              text: {
                en: 'The medical profession favored nonprofit structures because they had successfully lobbied to require physician majorities on nonprofit HMO boards.',
                he: 'המקצוע הרפואי העדיף מבנים ללא כוונת רווח מכיוון שלובבו בהצלחה לדרוש רוב רופאים בדירקטוריון של HMO ללא כוונת רווח.',
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        private_industry: {
          question: {
            en: 'Why were insurance companies — who already sold indemnity coverage — eager to enter the HMO market specifically as for-profit entities in 1973?',
            he: 'מדוע חברות ביטוח — שכבר מכרו כיסוי שיפוי — היו להוטות להיכנס לשוק ה-HMO ספציפית כגופים רווחיים ב-1973?',
          },
          options: [
            {
              thesis_id: 'pi_hmo_a',
              text: {
                en: 'The EMPLOYER_TIE patch created a captive market of employer groups — for-profit HMOs could compete for those groups using Wall Street capital to undercut nonprofit premium rates before building market dominance.',
                he: 'טלאי EMPLOYER_TIE יצר שוק שבוי של קבוצות מעסיקים — HMOs רווחיים יכלו להתחרות על אותן קבוצות באמצעות הון של וול סטריט כדי להוריד את תעריפי הפרמיה הלא רווחיים לפני בניית שליטה בשוק.',
              },
              is_correct_if_patch_present: 'P_EMPLOYER_TIE',
            },
            {
              thesis_id: 'pi_hmo_b',
              text: {
                en: 'Insurance companies opposed HMOs entirely but accepted for-profit provisions as a compromise to prevent the government from creating a single-payer system instead.',
                he: 'חברות ביטוח התנגדו לכל ה-HMOs אך קיבלו הוראות רווחיות כפשרה כדי למנוע מהממשלה ליצור מערכת תשלום יחיד במקום זאת.',
              },
              is_correct: false,
            },
            {
              thesis_id: 'pi_hmo_c',
              text: {
                en: 'For-profit status was primarily a governance preference — insurers believed publicly traded HMOs would be more transparent and accountable than cooperative structures.',
                he: 'מעמד רווחי היה בעיקר העדפה ממשלית — מבטחים האמינו ש-HMOs הנסחרים בבורסה יהיו שקופים ואחראים יותר ממבנים שיתופיים.',
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        public_health: {
          question: {
            en: 'Public health researchers had evidence that nonprofit HMOs outperformed fee-for-service on preventive care. Why was that evidence insufficient to block for-profit entry?',
            he: 'לחוקרי בריאות הציבור היו ראיות ש-HMOs ללא כוונת רווח עלו על שירות בתשלום בטיפול מניעתי. מדוע ראיות אלה לא היו מספיקות לחסימת כניסת גופים רווחיים?',
          },
          options: [
            {
              thesis_id: 'ph_hmo_a',
              text: {
                en: 'The DUAL_SYSTEM patch had already normalized the principle that private markets, not public evidence, set the terms of American healthcare organization.',
                he: 'טלאי DUAL_SYSTEM כבר ביסס את העיקרון שהשווקים הפרטיים, לא ראיות ציבוריות, קובעים את תנאי ארגון שירותי הבריאות האמריקאי.',
              },
              is_correct_if_patch_present: 'P_DUAL_SYSTEM',
            },
            {
              thesis_id: 'ph_hmo_b',
              text: {
                en: 'Public health researchers lacked credible data — the Kaiser model was too new and regionally specific to draw national policy conclusions from its outcomes.',
                he: 'לחוקרי בריאות הציבור לא היו נתונים אמינים — מודל Kaiser היה חדש ומאזורי מדי כדי להסיק ממנו מסקנות מדיניות לאומיות.',
              },
              is_correct: false,
            },
            {
              thesis_id: 'ph_hmo_c',
              text: {
                en: 'Public health agencies supported for-profit entry because they believed market competition would drive down premiums faster than nonprofit governance reforms.',
                he: 'סוכנויות בריאות הציבור תמכו בכניסה הרווחית מכיוון שהאמינו שהתחרות בשוק תוריד את הפרמיות מהר יותר מרפורמות ניהוליות ללא כוונת רווח.',
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
      },
      historical_truth_node: {
        historical_choice_id: 'O_FORPROFIT_ALLOWED',
        narrative_reveal: {
          en: "For-profit HMOs were allowed to qualify alongside non-profits, and after federal grants were cut in 1981 pushed HMOs toward Wall Street capital, they eventually came to dominate the market. By the 1990s, the original logic — capitated payments align incentives with keeping patients healthy — had been replaced by a different logic: denying care is more profitable than providing it. The 'managed care backlash' of the mid-1990s was specifically about for-profit insurer decisions: denial of coverage for hospital stays, prior authorization requirements for specialist visits, 'gag clauses' preventing doctors from telling patients about non-covered treatments. This backlash — gag-clause fights, patients'-bill-of-rights battles — came *after* Clinton's 1993–94 attempt had already failed; the opening for reform in 1993 came from the cost crisis and the 1991 Wofford upset, not from a backlash that hadn't happened yet. The unmanaged cost curve is what eventually set the stage for the ACA.",
          he: "ה-HMOs למטרות-רווח הורשו להיות זכאים לצד ארגונים לא-למטרות-רווח, ולאחר שביטול המענקים הפדרליים ב-1981 דחף HMOs לעבר הון וול סטריט, הם הגיעו בסופו של דבר לשלוט בשוק. עד שנות ה-90, ההיגיון המקורי — תשלומי קפיטציה מתאימים תמריצים לשמירה על בריאות מטופלים — הוחלף בהיגיון שונה: סירוב טיפול רווחי יותר ממתן טיפול. 'תגובת הנגד על הטיפול המנוהל' של אמצע שנות ה-90 הייתה ספציפית לגבי החלטות מבטח למטרות-רווח: סירוב כיסוי לאשפוז בבית חולים, דרישות אישור מוקדם לביקורי מומחים, 'סעיפי השתקה' המונעים מרופאים לספר למטופלים על טיפולים שאינם מכוסים. תגובת נגד זו — מאבקי סעיפי השתקה, קרבות 'מגילת זכויות המטופלים' — הגיעה *אחרי* שניסיון קלינטון של 1993–94 כבר נכשל; הפתיחה לרפורמה ב-1993 נבעה ממשבר העלויות ומהפתעת הבחירות של וופורד ב-1991, לא מתגובת נגד שעדיין לא קרתה. עקומת העלויות הבלתי-מנוהלת היא זו שהניחה בסופו של דבר את הבסיס לחוק הטיפול הסביר.",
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
      year: 1985,
      topic: { en: 'Should ERISA Preempt State Regulation of Self-Insured Plans?', he: 'האם ERISA צריך לבטל רגולציה ממלכתית על תוכניות שמבטחות-עצמן?' },
      characters_involved: [],
      revealed_relationships: [
        { from: 'IG_LABOR', to: 'ORG_PRIVATE_INSURERS', type: 'opposed' },
      ],
      the_historical_dilemma: {
        en: "Year: 1985. Massachusetts law requires health insurance policies to cover mental health treatment on equal terms with physical illness. Metropolitan Life Insurance Co., which underwrites a Massachusetts employer's health plan, refuses to comply — arguing that ERISA's Section 514 preempts state regulation of employer benefit plans entirely. Massachusetts points to ERISA's own savings clause, which lets states keep 'regulating insurance' even for employer-sponsored plans. The case reaches the Supreme Court: does the savings clause preserve state mandated-benefit laws for insured plans, while the deemer clause still shields employers who self-insure from state reach altogether? Both readings have real institutional backers. What did the Court decide?",
        he: 'שנה: 1985. חוק מסצ\'וסטס מחייב פוליסות ביטוח בריאות לכסות טיפול נפשי בתנאים שווים למחלה גופנית. חברת הביטוח Metropolitan Life, המבטחת תוכנית בריאות של מעסיק במסצ\'וסטס, מסרבת לציית — בטענה שסעיף 514 של ERISA מבטל לחלוטין רגולציה ממלכתית על תוכניות הטבות מעסיק. מסצ\'וסטס מצביעה על סעיף ה"הצלה" של ERISA עצמו, המאפשר למדינות להמשיך "לווסת ביטוח" גם עבור תוכניות בחסות מעסיק. התיק מגיע לבית המשפט העליון: האם סעיף ההצלה משמר חוקי הטבות מנדטוריים ממלכתיים עבור תוכניות מבוטחות, בעוד סעיף ה"התייחסות" (deemer clause) עדיין מגן על מעסיקים שמבטחים-עצמם מפני נגיעה ממלכתית לחלוטין? לשתי הפרשנויות יש תומכים מוסדיים אמיתיים. מה פסק בית המשפט?',
      },
      options: {
        O_STATE_AUTHORITY: {
          title: { en: 'States Retain Authority to Regulate All Employer Health Plans', he: 'מדינות שומרות על סמכות לוויסות כל תוכניות בריאות המעסיק' },
          represented_interest: { en: 'NAIC + state legislatures — preserve the savings clause', he: 'NAIC + מחוקקים ממלכתיים — לשמר את סעיף ההצלה' },
        },
        O_ERISA_PREEMPT: {
          title: { en: 'ERISA Preempts All State Regulation of Self-Insured Plans', he: 'ERISA מבטל את כל הרגולציה הממלכתית על תוכניות שמבטחות-עצמן' },
          represented_interest: { en: 'Business Roundtable + large self-insured employers — defend the deemer clause', he: 'שולחן הנגולה העסקי + מעסיקים גדולים שמבטחים-עצמם — להגן על סעיף ההתייחסות' },
        },
      },
      party_positions: {
        labor_consumer: {
          advocated_option_id: 'O_ERISA_PREEMPT',
          rationale: {
            en: 'By 1985, many union health plans — especially the multiemployer Taft-Hartley trust funds jointly run by unions and employers in construction, trucking, and other trades where workers moved between jobs and states — had become self-insured. For those funds, the deemer clause was not a defeat but a lifeline: it let one national plan design apply uniformly to a mobile membership, instead of forcing trustees to comply with a different state mandate in every jurisdiction a member happened to work. That structural interest, not a miscalculation about pensions, is what put organized labor\'s largest self-insured funds on the side of broad preemption.',
            he: 'עד 1985, תוכניות בריאות רבות של איגודים — בעיקר קרנות נאמנות רב-מעסיקיות מסוג Taft-Hartley המנוהלות במשותף על ידי איגודים ומעסיקים בענפי בנייה, הובלה ותחומים נוספים שבהם עובדים עברו בין עבודות ומדינות — הפכו למבטחות-עצמן. עבור קרנות אלה, סעיף ההתייחסות לא היה תבוסה אלא הצלה: הוא אפשר לתוכנית לאומית אחת לחול באופן אחיד על חברות ניידת, במקום לחייב את הנאמנים לציית למנדט ממלכתי שונה בכל תחום שיפוט שבו עבד חבר. אינטרס מבני זה, ולא טעות חישוב לגבי פנסיות, הוא מה שהעמיד את הקרנות הגדולות ביותר המבוטחות-עצמן של העבודה המאורגנת בצד הפטור הרחב.',
          },
        },
        medical_profession: {
          advocated_option_id: 'O_STATE_AUTHORITY',
          rationale: {
            en: 'State medical societies had cultivated working relationships with state insurance commissioners over decades. State coverage mandates — psychiatric care, chiropractic, maternity — were often won through state-level physician lobbying, and Massachusetts\' mental-health-parity mandate was exactly this kind of win. Physicians backed the savings-clause reading because it kept those mandates enforceable against insured plans; the deemer clause still let self-insured employers strip the same mandates entirely, eliminating guaranteed coverage for services physicians had spent years securing.',
            he: 'האגודות הרפואיות הממלכתיות פיתחו קשרי עבודה עם נציבי ביטוח ממלכתיים לאורך עשרות שנים. מנדטי כיסוי ממלכתיים — טיפול פסיכיאטרי, כירופרקטיקה, לידה — נוצחו לעתים קרובות דרך לוביינג רופאים ברמה הממלכתית, ומנדט שוויון בריאות הנפש של מסצ\'וסטס היה בדיוק ניצחון כזה. הרופאים תמכו בפרשנות סעיף ההצלה מכיוון שהיא שמרה על אכיפת מנדטים אלה כנגד תוכניות מבוטחות; סעיף ההתייחסות עדיין אפשר למעסיקים המבוטחים עצמאית להסיר את אותם מנדטים לחלוטין, ובכך לבטל כיסוי מובטח לשירותים שרופאים הקדישו שנים להבטיח.',
          },
        },
        private_industry: {
          advocated_option_id: 'O_ERISA_PREEMPT',
          rationale: {
            en: 'Large multistate employers operating in dozens of states faced a patchwork of conflicting state insurance mandates. The Business Roundtable filed amicus briefs in Met Life urging the broadest possible deemer-clause reading, precisely because a firm reading of the savings clause would still leave self-insured employers exposed to preemption doubts state by state. A clean national rule — no state mandates reach self-insured plans, period — was worth more than winning any single state\'s case.',
            he: 'מעסיקים גדולים הפועלים בעשרות מדינות עמדו בפני פסיפס של מנדטי ביטוח ממלכתיים סותרים. שולחן הנגולה העסקי הגיש תזכירי amicus בתיק Met Life שדרשו את הפרשנות הרחבה ביותר האפשרית של סעיף ההתייחסות, בדיוק מכיוון שפרשנות מוצקה של סעיף ההצלה עדיין הייתה משאירה מעסיקים המבוטחים עצמאית חשופים לספקות פטור ממדינה למדינה. כלל לאומי נקי — שום מנדט ממלכתי לא מגיע לתוכניות המבוטחות עצמאית, נקודה — היה שווה יותר מניצחון בתיק בודד של מדינה אחת.',
          },
        },
        public_health: {
          advocated_option_id: 'O_STATE_AUTHORITY',
          rationale: {
            en: 'State health departments had used insurance regulation as a public health instrument for decades — mandating coverage of vaccines, mental health treatment, and substance abuse services, exactly the kind of mandate at stake in Met Life. Self-insured employer plans covered a growing share of private-sector workers. A ruling that the deemer clause reached those plans would remove the primary regulatory lever over their coverage, making it impossible to use insurance mandates as a public health tool for most of the working-age population.',
            he: 'מחלקות בריאות ממלכתיות השתמשו ברגולציה של ביטוח כאמצעי בריאות הציבור עשרות שנים — הורו על כיסוי חיסונים, טיפול בבריאות נפש ושירותי שימוש בסמים, בדיוק מהסוג שהיה על הפרק בתיק Met Life. תוכניות מעסיק המבוטחות עצמאית כיסו נתח הולך וגדל מהעובדים במגזר הפרטי. פסיקה לפיה סעיף ההתייחסות מגיע גם לתוכניות אלה הייתה מסירה את המנוף הרגולטורי העיקרי על כיסוי אותם עובדים.',
          },
        },
      },
      party_deductions: {
        labor_consumer: {
          question: {
            en: 'Why did many union health plans end up backing the broad, deemer-clause reading of ERISA in the Met Life case, even though it could strip state benefit mandates unions had fought to win?',
            he: 'מדוע תוכניות בריאות רבות של איגודים תמכו בפרשנות הרחבה של סעיף ההתייחסות ב-ERISA בתיק Met Life, למרות שהיא עלולה לבטל מנדטי הטבות ממלכתיים שהאיגודים נלחמו לזכות בהם?',
          },
          options: [
            {
              thesis_id: 'lc_erisa_a',
              text: {
                en: 'The WAGE_FREEZE_TAX patch had made tax-exempt health benefits central to union bargaining, and by the 1980s many of the resulting multiemployer Taft-Hartley trust funds — covering members who moved between states and employers — had become self-insured. For those funds, the deemer clause meant one uniform national plan design instead of fifty conflicting state mandates.',
                he: 'טלאי WAGE_FREEZE_TAX הפך הטבות בריאות פטורות ממס למרכזיות במו"מ של האיגודים, ועד שנות ה-80 קרנות נאמנות רב-מעסיקיות רבות מסוג Taft-Hartley — המכסות חברים שעברו בין מדינות ומעסיקים — הפכו למבטחות-עצמן. עבור קרנות אלה, סעיף ההתייחסות משמעו תוכנית לאומית אחידה אחת במקום חמישים מנדטים ממלכתיים סותרים.',
              },
              is_correct_if_patch_present: 'P_WAGE_FREEZE_TAX',
            },
            {
              thesis_id: 'lc_erisa_b',
              text: {
                en: 'Unions believed federal law would always be more generous than state law, so federal preemption guaranteed stronger protections than any state could provide.',
                he: 'האיגודים האמינו שהחוק הפדרלי תמיד יהיה נדיב יותר מהחוק הממלכתי, ולכן הפטור הפדרלי הבטיח הגנות חזקות יותר ממה שכל מדינה יכולה לספק.',
              },
              is_correct: false,
            },
            {
              thesis_id: 'lc_erisa_c',
              text: {
                en: 'Every union health plan was individually negotiated with a single employer, so state benefit mandates never affected union members and unions had no stake in the preemption question either way.',
                he: 'כל תוכנית בריאות של איגוד נוהלה במשא ומתן בנפרד מול מעסיק בודד, כך שמנדטים ממלכתיים מעולם לא השפיעו על חברי האיגוד ולאיגודים לא היה אינטרס בשאלת הפטור בכל מקרה.',
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        medical_profession: {
          question: {
            en: 'State-level physician lobbying had won benefit mandates over decades. What made those state-level wins vulnerable to a broad ERISA deemer-clause ruling in a case like Met Life?',
            he: 'לוביינג רופאים ברמה הממלכתית זכה במנדטי הטבות לאורך עשרות שנים. מה הפך את הניצחונות הממלכתיים האלה לפגיעים בפני פסיקת סעיף התייחסות רחבה של ERISA בתיק כמו Met Life?',
          },
          options: [
            {
              thesis_id: 'mp_erisa_a',
              text: {
                en: 'The EMPLOYER_TIE patch had shifted most private coverage into employer-sponsored plans — once those plans self-insured, a broad deemer-clause reading would make state mandates physicians had lobbied for legally unenforceable against the dominant plan type, even if the savings clause preserved them for insured plans.',
                he: 'טלאי EMPLOYER_TIE העביר את רוב הכיסוי הפרטי לתוכניות בחסות מעסיק — ברגע שאותן תוכניות ביטחו עצמן, פרשנות רחבה של סעיף ההתייחסות הייתה הופכת מנדטים ממלכתיים שרופאים לובבו להם לבלתי אכיפים מבחינה משפטית כנגד סוג התוכנית הדומיננטי, גם אם סעיף ההצלה שימר אותם עבור תוכניות מבוטחות.',
              },
              is_correct_if_patch_present: 'P_EMPLOYER_TIE',
            },
            {
              thesis_id: 'mp_erisa_b',
              text: {
                en: 'State insurance commissioners had become hostile to physician mandates under pressure from consumer groups who wanted lower premiums without required benefits.',
                he: 'נציבי ביטוח ממלכתיים הפכו עוינים למנדטי רופאים תחת לחץ מקבוצות צרכנים שרצו פרמיות נמוכות יותר ללא הטבות נדרשות.',
              },
              is_correct: false,
            },
            {
              thesis_id: 'mp_erisa_c',
              text: {
                en: 'The AMA had agreed to trade state benefit mandates for federal malpractice reform protections, accepting ERISA preemption as part of a broader political deal.',
                he: 'ה-AMA הסכימה להחליף מנדטי הטבות ממלכתיים בהגנות רפורמה פדרלית של רשלנות רפואית, וקיבלה פטור ERISA כחלק מעסקה פוליטית רחבה יותר.',
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        private_industry: {
          question: {
            en: 'Why did large employers want federal preemption of state insurance law rather than simply lobbying each state legislature to repeal mandates they disliked?',
            he: 'מדוע רצו מעסיקים גדולים פטור פדרלי מחוק ביטוח ממלכתי במקום פשוט ללובות בכל מחוקק ממלכתי לבטל מנדטים שלא אהבו?',
          },
          options: [
            {
              thesis_id: 'pi_erisa_a',
              text: {
                en: 'The EMPLOYER_TIE patch had created national workforces employed by multistate firms — maintaining 50 different benefit structures for one workforce was administratively impossible, making uniform federal preemption more valuable than any single state win.',
                he: 'טלאי EMPLOYER_TIE יצר כוחות עבודה לאומיים המועסקים על ידי חברות רב-ממלכתיות — שמירה על 50 מבני הטבות שונים לכוח עבודה אחד הייתה בלתי אפשרית מבחינה ניהולית, מה שהפך פטור פדרלי אחיד לבעל ערך רב יותר מכל ניצחון ממלכתי בודד.',
              },
              is_correct_if_patch_present: 'P_EMPLOYER_TIE',
            },
            {
              thesis_id: 'pi_erisa_b',
              text: {
                en: 'Large employers had lost a series of state legislative battles over benefit mandates and turned to federal preemption as a last resort after exhausting their state lobbying options.',
                he: 'מעסיקים גדולים הפסידו סדרת קרבות מחוקקים ממלכתיים על מנדטי הטבות ופנו לפטור פדרלי כמוצא אחרון לאחר שמיצו את אפשרויות הלוביינג הממלכתיות שלהם.',
              },
              is_correct: false,
            },
            {
              thesis_id: 'pi_erisa_c',
              text: {
                en: 'Federal preemption was primarily sought to protect employers from state tort liability claims arising from coverage denials, not to eliminate benefit mandates.',
                he: 'הפטור הפדרלי נחפש בעיקר להגן על מעסיקים מתביעות אחריות עוולה ממלכתיות הנובעות מדחיות כיסוי, לא לבטל מנדטי הטבות.',
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        public_health: {
          question: {
            en: 'Public health departments had long used insurance mandates as a regulatory tool. Why was ERISA preemption a particularly damaging blow to that strategy?',
            he: 'מחלקות בריאות הציבור השתמשו זה מכבר במנדטי ביטוח ככלי רגולטורי. מדוע פטור ERISA היה מכה מזיקה במיוחד לאסטרטגיה זו?',
          },
          options: [
            {
              thesis_id: 'ph_erisa_a',
              text: {
                en: 'The EMPLOYER_TIE and WAGE_FREEZE_TAX patches together had made employer-sponsored plans the dominant coverage vehicle for working-age adults — preempting state authority over those plans meant losing regulatory reach over most of the insured population.',
                he: 'טלאי EMPLOYER_TIE ו-WAGE_FREEZE_TAX יחד הפכו תוכניות בחסות מעסיק לכלי הכיסוי הדומיננטי עבור מבוגרים בגיל עבודה — פטור הסמכות הממלכתית על אותן תוכניות פירושו אובדן טווח רגולטורי על רוב האוכלוסייה המבוטחת.',
              },
              is_correct_if_patch_present: 'P_EMPLOYER_TIE',
            },
            {
              thesis_id: 'ph_erisa_b',
              text: {
                en: 'ERISA also preempted state public health laws directly, stripping health departments of authority to conduct inspections and enforce sanitation codes.',
                he: 'ERISA גם פטרה ישירות חוקי בריאות ציבור ממלכתיים, ושללה ממחלקות הבריאות סמכות לבצע פיקוח ולאכוף קודי תברואה.',
              },
              is_correct: false,
            },
            {
              thesis_id: 'ph_erisa_c',
              text: {
                en: 'The public health community actually supported ERISA preemption because they hoped a federal insurance framework would eventually create nationally uniform preventive care requirements.',
                he: 'קהילת בריאות הציבור תמכה בפועל בפטור ERISA מכיוון שקיוותה שמסגרת ביטוח פדרלית תיצור בסופו של דבר דרישות טיפול מניעתי אחידות לאומיות.',
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
      },
      historical_truth_node: {
        historical_choice_id: 'O_ERISA_PREEMPT',
        narrative_reveal: {
          en: "In Metropolitan Life Insurance Co. v. Massachusetts (1985), the Supreme Court ruled unanimously for Massachusetts on the narrow question before it: a mandated-benefit law is a law 'regulating insurance,' saved from preemption by ERISA's own savings clause — so insured employer plans, like the one Met Life underwrote, had to comply. But the same opinion laid out the deemer clause's separate, harsher logic: because a self-insured plan is never 'deemed' an insurance company, the savings clause never reaches it at all. Self-insured employers stayed completely outside state insurance regulation, no matter how comprehensive the state mandate. The practical result was a one-way door: large employers had every incentive to stop buying insurance and self-insure instead — and did so at scale. By 2023, 65% of covered workers are in self-insured plans subject only to federal ERISA, not state insurance law. Every state that has tried to require comprehensive benefits since Met Life wins the legal argument and still achieves only partial coverage: the majority of workers escape the mandate through the deemer clause the case left untouched.",
          he: "בתיק Metropolitan Life Insurance Co. נגד מסצ'וסטס (1985), בית המשפט העליון פסק פה אחד לטובת מסצ'וסטס בשאלה הצרה שעמדה לפניו: חוק הטבות מנדטורי הוא חוק 'המווסת ביטוח', ומוצל מפני פטור על ידי סעיף ההצלה של ERISA עצמו — כך שתוכניות מעסיק מבוטחות, כמו זו ש-Met Life ביטחה, נדרשו לציית. אבל אותה פסיקה גם פרשה את ההיגיון הנפרד והקשוח יותר של סעיף ההתייחסות: מכיוון שתוכנית שמבטחת-עצמה לעולם אינה 'נחשבת' לחברת ביטוח, סעיף ההצלה כלל לא מגיע אליה. מעסיקים שמבטחים-עצמם נשארו לגמרי מחוץ לרגולציית ביטוח ממלכתית, לא משנה כמה מקיף המנדט הממלכתי. התוצאה המעשית הייתה דלת חד-כיוונית: למעסיקים גדולים היה כל תמריץ להפסיק לקנות ביטוח ולעבור לביטוח-עצמי — וכך עשו בקנה מידה גדול. עד 2023, 65% מהעובדים המכוסים נמצאים בתוכניות שמבטחות-עצמן הכפופות רק ל-ERISA הפדרלי — לא לחוק ביטוח ממלכתי. כל מדינה שניסתה לדרוש הטבות מקיפות מאז Met Life מנצחת בטיעון המשפטי ועדיין משיגה כיסוי חלקי בלבד: רוב העובדים נמלטים מהמנדט דרך סעיף ההתייחסות שהתיק השאיר ללא נגיעה.",
        },
        structural_debt_generated: {
          patch_id: 'P_ERISA_PREEMPTION',
          patch_name: { en: 'ERISA Self-Insured Plan Preemption (Confirmed 1985)', he: 'פטור תוכנית שמבטחת-עצמה ERISA (אושר 1985)' },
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
      characters_involved: [],
      revealed_relationships: [
        { from: 'ORG_PRIVATE_INSURERS', to: 'IG_LABOR', type: 'opposed' },
        { from: 'ORG_AMA', to: 'IG_LABOR', type: 'opposed' },
      ],
      the_historical_dilemma: {
        en: "Year: 1993. The Clinton Health Security Act proposes universal coverage through 'managed competition' — everyone joins regional health alliances that purchase from competing private insurers; individual mandate; employer mandate. The Heritage Foundation had floated an individual-mandate framework of its own in 1989. Every major interest group initially signals openness. Then the industry coalitions mobilize. What actually happened?",
        he: 'שנה: 1993. חוק ביטחון הבריאות של קלינטון מציע כיסוי אוניברסלי דרך "תחרות מנוהלת" — כולם מצטרפים לברית בריאות אזורית שרוכשת ממבטחים פרטיים מתחרים; מנדט יחיד; מנדט מעסיק. קרן הריטג\' הציעה מסגרת מבוססת-מנדט יחיד משלה כבר ב-1989. כל קבוצת אינטרס ראשית מסמנת פתיחות תחילה. ואחר כך קואליציות התעשייה מגייסות. מה קרה בפועל?',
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
      party_positions: {
        labor_consumer: {
          advocated_option_id: 'O_PASS_CLINTONCARE',
          rationale: {
            en: 'The AFL-CIO had supported national health insurance since 1945. The Health Security Act\'s employer mandate was the culmination of labor\'s core demand: that coverage should not be contingent on employment status. Universal coverage would also eliminate the "job lock" phenomenon — workers staying in bad jobs for fear of losing health insurance — which the EMPLOYER_TIE patch had made a permanent feature of American working life.',
            he: 'ה-AFL-CIO תמך בביטוח בריאות לאומי מאז 1945. מנדט המעסיק של חוק ביטחון הבריאות היה שיא הדרישה המרכזית של העבודה: שהכיסוי לא יהיה מותנה במעמד תעסוקתי. כיסוי אוניברסלי יבטל גם את תופעת "נעילת העבודה" — עובדים הנשארים בעבודות רעות מחשש לאבד ביטוח בריאות — שטלאי EMPLOYER_TIE הפך לתכונה קבועה של חיי העבודה האמריקאים.',
          },
        },
        medical_profession: {
          advocated_option_id: 'O_KILL_CLINTONCARE',
          rationale: {
            en: 'The AMA opposed the Health Security Act\'s regional health alliances, which would have aggregated purchasing power to negotiate physician fee schedules. The FEE_FOR_SERVICE patch had delivered decades of uncapped physician income growth; the alliances threatened to cap it. The AMA\'s opposition was quieter than in 1965 but structurally identical: any system that gave a payer monopsony power over physician fees was unacceptable.',
            he: 'ה-AMA התנגדה לברית הבריאות האזורית של חוק ביטחון הבריאות, שהיה לה כוח רכישה מצטבר לניהול משא ומתן על לוחות שכר רופאים. טלאי FEE_FOR_SERVICE סיפק עשרות שנים של צמיחת הכנסת רופא בלתי מוגבלת; הבריתות איימו להגביל זאת. התנגדות ה-AMA הייתה שקטה יותר מב-1965 אך זהה מבחינה מבנית: כל מערכת שנתנה לרוכש כוח מונופסון על שכר רופאים הייתה בלתי מקובלת.',
          },
        },
        private_industry: {
          advocated_option_id: 'O_KILL_CLINTONCARE',
          rationale: {
            en: 'HIAA — representing small and medium insurers threatened by managed competition alliances — funded the "Harry and Louise" advertising campaign. NFIB led small business opposition to employer mandates. Large employers were split but mostly opposed the cost and complexity. The insurance industry read the bill correctly: regional alliances with purchasing power would compress insurer margins and force consolidation on unfavorable terms.',
            he: 'HIAA — המייצגת מבטחים קטנים ובינוניים שאיומים על ידי ברית התחרות המנוהלת — מימנה את קמפיין הפרסום "הארי ולואיז". NFIB הוביל את התנגדות העסקים הקטנים למנדטי מעסיקים. מעסיקים גדולים היו מפוצלים אך רובם התנגדו לעלות ולמורכבות. תעשיית הביטוח קראה את הצעת החוק נכון: בריתות אזוריות עם כוח רכישה יכווצו מרווחי המבטח ויאלצו איחוד בתנאים בלתי נוחים.',
          },
        },
        public_health: {
          advocated_option_id: 'O_PASS_CLINTONCARE',
          rationale: {
            en: 'Nearly forty million uninsured Americans by 1993 — over 15% of the country — constituted a public health emergency the AIDS crisis had made undeniable. The Health Security Act\'s prevention provisions, community health center funding, and mandated mental health and substance abuse coverage addressed longstanding public health priorities. Surgeon General Joycelyn Elders championed the bill openly. The public health community saw defeat of the bill as a catastrophic missed opportunity.',
            he: 'כמעט 40 מיליון אמריקאים ללא ביטוח עד 1993 — למעלה מ-15% מהמדינה — היוו מצב חירום של בריאות הציבור שמשבר האיידס הפך לבלתי ניתן להכחשה. הוראות המניעה של חוק ביטחון הבריאות, מימון מרכזי הבריאות הקהילתיים וכיסוי בריאות נפש ושימוש בסמים המנודה טיפלו בסדרי עדיפויות ארוכי שנים של בריאות הציבור. מנכ"ל שירותי הבריאות Joycelyn Elders אמצה את הצעת החוק בגלוי. קהילת בריאות הציבור ראתה בתבוסת הצעת החוק הזדמנות שהוחמצה באופן קטסטרופלי.',
          },
        },
      },
      party_deductions: {
        labor_consumer: {
          question: {
            en: 'The AFL-CIO supported the Health Security Act despite already having won employer-sponsored coverage for most union members. What structural problem made universal coverage still urgent for labor in 1993?',
            he: 'ה-AFL-CIO תמך בחוק ביטחון הבריאות למרות שכבר זכה בכיסוי בחסות מעסיק עבור רוב חברי האיגוד. איזה בעיה מבנית הפכה כיסוי אוניברסלי לדחוף עדיין עבור העבודה ב-1993?',
          },
          options: [
            {
              thesis_id: 'lc_cc_a',
              text: {
                en: 'The EMPLOYER_TIE patch had bound health coverage to employment itself — meaning workers who struck, were laid off, or changed jobs lost coverage, giving employers structural leverage over labor action that unions needed to break.',
                he: 'טלאי EMPLOYER_TIE קשר את כיסוי הבריאות לתעסוקה עצמה — כלומר עובדים שעשו שביתה, פוטרו או שינו עבודות איבדו כיסוי, מה שנתן למעסיקים מנוף מבני על פעולת העבודה שהאיגודים היו צריכים לשבור.',
              },
              is_correct_if_patch_present: 'P_EMPLOYER_TIE',
            },
            {
              thesis_id: 'lc_cc_b',
              text: {
                en: 'Labor unions had lost most of their collective bargaining agreements covering health benefits during the Reagan-era deregulation and needed a legislative substitute.',
                he: 'איגודי עבודה איבדו את רוב הסכמי המשא ומתן הקיבוצי שלהם המכסים הטבות בריאות במהלך דה-רגולציית עידן רייגן והיו זקוקים לתחליף חקיקתי.',
              },
              is_correct: false,
            },
            {
              thesis_id: 'lc_cc_c',
              text: {
                en: 'Union members\' health premiums had risen so fast under managed care HMOs that even covered workers were effectively uninsured due to unaffordable cost-sharing.',
                he: 'פרמיות הבריאות של חברי האיגוד עלו כל כך מהר תחת HMOs הטיפול המנוהל שאפילו עובדים מכוסים היו למעשה בלתי מבוטחים עקב חלוקת עלויות בלתי סבירה.',
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        medical_profession: {
          question: {
            en: 'The AMA had accepted Medicare in 1965 after initial opposition. Why did they oppose the Health Security Act in 1993 rather than negotiate their way into it?',
            he: 'ה-AMA קיבלה את Medicare ב-1965 לאחר התנגדות ראשונית. מדוע התנגדו לחוק ביטחון הבריאות ב-1993 במקום לנהל משא ומתן לתוכו?',
          },
          options: [
            {
              thesis_id: 'mp_cc_a',
              text: {
                en: 'The FEE_FOR_SERVICE patch had protected physician income under Medicare — regional alliances in the Health Security Act would have replaced individual fee negotiation with collective purchasing power that physicians could not bargain around.',
                he: 'טלאי FEE_FOR_SERVICE הגן על הכנסת הרופא תחת Medicare — הבריתות האזוריות בחוק ביטחון הבריאות היו מחליפות את משא ומתן העמלות האינדיבידואלי בכוח רכישה קולקטיבי שרופאים לא יכלו לנהל סביבו משא ומתן.',
              },
              is_correct_if_patch_present: 'P_FEE_FOR_SERVICE',
            },
            {
              thesis_id: 'mp_cc_b',
              text: {
                en: 'The AMA had learned from 1965 that accepting government health programs led inevitably to government control over medical education and licensing standards.',
                he: 'ה-AMA למדה מ-1965 שקבלת תוכניות בריאות ממשלתיות הובילה בהכרח לשליטה ממשלתית בחינוך רפואי ובסטנדרטי רישוי.',
              },
              is_correct: false,
            },
            {
              thesis_id: 'mp_cc_c',
              text: {
                en: 'By 1993 most physicians practiced through for-profit HMOs and opposed the Health Security Act because it threatened to nationalize those corporate structures.',
                he: 'עד 1993 רוב הרופאים עבדו דרך HMOs רווחיים והתנגדו לחוק ביטחון הבריאות מכיוון שאיים להלאים את אותם מבנים תאגידיים.',
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        private_industry: {
          question: {
            en: 'HIAA ran the Harry and Louise campaign against managed competition. What structural threat did the Clinton plan\'s regional alliances pose to the insurance industry?',
            he: 'HIAA הפעילה את קמפיין הארי ולואיז נגד תחרות מנוהלת. איזה איום מבני הציבו הבריתות האזוריות של תוכנית קלינטון לתעשיית הביטוח?',
          },
          options: [
            {
              thesis_id: 'pi_cc_a',
              text: {
                en: 'Regional purchasing alliances would have aggregated the buying power of millions of enrollees, giving them negotiating leverage to compress insurer premiums — destroying the fragmented market structure that allowed for-profit insurers to operate with minimal price competition.',
                he: 'בריתות רכישה אזוריות היו מצברות את כוח הקנייה של מיליוני עמיתים, ונותנות להן מנוף משא ומתן לכווץ פרמיות המבטח — ומהרסות את מבנה השוק המפוצל שאפשר למבטחים רווחיים לפעול עם תחרות מחירים מינימלית.',
              },
              is_correct: true,
            },
            {
              thesis_id: 'pi_cc_b',
              text: {
                en: 'The Health Security Act would have eliminated private insurance entirely and replaced it with a single government payer, so the insurance industry had no choice but total opposition.',
                he: 'חוק ביטחון הבריאות היה מבטל לחלוטין את הביטוח הפרטי ומחליף אותו בתשלום ממשלתי יחיד, ולכן לתעשיית הביטוח לא הייתה ברירה אלא התנגדות מוחלטת.',
              },
              is_correct: false,
            },
            {
              // TRAP: sounds plausible because guaranteed-issue, community-rated
              // exchanges subsidized by the federal government are a real and
              // familiar policy — but that is the ACA's marketplace architecture
              // (P_ACA_PASSED, 2010), sixteen years after this 1994 vote. At deduction
              // time P_ACA_PASSED is not yet in activePatchIds, so this scores wrong —
              // rejecting it requires knowing the patch chain hasn't reached the ACA yet.
              thesis_id: 'pi_cc_c',
              text: {
                en: 'HIAA opposed managed competition because they saw it as the first step toward a fully federalized marketplace — guaranteed-issue, community-rated exchanges directly subsidized by Washington — the exact architecture the ACA would establish in 2010, which would eliminate actuarial underwriting as the industry\'s core competitive tool.',
                he: 'HIAA התנגדה לתחרות מנוהלת מכיוון שראתה בה צעד ראשון לקראת שוק בורסה פדרלי מלא — עם קבלה מובטחת ותמחור קהילתי הממומן ישירות על ידי וושינגטון — בדיוק המבנה שחוק הטיפול הסביר (ACA) יקים ב-2010, שיבטל את חיתום הביטוח האקטוארי ככלי התחרות המרכזי של התעשייה.',
              },
              trap_patch_id: 'P_ACA_PASSED',
            },
          ],
          points_value: 20,
        },
        public_health: {
          question: {
            en: 'Why did the public health community support the Health Security Act, given that it was based on market competition rather than a single public system?',
            he: 'מדוע קהילת בריאות הציבור תמכה בחוק ביטחון הבריאות, בהתחשב בכך שהיה מבוסס על תחרות שוק ולא על מערכת ציבורית אחת?',
          },
          options: [
            {
              thesis_id: 'ph_cc_a',
              text: {
                en: 'The DUAL_SYSTEM patch had established that single-payer was politically impossible in the US — universal coverage through any vehicle was more achievable than the perfect public system, and nearly 40 million uninsured was an immediate crisis that could not wait for ideal conditions.',
                he: 'טלאי DUAL_SYSTEM ביסס שתשלום יחיד בלתי אפשרי פוליטית בארה"ב — כיסוי אוניברסלי דרך כל כלי היה ניתן להשגה יותר מהמערכת הציבורית המושלמת, וכמעט 40 מיליון ללא ביטוח היה משבר מיידי שלא יכול היה לחכות לתנאים אידיאליים.',
              },
              is_correct_if_patch_present: 'P_DUAL_SYSTEM',
            },
            {
              thesis_id: 'ph_cc_b',
              text: {
                en: 'Public health researchers had conducted studies showing that managed competition systems produce better population health outcomes than single-payer systems in comparable countries.',
                he: 'חוקרי בריאות הציבור ערכו מחקרים המראים שמערכות תחרות מנוהלות מייצרות תוצאות בריאות אוכלוסייה טובות יותר ממערכות תשלום יחיד במדינות דומות.',
              },
              is_correct: false,
            },
            {
              thesis_id: 'ph_cc_c',
              text: {
                en: 'The public health community was divided — major public health organizations actively opposed the bill because its prevention provisions were underfunded relative to its curative care commitments.',
                he: 'קהילת בריאות הציבור הייתה מפוצלת — ארגוני בריאות ציבור מרכזיים התנגדו באופן פעיל לצעת החוק מכיוון שהוראות המניעה שלה היו ממומנות בחסר ביחס למחויבויות הטיפול הריפויי שלה.',
              },
              is_correct: false,
            },
          ],
          points_value: 20,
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
