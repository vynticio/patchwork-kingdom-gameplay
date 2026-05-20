import type { Era } from '../../types'

export const E_GREAT_SOCIETY: Era = {
  id: 'E_GREAT_SOCIETY',
  name: { en: 'The Great Society', he: 'החברה הגדולה' },
  years: '1960 – 1968',
  theme_description: {
    en: "JFK is assassinated. LBJ weaponizes grief and his extraordinary Senate mastery to pass Medicare and Medicaid — the first public insurance programs in American history. But the price of AMA acquiescence is no price controls. Medicare costs 300% of projections within five years. The structural debt compounds silently.",
    he: "קנדי נרצח. ג'ונסון ממנף אבל ושליטה יוצאת דופן בסנאט להעביר מדיקר ומדיקייד — תוכניות הביטוח הציבוריות הראשונות בהיסטוריה האמריקאית. אבל המחיר לקבלת ה-AMA הוא ללא פיקוח מחירים. מדיקר עולה 300% מהתחזיות תוך חמש שנים. החוב המבני מצטבר בשקט.",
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
        historical_data_up_to_now: {
          1966: { us_value: 3.4, global_value: 3.1 },
          1967: { us_value: 4.5, global_value: 3.5 },
          1968: { us_value: 5.7, global_value: 3.8 },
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
                en: "Mississippi sets Medicaid eligibility so narrow that a working-poor family earning above $3,000/year ($17/day) does not qualify. The state design option — intended as 'flexibility' — functions as a tool to exclude Black Mississippians from coverage.",
                he: "מיסיסיפי קובעת זכאות מדיקייד כל כך צרה עד שמשפחה עניה-עובדת שמרוויחה מעל 3,000 דולר בשנה (17 דולר ליום) לא עומדת בזכאות. אפשרות עיצוב המדינה — המיועדת כ'גמישות' — משמשת ככלי לאי-הכללת שחורי מיסיסיפי מהכיסוי.",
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
                en: 'Hospital Corporation of America, the first investor-owned hospital chain, is founded in Nashville by Dr. Thomas Frist Sr. and Jack Massey. It goes public on the NYSE in 1968 — three years after Medicare created the fee-for-service revenue stream that makes the business model viable.',
                he: 'תאגיד בתי החולים של אמריקה, רשת בתי החולים הראשונה בבעלות משקיעים, נוסדה בנאשוויל על ידי ד"ר תומאס פריסט בכיר וג\'ק מאסי. עוברת להנפקה ציבורית בבורסת ניו יורק ב-1968 — שלוש שנים לאחר שמדיקר יצר זרם הכנסות שכר-לשירות שהופך את מודל העסק לכדאי.',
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
            en: "LBJ signs Medicare at the Harry S. Truman Library. Truman receives the first Medicare card. 19 million Americans enroll in year one. The fee-for-service compromise — 'usual, customary, reasonable' — means Medicare costs 300% of projections within 5 years.",
            he: "ג'ונסון חותם על מדיקר בספריית הארי טרומן. טרומן מקבל את כרטיס מדיקר הראשון. 19 מיליון אמריקאים נרשמים בשנה הראשונה. הפשרה בשכר-לשירות — 'רגיל, מנהגי, סביר' — פירושה שמדיקר עולה 300% מהתחזיות תוך 5 שנים.",
          },
        },
        {
          marker_id: 'M_HCA_NYSE',
          location_name: { en: 'Nashville, TN', he: 'נאשוויל, טנסי' },
          marker_type: 'institution',
          title: { en: 'HCA Goes Public on the NYSE (1968)', he: 'HCA עוברת להנפקה ציבורית בבורסת ניו יורק (1968)' },
          description: {
            en: "The first investor-owned hospital chain. Medicare's open-ended reimbursement, enacted just three years earlier, makes building and running hospitals a guaranteed-revenue business. Wall Street discovers healthcare.",
            he: "רשת בתי החולים הראשונה בבעלות משקיעים. החזר מדיקר הפתוח, שנחקק רק שלוש שנים קודם לכן, הופך בניית ניהול בתי חולים לעסק עם הכנסה מובטחת. וול סטריט מגלה את שירותי הבריאות.",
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
    },
    CE_MEDICARE_SIGNING: {
      id: 'CE_MEDICARE_SIGNING',
      title: { en: 'BULLETIN: Medicare & Medicaid Enacted', he: 'עדכון: מדיקר ומדיקייד נחקקו' },
      year: 1965,
      narrative_context: {
        en: "July 30, 1965. LBJ signs Medicare at the Truman Library in Independence, Missouri. The two-bill structure is a political masterpiece: Medicare (Title XVIII) for everyone over 65, Medicaid (Title XIX) for the poor — with states setting their own eligibility rules. The fee-for-service compromise is the structural time bomb: physicians will be paid their 'usual, customary, reasonable' fees with no government price schedule. The AMA accepts Medicare in exchange for this concession. Within five years, Medicare costs will run 300% over original projections. The government has written a blank check to the medical profession — and the profession will cash it.",
        he: "30 ביולי 1965. ג'ונסון חותם על מדיקר בספריית טרומן בעיר העצמאות, מיזורי. מבנה שתי הצעות החוק הוא מופת פוליטי: מדיקר (כותרת XVIII) לכולם מעל גיל 65, מדיקייד (כותרת XIX) לעניים — כאשר המדינות קובעות את כללי הזכאות שלהן. הפשרה בשכר-לשירות היא פצצת הזמן המבנית: לרופאים ישולם שכר 'רגיל, מנהגי, סביר' ללא לוח מחירים ממשלתי. ה-AMA מקבל מדיקר בתמורה לוויתור זה. תוך חמש שנים, עלויות מדיקר יעלו 300% על התחזיות המקוריות. הממשלה כתבה צ'ק בלתי מוגבל לאנשי המקצוע הרפואי — ואנשי המקצוע יממשו אותו.",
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
    },
  },

  dilemmas: {
    D_E3_PRICE_CONTROLS: {
      id: 'D_E3_PRICE_CONTROLS',
      year: 1965,
      topic: { en: 'Should Medicare Control Physician Fees?', he: 'האם מדיקר צריך לשלוט בשכר הרופאים?' },
      characters_involved: ['C_PATENT_DOC', 'C_RAILROAD_CORP'],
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
      historical_truth_node: {
        historical_choice_id: 'O_UCR',
        narrative_reveal: {
          en: "Congress chose 'usual, customary, reasonable.' The AMA's threat of physician non-participation was credible — a Medicare with no doctors was politically unacceptable. But the structural consequence was an open-ended cost commitment: physicians set the 'customary' baseline, and it can only go up. The rate of increase in doctors' fees doubled in the first years of Medicare. By 1969, Medicare spending was already 300% over the original projection. This blank-check model enabled hospital corporatization (P_HOSPITAL_CORP coming) and eventually drove the HMO experiment of the 1970s.",
          he: "הקונגרס בחר ב'רגיל, מנהגי, סביר.' האיום של ה-AMA על אי-השתתפות רופאים היה אמין — מדיקר ללא רופאים היה בלתי מקובל פוליטית. אבל התוצאה המבנית הייתה התחייבות עלות פתוחה: רופאים קובעים את הבסיס 'המנהגי', וזה יכול רק לעלות. קצב עליית שכר הרופאים הוכפל בשנים הראשונות של מדיקר. עד 1969, הוצאות מדיקר כבר עלו 300% על התחזית המקורית. מודל הצ'ק הפתוח זה איפשר את אגד בתי החולים (P_HOSPITAL_CORP שמגיע) ובסופו של דבר הניע את ניסוי ה-HMO של שנות ה-70.",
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
      characters_involved: ['C_LABOR_LEADER', 'C_RAILROAD_CORP'],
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
      historical_truth_node: {
        historical_choice_id: 'O_STATE_MEDICAID',
        narrative_reveal: {
          en: "Congress created 50 separate Medicaid systems. States set their own eligibility rules, their own benefit designs, their own provider rates. Mississippi immediately set eligibility at levels that excluded most of its poor Black population. This was not an accident — the Southern Democrat coalition that controlled the relevant committees demanded state flexibility precisely to preserve racial eligibility controls. The structural consequence: the 2012 Supreme Court decision (NFIB v. Sebelius) that Medicaid expansion is optional is only possible because state control was embedded from the start. The 'Medicaid gap' — 2 million people in non-expansion states with no coverage option — is a direct descendant of this 1965 decision.",
          he: "הקונגרס יצר 50 מערכות מדיקייד נפרדות. מדינות קובעות את כללי הזכאות שלהן, עיצובי ההטבות שלהן, תעריפי הספקים שלהן. מיסיסיפי קבעה מיד את הזכאות ברמות שאי-כללו את רוב האוכלוסייה השחורה הענייה שלה. זה לא היה מקרה — הקואליציה הדמוקרטית הדרומית שסיטרה את הוועדות הרלוונטיות דרשה גמישות ממלכתית בדיוק כדי לשמר פיקוח זכאות גזעי. התוצאה המבנית: פסיקת בית המשפט העליון ב-2012 (NFIB נ' סבליוס) שהרחבת מדיקייד היא אופציונלית אפשרית רק מפני ששליטת המדינה הוטמעה מההתחלה. 'פער מדיקייד' — 2 מיליון אנשים במדינות שאינן מרחיבות ללא אפשרות כיסוי — הוא צאצא ישיר של החלטת 1965 זו.",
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
