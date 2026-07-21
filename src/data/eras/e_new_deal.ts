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
        data_sources: [
          {
            citation: {
              en: 'BLS Monthly Labor Review — "The Development and Growth of Employer-Provided Health Benefits" (1994).',
              he: 'BLS Monthly Labor Review — "פיתוח וצמיחת הטבות בריאות מוענקות על ידי מעסיקים" (1994).',
            },
            url: 'https://www.bls.gov/opub/mlr/1994/03/art1full.pdf',
            tier: 'A',
          },
          {
            citation: {
              en: 'CDC/NCHS — Health Insurance Coverage Trends, 1959–2007 (Health, US series).',
              he: 'CDC/NCHS — מגמות כיסוי ביטוח בריאות, 1959–2007 (סדרת Health, US).',
            },
            url: 'https://www.cdc.gov/nchs/data/hus/2010/fig10.pdf',
            tier: 'A',
          },
          {
            citation: {
              en: 'US Census Bureau — historical health-insurance coverage estimates.',
              he: 'לשכת המפקד של ארה"ב — אומדני כיסוי ביטוח בריאות היסטוריים.',
            },
            tier: 'A',
          },
        ],
        historical_data_up_to_now: {
          1929: { us_value: 3, global_value: 0 },
          1935: { us_value: 8, global_value: 0 },
          1940: { us_value: 9, global_value: 0 },
          1945: { us_value: 25, global_value: 0 },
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
            en: "FDR signs Social Security. Roosevelt had dropped the health insurance provisions back in January, declining to send the CES health report to Congress. Secretary Perkins was told he 'wanted no action in Congress the next year.' The gap this creates will shape every healthcare reform for the next 90 years.",
            he: "רוזוולט חותם על ביטוח סוציאלי. רוזוולט השמיט את הוראות ביטוח הבריאות עוד בינואר, בכך שנמנע משליחת דוח הבריאות של ה-CES לקונגרס. המזכירה פרקינס נאמר לה שהוא 'לא רצה שום פעולה בקונגרס בשנה הבאה.' הפער שנוצר יעצב כל רפורמת שירותי בריאות במשך 90 השנים הבאות.",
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
          { year: 1953, us_value: 63, global_value: 0, note: 'Postwar employer competition locks in the system — 63% covered by 1953' },
        ],
      },
      connected_patch_ids: ['P_BLUECROSS_BIRTH'],
    },
    CE_SS_HEALTH_DROPPED: {
      id: 'CE_SS_HEALTH_DROPPED',
      title: { en: 'BULLETIN: AMA Mobilizes — Social Security Health Debate Reaches Breaking Point', he: 'עדכון: AMA מגייס כוחות — ויכוח הבריאות בביטוח הסוציאלי מגיע לנקודת שבירה' },
      year: 1935,
      narrative_context: {
        en: "August 1935: the Social Security Act reaches the president's desk. The Committee on Economic Security's original draft had considered compulsory health insurance, and the AMA has spent months mobilizing every physician in the country against it, warning of a 'German-style takeover' and a step toward a 'dictator state.' Secretary Perkins is told Roosevelt wants 'no action in Congress the next year' — a sign of just how radioactive the issue has become. Old-age pensions and unemployment insurance are moving toward passage on their own track. Health insurance's fate remains unsettled — the committee's health economist, Dr. Edgar Sydenstricker, drafted the provisions, and the President must still decide whether they survive to the final bill.",
        he: "אוגוסט 1935: חוק הביטוח הסוציאלי מגיע לשולחנו של הנשיא. הטיוטה המקורית של הוועדה לביטחון כלכלי שקלה ביטוח בריאות חובה, וה-AMA הקדיש חודשים לגיוס כל רופא במדינה נגדו, תוך אזהרה מ'השתלטות בסגנון גרמני' וצעד לעבר 'מדינת דיקטטור'. המזכירה פרקינס נאמר לה שרוזוולט רוצה 'שום פעולה בקונגרס בשנה הבאה' — סימן לכך עד כמה הנושא הפך רעיל. פנסיות גיל זקנה וביטוח אבטלה מתקדמים לעבר אישור במסלול נפרד. גורלו של ביטוח הבריאות נותר בלתי מוכרע — הכלכלן הרפואי של הוועדה, ד\"ר אדגר סידנסטריקר, ניסח את ההוראות, והנשיא עדיין חייב להחליט אם הן ישרדו עד להצעת החוק הסופית.",
      },
      widget_unlock: {
        widget_id: 'WIDGET_SS_VOID',
        type: 'patch_card',
        title: { en: 'The Missing Provision: Will Social Security Include Health?', he: 'ההוראה הנעדרת: האם הביטוח הסוציאלי יכלול בריאות?' },
        description: { en: 'The AMA has mobilized against the health provisions in the CES draft — FDR must decide whether to include compulsory health insurance in the landmark bill', he: 'ה-AMA גייסה כוחות נגד הוראות הבריאות בטיוטת ה-CES — רוזוולט חייב להחליט אם לכלול ביטוח בריאות חובה בחוק ההיסטורי' },
      },
      graph_progression_update: {
        target_chart_id: 'CHART_INSURED_RATE',
        new_data_points: [
          { year: 1935, us_value: 8, global_value: 0, note: 'Health insurance provisions under decision — outcome pending' },
        ],
      },
      connected_patch_ids: ['P_SOCIAL_SEC_NO_HEALTH'],
    },
  },

  dilemmas: {
    D_E2_SS_HEALTH: {
      id: 'D_E2_SS_HEALTH',
      year: 1935,
      topic: { en: 'Health Insurance in the Social Security Act', he: 'ביטוח בריאות בחוק הביטוח הסוציאלי' },
      characters_involved: [],
      priming_widget: {
        widget_id: 'WIDGET_DEPRESSION_UNEMPLOYMENT',
        title: { en: 'Unemployment at the Moment of Decision', he: 'אבטלה ברגע ההכרעה' },
        value: 20.1,
        unit: { en: '% of the labor force unemployed (1935)', he: '% מכוח העבודה מובטלים (1935)' },
        description: {
          en: 'One in five American workers has no job — and the mutual aid funds workers once relied on for sickness costs collapsed with the banks.',
          he: 'אחד מכל חמישה עובדים אמריקאים ללא עבודה — וקרנות הסיוע ההדדי שעובדים נשענו עליהן לכיסוי עלויות מחלה קרסו יחד עם הבנקים.',
        },
        walkthrough: {
          why: {
            en: 'You are about to bet on what happened to health insurance inside the Social Security bill. Before you stake, read the pressure the White House was under: this figure is the emergency the entire bill exists to answer.',
            he: 'אתם עומדים להמר על מה שקרה לביטוח הבריאות בתוך חוק הביטוח הסוציאלי. לפני שאתם מהמרים, קראו את הלחץ שהבית הלבן היה נתון בו: הנתון הזה הוא מצב החירום שכל הצעת החוק נועדה לענות עליו.',
          },
          how: {
            en: 'Ask what a figure this size makes politically necessary — and what it makes too risky. A president carrying one fragile landmark bill weighs every added provision against the danger of losing all of it. Reason from that constraint, not from what any faction wanted.',
            he: 'שאלו מה נתון בגודל כזה הופך להכרח פוליטי — ומה הוא הופך למסוכן מדי. נשיא שנושא הצעת חוק היסטורית ושברירית אחת שוקל כל הוראה נוספת מול הסכנה לאבד את כולה. הסיקו מהאילוץ הזה, לא ממה שסיעה כלשהי רצתה.',
          },
          axes: {
            en: 'Single figure: share of the civilian labor force without work in 1935 (BLS historical series, Lebergott estimates).',
            he: 'נתון בודד: חלק כוח העבודה האזרחי ללא עבודה ב-1935 (סדרה היסטורית של BLS, אומדני לברגוט).',
          },
        },
      },
      revealed_relationships: [
        { from: 'POL_FDR', to: 'LAW_SSA', type: 'enacted' },
        { from: 'ORG_AMA', to: 'LAW_SSA', type: 'blocked' },
      ],
      the_historical_dilemma: {
        en: "Year: 1935. The Social Security Act is being drafted. The Committee on Economic Security has included compulsory health insurance in the bill. The AMA immediately mobilizes, calling it a 'German-style takeover.' Edwin Witte, the bill's executive director, warns that adding health will sink the entire bill — including pensions and unemployment insurance. FDR must decide. What actually happened?",
        he: 'שנה: 1935. חוק הביטוח הסוציאלי מנוסח. הוועדה לביטחון כלכלי כללה ביטוח בריאות חובה בהצעת החוק. ה-AMA מתגייס מיד, מכנה זאת "השתלטות בסגנון גרמני." אדווין ויט, המנהל המבצע של הצעת החוק, מזהיר שהוספת בריאות תטביע את כל הצעת החוק — כולל פנסיות וביטוח אבטלה. רוזוולט חייב להחליט. מה קרה בפועל?',
      },
      options: {
        O_INCLUDE_HEALTH: {
          title: { en: 'Include Compulsory Health Insurance in Social Security', he: 'כלול ביטוח בריאות חובה בביטוח הסוציאלי' },
          represented_interest: { en: 'Dr. Sydenstricker, Isidore Falk, Sen. Wagner', he: "ד\"ר סידנסטריקר, איזידור פאלק, סן. ווגנר" },
        },
        O_EXCLUDE_HEALTH: {
          title: { en: "Drop Health — Pass Pensions and Unemployment Insurance", he: 'השמט בריאות — העבר פנסיות וביטוח אבטלה' },
          represented_interest: { en: 'FDR, Edwin Witte, congressional leadership', he: 'רוזוולט, אדווין ויט, הנהגת הקונגרס' },
        },
      },
      party_positions: {
        labor_consumer: {
          advocated_option_id: 'O_INCLUDE_HEALTH',
          rationale: {
            en: 'The Depression had wiped out union mutual aid funds — the informal safety nets workers had built over decades. CIO and AFL unions saw compulsory health insurance as the natural extension of social insurance: income security without health security was a half-measure that still left families ruined by illness.',
            he: 'השפל הגדול מחק את קרנות הסיוע ההדדי של האיגודים — רשתות הביטחון הבלתי-פורמליות שהעובדים בנו לאורך עשרות שנים. איגודי ה-CIO וה-AFL ראו בביטוח בריאות חובה הרחבה טבעית של הביטוח הסוציאלי: ביטחון הכנסה ללא ביטחון בריאות הוא צעד חצי שעדיין משאיר משפחות מרוסקות על ידי מחלה.',
          },
        },
        medical_profession: {
          advocated_option_id: 'O_EXCLUDE_HEALTH',
          rationale: {
            en: 'The AMA mobilized against health inclusion with unprecedented fury, labeling it "compulsory sickness insurance" and a step toward a "dictator state." Physicians feared government administration would cap their fees and give bureaucrats authority over clinical decisions — ending the fee-for-service autonomy they had fought to protect since the Gilded Age.',
            he: 'ה-AMA גייסה כוחות נגד הכללת הבריאות בעצמה חסרת תקדים, תוך שהיא מכנה זאת "ביטוח מחלה חובה" וצעד לעבר "מדינת דיקטטור". רופאים חששו שניהול ממשלתי יגביל את שכרם ויעניק לביורוקרטים סמכות על החלטות קליניות — וכך יסיים את אוטונומיית תשלום-לפי-שירות שלחמו להגן עליה מאז עידן הזהב.',
          },
        },
        private_industry: {
          advocated_option_id: 'O_EXCLUDE_HEALTH',
          rationale: {
            en: 'The Business Council and National Association of Manufacturers opposed the additional payroll tax burden that compulsory health insurance would require. Commercial insurers — just beginning to expand into the health market — saw government insurance as a direct competitor that would crowd them out before they could capture the profitable employer segment.',
            he: 'מועצת העסקים וההתאחדות הלאומית של היצרנים התנגדו לנטל מס השכר הנוסף שביטוח בריאות חובה היה דורש. מבטחים מסחריים — שרק החלו להתרחב לשוק הבריאות — ראו בביטוח ממשלתי מתחרה ישיר שידחה אותם החוצה לפני שיצליחו לתפוס את מגזר המעסיקים הרווחי.',
          },
        },
        public_health: {
          advocated_option_id: 'O_INCLUDE_HEALTH',
          rationale: {
            en: 'Public health reformers in the Committee on Economic Security — especially Edgar Sydenstricker and Isidore Falk — argued that income support and health insurance were inseparable. Illness caused poverty and poverty caused illness; a social insurance system that covered the wallet but not the body was structurally incomplete. CES chair Edwin Witte would later call health "the rock on which the whole program might founder."',
            he: 'מתקני בריאות הציבור בוועדה לביטחון כלכלי — בעיקר אדגר סידנשטרקר ואיזידור פאלק — טענו שתמיכת הכנסה וביטוח בריאות אינם ניתנים להפרדה. מחלה גרמה לעוני ועוני גרם למחלה; מערכת ביטוח סוציאלי שכיסתה את הארנק אך לא את הגוף הייתה חסרה מבנית. יו"ר ה-CES אדווין ויט יאמר מאוחר יותר שבריאות היא "הסלע שעל גביו כל התוכנית עלולה לקרוס".',
          },
        },
      },
      party_deductions: {
        labor_consumer: {
          question: {
            en: 'Why were Depression-era labor unions more desperate for government health insurance than they had been during the prosperous 1920s?',
            he: 'מדוע איגודי עבודה בתקופת השפל היו נואשים יותר לביטוח בריאות ממשלתי ממה שהיו בשנות העשרים השגשוגיות?',
          },
          options: [
            {
              thesis_id: 'lc_ssh_a',
              text: {
                en: 'The Depression had destroyed union mutual aid funds — the self-organized safety nets workers had built were gone, leaving members exposed to catastrophic medical costs with nothing to fall back on.',
                he: 'השפל השמיד את קרנות הסיוע ההדדי של האיגודים — רשתות הביטחון שהעובדים ארגנו לעצמם נעלמו, מה שהותיר את החברים חשופים לעלויות רפואיות קטסטרופליות ללא כל גיבוי.',
              },
              is_correct: true,
            },
            {
              thesis_id: 'lc_ssh_b',
              text: {
                en: 'Unions had negotiated comprehensive health benefits from employers during the 1920s boom and wanted the government to codify those gains into law.',
                he: 'האיגודים ניהלו משא ומתן על הטבות בריאות מקיפות ממעסיקים בתקופת הגאות של שנות העשרים ורצו שהממשלה תעגן את ההישגים הללו בחוק.',
              },
              is_correct: false,
            },
            {
              thesis_id: 'lc_ssh_c',
              text: {
                en: 'Labor leaders had shifted ideologically toward European-style socialism and saw health insurance as a first step toward nationalizing the entire economy.',
                he: 'מנהיגי העבודה עברו אידיאולוגית לעבר סוציאליזם אירופאי וראו בביטוח בריאות צעד ראשון לכיוון הלאמת הכלכלה כולה.',
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        medical_profession: {
          question: {
            en: 'What structural threat did the AMA believe government health insurance posed to physicians — beyond just lower fees?',
            he: 'איזו איום מבני האמינה ה-AMA שביטוח בריאות ממשלתי מציב לרופאים — מעבר לסתם עמלות נמוכות יותר?',
          },
          options: [
            {
              thesis_id: 'mp_ssh_a',
              text: {
                en: 'Government administration would give bureaucrats authority over clinical decisions — ending the fee-for-service autonomy that physicians had successfully established as the dominant model during the Gilded Age.',
                he: 'ניהול ממשלתי היה מעניק לביורוקרטים סמכות על החלטות קליניות — ומסיים את אוטונומיית תשלום-לפי-שירות שהרופאים ביססו בהצלחה כמודל הדומיננטי בעידן הזהב.',
              },
              is_correct_if_patch_present: 'P_FLEXNER_MONOPOLY',
            },
            {
              thesis_id: 'mp_ssh_b',
              text: {
                en: 'Physicians feared that compulsory insurance would flood clinics with new patients, overwhelming the supply of licensed doctors and lowering the quality of care.',
                he: 'רופאים חששו שביטוח חובה יציף מרפאות במטופלים חדשים, יעמיס על מלאי הרופאים המורשים ויוריד את איכות הטיפול.',
              },
              is_correct: false,
            },
            {
              thesis_id: 'mp_ssh_c',
              text: {
                en: 'The AMA opposed health insurance because it would benefit patent medicine sellers by reducing demand for physician visits among newly insured patients.',
                he: 'ה-AMA התנגדה לביטוח בריאות כי הוא היה מיטיב עם מוכרי תרופות פטנט על ידי הפחתת הביקוש לביקורים אצל רופאים בקרב מבוטחים חדשים.',
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        private_industry: {
          question: {
            en: 'Why did commercial insurers oppose government health insurance in 1935 even though most Americans had no health coverage at all?',
            he: 'מדוע התנגדו מבטחים מסחריים לביטוח בריאות ממשלתי ב-1935 למרות שרוב האמריקאים לא היו מכוסים כלל?',
          },
          options: [
            {
              thesis_id: 'pi_ssh_a',
              text: {
                en: 'A government program would capture the market before commercial insurers could establish themselves — closing off the profitable employer-sponsored segment before private industry could enter it.',
                he: 'תוכנית ממשלתית הייתה כובשת את השוק לפני שמבטחים מסחריים יוכלו לבסס את עצמם — וסוגרת את מגזר המעסיקים הרווחי לפני שהתעשייה הפרטית תוכל להיכנס אליו.',
              },
              is_correct: true,
            },
            {
              thesis_id: 'pi_ssh_b',
              text: {
                en: 'Commercial insurers had already built large, profitable health insurance businesses and feared that government competition would undercut their pricing model.',
                he: 'מבטחים מסחריים כבר בנו עסקי ביטוח בריאות גדולים ורווחיים וחששו שתחרות ממשלתית תפגע במודל התמחור שלהם.',
              },
              is_correct: false,
            },
            {
              thesis_id: 'pi_ssh_c',
              text: {
                en: 'Industry opposed health insurance specifically because including it in Social Security would have required a separate employer contribution on top of the pension payroll tax.',
                he: 'התעשייה התנגדה לביטוח בריאות ספציפית מפני שהכללתו בביטוח סוציאלי הייתה דורשת תרומת מעסיק נפרדת מעל מס השכר לפנסיה.',
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        public_health: {
          question: {
            en: "What did public health reformers argue would happen to the Social Security program's core mission if health insurance was excluded?",
            he: 'מה טענו מתקני בריאות הציבור שיקרה לשליחות הליבה של הביטוח הסוציאלי אם ביטוח בריאות יוחרג ממנו?',
          },
          options: [
            {
              thesis_id: 'ph_ssh_a',
              text: {
                en: 'A serious illness could consume pension savings and push the elderly back into poverty — meaning income security without health security was structurally self-defeating.',
                he: 'מחלה חמורה יכולה לצרוך את חסכונות הפנסיה ולדחוף את הקשישים בחזרה לעוני — כלומר, ביטחון הכנסה ללא ביטחון בריאות הוא מבנית מנוגד לעצמו.',
              },
              is_correct: true,
            },
            {
              thesis_id: 'ph_ssh_b',
              text: {
                en: "Excluding health would signal to other countries that the United States was not serious about building a welfare state, damaging FDR's diplomatic standing.",
                he: 'החרגת הבריאות הייתה מסמנת למדינות אחרות שארצות הברית אינה רצינית בבניית מדינת רווחה, ומזיקה למעמד הדיפלומטי של רוזוולט.',
              },
              is_correct: false,
            },
            {
              thesis_id: 'ph_ssh_c',
              text: {
                en: 'Public health reformers predicted that without compulsory health insurance, patent medicine sellers would expand their market by claiming to provide affordable care.',
                he: 'מתקני בריאות הציבור ניבאו שללא ביטוח בריאות חובה, מוכרי תרופות פטנט ירחיבו את שוקם בטענה שהם מספקים טיפול במחיר סביר.',
              },
              is_correct: false,
            },
          ],
          points_value: 20,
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
      topic: { en: 'Should the Tax Exclusion Be Locked In Forever, or Left Reversible?', he: 'האם החרגת המס צריכה להינעל לצמיתות, או להישאר הפיכה?' },
      characters_involved: [],
      priming_widget: {
        widget_id: 'WIDGET_WARTIME_LABOR_SCARCITY',
        title: { en: 'The Labor Market Flips', he: 'שוק העבודה מתהפך' },
        value: 1.9,
        unit: { en: '% unemployment at the height of the war (1943)', he: '% אבטלה בשיא המלחמה (1943)' },
        description: {
          en: 'The tightest labor market in American history — while the 1942 wage freeze makes it illegal to compete for scarce workers with cash.',
          he: 'שוק העבודה ההדוק ביותר בהיסטוריה האמריקאית — בעוד הקפאת השכר של 1942 הופכת תחרות על עובדים נדירים באמצעות מזומן לבלתי-חוקית.',
        },
        walkthrough: {
          why: {
            en: 'Eight years ago this same series read 20.1%. It now reads 1.9% — and cash raises are frozen by law. Employers are desperate for scarce workers but cannot legally pay more. That inversion is the environment the IRS is about to rule into.',
            he: 'לפני שמונה שנים אותה סדרה עמדה על 20.1%. כעת היא עומדת על 1.9% — והעלאות שכר במזומן מוקפאות בחוק. מעסיקים נואשים לעובדים נדירים אך אינם יכולים לשלם יותר באופן חוקי. ההיפוך הזה הוא הסביבה שאליה מס ההכנסה עומד לפסוק.',
          },
          how: {
            en: 'When one competitive channel is closed by law, pressure flows to whichever channel stays open. Ask which way an administrative tax ruling would have to go for that pent-up pressure to lock in permanently — and stake your bet from that structural read.',
            he: 'כשערוץ תחרות אחד נסגר בחוק, הלחץ זורם לערוץ שנותר פתוח. שאלו לאיזה כיוון פסיקת מס מנהלית תצטרך ללכת כדי שהלחץ הכלוא הזה יינעל לצמיתות — והמרו מתוך הקריאה המבנית הזו.',
          },
          axes: {
            en: 'Single figure: civilian unemployment rate in 1943 (BLS historical series, Lebergott estimates).',
            he: 'נתון בודד: שיעור האבטלה האזרחי ב-1943 (סדרה היסטורית של BLS, אומדני לברגוט).',
          },
        },
      },
      revealed_relationships: [
        { from: 'IG_LABOR', to: 'ORG_BLUE_CROSS', type: 'supported' },
        { from: 'PARTY_LABOR_CONSUMER', to: 'IG_LABOR', type: 'affiliated' },
      ],
      the_historical_dilemma: {
        en: "Year: 1943. The War Labor Board has frozen wages to control wartime inflation, but health benefits slipped through as an exemption — and the IRS has just ruled, administratively, that employer-paid health premiums are not taxable income for workers. That's a fragile ruling, not a law: a future Treasury could still narrow it, cap it, or reverse it once peacetime returns and the wartime justification disappears. Congress now faces the real question: leave the exclusion as a revocable IRS ruling Treasury can adjust later, or codify it permanently into federal tax law, where no future administration can undo it. What did Congress choose?",
        he: 'שנה: 1943. לוח העבודה של המלחמה הקפיא שכרים לשליטה באינפלציה בזמן המלחמה, אבל הטבות בריאות התחמקו מההקפאה כהחרגה — ומס הכנסה זה עתה פסק, באופן מנהלי, שפרמיות בריאות ששולמו על ידי המעסיק אינן הכנסה חייבת במס לעובדים. זו פסיקה שברירית, לא חוק: אוצר עתידי עדיין יכול לצמצם אותה, להגביל אותה, או לבטל אותה כשתחזור תקופת השלום וההצדקה של זמן המלחמה תיעלם. הקונגרס עומד כעת בפני השאלה האמיתית: להשאיר את ההחרגה כפסיקת מס הכנסה הפיכה שהאוצר יכול להתאים בעתיד, או לקדד אותה לצמיתות בחוק המס הפדרלי, שם אף ממשל עתידי לא יוכל לבטלה. מה בחר הקונגרס?',
      },
      options: {
        O_LEAVE_REVOCABLE: {
          title: { en: 'Leave the Exclusion a Revocable IRS Ruling', he: 'להשאיר את ההחרגה פסיקת מס הכנסה הפיכה' },
          represented_interest: { en: 'Treasury revenue staff — preserve flexibility to cap or tax later', he: 'צוות הכנסות האוצר — לשמר גמישות להגביל או למסות בעתיד' },
        },
        O_CODIFY_PERMANENT: {
          title: { en: 'Codify the Exclusion Permanently in Federal Tax Law', he: 'לקדד את ההחרגה לצמיתות בחוק המס הפדרלי' },
          represented_interest: { en: 'Congress + employers + Blue Cross — lock in the wartime settlement', he: 'הקונגרס + מעסיקים + Blue Cross — לנעול את הסדר זמן המלחמה' },
        },
      },
      party_positions: {
        labor_consumer: {
          advocated_option_id: 'O_CODIFY_PERMANENT',
          rationale: {
            en: 'Wartime wage controls made health benefits the only legal mechanism unions could use to win real compensation gains for members. Tax-exempt status amplified the value of those benefits above equivalent cash wages — and the UAW, USW, and CIO unions secured comprehensive health plans through this route. The limitation was invisible at the time: the system only covered union members, excluding the unorganized majority.',
            he: 'בקרות השכר בזמן מלחמה הפכו הטבות בריאות למנגנון החוקי היחיד שאיגודים יכלו להשתמש בו כדי לזכות בהישגי תגמול אמיתיים לחבריהם. הפטור ממס הגביר את ערך אותן הטבות מעל שכר שווה ערך — ואיגודי UAW, USW ו-CIO אבטחו תוכניות בריאות מקיפות בדרך זו. המגבלה הייתה בלתי-נראית באותו הזמן: המערכת כיסתה רק חברי איגוד, ולא את הרוב הלא-מאורגן.',
          },
        },
        medical_profession: {
          advocated_option_id: 'O_CODIFY_PERMANENT',
          rationale: {
            en: 'Tax-exempt employer coverage dramatically expanded the pool of insured, paying patients flowing to physicians. Blue Cross and Blue Shield — backed by hospitals and medical societies — were the primary vehicles for employer-sponsored plans. More insured workers meant more fee-for-service revenue, while the system kept payment in private hands rather than a government administrator who might cap fees.',
            he: 'כיסוי מעסיק פטור ממס הרחיב דרמטית את מאגר המטופלים המבוטחים המשלמים שזרמו לרופאים. Blue Cross ו-Blue Shield — בגיבוי בתי חולים וחברות רפואה — היו הכלים העיקריים לתוכניות ממומנות על ידי מעסיקים. יותר עובדים מבוטחים משמעו יותר הכנסות תשלום-לפי-שירות, בעוד המערכת הותירה את התשלום בידיים פרטיות ולא אצל מנהל ממשלתי שעלול להגביל עמלות.',
          },
        },
        private_industry: {
          advocated_option_id: 'O_CODIFY_PERMANENT',
          rationale: {
            en: 'The wartime wage freeze made health benefits the only legal way for employers to compete for scarce skilled workers. Tax exemption made offering health insurance cost-effective compared to equivalent cash wages. Crucially, an employer-sponsored system gave companies control over benefit design and created workforce loyalty — a far better outcome than a government program that would impose uniform standards.',
            he: 'הקפאת השכר בזמן מלחמה הפכה הטבות בריאות לדרך החוקית היחידה למעסיקים להתחרות על עובדים מיומנים נדירים. הפטור ממס הפך את הצעת ביטוח הבריאות לחסכונית בהשוואה לשכר שווה ערך. בנוסף, מערכת ממומנת על ידי מעסיקים נתנה לחברות שליטה על תכנון ההטבות ויצרה נאמנות כוח העבודה — תוצאה טובה בהרבה מתוכנית ממשלתית שתטיל תקנים אחידים.',
          },
        },
        public_health: {
          advocated_option_id: 'O_LEAVE_REVOCABLE',
          rationale: {
            en: 'Treasury revenue staff and public health economists shared a structural interest in keeping the ruling revocable rather than permanent: a wartime administrative exclusion could still be narrowed, capped, or folded into a broader financing scheme once the war ended. A revocable ruling kept the door open to a universal system funded by broad taxation; a permanent statutory subsidy would foreclose it — locking in employment as the gateway to coverage and leaving the unemployed, elderly, part-time, and self-employed structurally outside it.',
            he: 'לצוות הכנסות האוצר ולכלכלני בריאות הציבור היה אינטרס מבני משותף לשמר את הפסיקה כהפיכה ולא כקבועה: החרגה מנהלית בזמן מלחמה עדיין ניתנת לצמצום, להגבלה, או לשילוב בתוכנית מימון רחבה יותר לאחר תום המלחמה. פסיקה הפיכה השאירה פתח למערכת אוניברסלית הממומנת על ידי מיסוי רחב; סובסידיה חוקית קבועה הייתה סוגרת אותו — נועלת את התעסוקה כשער לכיסוי ומשאירה את המובטלים, הקשישים, עובדי המשרה החלקית והעצמאים מחוץ למערכת באופן מבני.',
          },
        },
      },
      party_deductions: {
        labor_consumer: {
          question: {
            en: 'Why did wartime wage controls, rather than free collective bargaining, produce the expansion of union health benefits in 1942?',
            he: 'מדוע בקרות שכר בזמן מלחמה, ולא מו"מ קיבוצי חופשי, הניבו את הרחבת הטבות הבריאות של האיגודים ב-1942?',
          },
          options: [
            {
              thesis_id: 'lc_tx_a',
              text: {
                en: 'The NWLB wage freeze blocked cash raises — benefits became the only legal route to compensation gains, so unions concentrated bargaining power on health plans instead of wages.',
                he: 'הקפאת שכר ה-NWLB חסמה העלאות שכר במזומן — הטבות הפכו לנתיב החוקי היחיד להישגי תגמול, כך שהאיגודים ריכזו את כוח המיקוח על תוכניות בריאות במקום על שכר.',
              },
              is_correct: true,
            },
            {
              thesis_id: 'lc_tx_b',
              text: {
                en: 'Union leaders had abandoned wage demands after the failed strikes of the 1930s and shifted strategy toward negotiating non-wage benefits as a more achievable goal.',
                he: 'מנהיגי האיגודים נטשו את דרישות השכר לאחר השביתות הכושלות של שנות השלושים ועברו לאסטרטגיה של מו"מ על הטבות שאינן שכר כיעד ברי-השגה יותר.',
              },
              is_correct: false,
            },
            {
              thesis_id: 'lc_tx_c',
              text: {
                en: "Labor unions supported tax-exempt benefits primarily because the tax savings flowed to workers' take-home pay, making each benefit dollar worth more than an equivalent wage dollar.",
                he: 'איגודי עבודה תמכו בהטבות פטורות ממס בעיקר מכיוון שחיסכוני המס זרמו לשכר הנטו של העובדים, מה שהפך כל דולר הטבה לשווה יותר מדולר שכר שווה ערך.',
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        medical_profession: {
          question: {
            en: 'What made Blue Cross and Blue Shield the preferred vehicles for employer-sponsored health coverage, rather than commercial life insurance companies?',
            he: 'מה הפך את Blue Cross ו-Blue Shield לכלים המועדפים לכיסוי בריאות ממומן על ידי מעסיקים, במקום חברות ביטוח חיים מסחריות?',
          },
          options: [
            {
              thesis_id: 'mp_tx_a',
              text: {
                en: 'Blue Cross and Blue Shield were created by hospitals and physician societies specifically to channel insured payments through fee-for-service arrangements — ensuring medical control over the payment structure rather than commercial insurers setting the terms.',
                he: 'Blue Cross ו-Blue Shield נוצרו על ידי בתי חולים וחברות רופאים ספציפית כדי להפנות תשלומים מבוטחים דרך הסדרי תשלום-לפי-שירות — להבטיח שליטה רפואית על מבנה התשלום ולא שמבטחים מסחריים יקבעו את התנאים.',
              },
              is_correct: true,
            },
            {
              thesis_id: 'mp_tx_b',
              text: {
                en: 'Blue Cross and Blue Shield offered cheaper premiums because they were non-profit organizations exempt from state insurance regulations that applied to commercial carriers.',
                he: 'Blue Cross ו-Blue Shield הציעו פרמיות זולות יותר כי היו ארגוני ללא-מטרת רווח פטורים מתקנות ביטוח מדינה שחלו על מבטחים מסחריים.',
              },
              is_correct: false,
            },
            {
              thesis_id: 'mp_tx_c',
              text: {
                en: 'Commercial insurers refused to offer health insurance to large employer groups because the risk pool was too unpredictable, leaving Blue Cross as the only practical option.',
                he: 'מבטחים מסחריים סירבו להציע ביטוח בריאות לקבוצות מעסיקים גדולות כי מאגר הסיכון היה בלתי-צפוי מדי, מה שהותיר את Blue Cross כאפשרות המעשית היחידה.',
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        private_industry: {
          question: {
            en: 'Why did employers prefer a tax-exempt employer-sponsored system over either taxable wages or a government health program in 1942?',
            he: 'מדוע העדיפו מעסיקים מערכת פטורה ממס ממומנת על ידי מעסיקים על פני שכר חייב במס או תוכנית בריאות ממשלתית ב-1942?',
          },
          options: [
            {
              thesis_id: 'pi_tx_a',
              text: {
                en: 'Employer-controlled benefits created workforce loyalty and gave companies control over benefit design — while the tax exemption made it cheaper than equivalent wages, all without a government program that could impose uniform standards or expand state authority over employers.',
                he: 'הטבות בשליטת מעסיקים יצרו נאמנות כוח עבודה ונתנו לחברות שליטה על תכנון ההטבות — בעוד הפטור ממס הפך אותן לזולות יותר משכר שווה ערך, הכל ללא תוכנית ממשלתית שיכולה להטיל תקנים אחידים או להרחיב את סמכות המדינה על מעסיקים.',
              },
              is_correct: true,
            },
            {
              thesis_id: 'pi_tx_b',
              text: {
                en: 'Employers had no preference and simply followed the IRS ruling as an administrative convenience — the strategic implications of an employer-based system only became clear decades later.',
                he: 'למעסיקים לא הייתה העדפה ופשוט פעלו לפי פסיקת ה-IRS כנוחות ניהולית — ההשלכות האסטרטגיות של מערכת מבוססת-מעסיקים התבהרו רק עשרות שנים מאוחר יותר.',
              },
              is_correct: false,
            },
            {
              thesis_id: 'pi_tx_c',
              text: {
                en: 'Employers supported the tax exemption mainly to reduce their payroll tax burden, since health benefits were not subject to the Social Security payroll tax that cash wages were.',
                he: 'מעסיקים תמכו בפטור ממס בעיקר כדי להפחית את נטל מס השכר שלהם, מכיוון שהטבות בריאות לא היו חייבות במס שכר הביטוח הסוציאלי שחל על שכר במזומן.',
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        public_health: {
          question: {
            en: 'What specific structural gap did public health economists identify in the employer-sponsored model that would compound over time?',
            he: 'איזו פער מבני ספציפי זיהו כלכלני בריאות הציבור במודל הממומן על ידי מעסיקים שהיה מתעצם עם הזמן?',
          },
          options: [
            {
              thesis_id: 'ph_tx_a',
              text: {
                en: 'Tying insurance to employment excluded the unemployed, elderly, self-employed, and part-time workers — precisely the people with the greatest health needs — creating a coverage gap that grew whenever the economy weakened.',
                he: 'קישור ביטוח לתעסוקה הוציא מובטלים, קשישים, עצמאים ועובדים במשרה חלקית — בדיוק האנשים עם הצרכים הבריאותיים הגדולים ביותר — תוך יצירת פער כיסוי שגדל בכל פעם שהכלכלה נחלשה.',
              },
              is_correct: true,
            },
            {
              thesis_id: 'ph_tx_b',
              text: {
                en: 'Employer-sponsored coverage would eventually cost more than government insurance because employers, unlike governments, could not spread risk across the entire population.',
                he: 'כיסוי ממומן על ידי מעסיקים היה עולה בסופו של דבר יותר מביטוח ממשלתי כי מעסיקים, בניגוד לממשלות, לא יכלו לפזר סיכון על פני כל האוכלוסייה.',
              },
              is_correct: false,
            },
            {
              thesis_id: 'ph_tx_c',
              text: {
                en: 'Public health experts warned that tax-exempt benefits would inflate healthcare costs by insulating patients from prices, reducing their incentive to seek lower-cost care.',
                he: 'מומחי בריאות הציבור הזהירו שהטבות פטורות ממס יציפו את עלויות הבריאות על ידי בידוד המטופלים מהמחירים, מה שיפחית את התמריץ שלהם לחפש טיפול בעלות נמוכה יותר.',
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
      },
      historical_truth_node: {
        historical_choice_id: 'O_CODIFY_PERMANENT',
        narrative_reveal: {
          en: "No one voted for this. The IRS issued an administrative ruling in 1943 that employer-paid health premiums were not taxable income. Congress codified it permanently in 1954 — and removed the wartime cap, making the exclusion unlimited. The consequence: employer health benefits are worth more to high-income workers (who face higher marginal tax rates) than to low-income workers. The biggest government subsidy for health insurance flows to those who need it least. By the 2020s, the tax exclusion costs the federal treasury over $300 billion a year — the single largest tax expenditure in the budget, bigger than the mortgage-interest deduction. No politician can remove it because 160 million Americans who have employer coverage would face an immediate tax increase.",
          he: "אף אחד לא הצביע על זה. מס הכנסה הוציא פסיקה מנהלית ב-1943 שפרמיות בריאות ששולמו על ידי המעסיק אינן הכנסה חייבת. הקונגרס קידד אותה לצמיתות ב-1954 — והסיר את תקרת זמן המלחמה, מה שהפך את ההחרגה לבלתי מוגבלת. התוצאה: הטבות בריאות של מעסיק שוות יותר לעובדים בעלי הכנסה גבוהה (שמתמודדים עם שיעורי מס שולי גבוהים יותר) מאשר לעובדים בעלי הכנסה נמוכה. הסובסידיה הממשלתית הגדולה ביותר לביטוח בריאות זורמת לאלה שצריכים אותה פחות. עד שנות ה-2020, ההחרגה ממס עולה לאוצר הפדרלי למעלה מ-300 מיליארד דולר בשנה — הוצאת המס הגדולה ביותר בתקציב, גדולה יותר מניכוי הריבית על משכנתא. אף פוליטיקאי לא יכול להסיר אותה כי 160 מיליון אמריקאים שיש להם כיסוי מעסיק יתמודדו עם העלאת מס מידית.",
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
