import type { Era } from '../../types'

export const E_NEW_DEAL: Era = {
  id: 'E_NEW_DEAL',
  name: { en: 'The New Deal Era', he: 'עידן הניו דיל' },
  years: '1929 – 1945',
  theme_description: {
    en: 'The Great Depression destroys the mythology of the self-reliant American. FDR nearly includes universal health insurance in Social Security — but drops it to save the bill. A wartime IRS ruling then accidentally installs employer-based insurance so deeply that no subsequent actor can dislodge it.',
    he: 'השפל הגדול מחריב את המיתוס של האמריקאי הסומך על עצמו. רוזוולט כמעט כולל ביטוח בריאות אוניברסלי בביטוח הסוציאלי — אך משמיט אותו כדי להציל את הצעת החוק. פסיקת מס רכוש בזמן מלחמה ואז מכניסה ביטוח מבוסס-מעסיק כל כך עמוק שאף גורם עוקב לא יכול לעקור אותו.',
  },

  era_dashboard: {
    demographics: {
      infant_mortality_rate: { en: '39 per 1,000 live births (1945)', he: '39 לכל 1,000 לידות חי (1945)' },
      life_expectancy_us: { en: '65.9 years (1945)', he: '65.9 שנים (1945)' },
    },
    historical_charts: {
      CHART_LIFE_EXP: {
        chart_title: { en: 'US Life Expectancy vs. Global Average (Years)', he: 'תוחלת חיים בארה"ב לעומת ממוצע עולמי (שנים)' },
        axis_x_label: { en: 'Year', he: 'שנה' },
        axis_y_label: { en: 'Life Expectancy (Years)', he: 'תוחלת חיים (שנים)' },
        historical_data_up_to_now: {
          1840: { us_value: 38, global_value: 29 },
          1880: { us_value: 39.4, global_value: 31 },
          1900: { us_value: 47.3, global_value: 36 },
          1910: { us_value: 50.0, global_value: 38 },
          1920: { us_value: 54.1, global_value: 40 },
          1930: { us_value: 59.7, global_value: 42 },
          1940: { us_value: 62.9, global_value: 44 },
          1945: { us_value: 65.9, global_value: 46 },
        },
      },
      CHART_INFANT_MORT: {
        chart_title: { en: 'Infant Mortality Rate (per 1,000 live births)', he: 'שיעור תמותת תינוקות (לכל 1,000 לידות חי)' },
        axis_x_label: { en: 'Year', he: 'שנה' },
        axis_y_label: { en: 'Deaths per 1,000', he: 'מקרי מוות לכל 1,000' },
        historical_data_up_to_now: {
          1880: { us_value: 165, global_value: 210 },
          1900: { us_value: 120, global_value: 190 },
          1910: { us_value: 95, global_value: 175 },
          1920: { us_value: 86, global_value: 160 },
          1930: { us_value: 65, global_value: 145 },
          1940: { us_value: 47, global_value: 130 },
          1945: { us_value: 39, global_value: 120 },
        },
      },
      CHART_INSURED_RATE: {
        chart_title: { en: 'Share of Americans with Health Insurance (%)', he: 'חלק האמריקאים עם ביטוח בריאות (%)' },
        axis_x_label: { en: 'Year', he: 'שנה' },
        axis_y_label: { en: 'Insured (%)', he: 'מבוטחים (%)' },
        historical_data_up_to_now: {
          1929: { us_value: 3, global_value: 0 },
          1935: { us_value: 8, global_value: 0 },
          1940: { us_value: 18, global_value: 0 },
          1945: { us_value: 63, global_value: 0 },
        },
      },
    },
    geo_distribution: {
      state_political_geography: {
        TX: {
          state_name: { en: 'Texas', he: 'טקסס' },
          political_control: 'DEM',
          fill_color_hex: '#3b82f6',
          active_local_regulations: [
            {
              reg_id: 'TX_BAYLOR',
              title: { en: 'Baylor Hospital Plan Origin (1929)', he: 'מקור תוכנית בית חולים בית לור (1929)' },
              impact_description: {
                en: 'Justin Ford Kimball at Baylor University Hospital, Dallas, offered 1,300 schoolteachers 21 days of hospital care for 50¢/month — the template for Blue Cross and the entire employer-based insurance system.',
                he: 'ג\'סטין פורד קימבול בבית חולים אוניברסיטת בייטלור, דאלס, הציע ל-1,300 מורי בתי ספר 21 ימי טיפול בבית חולים תמורת 50 סנט לחודש — התבנית לביטוח כחול וכל מערכת הביטוח מבוסס-המעסיק.',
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
              reg_id: 'NY_WAGNER_MD',
              title: { en: 'Wagner-Murray-Dingell Bill Introduced (1943)', he: 'הצגת הצעת החוק ווגנר-מאריי-דינגל (1943)' },
              impact_description: {
                en: 'Senator Robert Wagner (NY) introduces the Wagner-Murray-Dingell Bill for national health insurance three times (1943, 1945, 1947). It dies each time — the AMA spends $1.5M lobbying against the 1949 version alone.',
                he: 'סנטור רוברט ווגנר (ניו יורק) מציג את הצעת החוק ווגנר-מאריי-דינגל לביטוח בריאות לאומי שלוש פעמים (1943, 1945, 1947). היא מתה בכל פעם — ה-AMA מוציא 1.5 מיליון דולר לובינג נגד הגרסה של 1949 בלבד.',
              },
            },
          ],
        },
        PA: {
          state_name: { en: 'Pennsylvania', he: 'פנסילבניה' },
          political_control: 'REP',
          fill_color_hex: '#ef4444',
          active_local_regulations: [
            {
              reg_id: 'PA_BLUE_CROSS',
              title: { en: 'Blue Cross Plan Expands (1939)', he: 'הרחבת תוכנית הכחול הצלב (1939)' },
              impact_description: {
                en: 'Pennsylvania Blue Cross enrolls 300,000 members by 1939. The AHA Hospital Service Plan Commission formally adopts the Blue Cross symbol — locking in hospital-friendly benefit design (service benefits, not cash indemnity).',
                he: 'ביטוח כחול הצלב בפנסילבניה רושם 300,000 חברים עד 1939. ועדת תוכנית שירות בית החולים של AHA אמצה רשמית את הסמל הכחול הצלב — ונועלת בעיצוב הטבות ידידותי לבתי חולים (הטבות שירות, לא פיצוי מזומן).',
              },
            },
          ],
        },
        OH: {
          state_name: { en: 'Ohio', he: 'אוהיו' },
          political_control: 'REP',
          fill_color_hex: '#ef4444',
          active_local_regulations: [
            {
              reg_id: 'OH_CIO_BARGAIN',
              title: { en: 'CIO Steel Industry Bargaining (1944)', he: 'מיקוח בתעשיית הפלדה של CIO (1944)' },
              impact_description: {
                en: "Ohio steel workers gain employer-paid health benefits through CIO collective bargaining — the model that becomes America's default healthcare delivery system when Congress refuses national insurance.",
                he: 'עובדי פלדה באוהיו זוכים בהטבות בריאות מסובסדות-מעסיק דרך מיקוח קיבוצי של CIO — המודל שהופך למערכת ברירת המחדל של האמריקאי לאספקת שירותי בריאות כאשר הקונגרס מסרב לביטוח לאומי.',
              },
            },
          ],
        },
        MO: {
          state_name: { en: 'Missouri', he: 'מיזורי' },
          political_control: 'DEM',
          fill_color_hex: '#3b82f6',
          active_local_regulations: [
            {
              reg_id: 'MO_TRUMAN',
              title: { en: "Truman's National Health Plan Proposed (1945)", he: 'הצגת תוכנית הבריאות הלאומית של טרומן (1945)' },
              impact_description: {
                en: "President Truman proposes a single national health insurance fund for all Americans (November 1945) — the most direct universal coverage proposal since the AALL bill of 1916. The AMA mounts its most expensive lobbying campaign in history to defeat it.",
                he: 'הנשיא טרומן מציע קרן ביטוח בריאות לאומית אחת לכל האמריקאים (נובמבר 1945) — ההצעה הישירה ביותר לכיסוי אוניברסלי מאז הצעת ה-AALL משנת 1916. ה-AMA מפעיל את קמפיין הלובינג היקר ביותר שלו בהיסטוריה כדי לנצח אותה.',
              },
            },
          ],
        },
        DC: {
          state_name: { en: 'Washington D.C.', he: 'וושינגטון ד.ס.' },
          political_control: 'DEM',
          fill_color_hex: '#3b82f6',
          active_local_regulations: [
            {
              reg_id: 'DC_IRS_RULING',
              title: { en: 'IRS Wartime Tax Exemption Ruling (1943)', he: 'פסיקת פטור מס בזמן מלחמה של מס הכנסה (1943)' },
              impact_description: {
                en: "The IRS rules that employer-paid group health premiums are not taxable income for employees. No floor debate. No presidential signing. This single administrative ruling — combined with the 1942 wage freeze — makes employer-sponsored insurance America's permanent healthcare delivery mechanism.",
                he: 'מס הכנסה קובע שפרמיות בריאות קבוצתיות ששולמו על ידי המעסיק אינן הכנסה חייבת לעובדים. ללא דיון בקומה. ללא חתימת נשיאה. פסיקה מנהלית אחת זו — בשילוב עם הקפאת השכר של 1942 — הופכת את הביטוח המסובסד-מעסיק למנגנון אספקת שירותי הבריאות הקבוע של אמריקה.',
              },
            },
          ],
        },
      },
      map_markers: [
        {
          marker_id: 'M_BAYLOR_HOSPITAL',
          location_name: { en: 'Dallas, TX', he: 'דאלס, טקסס' },
          marker_type: 'institution',
          title: { en: 'Baylor University Hospital — Blue Cross Origin (1929)', he: 'בית חולים אוניברסיטת בייטלור — מקור הכחול הצלב (1929)' },
          description: {
            en: 'The birthplace of employer-sponsored health insurance. Kimball\'s 50¢/month plan for Dallas teachers becomes the model for Blue Cross, adopted nationally by 1939.',
            he: "מקום הלידה של ביטוח הבריאות המסובסד-מעסיק. תוכנית 50 הסנט לחודש של קימבול למורי דאלס הופכת למודל לכחול הצלב, שאומץ לאומית עד 1939.",
          },
        },
        {
          marker_id: 'M_SS_ACT_SIGNING',
          location_name: { en: 'Washington D.C.', he: 'וושינגטון ד.ס.' },
          marker_type: 'legislation',
          title: { en: 'Social Security Act Signed — Without Health (August 14, 1935)', he: 'חוק הביטוח הסוציאלי חתום — ללא בריאות (14 באוגוסט 1935)' },
          description: {
            en: "FDR signs Social Security. The health insurance provisions were removed two weeks earlier on Roosevelt's order. Secretary Perkins was told he 'wanted no action in Congress the next year.' The gap this creates will shape every healthcare reform for the next 90 years.",
            he: "רוזוולט חותם על ביטוח סוציאלי. הוראות ביטוח הבריאות הוסרו שבועיים קודם לכן בפקודת רוזוולט. המזכירה פרקינס נאמר לה שהוא 'לא רצה שום פעולה בקונגרס בשנה הבאה.' הפער שנוצר יעצב כל רפורמת שירותי בריאות במשך 90 השנים הבאות.",
          },
        },
      ],
    },
  },

  catalyst_events: {
    CE_BLUE_CROSS: {
      id: 'CE_BLUE_CROSS',
      title: { en: 'BULLETIN: Blue Cross Goes National', he: 'עדכון: הכחול הצלב הופך לאומי' },
      year: 1939,
      narrative_context: {
        en: "In 1929, Baylor University Hospital offered Dallas schoolteachers 21 days of hospital care for 50 cents a month — a revenue stabilization mechanism for a hospital bleeding money during the Depression. By 1939, the American Hospital Association has adopted the Blue Cross symbol for qualifying plans. Enrollment explodes: 6 million Americans by 1940. The critical structural decision: Blue Cross plans are designed as 'service benefits' — X days of hospital care — rather than cash indemnity. This means the hospital receives guaranteed revenue regardless of the actual cost of care. The system is built to serve hospital finances, not patient welfare.",
        he: "ב-1929, בית חולים אוניברסיטת בייטלור הציע למורי בתי ספר בדאלס 21 ימי טיפול בבית חולים תמורת 50 סנט לחודש — מנגנון ייצוב הכנסות לבית חולים שמאבד כסף במהלך השפל. עד 1939, האגודה האמריקאית לבתי חולים אמצה את הסמל כחול הצלב לתוכניות מתאימות. ההרשמה מתפוצצת: 6 מיליון אמריקאים עד 1940. ההחלטה המבנית הקריטית: תוכניות הכחול הצלב מתוכננות כ'הטבות שירות' — X ימי טיפול בבית חולים — ולא כפיצוי מזומן. משמעות: בית החולים מקבל הכנסה מובטחת ללא קשר לעלות הטיפול בפועל. המערכת בנויה לשרת את מימון בתי החולים, לא רווחת המטופלים.",
      },
      widget_unlock: {
        widget_id: 'WIDGET_INSURED_RATE',
        type: 'LINE_CHART',
        title: { en: 'Americans with Health Insurance (%)', he: 'אמריקאים עם ביטוח בריאות (%)' },
        description: { en: 'Tracks the explosive growth of employer-sponsored insurance from 1929 to 1953', he: 'עוקב אחר הצמיחה הפתאומית של ביטוח מסובסד-מעסיק מ-1929 עד 1953' },
      },
      graph_progression_update: {
        target_chart_id: 'CHART_INSURED_RATE',
        new_data_points: [
          { year: 1939, us_value: 12, global_value: 0, note: 'Blue Cross goes national' },
          { year: 1942, us_value: 28, global_value: 0, note: 'Wage freeze + IRS ruling accelerate employer benefits' },
          { year: 1945, us_value: 63, global_value: 0, note: 'Wartime employer competition locks in the system' },
        ],
      },
    },
    CE_SS_HEALTH_DROPPED: {
      id: 'CE_SS_HEALTH_DROPPED',
      title: { en: 'BULLETIN: Health Insurance Cut from Social Security Bill', he: 'עדכון: ביטוח בריאות הוצא מהצעת חוק הביטוח הסוציאלי' },
      year: 1935,
      narrative_context: {
        en: "August 1935. The Social Security Act is two weeks from a presidential signature. The Committee on Economic Security's draft included compulsory health insurance. The AMA has mobilized every physician in the country. Roosevelt makes his decision: the health provisions come out. Secretary Perkins is told he wants 'no action in Congress the next year.' Old-age pensions and unemployment insurance will pass. Health insurance will wait — for what turns out to be 30 years. The committee member who drafted the health provisions, Dr. Edgar Sydenstricker, will die before seeing a national health program enacted. The structural void he identified in 1935 — that every other reform would have to work around — will still be visible in the architecture of the ACA in 2010.",
        he: "אוגוסט 1935. חוק הביטוח הסוציאלי שבועיים מחתימת הנשיאה. טיוטת הוועדה לביטחון כלכלי כללה ביטוח בריאות חובה. ה-AMA גייס כל רופא במדינה. רוזוולט מקבל את החלטתו: הוראות הבריאות יוצאות. המזכירה פרקינס נאמר לה שהוא רוצה 'שום פעולה בקונגרס בשנה הבאה.' פנסיות גיל זקנה וביטוח אבטלה יאושרו. ביטוח בריאות ימתין — למה שמתברר כ-30 שנה. חבר הוועדה שניסח הוראות הבריאות, ד\"ר אדגר סידנסטריקר, ימות לפני שיראה תוכנית בריאות לאומית שנחקקה. החלל המבני שזיהה ב-1935 — שכל רפורמה אחרת תצטרך לעבוד מסביבו — עדיין יהיה נראה בארכיטקטורה של חוק הטיפול הסביר ב-2010.",
      },
      widget_unlock: {
        widget_id: 'WIDGET_SS_VOID',
        type: 'patch_card',
        title: { en: 'The Missing Provision: Social Security Without Health', he: 'ההוראה החסרה: ביטוח סוציאלי ללא בריאות' },
        description: { en: 'The structural void created when health was excluded from the 1935 Social Security Act', he: 'החלל המבני שנוצר כאשר בריאות הוחרגה מחוק הביטוח הסוציאלי 1935' },
      },
      graph_progression_update: {
        target_chart_id: 'CHART_INSURED_RATE',
        new_data_points: [
          { year: 1935, us_value: 8, global_value: 0, note: 'Health excluded from Social Security — no public baseline created' },
        ],
      },
    },
  },

  dilemmas: {
    D_E2_SS_HEALTH: {
      id: 'D_E2_SS_HEALTH',
      year: 1935,
      topic: { en: 'Health Insurance in the Social Security Act', he: 'ביטוח בריאות בחוק הביטוח הסוציאלי' },
      characters_involved: ['C_PATENT_DOC', 'C_LABOR_LEADER', 'C_RAILROAD_CORP'],
      the_historical_dilemma: {
        en: "Year: 1935. The Social Security Act is being drafted. The Committee on Economic Security has included compulsory health insurance in the bill. The AMA immediately mobilizes, calling it a 'German-style takeover.' Treasury Secretary Morgenthau warns that adding health will sink the entire bill — including pensions and unemployment insurance. FDR must decide. What actually happened?",
        he: 'שנה: 1935. חוק הביטוח הסוציאלי מנוסח. הוועדה לביטחון כלכלי כללה ביטוח בריאות חובה בהצעת החוק. ה-AMA מתגייס מיד, מכנה זאת "השתלטות בסגנון גרמני." שר האוצר מורגנטאו מזהיר שהוספת בריאות תטביע את כל הצעת החוק — כולל פנסיות וביטוח אבטלה. רוזוולט חייב להחליט. מה קרה בפועל?',
      },
      options: {
        O_INCLUDE_HEALTH: {
          title: { en: 'Include Compulsory Health Insurance in Social Security', he: 'כלול ביטוח בריאות חובה בביטוח הסוציאלי' },
          represented_interest: { en: 'Dr. Sydenstricker, Isidore Falk, Sen. Wagner', he: "ד\"ר סידנסטריקר, איזידור פאלק, סן. ווגנר" },
        },
        O_EXCLUDE_HEALTH: {
          title: { en: "Drop Health — Pass Pensions and Unemployment Insurance", he: 'השמט בריאות — העבר פנסיות וביטוח אבטלה' },
          represented_interest: { en: 'FDR, Treasury Secretary Morgenthau, AMA', he: 'רוזוולט, שר האוצר מורגנטאו, AMA' },
        },
      },
      historical_truth_node: {
        historical_choice_id: 'O_EXCLUDE_HEALTH',
        narrative_reveal: {
          en: "FDR dropped health from Social Security. The AMA's mobilization made it politically toxic. Roosevelt's calculation was correct — adding health would likely have killed the entire bill, and there would have been no Social Security at all. But the cost was structural: every subsequent healthcare reform had to be built on top of a patchwork of private employer benefits rather than a universal baseline. The 'next time' that FDR's allies promised never came for 30 years. The structural void created in 1935 is still visible in the architecture of the ACA in 2010.",
          he: "רוזוולט השמיט בריאות מהביטוח הסוציאלי. גיוס ה-AMA הפך אותו לרעיל פוליטית. חישובו של רוזוולט היה נכון — הוספת בריאות ככל הנראה הייתה הורגת את כל הצעת החוק, ולא היה ביטוח סוציאלי כלל. אבל המחיר היה מבני: כל רפורמת שירותי בריאות עוקבת נאלצה להיבנות על גבי טלאי של הטבות מעסיק פרטיות במקום בסיס אוניברסלי. ה'פעם הבאה' שאלמי רוזוולט הבטיחו לא הגיעה במשך 30 שנה. החלל המבני שנוצר ב-1935 עדיין גלוי בארכיטקטורה של חוק הטיפול הסביר ב-2010.",
        },
        structural_debt_generated: {
          patch_id: 'P_SOCIAL_SEC_NO_HEALTH',
          patch_name: { en: 'Social Security Health Void (1935)', he: 'חלל בריאות הביטוח הסוציאלי (1935)' },
          penalty_points: 25,
          metrics_modifiers: {
            royal_treasury_or_federal_power: -10,
            social_cohesion_or_labor_protection: -15,
            institutional_debt_index: +20,
          },
        },
        world_comparison: {
          framing: {
            en: 'In the same year, peer nations facing the Depression made different structural choices about social insurance:',
            he: 'באותה שנה, מדינות שוות-מעמד שמתמודדות עם השפל קיבלו החלטות מבניות שונות לגבי ביטוח סוציאלי:',
          },
          entries: [
            {
              country_name: { en: 'Canada', he: 'קנדה' },
              country_flag: '🇨🇦',
              years: '1935–1947',
              structural_choice: {
                en: "Canada's 1935 Employment and Social Insurance Act also excluded health — but provincial governments began enacting hospital insurance in the 1940s, leading to a national hospital insurance framework by 1957.",
                he: "חוק תעסוקה וביטוח סוציאלי של קנדה משנת 1935 גם הוא אי-כלל בריאות — אבל ממשלות מחוזיות החלו לחוקק ביטוח בית חולים בשנות ה-40, מה שהוביל למסגרת ביטוח בית חולים לאומית עד 1957.",
              },
              outcome_summary: {
                en: "Canada's provincial path produced universal hospital coverage by 1961 and full Medicare by 1966 — one year after the US created Medicare only for the elderly.",
                he: "המסלול המחוזי של קנדה הפיק כיסוי בית חולים אוניברסלי עד 1961 ומדיקר מלא עד 1966 — שנה אחת לאחר שארה\"ב יצרה מדיקר רק לקשישים.",
              },
              key_metric: {
                label: { en: 'Share with universal hospital coverage (%)', he: 'חלק עם כיסוי בית חולים אוניברסלי (%)' },
                us_value: '0% (working-age, 1966)',
                their_value: '100% (all ages, 1961)',
              },
            },
            {
              country_name: { en: 'United Kingdom', he: 'הממלכה המאוחדת' },
              country_flag: '🇬🇧',
              years: '1942',
              structural_choice: {
                en: "The wartime Beveridge Report (1942) proposed a comprehensive welfare state including free universal healthcare — laying the foundation for the National Health Service enacted in 1946.",
                he: "דו\"ח בוורידג' בזמן המלחמה (1942) הציע מדינת רווחה מקיפה כולל שירותי בריאות אוניברסליים חינמיים — הניח את הבסיס לשירות הבריאות הלאומי שנחקק ב-1946.",
              },
              outcome_summary: {
                en: 'NHS launched in 1948 — free at point of use for all British citizens. Administrative overhead: 2% vs. 34% in the US system by 2020.',
                he: 'ה-NHS הושק ב-1948 — חינם בנקודת השימוש לכל האזרחים הבריטים. תקורה מנהלית: 2% לעומת 34% במערכת האמריקאית עד 2020.',
              },
              key_metric: {
                label: { en: 'Healthcare admin overhead (% of total spending)', he: 'תקורה מנהלית בבריאות (% מהוצאות כולל)' },
                us_value: '34%',
                their_value: '2%',
              },
            },
          ],
        },
      },
    },

    D_E2_TAX_EXEMPT: {
      id: 'D_E2_TAX_EXEMPT',
      year: 1942,
      topic: { en: 'Should Employer Health Benefits Be Tax-Exempt?', he: 'האם הטבות בריאות של מעסיק צריכות להיות פטורות ממס?' },
      characters_involved: ['C_RAILROAD_CORP', 'C_LABOR_LEADER'],
      the_historical_dilemma: {
        en: "Year: 1943. The War Labor Board has frozen wages to control wartime inflation. But health benefits were excluded from the freeze definition. The IRS now must rule: are employer-paid health premiums taxable income for employees? If yes, the wartime benefit boom slows. If no, employer insurance becomes permanently advantaged over cash wages. What did the IRS rule?",
        he: 'שנה: 1943. לוח העבודה של המלחמה הקפיא שכרים לשליטה באינפלציה בזמן המלחמה. אבל הטבות בריאות הוחרגו מהגדרת ההקפאה. מס הכנסה חייב כיום לפסוק: האם פרמיות בריאות ששולמו על ידי המעסיק הן הכנסה חייבת לעובדים? אם כן, בום ההטבות בזמן המלחמה מואט. אם לא, ביטוח מעסיק הופך לבעל יתרון קבוע על שכר מזומן. מה פסק מס הכנסה?',
      },
      options: {
        O_TAXABLE: {
          title: { en: 'Employer Health Benefits Are Taxable Income', he: 'הטבות בריאות של מעסיק הן הכנסה חייבת' },
          represented_interest: { en: 'Tax Equity Principle (never seriously advocated)', he: 'עיקרון שוויון מס (מעולם לא הוצע ברצינות)' },
        },
        O_TAX_EXEMPT: {
          title: { en: 'Employer Health Benefits Are Tax-Exempt — Permanently', he: 'הטבות בריאות של מעסיק פטורות ממס — לצמיתות' },
          represented_interest: { en: 'IRS Administrative Ruling + Congress (1954 codification)', he: 'פסיקה מנהלית של מס הכנסה + קונגרס (קידוד 1954)' },
        },
      },
      historical_truth_node: {
        historical_choice_id: 'O_TAX_EXEMPT',
        narrative_reveal: {
          en: "No one voted for this. The IRS issued an administrative ruling in 1943 that employer-paid health premiums were not taxable income. Congress codified it permanently in 1954 — and removed the wartime cap, making the exclusion unlimited. The consequence: employer health benefits are worth more to high-income workers (who face higher marginal tax rates) than to low-income workers. The biggest government subsidy for health insurance flows to those who need it least. By 2023, the tax exclusion costs the federal treasury $400 billion per year — more than Medicare. No politician can remove it because 160 million Americans who have employer coverage would face an immediate tax increase.",
          he: "אף אחד לא הצביע על זה. מס הכנסה הוציא פסיקה מנהלית ב-1943 שפרמיות בריאות ששולמו על ידי המעסיק אינן הכנסה חייבת. הקונגרס קידד אותה לצמיתות ב-1954 — והסיר את תקרת זמן המלחמה, מה שהפך את ההחרגה לבלתי מוגבלת. התוצאה: הטבות בריאות של מעסיק שוות יותר לעובדים בעלי הכנסה גבוהה (שמתמודדים עם שיעורי מס שולי גבוהים יותר) מאשר לעובדים בעלי הכנסה נמוכה. הסובסידיה הממשלתית הגדולה ביותר לביטוח בריאות זורמת לאלה שצריכים אותה פחות. עד 2023, ההחרגה ממס עולה לאוצר הפדרלי 400 מיליארד דולר בשנה — יותר ממדיקר. אף פוליטיקאי לא יכול להסיר אותה כי 160 מיליון אמריקאים שיש להם כיסוי מעסיק יתמודדו עם העלאת מס מידית.",
        },
        structural_debt_generated: {
          patch_id: 'P_WAGE_FREEZE_TAX',
          patch_name: { en: 'Employer Benefits Tax Exclusion (1943 / codified 1954)', he: 'החרגת מס הטבות מעסיק (1943 / קודד 1954)' },
          penalty_points: 20,
          metrics_modifiers: {
            market_capitalization_private: +20,
            social_cohesion_or_labor_protection: -8,
            royal_treasury_or_federal_power: -12,
            institutional_debt_index: +20,
          },
        },
        world_comparison: {
          framing: {
            en: 'No other wealthy nation finances health coverage primarily through a tax exclusion for employer benefits. The structural alternatives:',
            he: 'אף מדינה עשירה אחרת אינה מממנת כיסוי בריאות בעיקר דרך החרגת מס להטבות מעסיק. החלופות המבניות:',
          },
          entries: [
            {
              country_name: { en: 'Germany', he: 'גרמניה' },
              country_flag: '🇩🇪',
              years: '1883–present',
              structural_choice: {
                en: 'Social health insurance financed by payroll contributions split equally between employer and employee — portable across jobs, automatic at employment, universal within income limits.',
                he: 'ביטוח בריאות סוציאלי ממומן על ידי דמי שכר מחולקים באופן שווה בין מעסיק ועובד — נייד בין עבודות, אוטומטי בתעסוקה, אוניברסלי בתוך מגבלות הכנסה.',
              },
              outcome_summary: {
                en: 'Universal coverage without employment tie. Leaving a job does not create a coverage gap. Employers cannot use benefits as a retention mechanism.',
                he: 'כיסוי אוניברסלי ללא קשר לתעסוקה. עזיבת עבודה לא יוצרת פער כיסוי. מעסיקים לא יכולים להשתמש בהטבות כמנגנון שימור.',
              },
              key_metric: {
                label: { en: 'Share of workers who lose coverage when losing a job (%)', he: 'חלק העובדים שמאבדים כיסוי בעת אובדן עבודה (%)' },
                us_value: '~50%',
                their_value: '0%',
              },
            },
          ],
        },
      },
    },
  },
}
