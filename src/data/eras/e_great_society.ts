import type { Era } from '../../types'

export const E_GREAT_SOCIETY: Era = {
  id: 'E_GREAT_SOCIETY',
  name: { en: 'The Great Society', he: 'החברה הגדולה' },
  years: '1960 – 1968',
  theme_description: {
    en: "JFK is assassinated. LBJ weaponizes grief and his extraordinary Senate mastery to pass Medicare and Medicaid — the first public insurance programs in American history. But the price of AMA acquiescence is no price controls. Hospital spending runs far past every projection — by 1990, Medicare hospital costs reach $67 billion against the $9 billion forecast made in 1965. The structural debt compounds silently.",
    he: "קנדי נרצח. ג'ונסון ממנף אבל ושליטה יוצאת דופן בסנאט להעביר מדיקר ומדיקייד — תוכניות הביטוח הציבוריות הראשונות בהיסטוריה האמריקאית. אבל המחיר לקבלת ה-AMA הוא ללא פיקוח מחירים. הוצאות בתי החולים חורגות הרחק מכל תחזית — עד 1990, עלויות האשפוז של מדיקר מגיעות ל-67 מיליארד דולר לעומת התחזית של 9 מיליארד דולר שנקבעה ב-1965. החוב המבני מצטבר בשקט.",
  },

  era_dashboard: {
    demographics: {
      infant_mortality_rate: { en: '21.8 per 1,000 live births (1968)', he: '21.8 לכל 1,000 לידות חי (1968)' },
      life_expectancy_us: { en: '70.5 years (1968)', he: '70.5 שנים (1968)' },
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
          1880: { us_value: 39.4, global_value: 31 },
          1910: { us_value: 50.0, global_value: 38 },
          1940: { us_value: 62.9, global_value: 44 },
          1950: { us_value: 68.2, global_value: 48 },
          1955: { us_value: 69.6, global_value: 50 },
          1960: { us_value: 69.7, global_value: 52 },
          1965: { us_value: 70.2, global_value: 54 },
          1968: { us_value: 70.5, global_value: 55 },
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
          1910: { us_value: 95, global_value: 175 },
          1930: { us_value: 65, global_value: 145 },
          1945: { us_value: 39, global_value: 120 },
          1950: { us_value: 29.2, global_value: 100 },
          1960: { us_value: 26.0, global_value: 85 },
          1965: { us_value: 24.7, global_value: 78 },
          1968: { us_value: 21.8, global_value: 73 },
        },
      },
      CHART_MEDICARE_COST: {
        chart_title: { en: 'Medicare Spending: Actual vs. Original Projection ($ Billions)', he: 'הוצאות מדיקר: בפועל לעומת תחזית מקורית (מיליארד דולר)' },
        axis_x_label: { en: 'Year', he: 'שנה' },
        axis_y_label: { en: '$ Billions', he: 'מיליארד דולר' },
        data_sources: [
          {
            citation: {
              en: 'Actual spending: CMS/SSA "National Health Expenditures 1950–67" (Social Security Bulletin v32n1).',
              he: 'הוצאה בפועל: CMS/SSA "הוצאות בריאות לאומיות 1950–67" (Social Security Bulletin v32n1).',
            },
            url: 'https://www.ssa.gov/policy/docs/ssb/v32n1/v32n1p3.pdf',
            tier: 'A',
          },
          {
            citation: {
              en: 'Original 1965 projection: House Ways & Means Committee actuarial estimates for Medicare.',
              he: 'תחזית מקורית מ-1965: אומדנים אקטואריים של ועדת דרכים ואמצעים של בית הנבחרים למדיקר.',
            },
            tier: 'B',
          },
          {
            citation: {
              en: 'CBO — historical Medicare outlays (Budget & Economic Outlook historical tables).',
              he: 'CBO — הוצאות מדיקר היסטוריות (טבלאות היסטוריות של Budget & Economic Outlook).',
            },
            url: 'https://www.cbo.gov/data/budget-economic-data',
            tier: 'A',
          },
        ],
        walkthrough: {
          why: {
            en: 'The gap between actual cost (blue line) and original projection (gray line) is the structural debt made visible. By 1990, Medicare hospital costs reach $67 billion against the $9 billion forecast made in 1965 — because the fee-for-service compromise gave physicians a blank check.',
            he: 'הפער בין העלות בפועל (קו כחול) לתחזית המקורית (קו אפור) הוא החוב המבני שנעשה גלוי. עד 1990, עלויות האשפוז של מדיקר מגיעות ל-67 מיליארד דולר לעומת התחזית של 9 מיליארד דולר שנקבעה ב-1965 — מכיוון שפשרת שכר-לשירות נתנה לרופאים צ\'ק ריק.',
          },
          how: {
            en: 'Watch the gap widen each year. The notes show Medicare\'s share of the entire federal budget: from about 2.5% of the federal budget in 1966 to over 3% by 1968. By 1980 it will be 4.5% of the budget; by 2000, 11%. The UCR decision made in 1965 is still compounding.',
            he: 'עקבו אחר הפער שמתרחב מדי שנה. ההערות מציגות את חלקו של מדיקר בתקציב הפדרלי כולו: מכ-2.5% מהתקציב הפדרלי ב-1966 ליותר מ-3% עד 1968. עד 1980 זה יהיה 4.5% מהתקציב; עד 2000, 11%. החלטת UCR שהתקבלה ב-1965 עדיין מצטברת.',
          },
        },
        historical_data_up_to_now: {
          1966: { us_value: 3.4, global_value: 3.1, note: '~2.5% of federal budget (Year 1 — 10% above projection)' },
          1967: { us_value: 4.5, global_value: 3.5, note: '~2.9% of federal budget (29% above projection)' },
          1968: { us_value: 5.7, global_value: 3.8, note: '~3.2% of federal budget (50% above projection; fee-for-service unconstrained)' },
        },
      },
    },
    geo_distribution: {
      state_political_geography: {
        MO: {
          state_name: { en: 'Missouri', he: 'מיזורי' },
          political_control: 'DEM',
          fill_color_hex: '#3b82f6',
          active_local_regulations: [
            {
              reg_id: 'MO_TRUMAN_MEDICARE',
              title: { en: 'Medicare Signed at Truman Library (July 30, 1965)', he: 'מדיקר חתום בספריית טרומן (30 ביולי 1965)' },
              impact_description: {
                en: "LBJ signs Medicare in Independence, Missouri — Harry Truman's home town. Truman, age 81, receives the first Medicare card. 'It was really Harry Truman who planted the seeds,' LBJ says. 19 million Americans enroll in year one.",
                he: "ג'ונסון חותם על מדיקר בעיר העצמאות, מיזורי — עיר הולדתו של הארי טרומן. טרומן, בן 81, מקבל את כרטיס מדיקר הראשון. 'זה באמת היה הארי טרומן שנטע את הזרעים,' אומר ג'ונסון. 19 מיליון אמריקאים נרשמים בשנה הראשונה.",
              },
            },
          ],
        },
        TX: {
          state_name: { en: 'Texas', he: 'טקסס' },
          political_control: 'DEM',
          fill_color_hex: '#3b82f6',
          active_local_regulations: [
            {
              reg_id: 'TX_LBJ',
              title: { en: "LBJ's Great Society — Healthcare as the Floor", he: "החברה הגדולה של ג'ונסון — בריאות כרצפה" },
              impact_description: {
                en: "LBJ's vision: eliminate poverty and racial injustice simultaneously. Medicare and Medicaid are the healthcare pillars. But Medicaid's state-administration design (to win Southern votes) means Texas sets its own eligibility rules — and sets them narrow.",
                he: "חזון ג'ונסון: ביטול עוני ואי-שוויון גזעי בו-זמנית. מדיקר ומדיקייד הם עמודי הבריאות. אבל עיצוב ניהול המדינה של מדיקייד (לזכות בקולות דרומיים) פירושו שטקסס קובעת את כללי הזכאות שלה — וקובעת אותם צרים.",
              },
            },
          ],
        },
        MS: {
          state_name: { en: 'Mississippi', he: 'מיסיסיפי' },
          political_control: 'DEM',
          fill_color_hex: '#3b82f6',
          active_local_regulations: [
            {
              reg_id: 'MS_MEDICAID_NARROW',
              title: { en: 'Mississippi Medicaid — Most Restrictive in Nation', he: 'מדיקייד מיסיסיפי — המגביל ביותר באומה' },
              impact_description: {
                en: "Mississippi sets Medicaid eligibility so narrow that a working-poor family earning above $3,000/year (about $8 a day) does not qualify. The state design option — intended as 'flexibility' — functions as a tool to exclude Black Mississippians from coverage.",
                he: "מיסיסיפי קובעת זכאות מדיקייד כל כך צרה עד שמשפחה עניה-עובדת שמרוויחה מעל 3,000 דולר בשנה (כ-8 דולר ליום) לא עומדת בזכאות. אפשרות עיצוב המדינה — המיועדת כ'גמישות' — משמשת ככלי לאי-הכללת שחורי מיסיסיפי מהכיסוי.",
              },
            },
          ],
        },
        TN: {
          state_name: { en: 'Tennessee', he: 'טנסי' },
          political_control: 'DEM',
          fill_color_hex: '#3b82f6',
          active_local_regulations: [
            {
              reg_id: 'TN_HCA_FOUNDED',
              title: { en: 'HCA Founded in Nashville (1968)', he: 'HCA נוסדה בנאשוויל (1968)' },
              impact_description: {
                en: 'Hospital Corporation of America, the first investor-owned hospital chain, is founded in Nashville by Dr. Thomas Frist Sr. and Jack Massey. Founded in 1968, it goes public on the NYSE the following year — riding the fee-for-service revenue stream Medicare created.',
                he: 'תאגיד בתי החולים של אמריקה, רשת בתי החולים הראשונה בבעלות משקיעים, נוסדה בנאשוויל על ידי ד"ר תומאס פריסט בכיר וג\'ק מאסי. הוקמה ב-1968, ועברה להנפקה ציבורית בבורסת ניו יורק בשנה שלאחר מכן — רוכבת על זרם הכנסות שכר-לשירות שמדיקר יצר.',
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
              reg_id: 'CA_REAGAN_MEDICARE',
              title: { en: 'Reagan Campaigns Against Medicare from California (1961)', he: 'רייגן יוצא נגד מדיקר מקליפורניה (1961)' },
              impact_description: {
                en: "Ronald Reagan, a private citizen in Pacific Palisades, records the AMA's 'Operation Coffee Cup' speech. 'If you don't stop this, one of these days you'll spend your sunset years telling your children what it was like when men were free.' The record is mailed to physician wives across America.",
                he: "רונלד רייגן, אזרח פרטי בפסיפיק פליסדס, מקליט את נאום 'מבצע כוס הקפה' של ה-AMA. 'אם לא תעצרו זאת, יום אחד תבלו את שנות השקיעה שלכם מספרים לילדיכם מה זה היה כשאנשים היו חופשיים.' התקליט נשלח לנשות רופאים ברחבי אמריקה.",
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
              reg_id: 'NY_MEDICAID_GENEROUS',
              title: { en: 'New York Sets Most Generous Medicaid Rules', he: 'ניו יורק קובעת את כללי מדיקייד הנדיבים ביותר' },
              impact_description: {
                en: "New York expands Medicaid to near-universal income levels — far beyond federal minimums. This creates a preview of what universal Medicaid expansion could do, while simultaneously demonstrating the fiscal strain it imposes on a single state.",
                he: "ניו יורק מרחיבה מדיקייד לרמות הכנסה כמעט-אוניברסליות — הרבה מעבר לרמות המינימום הפדרליות. זה יוצר תמונה מקדימה של מה שהרחבת מדיקייד אוניברסלית יכולה לעשות, תוך שהוא מדגים בו-זמנית את העומס הפיסקלי שהוא מטיל על מדינה בודדת.",
              },
            },
          ],
        },
      },
      map_markers: [
        {
          marker_id: 'M_MEDICARE_SIGNING',
          location_name: { en: 'Independence, MO', he: 'עצמאות, מיזורי' },
          marker_type: 'legislation',
          title: { en: "Medicare & Medicaid Signing Ceremony (July 30, 1965)", he: 'טקס חתימת מדיקר ומדיקייד (30 ביולי 1965)' },
          description: {
            en: "LBJ signs Medicare at the Harry S. Truman Library. Truman receives the first Medicare card. 19 million Americans enroll in year one. The fee-for-service compromise — 'usual, customary, reasonable' — means Medicare hospital costs will reach $67 billion by 1990 against the $9 billion forecast made in 1965.",
            he: "ג'ונסון חותם על מדיקר בספריית הארי טרומן. טרומן מקבל את כרטיס מדיקר הראשון. 19 מיליון אמריקאים נרשמים בשנה הראשונה. הפשרה בשכר-לשירות — 'רגיל, מנהגי, סביר' — פירושה שעלויות האשפוז של מדיקר יגיעו ל-67 מיליארד דולר עד 1990, לעומת התחזית של 9 מיליארד דולר שנקבעה ב-1965.",
          },
        },
        {
          marker_id: 'M_HCA_NYSE',
          location_name: { en: 'Nashville, TN', he: 'נאשוויל, טנסי' },
          marker_type: 'institution',
          title: { en: 'HCA Goes Public on the NYSE (1969)', he: 'HCA עוברת להנפקה ציבורית בבורסת ניו יורק (1969)' },
          description: {
            en: "The first investor-owned hospital chain. Medicare's open-ended reimbursement, enacted just four years earlier, makes building and running hospitals a guaranteed-revenue business. Wall Street discovers healthcare.",
            he: "רשת בתי החולים הראשונה בבעלות משקיעים. החזר מדיקר הפתוח, שנחקק רק ארבע שנים קודם לכן, הופך בניית ניהול בתי חולים לעסק עם הכנסה מובטחת. וול סטריט מגלה את שירותי הבריאות.",
          },
        },
      ],
    },
  },

  catalyst_events: {
    CE_OPERATION_COFFEE_CUP: {
      id: 'CE_OPERATION_COFFEE_CUP',
      title: { en: 'BULLETIN: The AMA Deploys Ronald Reagan', he: 'עדכון: ה-AMA מפעיל את רונלד רייגן' },
      year: 1961,
      narrative_context: {
        en: "The AMA Women's Auxiliary mails a vinyl record album to every physician's wife in America. On it: Ronald Reagan, speaking for 12 minutes against the King-Anderson Medicare bill. 'If you don't write those letters, one of these days you and I are going to spend our sunset years telling our children what it once was like in America when men were free.' Instructions are enclosed: put on the coffee pot, play the record for your friends, then write 'spontaneous personal letters' to your congressmen. The campaign floods Congress with mail. The AMA names it 'Operation Coffee Cup.' It delays Medicare by four years.",
        he: "עזרת הנשים של ה-AMA שולחת אלבום תקליטי ויניל לכל אשת רופא באמריקה. בו: רונלד רייגן, מדבר 12 דקות נגד הצעת החוק קינג-אנדרסון למדיקר. 'אם לא תכתבו את המכתבים האלה, יום אחד אתם ואני נבלה את שנות השקיעה שלנו מספרים לילדינו מה זה היה פעם באמריקה כשאנשים היו חופשיים.' הוראות מצורפות: הדליקו את הקפה, נגנו את התקליט לחבריכם, ואז כתבו 'מכתבים אישיים ספונטניים' לנציגי הקונגרס שלכם. הקמפיין מציף את הקונגרס בדואר. ה-AMA מכנה אותו 'מבצע כוס הקפה.' הוא מאחר את מדיקר בארבע שנים.",
      },
      widget_unlock: {
        widget_id: 'WIDGET_AMA_CAMPAIGN',
        type: 'catalyst_card',
        title: { en: 'Operation Coffee Cup — AMA Covert Campaign', he: 'מבצע כוס הקפה — קמפיין AMA סמוי' },
        description: { en: 'The AMA deployed Ronald Reagan to fight Medicare — four years before it passed', he: 'ה-AMA הפעיל את רונלד רייגן נגד מדיקר — ארבע שנים לפני אישורו' },
      },
      graph_progression_update: {
        target_chart_id: 'CHART_MEDICARE_COST',
        new_data_points: [
          { year: 1961, us_value: 0, global_value: 0, note: 'Operation Coffee Cup delays Medicare by 4 years' },
        ],
      },
      connected_patch_ids: ['P_MEDICARE_MEDICAID'],
    },
    CE_MEDICARE_SIGNING: {
      id: 'CE_MEDICARE_SIGNING',
      title: { en: 'BULLETIN: Medicare & Medicaid Enacted', he: 'עדכון: מדיקר ומדיקייד נחקקו' },
      year: 1965,
      narrative_context: {
        en: "July 30, 1965. LBJ signs Medicare at the Truman Library in Independence, Missouri. The three-layer structure of a single bill — Ways and Means chairman Wilbur Mills' famous 'three-layer cake' (H.R. 6675) — is a political masterpiece: Medicare Part A (Title XVIII) hospital coverage for everyone over 65, Part B physician coverage, and Medicaid (Title XIX) for the poor. The signing ceremony settles that these programs exist — it does not settle how they will actually work. Two design questions are still being fought over in the bill's fine print: how physicians will be paid under Medicare, and who — Washington or the states — will control who qualifies for Medicaid. Wilbur Cohen at HEW and the AMA both know those two answers matter more than the photograph being taken today.",
        he: "30 ביולי 1965. ג'ונסון חותם על מדיקר בספריית טרומן בעיר העצמאות, מיזורי. המבנה התלת-שכבתי של הצעת חוק אחת — 'עוגת שלוש השכבות' המפורסמת של ווילבור מילס, יו\"ר ועדת דרכים ואמצעים (H.R. 6675) — הוא מופת פוליטי: מדיקר חלק A (כותרת XVIII) כיסוי אשפוז לכולם מעל גיל 65, חלק B כיסוי רפואי, ומדיקייד (כותרת XIX) לעניים. טקס החתימה קובע שהתוכניות הללו קיימות — הוא אינו קובע כיצד הן יפעלו בפועל. שתי שאלות עיצוב עדיין נאבקים עליהן באותיות הקטנות של הצעת החוק: כיצד ישולם לרופאים תחת מדיקר, ומי — וושינגטון או המדינות — ישלוט במי זכאי למדיקייד. וילבור כהן ב-HEW וה-AMA שניהם יודעים ששתי התשובות הללו חשובות יותר מהתמונה שמצולמת היום.",
      },
      widget_unlock: {
        widget_id: 'WIDGET_MEDICARE_COST',
        type: 'LINE_CHART',
        title: { en: 'Medicare Cost: Actual vs. Projection', he: 'עלות מדיקר: בפועל לעומת תחזית' },
        description: { en: 'Medicare spending immediately and persistently exceeds original Congressional estimates', he: 'הוצאות מדיקר עולות מיד ובאופן מתמשך על הערכות הקונגרס המקוריות' },
      },
      graph_progression_update: {
        target_chart_id: 'CHART_MEDICARE_COST',
        new_data_points: [
          { year: 1966, us_value: 3.4, global_value: 3.1, note: 'Medicare Year 1 — 10% above projection' },
          { year: 1967, us_value: 4.5, global_value: 3.5, note: 'Year 2 — 29% above projection' },
          { year: 1968, us_value: 5.7, global_value: 3.8, note: 'Year 3 — 50% above projection; fee-for-service unconstrained' },
        ],
      },
      connected_patch_ids: ['P_FEE_FOR_SERVICE', 'P_DUAL_SYSTEM'],
    },
  },

  dilemmas: {
    D_E3_PRICE_CONTROLS: {
      id: 'D_E3_PRICE_CONTROLS',
      year: 1965,
      topic: { en: 'Should Medicare Control Physician Fees?', he: 'האם מדיקר צריך לשלוט בשכר הרופאים?' },
      characters_involved: [],
      revealed_relationships: [
        { from: 'POL_LBJ', to: 'LAW_MEDICARE', type: 'enacted' },
        { from: 'ORG_AMA', to: 'LAW_MEDICARE', type: 'opposed' },
      ],
      the_historical_dilemma: {
        en: "Year: 1965. Medicare is being designed. The critical question: how will physicians be paid? Option A: a government fee schedule (capitation or fixed rates) — the approach used in Britain and Canada. Option B: 'usual, customary, reasonable' fees — physicians are paid whatever they were already charging. The AMA makes clear that fee schedules mean non-participation. Wilbur Cohen (HEW) argues for cost controls. What actually happened?",
        he: 'שנה: 1965. מדיקר נמצא בתהליך תכנון. השאלה הקריטית: איך ישולם לרופאים? אפשרות א: לוח שכר ממשלתי (קפיטציה או תעריפים קבועים) — הגישה שבה משתמשים בבריטניה ובקנדה. אפשרות ב: שכר "רגיל, מנהגי, סביר" — לרופאים משולם מה שכבר גבו. ה-AMA מבהיר שלוחות שכר פירושם אי-השתתפות. וילבור כהן (HEW) טוען לפיקוח עלויות. מה קרה בפועל?',
      },
      options: {
        O_FEE_SCHEDULE: {
          title: { en: 'Government Fee Schedule (Fixed Rates)', he: 'לוח שכר ממשלתי (תעריפים קבועים)' },
          represented_interest: { en: 'Wilbur Cohen (HEW), Progressive Democrats', he: 'וילבור כהן (HEW), דמוקרטים מתקדמים' },
        },
        O_UCR: {
          title: { en: "Pay 'Usual, Customary, Reasonable' — No Fee Schedule", he: 'שלם "רגיל, מנהגי, סביר" — ללא לוח שכר' },
          represented_interest: { en: 'AMA, Russell Long (DEM, LA)', he: 'AMA, ראסל לונג (דמוקרטי, לואיזיאנה)' },
        },
      },
      party_positions: {
        labor_consumer: {
          advocated_option_id: 'O_FEE_SCHEDULE',
          rationale: {
            en: 'Labor unions and senior citizen organizations were paying Medicare premiums and cost-sharing out of pocket. A government fee schedule was the only way to keep the program affordable for workers on fixed incomes. The AFL-CIO explicitly pushed for cost controls — they knew open-ended physician billing would eventually force premium increases onto beneficiaries.',
            he: 'איגודי עבודה וארגוני קשישים שילמו פרמיות מדיקר ותשלומים שיתופיים מכיסם. לוח שכר ממשלתי היה הדרך היחידה לשמור על תוכנית בהישג ידם של עובדים בהכנסות קבועות. AFL-CIO דחף במפורש לפיקוח עלויות — הם ידעו שחשבון רופאים פתוח יאלץ בסופו של דבר להעלאות פרמיה על המוטבים.',
          },
        },
        medical_profession: {
          advocated_option_id: 'O_UCR',
          rationale: {
            en: "The AMA's price for non-opposition to Medicare was simple: no price controls. A government fee schedule would have made Medicare a regulated utility — with the government, not physicians, setting the value of medical work. UCR meant Medicare became a blank check: physicians set the \"customary\" baseline themselves, and it could only rise. AMA leadership called a fee schedule \"socialized medicine\" — and got their way.",
            he: 'המחיר של ה-AMA לאי-התנגדות למדיקר היה פשוט: ללא פיקוח מחירים. לוח שכר ממשלתי היה הופך את מדיקר לשירות מפוקח — כאשר הממשלה, לא הרופאים, קובעת את ערך העבודה הרפואית. UCR פירושו שמדיקר הפך לצ\'ק בלתי מוגבל: הרופאים עצמם קבעו את הבסיס ה"מנהגי", וזה יכול היה רק לעלות. מנהיגות ה-AMA כינתה לוח שכר "רפואה סוציאליסטית" — וקיבלה את דרכה.',
          },
        },
        private_industry: {
          advocated_option_id: 'O_UCR',
          rationale: {
            en: "Commercial insurers and Blue Shield already used UCR pricing in their own contracts. A Medicare fee schedule would have set a government benchmark that would have pressured private carriers to renegotiate their own provider contracts downward. The industry quietly backed UCR — it preserved the pricing structure that their entire business model depended on.",
            he: 'מבטחים מסחריים ו-Blue Shield כבר השתמשו בתמחור UCR בחוזיהם. לוח שכר של מדיקר היה קובע מדד ממשלתי שהיה לוחץ על חברות ביטוח פרטיות לנהל מחדש את חוזי הספקים שלהן כלפי מטה. התעשייה תמכה בשקט ב-UCR — הוא שמר על מבנה התמחור שכל מודל העסקים שלהן התבסס עליו.',
          },
        },
        public_health: {
          advocated_option_id: 'O_FEE_SCHEDULE',
          rationale: {
            en: "HEW economists and health planners modeled the cost trajectory of UCR and warned Congress: without a fee schedule, Medicare spending would far exceed projections within years. Their analysis was technically correct and politically ignored. The open-ended cost commitment they predicted materialized precisely — by 1990, Medicare hospital costs reached $67 billion against the $9 billion forecast made in 1965.",
            he: 'כלכלנים ומתכנני בריאות של HEW מודלו את מסלול העלויות של UCR והזהירו את הקונגרס: ללא לוח שכר, הוצאות מדיקר יעלו בהרבה על התחזיות תוך שנים. הניתוח שלהם היה נכון טכנית ומתעלם ממנו פוליטית. התחייבות העלות הפתוחה שחזו התממשה במדויק — עד 1990, עלויות האשפוז של מדיקר הגיעו ל-67 מיליארד דולר לעומת התחזית של 9 מיליארד דולר שנקבעה ב-1965.',
          },
        },
      },
      party_deductions: {
        labor_consumer: {
          question: {
            en: "Why did labor unions push for a Medicare fee schedule rather than trusting physicians to keep their charges reasonable?",
            he: "מדוע דחפו איגודי עבודה ללוח שכר של מדיקר במקום לסמוך על רופאים שישמרו על תשלומים סבירים?",
          },
          options: [
            {
              thesis_id: 'lc_pc_a',
              text: {
                en: "The employer-based insurance system already taught unions that medical costs were uncontrollable without structural limits — decades of negotiating health benefits had shown that provider pricing set its own ceiling.",
                he: "מערכת הביטוח מבוסס-המעסיק כבר לימדה את האיגודים שעלויות רפואיות אינן ניתנות לשליטה ללא מגבלות מבניות — עשורים של משא ומתן על הטבות בריאות הראו שתמחור הספקים קובע את התקרה שלו עצמו.",
              },
              is_correct_if_patch_present: 'P_WAGE_FREEZE_TAX',
            },
            {
              thesis_id: 'lc_pc_b',
              text: {
                en: "Unions wanted to use Medicare as a bargaining chip to extract lower group insurance rates from private insurers in their collective bargaining contracts.",
                he: "האיגודים רצו להשתמש במדיקר ככרטיס מיקוח כדי לחלץ תעריפי ביטוח קבוצתי נמוכים יותר ממבטחים פרטיים בחוזי המשא ומתן הקולקטיבי שלהם.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'lc_pc_c',
              text: {
                en: "Labor leaders believed the AMA would voluntarily moderate physician fees once Medicare gave elderly workers stable coverage and reduced charity care burdens.",
                he: "מנהיגי עבודה האמינו שה-AMA תמתן מרצון את שכר הרופאים ברגע שמדיקר ייתן לעובדים קשישים כיסוי יציב ויפחית את נטל הטיפול הצדקתי.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        medical_profession: {
          question: {
            en: "What structural condition — already in place before 1965 — gave the AMA's demand for UCR its political leverage over Congress?",
            he: "איזה מצב מבני — שכבר היה קיים לפני 1965 — נתן לדרישת ה-AMA ל-UCR את המינוף הפוליטי שלה מול הקונגרס?",
          },
          options: [
            {
              thesis_id: 'mp_pc_a',
              text: {
                en: "Physicians had organized themselves into a professional monopoly through state licensing laws — there was no alternative labor pool, so a doctor boycott of Medicare would have made the program meaningless.",
                he: "הרופאים ארגנו את עצמם למונופול מקצועי דרך חוקי רישוי ממלכתיים — לא היה מאגר עבודה חלופי, ולכן חרם רופאים על מדיקר היה הופך את התוכנית לחסרת משמעות.",
              },
              is_correct_if_patch_present: 'P_FLEXNER_MONOPOLY',
            },
            {
              thesis_id: 'mp_pc_b',
              text: {
                en: "The AMA had successfully lobbied Congress to remove any fee-setting authority from HEW in a 1960 amendment, leaving UCR as the only legally permissible payment approach.",
                he: "ה-AMA הצליחה ללחוץ על הקונגרס להסיר כל סמכות קביעת שכר מ-HEW בתיקון 1960, מה שהשאיר את UCR כגישת התשלום החוקית היחידה האפשרית.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'mp_pc_c',
              text: {
                en: "Surveys showed that most elderly Americans trusted their personal physicians more than government administrators, giving the AMA public opinion leverage over Congress.",
                he: "סקרים הראו שרוב האמריקאים הקשישים סמכו על רופאיהם האישיים יותר ממנהלים ממשלתיים, מה שנתן ל-AMA מינוף דעת קהל על הקונגרס.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        private_industry: {
          question: {
            en: "Why might commercial health insurers have quietly favored UCR pricing over a government fee schedule for Medicare — even though it risked driving program costs higher?",
            he: "מדוע ייתכן שמבטחי בריאות מסחריים העדיפו בשקט תמחור UCR על פני לוח שכר ממשלתי במדיקר — גם אם זה עלול היה להעלות את עלויות התוכנית?",
          },
          options: [
            {
              thesis_id: 'pi_pc_a',
              text: {
                en: "Commercial insurers used UCR in their own contracts — a Medicare fee schedule would have set a government benchmark that pressured them to renegotiate and lower their own provider rates.",
                he: "מבטחים מסחריים השתמשו ב-UCR בחוזיהם — לוח שכר של מדיקר היה קובע מדד ממשלתי שהיה לוחץ עליהם לנהל מחדש משא ומתן ולהוריד את תעריפי הספקים שלהם.",
              },
              is_correct: true,
            },
            {
              thesis_id: 'pi_pc_b',
              text: {
                en: "Insurers believed that higher Medicare costs would prove the program unworkable, creating political pressure to privatize elderly coverage and expand their own market.",
                he: "מבטחים האמינו שעלויות מדיקר גבוהות יותר יוכיחו שהתוכנית אינה ניתנת לביצוע, וייצרו לחץ פוליטי להפריט את כיסוי הקשישים ולהרחיב את השוק שלהם.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'pi_pc_c',
              text: {
                en: "Private industry was indifferent to Medicare pricing — they expected to be excluded from administering the program entirely and had no stake in its cost structure.",
                he: "התעשייה הפרטית הייתה אדישה לתמחור מדיקר — הם ציפו להיות מוחרגים לחלוטין מניהול התוכנית ולא היה להם עניין במבנה העלויות שלה.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        public_health: {
          question: {
            en: "HEW health economists opposed UCR and predicted cost explosion. What earlier structural condition gave them the analytical tools to make this prediction — but denied them the political leverage to stop it?",
            he: "כלכלני בריאות של HEW התנגדו ל-UCR וחזו התפוצצות עלויות. איזה מצב מבני קודם נתן להם את הכלים האנליטיים לחזות זאת — אך שלל מהם את המינוף הפוליטי לעצור אותה?",
          },
          options: [
            {
              thesis_id: 'ph_pc_a',
              text: {
                en: "The employer-based insurance patch had already produced a decade of data on uncontrolled fee-for-service cost inflation — HEW economists could model the trajectory because it had already happened in private markets.",
                he: "טלאי הביטוח מבוסס-המעסיק כבר יצר עשור של נתונים על אינפלציית עלויות שכר-לשירות בלתי מבוקרת — כלכלני HEW יכלו לדמות את המסלול מכיוון שכבר קרה בשווקים פרטיים.",
              },
              is_correct_if_patch_present: 'P_WAGE_FREEZE_TAX',
            },
            {
              thesis_id: 'ph_pc_b',
              text: {
                en: "Public health officials had studied the British NHS fee schedule and could demonstrate that fixed-rate systems contained costs without reducing physician supply or care quality.",
                he: "פקידי בריאות הציבור חקרו את לוח שכר NHS הבריטי ויכלו להוכיח שמערכות תעריף קבוע מכילות עלויות מבלי להפחית את היצע הרופאים או איכות הטיפול.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'ph_pc_c',
              text: {
                en: "HEW had been granted formal rate-setting authority for hospital construction under the Hill-Burton Act, giving planners direct experience of the cost dynamics of unregulated medical infrastructure.",
                he: "HEW קיבל סמכות קביעת תעריפים רשמית לבניית בתי חולים תחת חוק Hill-Burton, ונתן למתכננים ניסיון ישיר בדינמיקת העלויות של תשתית רפואית לא מפוקחת.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
      },
      historical_truth_node: {
        historical_choice_id: 'O_UCR',
        narrative_reveal: {
          en: "Congress chose 'usual, customary, reasonable.' The AMA's threat of physician non-participation was credible — a Medicare with no doctors was politically unacceptable. But the structural consequence was an open-ended cost commitment: physicians set the 'customary' baseline, and it can only go up. The rate of increase in doctors' fees doubled in the first years of Medicare. By 1990, Medicare hospital costs reached $67 billion against the $9 billion forecast made in 1965. This blank-check model enabled hospital corporatization (P_HOSPITAL_CORP coming) and eventually drove the HMO experiment of the 1970s.",
          he: "הקונגרס בחר ב'רגיל, מנהגי, סביר.' האיום של ה-AMA על אי-השתתפות רופאים היה אמין — מדיקר ללא רופאים היה בלתי מקובל פוליטית. אבל התוצאה המבנית הייתה התחייבות עלות פתוחה: רופאים קובעים את הבסיס 'המנהגי', וזה יכול רק לעלות. קצב עליית שכר הרופאים הוכפל בשנים הראשונות של מדיקר. עד 1990, עלויות האשפוז של מדיקר הגיעו ל-67 מיליארד דולר לעומת התחזית של 9 מיליארד דולר שנקבעה ב-1965. מודל הצ'ק הפתוח זה איפשר את אגד בתי החולים (P_HOSPITAL_CORP שמגיע) ובסופו של דבר הניע את ניסוי ה-HMO של שנות ה-70.",
        },
        structural_debt_generated: {
          patch_id: 'P_FEE_FOR_SERVICE',
          patch_name: { en: 'Medicare Fee-for-Service Reimbursement (1965)', he: 'החזר שכר-לשירות מדיקר (1965)' },
          penalty_points: 30,
          metrics_modifiers: {
            market_capitalization_private: +25,
            royal_treasury_or_federal_power: -15,
            institutional_debt_index: +30,
          },
        },
        world_comparison: {
          framing: {
            en: 'Every other nation that enacted public health insurance in the same era built in cost control mechanisms that the US rejected:',
            he: 'כל מדינה אחרת שחוקקה ביטוח בריאות ציבורי באותה תקופה בנתה מנגנוני פיקוח עלויות שארה"ב דחתה:',
          },
          entries: [
            {
              country_name: { en: 'Canada', he: 'קנדה' },
              country_flag: '🇨🇦',
              years: '1966',
              structural_choice: {
                en: "Canada's Medicare Act (1966) negotiated provincial fee schedules with physician associations — not individual 'usual' fees. Provinces set binding rate schedules renewed annually.",
                he: "חוק מדיקר של קנדה (1966) ניהל משא ומתן על לוחות שכר פרובינציאליים עם עמותות רופאים — לא שכר 'מנהגי' אישי. מחוזות קבעו לוחות תעריפים מחייבים שחודשו מדי שנה.",
              },
              outcome_summary: {
                en: "Canada spends 10.8% of GDP on healthcare vs. 17.8% for the US (2020) while achieving similar life expectancy outcomes. Fee schedule negotiation is the primary mechanism for the difference.",
                he: "קנדה מוציאה 10.8% מהתוצר הלאומי הגולמי על שירותי בריאות לעומת 17.8% לארה\"ב (2020) תוך השגת תוצאות תוחלת חיים דומות. משא ומתן על לוח שכר הוא המנגנון העיקרי להבדל.",
              },
              key_metric: {
                label: { en: 'Healthcare spending (% of GDP, 2020)', he: 'הוצאות שירותי בריאות (% מהתוצר הלאומי הגולמי, 2020)' },
                us_value: '17.8%',
                their_value: '10.8%',
              },
            },
          ],
        },
      },
    },

    D_E3_MEDICAID_FEDERAL: {
      id: 'D_E3_MEDICAID_FEDERAL',
      year: 1965,
      topic: { en: 'Federal or State Control of Medicaid?', he: 'שליטה פדרלית או ממלכתית על מדיקייד?' },
      characters_involved: [],
      revealed_relationships: [
        { from: 'POL_LBJ', to: 'LAW_MEDICARE', type: 'enacted' },
        { from: 'IG_LABOR', to: 'LAW_MEDICARE', type: 'supported' },
      ],
      the_historical_dilemma: {
        en: "Year: 1965. Medicaid is being designed alongside Medicare. A key structural question: should Medicaid be a fully federal program like Medicare — identical eligibility nationwide — or a federal-state matching program where each state sets its own eligibility rules? Southern Democrats (who hold the committee chairmanships) insist on state control. Civil rights advocates warn that state control means racial exclusion. What happened?",
        he: 'שנה: 1965. מדיקייד מתוכנן לצד מדיקר. שאלה מבנית מרכזית: האם מדיקייד צריך להיות תוכנית פדרלית מלאה כמו מדיקר — זכאות זהה ברחבי הארץ — או תוכנית פדרלי-מדינה תואמת שבה כל מדינה קובעת את כללי הזכאות שלה? דמוקרטים דרומיים (המחזיקים בנשיאות הוועדות) מתעקשים על שליטת המדינה. תומכי זכויות אזרח מזהירים שהשליטה הממלכתית פירושה הדרה גזעית. מה קרה?',
      },
      options: {
        O_FEDERAL_MEDICAID: {
          title: { en: 'Fully Federal Medicaid — Uniform National Eligibility', he: 'מדיקייד פדרלי מלא — זכאות לאומית אחידה' },
          represented_interest: { en: 'Labor, Civil Rights Groups, Northern Democrats', he: 'עבודה, קבוצות זכויות אזרח, דמוקרטים צפוניים' },
        },
        O_STATE_MEDICAID: {
          title: { en: 'State-Administered Medicaid with Federal Matching Funds', he: 'מדיקייד מנוהל-מדינה עם כספי מיסוי פדרליים' },
          represented_interest: { en: 'Southern Democrats, Fiscal Conservatives', he: 'דמוקרטים דרומיים, שמרנים פיסקליים' },
        },
      },
      party_positions: {
        labor_consumer: {
          advocated_option_id: 'O_FEDERAL_MEDICAID',
          rationale: {
            en: "Labor unions and civil rights organizations — especially the NAACP and Urban League — demanded federal standards for Medicaid. They had watched Southern states administer federal programs for decades: every state-controlled New Deal program had been used to exclude Black workers. State-administered Medicaid in the South was not a risk — it was a certainty of racial exclusion.",
            he: "איגודי עבודה וארגוני זכויות אזרח — במיוחד NAACP והליג העירוני — דרשו תקנים פדרליים למדיקייד. הם צפו במדינות דרומיות מנהלות תוכניות פדרליות במשך עשורים: כל תוכנית ניו דיל ממלכתית שימשה להחרגת עובדים שחורים. מדיקייד ממלכתי בדרום לא היה סיכון — זו הייתה ודאות של הדרה גזעית.",
          },
        },
        medical_profession: {
          advocated_option_id: 'O_STATE_MEDICAID',
          rationale: {
            en: "State medical societies were far more amenable to physician influence than a federal bureaucracy. State-by-state Medicaid administration meant 50 separate fee negotiations — and physicians could exploit variation, lobbying each state legislature separately. A single federal program with uniform payment rates would have concentrated bargaining power on the government side.",
            he: "אגודות רפואה ממלכתיות היו הרבה יותר פתוחות להשפעת רופאים מאשר בירוקרטיה פדרלית. ניהול מדיקייד ממדינה למדינה פירושו 50 משא ומתן שכר נפרדים — ורופאים יכלו לנצל את השונות, ללחוץ על כל בית מחוקקים ממלכתי בנפרד. תוכנית פדרלית אחת עם תעריפי תשלום אחידים הייתה מרכזת את כוח המיקוח בצד הממשלה.",
          },
        },
        private_industry: {
          advocated_option_id: 'O_STATE_MEDICAID',
          rationale: {
            en: "Southern business interests backed state control — states competing to attract industry wanted to keep Medicaid costs and taxes low, which meant restricted eligibility and minimal benefits. Federal minimum standards would have imposed a cost floor. State administration preserved the low-wage, low-benefit equilibrium that Southern employers depended on.",
            he: "האינטרסים העסקיים הדרומיים תמכו בשליטת המדינה — מדינות המתחרות למשוך תעשייה רצו לשמור על עלויות מדיקייד ומסים נמוכים, שפירושו זכאות מוגבלת וקצבאות מינימליות. תקנים פדרליים מינימליים היו כופים רצפת עלויות. ניהול ממלכתי שמר על שיווי המשקל של שכר נמוך וקצבאות נמוכות שעליו הסתמכו מעסיקים דרומיים.",
          },
        },
        public_health: {
          advocated_option_id: 'O_FEDERAL_MEDICAID',
          rationale: {
            en: "The Surgeon General's office and HEW health planners wanted national minimum benefit standards. They foresaw that 50 separate eligibility systems would produce a coverage patchwork — where a poor family's access to healthcare depended entirely on which state they happened to live in. Federal administration was the only design that could create a genuine national safety net.",
            he: "משרד הכירורג הכללי ומתכנני הבריאות של HEW רצו תקני הטבה לאומיים מינימליים. הם צפו ש-50 מערכות זכאות נפרדות יפיקו טלאי כיסוי — שבו גישתה של משפחה ענייה לשירותי בריאות תלויה לחלוטין באיזו מדינה הם מתגוררים. ניהול פדרלי היה העיצוב היחיד שיכול ליצור רשת ביטחון לאומית אמיתית.",
          },
        },
      },
      party_deductions: {
        labor_consumer: {
          question: {
            en: "What historical pattern — already established before 1965 — led labor and civil rights groups to distrust state administration of Medicaid?",
            he: "איזה דפוס היסטורי — שהתבסס כבר לפני 1965 — גרם לעבודה ולקבוצות זכויות אזרח לחשוד בניהול ממלכתי של מדיקייד?",
          },
          options: [
            {
              thesis_id: 'lc_mf_a',
              text: {
                en: "Southern states had used state-level administration of New Deal programs — unemployment insurance, agricultural subsidies — to systematically exclude Black workers from benefits they were legally entitled to.",
                he: "מדינות דרומיות השתמשו בניהול ממלכתי של תוכניות ניו דיל — ביטוח אבטלה, סובסידיות חקלאיות — כדי להחריג באופן שיטתי עובדים שחורים מהטבות שהיו זכאים להם חוקית.",
              },
              is_correct: true,
            },
            {
              thesis_id: 'lc_mf_b',
              text: {
                en: "State governors had openly stated their intention to restrict Medicaid to white residents, giving federal officials documented evidence of discriminatory intent before the program was even passed.",
                he: "מושלי מדינות הצהירו בגלוי על כוונתם להגביל מדיקייד לתושבים לבנים, ונתנו לפקידים פדרליים עדויות מתועדות של כוונה מפלה לפני שהתוכנית אפילו אושרה.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'lc_mf_c',
              text: {
                en: "Labor unions calculated that state-administered Medicaid would undercut their bargaining power by making states — rather than employers — responsible for worker healthcare outside of employment.",
                he: "איגודי עבודה חישבו שמדיקייד ממלכתי יחליש את כוח המיקוח שלהם על ידי כך שהמדינות — ולא המעסיקים — יהיו אחראיות לשירותי הבריאות של העובדים מחוץ לתעסוקה.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        medical_profession: {
          question: {
            en: "Why might state medical societies have favored state-administered Medicaid over a federal program — even though federal administration would have meant a larger and more reliable revenue stream?",
            he: "מדוע ייתכן שאגודות רפואה ממלכתיות העדיפו מדיקייד מנוהל-מדינה על פני תוכנית פדרלית — גם כשתוכנית פדרלית הייתה פירושה זרם הכנסות גדול ואמין יותר?",
          },
          options: [
            {
              thesis_id: 'mp_mf_a',
              text: {
                en: "State medical societies wielded decisive influence over state legislatures and could shape program rules, fee structures, and eligibility limits — power they would have lost to a federal bureaucracy.",
                he: "לאגודות רפואה ממלכתיות הייתה השפעה מכרעת על בתי המחוקקים הממלכתיים ויכלו לעצב כללי תוכנית, מבני שכר ומגבלות זכאות — כוח שהיו מאבדים לטובת בירוקרטיה פדרלית.",
              },
              is_correct: true,
            },
            {
              thesis_id: 'mp_mf_b',
              text: {
                en: "Physicians preferred state administration because it created 50 separate appeals processes — meaning any adverse coverage decision could be challenged locally rather than through a single federal adjudicator.",
                he: "רופאים העדיפו ניהול ממלכתי מכיוון שהוא יצר 50 תהליכי ערעור נפרדים — כלומר כל החלטת כיסוי שלילית ניתן היה לערער עליה מקומית ולא דרך בורר פדרלי יחיד.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'mp_mf_c',
              text: {
                en: "The AMA feared that a federal Medicaid program would be administered by the same HEW officials pushing for Medicare fee schedules, bundling both cost-control threats into one program.",
                he: "ה-AMA חששה שתוכנית מדיקייד פדרלית תנוהל על ידי אותם פקידי HEW שדוחפים ללוחות שכר של מדיקר, ומאגדת שני איומי פיקוח עלויות לתוכנית אחת.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        private_industry: {
          question: {
            en: "What economic logic explained Southern business opposition to a uniform federal Medicaid floor in 1965?",
            he: "איזה היגיון כלכלי הסביר את ההתנגדות העסקית הדרומית לרצפת מדיקייד פדרלית אחידה ב-1965?",
          },
          options: [
            {
              thesis_id: 'pi_mf_a',
              text: {
                en: "Southern states competed to attract Northern industry by offering lower labor costs — federal Medicaid minimums would have raised the floor on worker welfare costs, eroding that competitive advantage.",
                he: "מדינות דרומיות התחרו למשוך תעשייה צפונית על ידי הצעת עלויות עבודה נמוכות יותר — מינימומי מדיקייד פדרליים היו מגביהים את הרצפה על עלויות רווחת העובדים, ומשחקים את היתרון התחרותי הזה.",
              },
              is_correct: true,
            },
            {
              thesis_id: 'pi_mf_b',
              text: {
                en: "Southern business owners feared that a federal Medicaid program would come with federal workplace inspectors — linking healthcare access to labor standards enforcement.",
                he: "בעלי עסקים דרומיים חששו שתוכנית מדיקייד פדרלית תגיע עם מפקחי עבודה פדרליים — שיקשרו גישה לשירותי בריאות לאכיפת תקני עבודה.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'pi_mf_c',
              text: {
                en: "Large Southern agricultural businesses depended on seasonal migrant workers who would have qualified for federal Medicaid, creating a liability they preferred to prevent through state-level exclusions.",
                he: "עסקי חקלאות דרומיים גדולים הסתמכו על עובדים עונתיים נודדים שהיו מתאימים למדיקייד פדרלי, ויוצרים אחריות שהעדיפו למנוע דרך החרגות ממלכתיות.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        public_health: {
          question: {
            en: "Public health planners at HEW predicted that state Medicaid administration would produce coverage patchwork. What prior policy structure gave them the evidence for this prediction?",
            he: "מתכנני בריאות הציבור ב-HEW חזו שניהול ממלכתי של מדיקייד יפיק טלאי כיסוי. איזה מבנה מדיניות קודם נתן להם את הראיות לחיזוי זה?",
          },
          options: [
            {
              thesis_id: 'ph_mf_a',
              text: {
                en: "State-administered New Deal welfare programs — particularly the Social Security Act's public assistance titles — had already produced wide state-by-state benefit variation and racially unequal outcomes under federal matching-fund structures.",
                he: "תוכניות רווחה של ניו דיל שנוהלו על ידי מדינות — בפרט כותרות הסיוע הציבורי של חוק הביטוח הלאומי — כבר הפיקו שונות רחבה מדינה למדינה בקצבאות ותוצאות גזעיות לא שוויוניות תחת מבני קרנות פדרליות תואמות.",
              },
              is_correct: true,
            },
            {
              thesis_id: 'ph_mf_b',
              text: {
                en: "The Veterans Administration hospital system showed HEW planners that even a federal program without state administration produced geographic disparities — suggesting that federalization alone would not solve the equity problem.",
                he: "מערכת בתי החולים של מינהל הוטרנים הראתה למתכנני HEW שאפילו תוכנית פדרלית ללא ניהול ממלכתי הפיקה אי-שוויון גיאוגרפי — מה שמרמז שפדרליזציה לבדה לא תפתור את בעיית השוויון.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'ph_mf_c',
              text: {
                en: "HEW conducted a formal study of state-administered maternal and child health grants in the 1950s and found that Southern states systematically directed funds away from Black clinics and hospitals.",
                he: "HEW ערך מחקר רשמי על מענקי בריאות אמהות וילדים שנוהלו על ידי מדינות בשנות ה-50 ומצא שמדינות דרומיות הסיטו את הכספים באופן שיטתי מרפאות ובתי חולים שחורים.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
      },
      historical_truth_node: {
        historical_choice_id: 'O_STATE_MEDICAID',
        narrative_reveal: {
          en: "Congress created 50 separate Medicaid systems. States set their own eligibility rules, their own benefit designs, their own provider rates. When Mississippi finally implemented Medicaid at the end of the 1960s, it set eligibility at levels that excluded most of its poor Black population. This was not an accident — the Southern Democrat coalition that controlled the relevant committees demanded state flexibility precisely to preserve racial eligibility controls. The structural consequence: the 2012 Supreme Court decision (NFIB v. Sebelius) that Medicaid expansion is optional is only possible because state control was embedded from the start. The 'Medicaid gap' — 2 million people in non-expansion states with no coverage option — is a direct descendant of this 1965 decision.",
          he: "הקונגרס יצר 50 מערכות מדיקייד נפרדות. מדינות קובעות את כללי הזכאות שלהן, עיצובי ההטבות שלהן, תעריפי הספקים שלהן. כאשר מיסיסיפי סוף-סוף יישמה את מדיקייד בסוף שנות ה-60, היא קבעה את הזכאות ברמות שאי-כללו את רוב האוכלוסייה השחורה הענייה שלה. זה לא היה מקרה — הקואליציה הדמוקרטית הדרומית ששלטה בוועדות הרלוונטיות דרשה גמישות ממלכתית בדיוק כדי לשמר פיקוח זכאות גזעי. התוצאה המבנית: פסיקת בית המשפט העליון ב-2012 (NFIB נ' סבליוס) שהרחבת מדיקייד היא אופציונלית אפשרית רק מפני ששליטת המדינה הוטמעה מההתחלה. 'פער מדיקייד' — 2 מיליון אנשים במדינות שאינן מרחיבות ללא אפשרות כיסוי — הוא צאצא ישיר של החלטת 1965 זו.",
        },
        structural_debt_generated: {
          patch_id: 'P_DUAL_SYSTEM',
          patch_name: { en: '50-System Medicaid Patchwork (1965)', he: 'טלאי מדיקייד 50-מערכות (1965)' },
          penalty_points: 20,
          metrics_modifiers: {
            social_cohesion_or_labor_protection: -18,
            royal_treasury_or_federal_power: -10,
            institutional_debt_index: +22,
          },
        },
        world_comparison: {
          framing: {
            en: 'Federal systems elsewhere built national health floors that states administer but cannot undercut:',
            he: 'מערכות פדרליות במקומות אחרים בנו רצפות בריאות לאומיות שמדינות מנהלות אך לא יכולות להפחית:',
          },
          entries: [
            {
              country_name: { en: 'Australia', he: 'אוסטרליה' },
              country_flag: '🇦🇺',
              years: '1975',
              structural_choice: {
                en: "Medibank (later Medicare Australia, 1984) created a national universal system funded federally — states administer delivery but cannot vary eligibility, which is defined nationally.",
                he: "מדיבנק (מאוחר יותר מדיקר אוסטרליה, 1984) יצר מערכת אוניברסלית לאומית ממומנת פדרלית — מדינות מנהלות אספקה אך לא יכולות לשנות זכאות, שמוגדרת לאומית.",
              },
              outcome_summary: {
                en: 'No Australian falls into a coverage gap due to their state of residence. Medicaid-equivalent coverage (for low-income Australians) is identical regardless of which state they live in.',
                he: 'שום אוסטרלי לא נופל לפער כיסוי בגלל מדינת מגוריו. כיסוי שווה-מדיקייד (לאוסטרלים בעלי הכנסה נמוכה) זהה ללא קשר לאיזו מדינה הם מתגוררים בה.',
              },
              key_metric: {
                label: { en: 'Citizens in coverage gap due to state-level rules (%)', he: 'אזרחים בפער כיסוי בגלל כללי רמת המדינה (%)' },
                us_value: '~2%',
                their_value: '0%',
              },
            },
          ],
        },
      },
    },
  },
}
