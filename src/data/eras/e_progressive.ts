import type { Era } from '../../types'

export const E_PROGRESSIVE: Era = {
  id: 'E_PROGRESSIVE',
  name: { en: 'The Progressive Era', he: 'העידן המתקדם' },
  years: '1910 – 1921',
  theme_description: {
    en: "The Flexner Report demolishes half of America's medical schools in one document. A reformist coalition proposes compulsory national health insurance — modeled on Germany's 1883 system. The AMA, the insurance industry, and the specter of \"German socialism\" mobilize to stop it. The system's destiny is decided in committee rooms and newspaper editorials.",
    he: 'דוח פלקסנר מחריב מחצית מבתי הספר לרפואה באמריקה במסמך אחד. קואליציה רפורמיסטית מציעה ביטוח בריאות לאומי חובה — מבוסס על המערכת הגרמנית משנת 1883. ה-AMA, תעשיית הביטוח ורוח "הסוציאליזם הגרמני" מגייסים כוחות לעצור אותו. גורל המערכת נקבע בחדרי ועדות ובמאמרי עיתון.',
  },

  era_dashboard: {
    demographics: {
      infant_mortality_rate: { en: '95 per 1,000 live births', he: '95 לכל 1,000 לידות חי' },
      life_expectancy_us: { en: '50.0 years', he: '50.0 שנים' },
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
          1850: { us_value: 38.3, global_value: 29.5 },
          1860: { us_value: 39, global_value: 30 },
          1870: { us_value: 39.2, global_value: 30.5 },
          1880: { us_value: 39.4, global_value: 31 },
          1890: { us_value: 43, global_value: 33 },
          1900: { us_value: 47.3, global_value: 36 },
          1910: { us_value: 50.0, global_value: 38 },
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
          1850: { us_value: 216, global_value: 230 },
          1860: { us_value: 200, global_value: 225 },
          1870: { us_value: 185, global_value: 218 },
          1880: { us_value: 165, global_value: 210 },
          1890: { us_value: 140, global_value: 200 },
          1900: { us_value: 120, global_value: 190 },
          1910: { us_value: 95, global_value: 175 },
        },
      },
      CHART_MED_SCHOOLS: {
        chart_title: { en: 'Number of US Medical Schools Over Time', he: 'מספר בתי ספר לרפואה בארה"ב לאורך זמן' },
        axis_x_label: { en: 'Year', he: 'שנה' },
        axis_y_label: { en: 'Number of Schools', he: 'מספר בתי ספר' },
        data_sources: [
          {
            citation: {
              en: 'Flexner, A. (1910). Medical Education in the United States and Canada. Carnegie Foundation Bulletin No. 4.',
              he: 'פלקסנר, א. (1910). חינוך רפואי בארה"ב ובקנדה. עלון קרן קרנגי מס׳ 4.',
            },
            url: 'https://archive.carnegiefoundation.org/publications/pdfs/elibrary/Carnegie_Flexner_Report.pdf',
            tier: 'B',
          },
          {
            citation: {
              en: 'AMA Council on Medical Education — annual counts of US medical schools (JAMA medical-education reports).',
              he: 'AMA Council on Medical Education — ספירות שנתיות של בתי ספר לרפואה בארה"ב (דוחות החינוך הרפואי ב-JAMA).',
            },
            tier: 'B',
          },
          {
            citation: {
              en: 'Peer-reviewed review of the Flexner Report\'s impact, confirming school counts (PMC3178858).',
              he: 'סקירה עם ביקורת עמיתים של השפעת דוח פלקסנר, המאששת את ספירות בתי הספר (PMC3178858).',
            },
            url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3178858/',
            tier: 'C',
          },
        ],
        historical_data_up_to_now: {
          1880: { us_value: 90, global_value: 0 },
          1890: { us_value: 130, global_value: 0 },
          1900: { us_value: 155, global_value: 0 },
          1910: { us_value: 155, global_value: 0 },
        },
      },
    },
    geo_distribution: {
      state_political_geography: {
        NY: {
          state_name: { en: 'New York', he: 'ניו יורק' },
          political_control: 'DEM',
          fill_color_hex: '#3b82f6',
          active_local_regulations: [
            {
              reg_id: 'NY_TRIANGLE',
              title: { en: 'Post-Triangle Shirtwaist Factory Fire Reforms (1911)', he: 'רפורמות לאחר שריפת מפעל טריאנגל שירטווייסט (1911)' },
              impact_description: {
                en: '146 workers die in the Triangle fire. New York passes sweeping factory safety laws, creating a model for federal OSHA — but no health insurance requirement.',
                he: '146 עובדים מתים בשריפת טריאנגל. ניו יורק מעבירה חוקי בטיחות מפעל נרחבים, יוצרת מודל ל-OSHA הפדרלי — אך ללא דרישת ביטוח בריאות.',
              },
            },
          ],
        },
        MA: {
          state_name: { en: 'Massachusetts', he: "מסצ'וסטס" },
          political_control: 'REP',
          fill_color_hex: '#ef4444',
          active_local_regulations: [
            {
              reg_id: 'MA_AALL',
              title: { en: 'AALL Model Bill Introduced (1916)', he: 'הצגת הצעת חוק דגם AALL (1916)' },
              impact_description: {
                en: "Massachusetts is the first state to formally consider the AALL's compulsory health insurance bill. It dies in committee.",
                he: "מסצ'וסטס היא הראשונה לשקול רשמית את הצעת החוק לביטוח בריאות חובה של ה-AALL. היא מתה בוועדה.",
              },
            },
          ],
        },
        CA: {
          state_name: { en: 'California', he: 'קליפורניה' },
          political_control: 'MIX',
          fill_color_hex: '#8b5cf6',
          active_local_regulations: [
            {
              reg_id: 'CA_AALL',
              title: { en: 'California Health Insurance Referendum (1918)', he: 'משאל עם לביטוח בריאות בקליפורניה (1918)' },
              impact_description: {
                en: 'California puts compulsory health insurance to a public referendum. It fails 2-to-1, partly due to anti-German sentiment during WWI.',
                he: 'קליפורניה מעמידה ביטוח בריאות חובה למשאל עם. הוא נכשל 2-ל-1, חלקית בגלל סנטימנט אנטי-גרמני במהלך מלחמת העולם הראשונה.',
              },
            },
          ],
        },
        MD: {
          state_name: { en: 'Maryland', he: 'מרילנד' },
          political_control: 'DEM',
          fill_color_hex: '#3b82f6',
          active_local_regulations: [
            {
              reg_id: 'MD_JHU_MED',
              title: { en: 'Johns Hopkins Medical School Becomes National Standard', he: "בית הספר לרפואה של ג'ונס הופקינס הופך לסטנדרט לאומי" },
              impact_description: {
                en: "Hopkins' four-year science-based curriculum becomes the template endorsed by the Flexner Report, concentrating elite medical education on the East Coast.",
                he: 'תוכנית לימודים מבוססת מדע של 4 שנים של הופקינס הופכת לתבנית שאושרה על ידי דוח פלקסנר, ומרכזת חינוך רפואי עלית בחוף המזרחי.',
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
              reg_id: 'TN_BLACK_MED',
              title: { en: 'Meharry Medical College Survives (1910)', he: 'מכללת מהארי לרפואה שורדת (1910)' },
              impact_description: {
                en: 'One of only two Black medical schools to survive the Flexner Report. Meharry will train 40% of all Black physicians in the 20th century.',
                he: 'אחד משני בתי הספר לרפואה השחורים שישרדו את דוח פלקסנר. מהארי תכשיר 40% מכל הרופאים השחורים במאה ה-20.',
              },
            },
          ],
        },
      },
      map_markers: [
        {
          marker_id: 'M_FLEXNER_CARNEGIE',
          location_name: { en: 'Washington D.C.', he: 'וושינגטון די.סי.' },
          marker_type: 'document',
          title: { en: 'Flexner Report Published (1910)', he: 'פרסום דוח פלקסנר (1910)' },
          description: {
            en: "The Carnegie Foundation publishes Abraham Flexner's report. 124 of 155 schools will close within 15 years. Medical education becomes standardized — and access sharply reduced.",
            he: "קרן קרנגי מפרסמת את דוחו של אברהם פלקסנר. 124 מתוך 155 בתי ספר ייסגרו בתוך 15 שנה. החינוך הרפואי הופך לסטנדרטי — והגישה יורדת בחדות.",
          },
        },
        {
          marker_id: 'M_AALL_NY',
          location_name: { en: 'New York City, NY', he: 'ניו יורק, ניו יורק' },
          marker_type: 'legislation',
          title: { en: 'AALL Health Insurance Campaign HQ (1915)', he: 'מטה קמפיין ביטוח הבריאות של AALL (1915)' },
          description: {
            en: 'The American Association for Labor Legislation drafts model state bills for compulsory health insurance, covering workers earning under $1,200/year.',
            he: 'האגודה האמריקאית לחקיקת עבודה מנסחת הצעות חוק מדינתיות לדוגמה לביטוח בריאות חובה, המכסה עובדים שמרוויחים פחות מ-1,200 דולר בשנה.',
          },
        },
      ],
    },
  },

  catalyst_events: {
    CE_FLEXNER: {
      id: 'CE_FLEXNER',
      title: { en: 'BULLETIN: The Flexner Report Is Published', he: 'עדכון: דוח פלקסנר מתפרסם' },
      year: 1910,
      narrative_context: {
        en: 'Abraham Flexner, a non-physician hired by the Carnegie Foundation, has spent 18 months visiting every medical school in America. His verdict is devastating: most are diploma mills. His 346-page report recommends closing 124 of 155 schools. The AMA — which secretly commissioned the study — now has a scientific-sounding mandate for something it has wanted for years: the power to decide which schools, and which doctors, count as legitimate. State medical boards look to the report for guidance. Homeopaths, eclectics, and osteopaths who trained outside the elite model suddenly find their standing in question. How far the AMA is allowed to take that power is still an open fight.',
        he: 'אברהם פלקסנר, לא-רופא שהועסק על ידי קרן קרנגי, בילה 18 חודשים בביקור בכל בית ספר לרפואה באמריקה. פסיקתו מסוכנת: רובם הם מפעלי תארים. דוחו בן 346 עמוד ממליץ לסגור 124 מתוך 155 בתי ספר. ה-AMA — שהזמין בסוד את המחקר — מחזיק כעת במנדט בעל צליל מדעי למשהו שרצה כבר שנים: הכוח להחליט אילו בתי ספר, ואילו רופאים, נחשבים לגיטימיים. לוחות הרפואה הממלכתיים פונים לדוח לקבלת הנחיה. הומיאופתים, אקלקטיים ואוסטאופתים שהוכשרו מחוץ לדגם העילית מוצאים לפתע את מעמדם מוטל בספק. עד כמה רחוק יורשה ל-AMA לקחת את הכוח הזה — זהו עדיין מאבק פתוח.',
      },
      widget_unlock: {
        widget_id: 'WIDGET_MED_SCHOOLS',
        type: 'LINE_CHART',
        title: { en: 'Medical Schools After Flexner', he: 'בתי ספר לרפואה לאחר פלקסנר' },
        description: { en: 'Tracks the collapse and consolidation of US medical schools 1910–1930', he: 'עוקב אחר התמוטטות וחיבורן של בתי הספר לרפואה בארה"ב 1910–1930' },
      },
      graph_progression_update: {
        target_chart_id: 'CHART_MED_SCHOOLS',
        new_data_points: [
          { year: 1915, us_value: 95, global_value: 0, note: 'Post-Flexner closures begin' },
          { year: 1920, us_value: 85, global_value: 0, note: 'AMA accreditation enforced' },
          { year: 1930, us_value: 76, global_value: 0, note: 'Consolidation complete' },
        ],
      },
      connected_patch_ids: ['P_FLEXNER_MONOPOLY'],
    },
    CE_AALL_BILL: {
      id: 'CE_AALL_BILL',
      title: { en: 'BULLETIN: AALL Model Bill Introduced in State Legislatures', he: 'עדכון: הצעת חוק מודל של AALL מוצגת בבתי מחוקקים ממלכתיים' },
      year: 1916,
      narrative_context: {
        en: 'The American Association for Labor Legislation introduces model compulsory health insurance bills in New York, Massachusetts, and California simultaneously. The bills cover all workers earning under $1,200/year, modeled on Germany\'s 1883 law and Britain\'s 1911 National Insurance Act. The AMA\'s Council on Health and Public Instruction initially endorses the proposal in 1916 — then reverses. By 1920 the AMA denounces the same bill as "socialist." The reversal is not ideological: it reflects the Flexner consolidation completing. With physician supply now controlled, doctors\' incomes have risen. They no longer need government to organize the profession; now they need government kept away from their fees.',
        he: 'האגודה האמריקאית לחקיקת עבודה מציגה הצעות חוק לביטוח בריאות חובה מודל בניו יורק, מסצ\'וסטס וקליפורניה בו-זמנית. הצעות החוק מכסות את כל העובדים המרוויחים פחות מ-1,200 דולר בשנה. ה-AMA תחילה תומך ב-1916 — ואז מתהפך. עד 1920 ה-AMA מגנה את אותה הצעת חוק כ"סוציאליסטית". ההיפוך אינו אידיאולוגי: הוא משקף את השלמת איחוד פלקסנר. הכנסות הרופאים עלו; הם כבר לא צריכים ממשלה לארגן את המקצוע.',
      },
      widget_unlock: {
        widget_id: 'WIDGET_AALL_STATES',
        type: 'MAP',
        title: { en: 'States Considering Compulsory Health Insurance 1916–1920', he: 'מדינות השוקלות ביטוח בריאות חובה 1916–1920' },
        description: { en: 'Which states debated the AALL model bill and why they all failed', he: 'אילו מדינות דנו בהצעת חוק מודל AALL ומדוע כולן נכשלו' },
      },
      graph_progression_update: {
        target_chart_id: 'CHART_LIFE_EXP',
        new_data_points: [
          { year: 1916, us_value: 51.7, global_value: 39, note: 'NHI campaign ongoing — voluntary coverage barely 1% of workforce' },
          { year: 1920, us_value: 54.1, global_value: 40, note: 'AALL bills defeated; voluntary commercial insurance remains the only path' },
        ],
      },
      connected_patch_ids: ['P_NHI_DEFEAT'],
    },
  },

  dilemmas: {
    D_E1_NHI: {
      id: 'D_E1_NHI',
      year: 1915,
      topic: { en: 'National Compulsory Health Insurance', he: 'ביטוח בריאות לאומי חובה' },
      characters_involved: [],
      revealed_relationships: [
        { from: 'ORG_AMA', to: 'IG_BUSINESS', type: 'affiliated' },
        { from: 'PARTY_MEDICAL_PROFESSION', to: 'ORG_AMA', type: 'affiliated' },
      ],
      the_historical_dilemma: {
        en: "Year: 1916. The American Association for Labor Legislation proposes a model bill for compulsory health insurance — covering all workers earning under $1,200/year. Germany has had it since 1883. Britain since 1911. The AMA initially supports it, then reverses. The insurance industry calls it \"un-American.\" World War I begins, and anything German becomes politically toxic. State legislatures in New York, Massachusetts, and California consider the bill. What happened in real history?",
        he: 'שנה: 1916. האגודה האמריקאית לחקיקת עבודה מציעה הצעת חוק לביטוח בריאות חובה — המכסה את כל העובדים המרוויחים פחות מ-1,200 דולר בשנה. גרמניה הייתה לה מאז 1883. בריטניה מאז 1911. ה-AMA תחילה תומך ואחר כך הופך עמדתו. תעשיית הביטוח קוראת לה "אנטי-אמריקאית". מלחמת העולם הראשונה מתחילה, וכל דבר גרמני הופך לרעיל פוליטית. בתי מחוקקים בניו יורק, מסצ\'וסטס וקליפורניה שוקלים את הצעת החוק. מה קרה בהיסטוריה האמיתית?',
      },
      options: {
        O_PASS_NHI: {
          title: { en: 'States Pass Compulsory Health Insurance', he: 'מדינות מעבירות ביטוח בריאות חובה' },
          represented_interest: { en: 'AALL, Settlement House Workers, Some Labor Unions', he: 'AALL, עובדי בתי תנחומות, חלק מאיגודי העובדים' },
        },
        O_VOLUNTARY_PLANS: {
          title: { en: 'Defeat the Bills — Encourage Voluntary Commercial Insurance', he: 'הביסו את הצעות החוק — עודד ביטוח מסחרי וולונטרי' },
          represented_interest: { en: "AMA, Insurance Industry, Manufacturers' Association", he: 'AMA, תעשיית הביטוח, עמותת היצרנים' },
        },
        O_FEDERAL_STUDY: {
          title: { en: 'Refer to a Federal Commission for Further Study', he: 'הפנה לוועדה פדרלית לבדיקה נוספת' },
          represented_interest: { en: 'Political Moderates (Wilson Administration)', he: 'מתונים פוליטיים (ממשל וילסון)' },
        },
      },
      party_positions: {
        labor_consumer: {
          advocated_option_id: 'O_VOLUNTARY_PLANS',
          rationale: {
            en: "Samuel Gompers and the AFL leadership opposed compulsory health insurance on institutional grounds: AFL unions had built mutual aid sick funds — cash benefits paid during illness — into one of the core reasons a worker joined and stayed loyal to a union rather than relying on an employer or the state. A government insurance system would have made those funds redundant, stripping unions of one of their few concrete, member-facing benefits and weakening their hold over the workforce. Individual workers earning under $1,200 a year might well have benefited from compulsory coverage — but the AFL as an institution voted to protect its own organizing tool, which is what the party's position reflects.",
            he: "סמואל גומפרס ומנהיגות ה-AFL התנגדו לביטוח בריאות חובה מטעמים מוסדיים: איגודי ה-AFL בנו קרנות סיוע הדדי לחולים — הטבות במזומן ששולמו בזמן מחלה — לאחד הנימוקים המרכזיים שבגללם עובד הצטרף ונשאר נאמן לאיגוד במקום להסתמך על מעסיק או על המדינה. מערכת ביטוח ממשלתית הייתה הופכת את הקרנות הללו לאות מתות, שוללת מהאיגודים אחת מההטבות הקונקרטיות המעטות שלהם מול חבריהם ומחלישה את אחיזתם בכוח העבודה. עובדים בודדים שהרוויחו פחות מ-1,200 דולר בשנה אולי בהחלט היו נהנים מכיסוי חובה — אך ה-AFL כמוסד הצביע כדי להגן על כלי הארגון שלו עצמו, וזה מה שעמדת המפלגה משקפת.",
          },
        },
        medical_profession: {
          advocated_option_id: 'O_VOLUNTARY_PLANS',
          rationale: {
            en: "The AMA's reversal between 1916 and 1920 was not ideological — it was structural. The Flexner consolidation was now complete: medical schools had been cut nearly in half (155 down to about 80), new graduates were scarce, and per-capita physician supply was falling — while AMA accreditation was the national standard and doctor incomes had risen. The profession no longer needed government to organize it. Now government was the threat — compulsory insurance would set fees, create oversight, and break the AMA's control over what physicians charged. Calling it 'German socialism' was the political vehicle; fee autonomy was the real interest.",
            he: "ההיפוך של ה-AMA בין 1916 ל-1920 לא היה אידיאולוגי — הוא היה מבני. איחוד פלקסנר הושלם: בתי הספר לרפואה נחתכו כמעט לחצי (מ-155 לכ-80), בוגרים חדשים היו נדירים, והיצע הרופאים לנפש הלך וירד — בעוד הסמכת ה-AMA הייתה הסטנדרט הלאומי והכנסות הרופאים עלו. המקצוע כבר לא היה זקוק לממשלה כדי לארגן אותו. עכשיו הממשלה הייתה האיום — ביטוח חובה יקבע שכר טרחה, ייצור פיקוח, ויפגע בשליטת ה-AMA על מה שרופאים גובים. כינוי ההצעה 'סוציאליזם גרמני' היה הכלי הפוליטי; אוטונומיית השכר הייתה האינטרס האמיתי.",
          },
        },
        private_industry: {
          advocated_option_id: 'O_VOLUNTARY_PLANS',
          rationale: {
            en: "Insurance companies faced an existential threat: government-run sickness insurance would replace the commercial accident and life policies they were expanding into. Manufacturers opposed the employer premium share — the AALL bill required employers to contribute one-third of costs. Both ran campaigns framing compulsory insurance as a German import, an especially potent attack as WWI began. The preferred outcome was voluntary commercial coverage, which left insurance companies in control and employer contributions optional.",
            he: "חברות הביטוח עמדו בפני איום קיומי: ביטוח מחלה ממשלתי יחליף את פוליסות התאונות והחיים המסחריות שהן הרחיבו לתחומן. היצרנים התנגדו לחלק הפרמיה של המעסיק — הצעת חוק ה-AALL דרשה ממעסיקים לתרום שליש מהעלויות. שניהם ניהלו קמפיינים שמסגרו את ביטוח החובה כיבוא גרמני — מתקפה יעילה במיוחד עם פרוץ מלחמת העולם הראשונה. התוצאה המועדפת הייתה כיסוי מסחרי וולונטרי, שהשאיר את חברות הביטוח בשליטה ואת תרומות המעסיקים רשות.",
          },
        },
        public_health: {
          advocated_option_id: 'O_PASS_NHI',
          rationale: {
            en: "State health boards, settlement house workers, and AALL reformers all supported compulsory coverage. They had seen what Germany's 1883 law and Britain's 1911 act produced: measurable reductions in industrial illness, infant mortality, and lost workdays. For public health officials, voluntary insurance was a known failure mode — it left the poorest and sickest workers unprotected, the exact population where prevention mattered most.",
            he: "לשכות בריאות המדינה, עובדי בתי ההתנחלות ומתקני ה-AALL תמכו כולם בכיסוי חובה. הם ראו מה הניבו חוק גרמניה משנת 1883 וחוק הביטוח הלאומי הבריטי משנת 1911: ירידות מדידות במחלות תעשייתיות, תמותת תינוקות וימי עבודה אבודים. עבור פקידי בריאות הציבור, ביטוח וולונטרי היה כישלון ידוע מראש — הוא השאיר את העובדים העניים והחולים ביותר ללא הגנה, בדיוק האוכלוסייה בה המניעה חשובה ביותר.",
          },
        },
      },
      party_deductions: {
        labor_consumer: {
          question: {
            en: "The AFL under Samuel Gompers opposed the AALL's compulsory health insurance bill despite it being designed to protect workers. What structural reason explains this apparent contradiction?",
            he: "ה-AFL תחת סמואל גומפרס התנגד להצעת החוק לביטוח בריאות חובה של ה-AALL למרות שנועדה להגן על עובדים. מהי הסיבה המבנית המסבירה את הסתירה הנראית לעין?",
          },
          options: [
            {
              thesis_id: 'lc_nhi_a',
              text: {
                en: "AFL unions had built mutual aid sick funds as a core membership benefit — government insurance would make those funds redundant and weaken the unions' hold over their members.",
                he: "איגודי ה-AFL בנו קרנות סיוע הדדי לחולים כהטבת חברות מרכזית — ביטוח ממשלתי היה הופך את הקרנות לאות מתות ומחליש את אחיזת האיגודים בחבריהם.",
              },
              is_correct: true,
            },
            {
              thesis_id: 'lc_nhi_b',
              text: {
                en: "Gompers believed workers' wages were already high enough to afford private insurance, and that compulsory coverage was an insult to working-class self-sufficiency.",
                he: "גומפרס האמין ששכרם של העובדים כבר גבוה מספיק לרכישת ביטוח פרטי, וכי כיסוי חובה הוא עלבון לסיפוק הצרכים העצמי של מעמד הפועלים.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'lc_nhi_c',
              text: {
                en: "The AFL had negotiated company health plans with major employers, and a government system would have voided those agreements.",
                he: "ה-AFL ניהל משא ומתן על תוכניות בריאות חברה עם מעסיקים גדולים, ומערכת ממשלתית הייתה מבטלת את ההסכמים הללו.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        medical_profession: {
          question: {
            en: "The AMA supported the AALL compulsory health insurance bill in 1916 and then reversed course by 1920. What structural change between those years explains the reversal — without invoking ideology?",
            he: "ה-AMA תמך בהצעת החוק לביטוח בריאות חובה של ה-AALL ב-1916 ואחר כך הפך עמדתו עד 1920. אילו שינוי מבני בין השנים הללו מסביר את ההיפוך — מבלי להזכיר אידיאולוגיה?",
          },
          options: [
            {
              thesis_id: 'mp_nhi_a',
              text: {
                en: "The Flexner consolidation completed: physician supply was controlled, AMA accreditation was the national standard, and doctor incomes had risen — making government fee-setting the new threat rather than a potential ally.",
                he: "איחוד פלקסנר הושלם: אספקת הרופאים הייתה תחת שליטה, הסמכת ה-AMA הייתה הסטנדרט הלאומי, והכנסות הרופאים עלו — מה שהפך את קביעת שכר הטרחה הממשלתית לאיום החדש במקום בעל ברית פוטנציאלי.",
              },
              is_correct: true,
            },
            {
              thesis_id: 'mp_nhi_b',
              text: {
                en: "World War I created genuine anti-German sentiment that convinced AMA leaders the compulsory model was politically toxic and would damage the profession's reputation.",
                he: "מלחמת העולם הראשונה יצרה סנטימנט אנטי-גרמני אמיתי ששכנע מנהיגי ה-AMA שהמודל החובה היה רעיל פוליטית ויפגע במוניטין המקצוע.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'mp_nhi_c',
              text: {
                en: "A new generation of AMA leadership with conservative political views displaced the reformist faction that had originally endorsed the bill.",
                he: "דור חדש של מנהיגות ה-AMA בעל השקפות פוליטיות שמרניות הדיח את הפלג הרפורמיסטי שתחילה תמך בהצעת החוק.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        private_industry: {
          question: {
            en: "Insurance companies and manufacturers used anti-German propaganda to defeat the AALL bill. What was the underlying commercial threat that made them invest so heavily in that campaign?",
            he: "חברות ביטוח ויצרנים השתמשו בתעמולה אנטי-גרמנית כדי לדחות את הצעת החוק של ה-AALL. מהו האיום המסחרי הבסיסי שגרם להם להשקיע כל כך רבות בקמפיין ההוא?",
          },
          options: [
            {
              thesis_id: 'pi_nhi_a',
              text: {
                en: "Government sickness insurance would replace the commercial accident and life policies insurers were expanding into, while the employer premium mandate would add new labor costs manufacturers wanted to avoid.",
                he: "ביטוח מחלה ממשלתי היה מחליף את פוליסות התאונות והחיים המסחריות שחברות הביטוח הרחיבו לתחומן, בעוד מנדט הפרמיה של המעסיק היה מוסיף עלויות עבודה חדשות שהיצרנים ביקשו להימנע מהן.",
              },
              is_correct: true,
            },
            {
              thesis_id: 'pi_nhi_b',
              text: {
                en: "Industry feared the AALL bill would give labor unions administrative control over the insurance funds, strengthening union power across all industries.",
                he: "התעשייה חששה שהצעת חוק ה-AALL תעניק לאיגודי עבודה שליטה מנהלית על קרנות הביטוח, ותחזק את כוח האיגוד בכל הענפים.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'pi_nhi_c',
              text: {
                en: "Manufacturers opposed the bill primarily because it would have required expensive improvements to factory safety conditions as a prerequisite for participation.",
                he: "היצרנים התנגדו להצעת החוק בעיקר מכיוון שהיא דרשה שיפורים יקרים בתנאי בטיחות המפעל כתנאי להשתתפות.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        public_health: {
          question: {
            en: "Public health reformers supported compulsory health insurance despite knowing that voluntary alternatives existed. What evidence from peer nations made voluntary coverage an unacceptable solution in their view?",
            he: "מתקני בריאות הציבור תמכו בביטוח בריאות חובה למרות שידעו שקיימות חלופות וולונטריות. אילו ראיות ממדינות שוות-מעמד הפכו את הכיסוי הוולונטרי לפתרון בלתי מקובל בעיניהם?",
          },
          options: [
            {
              thesis_id: 'ph_nhi_a',
              text: {
                en: "Germany's 1883 and Britain's 1911 compulsory systems produced measurable reductions in industrial illness and infant mortality among covered workers — results voluntary schemes in those same countries had failed to achieve.",
                he: "מערכות החובה של גרמניה ב-1883 ובריטניה ב-1911 הניבו ירידות מדידות במחלות תעשייתיות ותמותת תינוקות בקרב עובדים מכוסים — תוצאות שתוכניות וולונטריות באותן מדינות כשלו להשיג.",
              },
              is_correct: true,
            },
            {
              thesis_id: 'ph_nhi_b',
              text: {
                en: "Public health reformers believed voluntary insurance was constitutionally suspect and would be struck down by courts, making compulsory coverage the only legally durable option.",
                he: "מתקני בריאות הציבור האמינו שביטוח וולונטרי היה חשוד מבחינה חוקתית ויופל על ידי בתי משפט, מה שהפך את הכיסוי החובה לאפשרות המשפטית היציבה היחידה.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'ph_nhi_c',
              text: {
                en: "Settlement house workers documented that immigrant communities philosophically preferred collective mandatory systems over individual voluntary choice, making compulsory coverage more politically popular in urban districts.",
                he: "עובדי בתי ההתנחלות תיעדו שקהילות מהגרים העדיפו פילוסופית מערכות חובה קולקטיביות על פני בחירה וולונטרית אישית, מה שהפך את הכיסוי החובה לפופולרי יותר מדינית בפרברים עירוניים.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
      },
      historical_truth_node: {
        historical_choice_id: 'O_VOLUNTARY_PLANS',
        narrative_reveal: {
          en: "Every state bill was defeated. The AMA reversed its initial support and called the proposal \"compulsory sickness insurance\" — a \"German idea.\" The California referendum failed 2:1 in 1918, partly due to WWI anti-German hysteria. The AFL under Samuel Gompers — fearing that government insurance would undermine union-run mutual aid funds — also opposed it. This defeat locked in the model of voluntary, employer-based, commercial health insurance for another 50 years. The next serious federal attempt wouldn't come until FDR in 1935 — and he would drop it to save Social Security.",
          he: 'כל הצעות החוק ברמת המדינה הובסו. ה-AMA הפך את תמיכתו הראשונית וכינה את ההצעה "ביטוח מחלה חובה" — "רעיון גרמני". משאל העם בקליפורניה נכשל 2:1 בשנת 1918, חלקית בגלל ההיסטריה האנטי-גרמנית של מלחמת העולם הראשונה. ה-AFL תחת סמואל גומפרס — בדאגה שביטוח ממשלתי יחסל קרנות הסיוע ההדדי של האיגוד — גם הוא התנגד לו. ההפסד הזה נעל את מודל ביטוח הבריאות הוולונטרי, מסובסד המעסיק, המסחרי למשך 50 שנה נוספות. הניסיון הפדרלי הרציני הבא לא יבוא עד רוזוולט בשנת 1935 — ואז ישמיט אותו כדי להציל את הביטוח הסוציאלי.',
        },
        structural_debt_generated: {
          patch_id: 'P_NHI_DEFEAT',
          patch_name: { en: 'National Health Insurance Defeat (1917)', he: 'תבוסת ביטוח הבריאות הלאומי (1917)' },
          penalty_points: 20,
          metrics_modifiers: {
            market_capitalization_private: +20,
            social_cohesion_or_labor_protection: -20,
            royal_treasury_or_federal_power: -15,
            institutional_debt_index: +18,
          },
        },
        world_comparison: {
          framing: {
            en: 'By 1916, several peer nations had already enacted or were enacting national health insurance — the structural alternative the US rejected:',
            he: 'עד 1916, מספר מדינות שוות-מעמד כבר חוקקו או חוקקו ביטוח בריאות לאומי — החלופה המבנית שארה"ב דחתה:',
          },
          entries: [
            {
              country_name: { en: 'Germany', he: 'גרמניה' },
              country_flag: '🇩🇪',
              years: '1883',
              structural_choice: {
                en: "Bismarck's Health Insurance Act of 1883 created mandatory sickness insurance for industrial workers — the model the AALL bill was explicitly based on.",
                he: 'חוק ביטוח הבריאות של ביסמרק משנת 1883 יצר ביטוח מחלה חובה לעובדי תעשייה — המודל שעליו התבססה הצעת החוק של ה-AALL במפורש.',
              },
              outcome_summary: {
                en: 'By 1913, statutory sickness insurance covered 14 million German workers — the broadest compulsory coverage in the industrial world.',
                he: 'עד 1913, ביטוח מחלה חובה כיסה 14 מיליון עובדים גרמנים — הכיסוי המחייב הרחב ביותר בעולם התעשייתי.',
              },
              key_metric: {
                label: { en: 'Share of population with statutory health coverage (%)', he: 'חלק האוכלוסייה עם כיסוי בריאות חובה (%)' },
                us_value: '<2%',
                their_value: '~20%',
              },
            },
            {
              country_name: { en: 'United Kingdom', he: 'הממלכה המאוחדת' },
              country_flag: '🇬🇧',
              years: '1911',
              structural_choice: {
                en: "Lloyd George's National Insurance Act of 1911 created compulsory health and unemployment insurance for manual workers earning under £160/year — closely parallel to the AALL proposal.",
                he: 'חוק הביטוח הלאומי של לויד ג\'ורג\' משנת 1911 יצר ביטוח בריאות ואבטלה חובה לעובדים פיזיים המרוויחים פחות מ-160 פאונד בשנה — מקביל מקרוב להצעת ה-AALL.',
              },
              outcome_summary: {
                en: 'Within 2 years, 15 million British workers had panel doctor access; the system survived WWI and became the structural foundation for the NHS in 1948.',
                he: 'תוך שנתיים, ל-15 מיליון עובדים בריטים הייתה גישה לרופא פאנל; המערכת שרדה את מלחמת העולם הראשונה והפכה לבסיס המבני של ה-NHS ב-1948.',
              },
              key_metric: {
                label: { en: 'Share of workers with statutory health coverage (%)', he: 'חלק העובדים עם כיסוי בריאות חובה (%)' },
                us_value: '<2%',
                their_value: '~70%',
              },
            },
          ],
        },
      },
    },

    D_E1_FLEXNER_MONOPOLY: {
      id: 'D_E1_FLEXNER_MONOPOLY',
      year: 1915,
      topic: { en: 'Who Controls Medical Licensing?', he: 'מי שולט ברישוי הרפואי?' },
      characters_involved: [],
      revealed_relationships: [
        { from: 'ORG_AMA', to: 'ORG_PATENT_MED', type: 'opposed' },
      ],
      the_historical_dilemma: {
        en: "Year: 1912. The Flexner Report has handed the AMA a scientific-sounding case for deciding which medical schools — and therefore which doctors — are legitimate. State medical boards are now weighing whether to lean on AMA accreditation when they license physicians. Homeopaths, eclectics, and osteopaths warn they will be driven out if that accreditation becomes the only standard that counts. Should state governments retain independent oversight of medical licensing, or defer to the AMA's private accreditation system?",
        he: 'שנה: 1912. דוח פלקסנר נתן ל-AMA טיעון בעל צליל מדעי להחליט אילו בתי ספר לרפואה — ולכן אילו רופאים — הם לגיטימיים. לוחות הרפואה הממלכתיים שוקלים כעת אם להסתמך על הסמכת AMA בעת רישוי רופאים. הומיאופתים, אקלקטיים ואוסטאופתים מזהירים שיסולקו אם ההסמכה הזו תהפוך לתקן היחיד שנחשב. האם ממשלות המדינה צריכות לשמור על פיקוח עצמאי על רישוי רפואי, או לדחות למערכת ההסמכה הפרטית של ה-AMA?',
      },
      options: {
        O_STATE_CONTROL: {
          title: { en: 'States Maintain Independent Medical Licensing Boards', he: 'מדינות שומרות על לוחות רישוי רפואי עצמאיים' },
          represented_interest: { en: 'State Sovereignty Advocates & Alternative Medicine Practitioners', he: 'תומכי ריבונות המדינה ומתרגלי רפואה חלופית' },
        },
        O_AMA_MONOPOLY: {
          title: { en: 'AMA Accreditation Becomes the De Facto National Standard', he: 'הסמכת AMA הופכת לסטנדרט הלאומי בפועל' },
          represented_interest: { en: 'AMA & Johns Hopkins-Model Schools', he: "AMA ובתי ספר בדגם ג'ונס הופקינס" },
        },
      },
      party_positions: {
        labor_consumer: {
          advocated_option_id: 'O_STATE_CONTROL',
          rationale: {
            en: "Working-class and immigrant communities in industrial cities depended on a diverse ecosystem of practitioners — homeopaths, midwives, osteopaths, and neighborhood doctors trained at non-elite schools who charged affordable fees. AMA monopoly through Flexner accreditation meant closing the schools that produced those practitioners. Workers did not oppose quality improvement; they opposed a supply restriction that would price medicine out of their reach.",
            he: "קהילות מעמד הפועלים והמהגרים בערים התעשייתיות הסתמכו על מערכת אקולוגית מגוונת של מטפלים — הומיאופתים, מיילדות, אוסטאופתים ורופאי שכונה שהוכשרו בבתי ספר לא-עילית וגבו שכר טרחה סביר. מונופול ה-AMA דרך הסמכת פלקסנר פירושו סגירת בתי הספר שהכשירו את המטפלים הללו. העובדים לא התנגדו לשיפור האיכות; הם התנגדו להגבלת היצע שתוציא את הרפואה מידיהם.",
          },
        },
        medical_profession: {
          advocated_option_id: 'O_AMA_MONOPOLY',
          rationale: {
            en: "The AMA's core institutional interest was supply control. Fewer licensed physicians meant higher incomes for those who remained. The Flexner Report — secretly commissioned by the AMA — provided scientific legitimacy for what was ultimately an economic project: closing competing schools, driving out homeopaths and eclectics, and establishing Johns Hopkins-style training as the only valid credential. State licensing boards deferring to AMA accreditation handed the profession a government-backed monopoly without requiring a government job.",
            he: "האינטרס המוסדי המרכזי של ה-AMA היה שליטה בהיצע. פחות רופאים מורשים פירושו הכנסות גבוהות יותר לאלה שנותרו. דוח פלקסנר — שהוזמן בסוד על ידי ה-AMA — סיפק לגיטימציה מדעית למה שהיה בסופו של דבר פרויקט כלכלי: סגירת בתי ספר מתחרים, סילוק הומיאופתים ואקלקטיים, וביסוס הכשרה בסגנון ג'ונס הופקינס כאישור התוקף היחיד. לוחות הרישוי הממלכתיים שנכנעו להסמכת ה-AMA מסרו למקצוע מונופול מגובה ממשלתית מבלי לדרוש משרה ממשלתית.",
          },
        },
        private_industry: {
          advocated_option_id: 'O_STATE_CONTROL',
          rationale: {
            en: "Factory owners and railroad companies had built extensive company doctor programs using cheaper practitioners — often non-AMA graduates or homeopaths willing to work on contract. AMA monopoly raised the cost of those contracts. Manufacturers also used diverse practitioners for workers' compensation examinations; limiting who could serve as a company physician meant paying more for the same service. Independent state licensing kept options open and costs down.",
            he: "בעלי מפעלים וחברות רכבת בנו תוכניות רופאי חברה נרחבות באמצעות מטפלים זולים יותר — לעתים קרובות בוגרי בתי ספר שאינם AMA או הומיאופתים שהסכימו לעבוד בחוזה. מונופול ה-AMA העלה את עלות החוזים הללו. יצרנים גם השתמשו במטפלים מגוונים לבחינות פיצויי עובדים; הגבלת מי יכול לשמש כרופא חברה פירושה תשלום יותר עבור אותה שירות. רישוי מדינה עצמאי שמר על האפשרויות פתוחות ועל העלויות נמוכות.",
          },
        },
        public_health: {
          advocated_option_id: 'O_AMA_MONOPOLY',
          rationale: {
            en: "Public health reformers genuinely believed that standardized, science-based medical training would reduce the harm caused by unproven treatments. The pre-Flexner system included actual diploma mills selling degrees with no clinical training. Reformers like Abraham Jacobi and the progressives around the AMA's public health council saw accreditation as quality assurance. They were not wrong about quality — they underestimated how severely supply restriction would harm access, particularly for Black communities and rural areas.",
            he: "מתקני בריאות הציבור האמינו באמת שהכשרה רפואית מדעית וסטנדרטית תפחית את הנזק שגרמו טיפולים שלא הוכחו. המערכת שלפני פלקסנר כללה מפעלי תארים ממשיים שמכרו תארים ללא כל הכשרה קלינית. מתקנים כמו אברהם יעקובי והמתקדמים סביב מועצת בריאות הציבור של ה-AMA ראו בהסמכה הבטחת איכות. הם לא טעו לגבי האיכות — הם לא הבינו עד כמה קשה הגבלת ההיצע תפגע בגישה, במיוחד לקהילות שחורות ולאזורים כפריים.",
          },
        },
      },
      party_deductions: {
        labor_consumer: {
          question: {
            en: "Working-class communities in 1912 relied on practitioners like homeopaths and osteopaths who warn they could be driven out if AMA accreditation becomes the gatekeeper for who can practice medicine. What structural condition made these practitioners so important to urban workers specifically?",
            he: "קהילות מעמד הפועלים ב-1912 הסתמכו על מטפלים כמו הומיאופתים ואוסטאופתים שמזהירים שהם עלולים להיות מגורשים אם הסמכת ה-AMA תהפוך לשוער היחיד למי שרשאי לעסוק ברפואה. איזה מצב מבני הפך את המטפלים הללו לכה חשובים לעובדים עירוניים במיוחד?",
          },
          options: [
            {
              thesis_id: 'lc_flex_a',
              text: {
                en: "Railroad and factory company doctor plans — the main healthcare access point for industrial workers — depended on cheaper non-AMA practitioners; monopoly accreditation would shrink the supply of affordable contracted doctors.",
                he: "תוכניות רופאי חברה של מסילות הרכבת והמפעלים — נקודת הגישה העיקרית לשירותי בריאות לעובדים תעשייתיים — הסתמכו על מטפלים זולים שאינם AMA; הסמכת מונופול הייתה מצמצמת את היצע הרופאים המורשים הזולים.",
              },
              is_correct_if_patch_present: 'P_EMPLOYER_TIE',
            },
            {
              thesis_id: 'lc_flex_b',
              text: {
                en: "Immigrant workers distrusted mainstream physicians on cultural grounds and preferred practitioners from their own communities, making diverse licensing a matter of cultural rights.",
                he: "עובדים מהגרים חששו מרופאים מהזרם המרכזי מסיבות תרבותיות והעדיפו מטפלים מקהילותיהם שלהם, מה שהפך רישוי מגוון לעניין של זכויות תרבות.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'lc_flex_c',
              text: {
                en: "Labor unions had invested in training programs for alternative practitioners as a source of union revenue, giving them a financial stake in maintaining diverse licensing.",
                he: "איגודי עבודה השקיעו בתוכניות הכשרה למטפלים חלופיים כמקור להכנסות איגוד, מה שנתן להם עניין כספי בשמירה על רישוי מגוון.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        medical_profession: {
          question: {
            en: "The AMA secretly funded the Flexner Report rather than commissioning a government study. What does this tell us about the AMA's strategic position in 1910 — and what patch from the prior era made this strategy viable?",
            he: "ה-AMA מימן בסוד את דוח פלקסנר במקום להזמין מחקר ממשלתי. מה זה מלמד אותנו על המיצוב האסטרטגי של ה-AMA ב-1910 — ואיזה תיקון מהעידן הקודם הפך את האסטרטגיה הזו לישימה?",
          },
          options: [
            {
              thesis_id: 'mp_flex_a',
              text: {
                en: "The AMA's 1901 reorganization — a federation of county and state societies — plus its Council on Medical Education (1904) gave it the institutional machinery to grade every medical school in the country before Carnegie ever published a word. Flexner's report ratified rankings the AMA had already drawn up.",
                he: "הארגון מחדש של ה-AMA ב-1901 — פדרציה של אגודות מחוזיות וממלכתיות — יחד עם המועצה שלו לחינוך רפואי (1904) נתנו לו את המנגנון המוסדי לדרג כל בית ספר לרפואה בארץ עוד לפני שקרנגי פרסם מילה אחת. דוח פלקסנר רק אישרר דירוגים שה-AMA כבר ניסח.",
              },
              is_correct: true,
            },
            {
              thesis_id: 'mp_flex_b',
              text: {
                en: "The AMA chose a private foundation to avoid political scrutiny — state legislatures in the Progressive Era were hostile to professional monopolies and would have blocked a government-commissioned study.",
                he: "ה-AMA בחר בקרן פרטית כדי להימנע מבדיקה פוליטית — בתי מחוקקים ממלכתיים בעידן המתקדם היו עוינים למונופולים מקצועיים והיו חוסמים מחקר שהוזמן על ידי הממשלה.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'mp_flex_c',
              text: {
                en: "By routing the report through Carnegie Foundation, the AMA gained access to Carnegie's national network of philanthropic connections, which was necessary to fund the closures of sub-standard schools.",
                he: "על ידי ניתוב הדוח דרך קרן קרנגי, השיג ה-AMA גישה לרשת הפילנתרופית הלאומית של קרנגי, שהייתה נחוצה למימון סגירת בתי הספר ברמה נמוכה.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        private_industry: {
          question: {
            en: "Factory owners and railroads opposed AMA accreditation monopoly in 1912. What specific feature of their existing healthcare arrangements made AMA supply control a direct cost increase for industry?",
            he: "בעלי מפעלים ומסילות רכבת התנגדו למונופול הסמכת ה-AMA ב-1912. אילו תכונה ספציפית בהסדרי שירותי הבריאות הקיימים שלהם הפכה את שליטת ה-AMA בהיצע לעלייה ישירה בעלויות התעשייה?",
          },
          options: [
            {
              thesis_id: 'pi_flex_a',
              text: {
                en: "Company doctor programs — a widespread model for industrial healthcare since the railroad era — contracted practitioners at fixed low rates; AMA accreditation would reduce the supply of willing low-cost practitioners and force renegotiation upward.",
                he: "תוכניות רופאי חברה — מודל נפוץ לשירותי בריאות תעשייתיים מאז עידן הרכבות — התקשרו עם מטפלים בתעריפים קבועים ונמוכים; הסמכת ה-AMA תצמצם את היצע המטפלים המוכנים בעלות נמוכה ותכריח משא ומתן מחדש כלפי מעלה.",
              },
              is_correct_if_patch_present: 'P_EMPLOYER_TIE',
            },
            {
              thesis_id: 'pi_flex_b',
              text: {
                en: "Manufacturers had made capital investments in training facilities for company doctors at their factory sites, and AMA accreditation would have invalidated those training programs.",
                he: "יצרנים השקיעו הון במתקני הכשרה לרופאי חברה באתרי מפעליהם, והסמכת ה-AMA הייתה מבטלת את תוכניות ההכשרה הללו.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'pi_flex_c',
              text: {
                en: "Industry opposed AMA monopoly because it concentrated medical expertise in East Coast cities, creating geographic supply shortages that would force factory towns to pay premium rates for traveling physicians.",
                he: "התעשייה התנגדה למונופול ה-AMA מכיוון שהוא ריכז מומחיות רפואית בערי החוף המזרחי, ויצר מחסור בהיצע גיאוגרפי שיאלץ ערי מפעלים לשלם תעריפים פרמיום לרופאים נודדים.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        public_health: {
          question: {
            en: "Public health reformers supported AMA accreditation in 1912, believing standardized training would improve care quality. What evidence from the prior era gave them confidence that professional standardization produced public health gains?",
            he: "מתקני בריאות הציבור תמכו בהסמכת ה-AMA ב-1912, בהאמינם שהכשרה סטנדרטית תשפר את איכות הטיפול. אילו ראיות מהעידן הקודם נתנו להם ביטחון שסטנדרטיזציה מקצועית הניבה רווחים לבריאות הציבור?",
          },
          options: [
            {
              thesis_id: 'ph_flex_a',
              text: {
                en: "The success of compulsory smallpox vaccination campaigns — administered by licensed physicians and enforced by state health boards — had demonstrated that standardized medical authority reduced mortality rates faster than voluntary alternatives.",
                he: "הצלחת קמפיינים חיסון אבעבועות שחורות חובה — שניתנו על ידי רופאים מורשים ואכופים על ידי לוחות בריאות המדינה — הוכיחה שסמכות רפואית סטנדרטית הפחיתה את שיעורי התמותה מהר יותר מחלופות וולונטריות.",
              },
              is_correct_if_patch_present: 'P_VAX_MANDATE',
            },
            {
              thesis_id: 'ph_flex_b',
              text: {
                en: "Progressive Era public health reformers had studied the German and British systems, where state-licensed physicians produced better outcomes than the diverse practitioner markets in the US.",
                he: "מתקני בריאות הציבור של העידן המתקדם למדו את המערכות הגרמנית והבריטית, שם רופאים בעלי רישיון ממדינה הניבו תוצאות טובות יותר משווקי המטפלים המגוונים בארה\"ב.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'ph_flex_c',
              text: {
                en: "Settlement house data from New York showed that immigrants who used trained physicians had lower infant mortality than those using traditional healers, providing direct empirical support for standardization.",
                he: "נתוני בית ההתנחלות מניו יורק הראו שלמהגרים שהשתמשו ברופאים מוסמכים הייתה תמותת תינוקות נמוכה יותר מאלה שהשתמשו במרפאים מסורתיים, מה שסיפק תמיכה אמפירית ישירה לסטנדרטיזציה.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
      },
      historical_truth_node: {
        historical_choice_id: 'O_AMA_MONOPOLY',
        narrative_reveal: {
          en: 'State medical boards became legally dependent on AMA accreditation, effectively giving a private professional association government-backed monopoly power over who could practice medicine. This cut the number of medical schools nearly in half and shrank per-capita physician supply by roughly a fifth over the next 20 years, dramatically raising doctor salaries — and healthcare costs. The AMA used this power to oppose public health insurance for the next 60 years, calling it "socialized medicine." The irony: the same report that improved medical quality also made healthcare less accessible.',
          he: 'לוחות הרפואה הממלכתיים נהיו תלויים משפטית בהסמכת AMA, ובכך נתנו לאגודה מקצועית פרטית כוח מונופול מגובה ממשלתית על מי שמותר לו לעסוק ברפואה. זה צמצם את מספר בתי הספר לרפואה כמעט בחצי וכיווץ את היצע הרופאים לנפש בכחמישית במהלך 20 השנים הבאות, והעלה דרמטית את שכר הרופאים — ואת עלויות הבריאות. ה-AMA השתמש בכוח זה כדי להתנגד לביטוח בריאות ציבורי במשך 60 השנים הבאות, וכינה אותו "רפואה מסוציאלת". האירוניה: אותו דוח ששיפר את איכות הרפואה הפך אותה גם ליותר בלתי נגישה.',
        },
        structural_debt_generated: {
          patch_id: 'P_FLEXNER_MONOPOLY',
          patch_name: { en: 'AMA Licensing Monopoly (1912)', he: 'מונופול רישוי AMA (1912)' },
          penalty_points: 15,
          metrics_modifiers: {
            market_capitalization_private: +12,
            social_cohesion_or_labor_protection: -8,
            royal_treasury_or_federal_power: -5,
            institutional_debt_index: +15,
          },
        },
      },
    },

    D_E1_SHEPPARD_TOWNER: {
      id: 'D_E1_SHEPPARD_TOWNER',
      year: 1921,
      topic: { en: 'Federal Maternal-Infant Health Grants', he: 'מענקים פדרליים לבריאות אמהות ותינוקות' },
      characters_involved: [],
      revealed_relationships: [
        { from: 'ORG_AMA', to: 'LAW_SHEPPARD_TOWNER', type: 'opposed' },
      ],
      the_historical_dilemma: {
        en: "Year: 1921. America has a maternal mortality crisis. One woman dies for every 154 live births. Infant mortality is 76 per 1,000. Congress debates the Sheppard-Towner Act: a federal grant program funding public health nurses, prenatal clinics, and maternal health education — the first federal foray into direct health service delivery. The AMA calls it 'state medicine' and the first step toward government control of physicians. Women's groups argue it will save tens of thousands of lives. What did Congress do?",
        he: 'שנה: 1921. לאמריקה יש משבר תמותת אמהות. אישה אחת מתה לכל 154 לידות חי. תמותת תינוקות היא 76 ל-1,000. הקונגרס דן בחוק שפרד-טאונר: תוכנית מענקים פדרלית המממנת אחיות בריאות הציבור, מרפאות טרום-לידה וחינוך לבריאות אמהות — הכניסה הפדרלית הראשונה לאספקת שירותי בריאות ישירה. ה-AMA מכנה זאת "רפואת מדינה" והצעד הראשון לקראת שליטה ממשלתית על רופאים. קבוצות נשים טוענות שתציל עשרות אלפי חיים. מה הקונגרס עשה?',
      },
      options: {
        O_PASS_ST: {
          title: { en: 'Pass the Sheppard-Towner Act — Federal Maternal-Infant Health Grants', he: 'העבר את חוק שפרד-טאונר — מענקים פדרליים לבריאות אמהות ותינוקות' },
          represented_interest: { en: "Women's Bureau, National Consumers League, Progressive Republicans", he: 'לשכת הנשים, הליגה הלאומית לצרכנים, רפובליקנים מתקדמים' },
        },
        O_REJECT_ST: {
          title: { en: "Reject Federal Health Grants — Leave Maternal Care to States, Private Charity, and Physicians", he: 'דחה מענקי בריאות פדרליים — השאר טיפול לאמהות למדינות, לצדקה פרטית ולרופאים' },
          represented_interest: { en: 'AMA, Sentinels of the Republic (anti-federal lobbying group)', he: 'AMA, שומרי הרפובליקה (קבוצת לובינג אנטי-פדרלית)' },
        },
      },
      party_positions: {
        labor_consumer: {
          advocated_option_id: 'O_PASS_ST',
          rationale: {
            en: "Working-class women had no prenatal care and no access to hospital births — they delivered at home without trained assistance, often dying from hemorrhage or infection. The Sheppard-Towner nurses would reach precisely the populations that private physicians did not serve: rural, poor, Black, and immigrant mothers. For labor women's auxiliaries and the National Consumers League, this was the minimal federal intervention that could save lives without displacing private medicine.",
            he: "נשים מהמעמד הפועל לא היה להן טיפול טרום-לידה וגישה ללידות בבית חולים — הן ילדו בבית ללא עזרה מקצועית, ולעתים קרובות מתו מדימום או זיהום. אחיות שפרד-טאונר היו מגיעות בדיוק לאוכלוסיות שהרופאים הפרטיים לא שירתו: אמהות כפריות, עניות, שחורות ומהגרות. עבור ארגוני הנשים של העבודה והליגה הלאומית לצרכנים, זו הייתה ההתערבות הפדרלית המינימלית שיכולה להציל חיים מבלי לעקור את הרפואה הפרטית.",
          },
        },
        medical_profession: {
          advocated_option_id: 'O_REJECT_ST',
          rationale: {
            en: "The AMA saw Sheppard-Towner as the entering wedge of government medicine — a federal agency distributing nurses and medical advice was tantamount to practicing medicine. The program also threatened physician market share: prenatal clinics staffed by public health nurses were delivering services physicians charged fees for. The AMA's 1921 House of Delegates formally condemned the bill as a 'federal interference in a medical matter.'",
            he: "ה-AMA ראה בשפרד-טאונר את הטריז המקדים של הרפואה הממשלתית — סוכנות פדרלית שמחלקת אחיות ועצות רפואיות הייתה כמו עיסוק ברפואה. התוכנית גם איימה על נתח השוק של הרופאים: מרפאות טרום-לידה המאוישות על ידי אחיות בריאות הציבור סיפקו שירותים שרופאים גבו עבורם שכר טרחה. ועידת הנציגים של ה-AMA ב-1921 גינתה רשמית את הצעת החוק כ'התערבות פדרלית בעניין רפואי.'",
          },
        },
        private_industry: {
          advocated_option_id: 'O_REJECT_ST',
          rationale: {
            en: "Conservative business and political interests opposed the Sheppard-Towner Act on grounds that it established a dangerous precedent: federal government directly providing health services. The Sentinels of the Republic — a well-funded conservative lobbying group — argued that any federal health program was a step toward socialism. The Chamber of Commerce feared that federal health grants would be followed by federal health insurance mandates.",
            he: "האינטרסים העסקיים והפוליטיים השמרניים התנגדו לחוק שפרד-טאונר בטענה שהוא מבסס תקדים מסוכן: ממשלה פדרלית המספקת ישירות שירותי בריאות. שומרי הרפובליקה — קבוצת לובינג שמרנית ממומנת היטב — טענו שכל תוכנית בריאות פדרלית היא צעד לכיוון הסוציאליזם. הלשכה לבחינה חששה שמענקי בריאות פדרליים יבואו אחריהם מנדטי ביטוח בריאות פדרליים.",
          },
        },
        public_health: {
          advocated_option_id: 'O_PASS_ST',
          rationale: {
            en: "The Children's Bureau had documented that America's maternal and infant mortality was among the worst in the industrialized world — worse than France, Italy, Australia, and Canada. Public health officials knew why: no prenatal infrastructure, no trained midwives, no rural outreach. The Sheppard-Towner model was already proven in European countries: state-deployed nurses reduced maternal mortality wherever they operated. For public health, this was the obvious first step toward the preventive care infrastructure the US had never built.",
            he: "לשכת הילדים תיעדה שתמותת האמהות והתינוקות בארה\"ב הייתה מהגרועות בעולם המתועש — גרוע מצרפת, איטליה, אוסטרליה וקנדה. פקידי בריאות הציבור ידעו למה: אין תשתית טרום-לידה, אין מיילדות מוכשרות, אין הגעה כפרית. מודל שפרד-טאונר כבר הוכח במדינות אירופאיות: אחיות שנפרסו על ידי המדינה הפחיתו תמותת אמהות בכל מקום שפעלו. עבור בריאות הציבור, זה היה הצעד הראשון הברור לעבר תשתית הטיפול המונע שארה\"ב מעולם לא בנתה.",
          },
        },
      },
      party_deductions: {
        labor_consumer: {
          question: {
            en: "The Sheppard-Towner program was specifically designed to serve populations that private physicians were NOT reaching. What structural feature of American medicine in 1921 created this coverage gap?",
            he: "תוכנית שפרד-טאונר תוכננה ספציפית לשרת אוכלוסיות שרופאים פרטיים לא הגיעו אליהן. אילו תכונה מבנית של הרפואה האמריקאית ב-1921 יצרה את פער הכיסוי הזה?",
          },
          options: [
            {
              thesis_id: 'lc_st_a',
              text: {
                en: "The AMA Flexner monopoly had choked the pipeline of new physicians — per-capita supply was falling and rural, poor, and Black communities were losing doctors first, making a nurse-based public health program the only scalable alternative.",
                he: "מונופול פלקסנר של ה-AMA חנק את צינור הרופאים החדשים — ההיצע לנפש הלך וירד, וקהילות כפריות, עניות ושחורות היו הראשונות לאבד רופאים, מה שהפך תוכנית בריאות הציבור מבוססת-אחיות לחלופה ניתנת-להרחבה היחידה.",
              },
              is_correct: true,
            },
            {
              thesis_id: 'lc_st_b',
              text: {
                en: "Blue Cross hospital plans (launched in 1929) had not yet reached rural communities — the coverage gap was created by private insurance's failure to expand beyond urban industrial workers.",
                he: "תוכניות בית החולים של Blue Cross (שהושקו ב-1929) טרם הגיעו לקהילות כפריות — פער הכיסוי נוצר על ידי כישלון הביטוח הפרטי להתרחב מעבר לעובדים תעשייתיים עירוניים.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'lc_st_c',
              text: {
                en: "Federal law at the time prohibited physicians from treating patients who could not immediately pay — Sheppard-Towner's public health nurses were exempt from this restriction because they were government employees.",
                he: "החוק הפדרלי באותה תקופה אסר על רופאים לטפל במטופלים שלא יכלו לשלם מיידית — אחיות בריאות הציבור של שפרד-טאונר היו פטורות מהגבלה זו מכיוון שהיו עובדות ממשלה.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        medical_profession: {
          question: {
            en: "The AMA killed Sheppard-Towner in 1929 by lobbying Congress to let the funding expire. What structural condition in 1929 made the AMA's influence powerful enough to defeat a popular program with proven health outcomes?",
            he: "ה-AMA הרג את שפרד-טאונר ב-1929 על ידי לחץ על הקונגרס לאפשר לתמון להפוג. איזה מצב מבני ב-1929 הפך את השפעת ה-AMA לחזקה מספיק כדי לנצח תוכנית פופולרית עם תוצאות בריאות מוכחות?",
          },
          options: [
            {
              thesis_id: 'mp_st_a',
              text: {
                en: "The Flexner monopoly was now complete — physicians controlled their own supply, set their own fees, and had state licensing boards as enforcement arms. The AMA represented a profession with no political countervailing force. There was no insured public to mobilize in defense of public health spending.",
                he: "מונופול פלקסנר הושלם כעת — הרופאים שלטו בהיצע שלהם, קבעו את שכרם שלהם, והיו להם לוחות רישוי ממלכתיים כזרועות אכיפה. ה-AMA ייצג מקצוע ללא כוח מאזן פוליטי. לא היה ציבור מבוטח לגייס להגנת הוצאות בריאות הציבור.",
              },
              is_correct: true,
            },
            {
              thesis_id: 'mp_st_b',
              text: {
                en: "The AMA had successfully elected a majority of friendly legislators in the 1928 Congressional elections, giving them direct legislative control over the Sheppard-Towner renewal vote.",
                he: "ה-AMA הצליח לבחור רוב של מחוקקים ידידותיים בבחירות לקונגרס של 1928, ומעניק להם שליטה חקיקתית ישירה על הצבעת חידוש שפרד-טאונר.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'mp_st_c',
              text: {
                en: "Sheppard-Towner was politically vulnerable because it had only ever passed on a temporary basis — Congress never gave it permanent authorization, making defunding by inaction structurally easy.",
                he: "שפרד-טאונר היה פגיע פוליטית מכיוון שמעולם לא עבר אלא על בסיס זמני — הקונגרס מעולם לא נתן לו אישור קבוע, מה שהפך מימון ביטול על ידי חוסר פעולה לקל מבנית.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        private_industry: {
          question: {
            en: "Conservative opposition framed Sheppard-Towner as a socialist threat. What was the specific structural fear that made the program politically threatening to private interests — beyond ideology?",
            he: "ההתנגדות השמרנית תיארה את שפרד-טאונר כאיום סוציאליסטי. מה היה הפחד המבני הספציפי שהפך את התוכנית לאיום פוליטי לאינטרסים פרטיים — מעבר לאידיאולוגיה?",
          },
          options: [
            {
              thesis_id: 'pi_st_a',
              text: {
                en: "A federal program that successfully delivered health services to mothers and infants would create a constituency that demanded its expansion — establishing the political precedent that the federal government, not the market, was responsible for preventive health.",
                he: "תוכנית פדרלית שהצליחה לספק שירותי בריאות לאמהות ותינוקות הייתה יוצרת קהל בוחרים שדורש את הרחבתה — ומבססת את התקדים הפוליטי שהממשלה הפדרלית, לא השוק, אחראית לבריאות מונעת.",
              },
              is_correct: true,
            },
            {
              thesis_id: 'pi_st_b',
              text: {
                en: "Sheppard-Towner required matching state funds — which meant state tax increases. Business lobbies opposed it primarily because of the tax burden it imposed on state treasuries, which would eventually fall on business through property taxes.",
                he: "שפרד-טאונר דרש כספי מדינה תואמים — מה שאומר העלאות מס ממלכתיות. לוביי עסקים התנגדו לזה בעיקר בגלל נטל המס שהטיל על קופות המדינה, שיפלו בסופו של דבר על העסקים דרך מסי נכס.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'pi_st_c',
              text: {
                en: "Insurance companies feared that Sheppard-Towner's nurse programs would substitute for insurance-covered physician visits, reducing premiums paid and narrowing their commercial market.",
                he: "חברות ביטוח חששו שתוכניות האחיות של שפרד-טאונר יחליפו ביקורי רופאים המכוסים על ידי ביטוח, יפחיתו פרמיות ששולמו ויצמצמו את שוקן המסחרי.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        public_health: {
          question: {
            en: "Sheppard-Towner measurably reduced infant mortality over 8 years while maternal mortality stayed flat. When Congress killed it in 1929, what was the measurable structural consequence for public health?",
            he: "שפרד-טאונר הפחית באופן מדיד את תמותת התינוקות במהלך 8 שנים בעוד תמותת האמהות נותרה ללא שינוי. כאשר הקונגרס הרגו ב-1929, מה הייתה ההשלכה המבנית הניתנת למדידה לבריאות הציבור?",
          },
          options: [
            {
              thesis_id: 'ph_st_a',
              text: {
                en: "The program ended exactly as the Great Depression began — the combination of AMA lobbying and economic collapse meant maternal-infant mortality did not resume its downward trend until federal programs were eventually created under the Social Security Act's maternal health titles in 1935.",
                he: "התוכנית הסתיימה בדיוק כאשר השפל הגדול התחיל — השילוב של לובי ה-AMA וקריסה כלכלית אומר שתמותת האמהות-תינוקות לא חידשה את המגמה היורדת שלה עד שתוכניות פדרליות נוצרו בסופו של דבר תחת כותרות בריאות האמהות של חוק הביטוח הסוציאלי ב-1935.",
              },
              is_correct: true,
            },
            {
              thesis_id: 'ph_st_b',
              text: {
                en: "State governments immediately substituted their own funding for the federal grants — so while Sheppard-Towner ended nationally, the infrastructure it built survived at the state level and continued reducing mortality.",
                he: "ממשלות המדינה מיד החליפו את מימון המדינה שלהן במענקים הפדרליים — כך שאמנם שפרד-טאונר הסתיים לאומית, התשתית שבנה שרדה ברמת המדינה והמשיכה להפחית תמותה.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'ph_st_c',
              text: {
                en: "The AMA replaced the government nurse program with a private physician outreach initiative that maintained the same level of prenatal care coverage at similar cost — proving that private markets could deliver what government programs provided.",
                he: "ה-AMA החליפה את תוכנית האחיות הממשלתית ביוזמת הגעה לרופאים פרטיים ששמרה על אותה רמת כיסוי טרום-לידה בעלות דומה — מוכיחה ששווקים פרטיים יכולים לספק את מה שתוכניות ממשלתיות סיפקו.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
      },
      historical_truth_node: {
        historical_choice_id: 'O_PASS_ST',
        narrative_reveal: {
          en: "Congress passed the Sheppard-Towner Act in November 1921. Forty-five states participated — Massachusetts, Connecticut, and Illinois never joined, and Massachusetts sued to stop it (Massachusetts v. Mellon, 1923). Over 8 years, the program deployed public health nurses to rural and poor communities — reaching an estimated 700,000 pregnant women and infants annually. Infant mortality fell from about 76 to 68 per 1,000 over the decade, with studies crediting Sheppard-Towner's outreach for a measurable share of the decline. Maternal mortality barely moved — it would not fall anywhere in the world until antiseptic practice and sulfa drugs arrived in the late 1930s. Then the AMA lobbied Congress to let the authorization expire in June 1929 — exactly as the Great Depression began. The program died without renewal. The infrastructure it had built was dismantled. Federal maternal-infant health grants were not restored until Title V of the Social Security Act in 1935 — and no program at the New Deal's scale reached poor mothers again until Medicaid in 1965.",
          he: "הקונגרס העביר את חוק שפרד-טאונר בנובמבר 1921. 45 מדינות השתתפו — מסצ'וסטס, קונטיקט ואיליינוי מעולם לא הצטרפו, ומסצ'וסטס אף תבעה כדי לעצור אותו (Massachusetts v. Mellon, 1923). במשך 8 שנים, התוכנית פרסה אחיות בריאות הציבור לקהילות כפריות ועניות — הגיעה לאומדן של 700,000 נשים הרות ותינוקות מדי שנה. תמותת התינוקות ירדה מכ-76 לכ-68 ל-1,000 במהלך העשור, כשמחקרים מייחסים לפעילות ההסברה של שפרד-טאונר חלק ניכר מהירידה. תמותת האמהות כמעט לא זזה — היא לא הייתה יורדת בשום מקום בעולם עד שהגיעו נוהלי אספסיס ותרופות סולפה בסוף שנות ה-30. ואז ה-AMA לחצה על הקונגרס לאפשר לאישור לפוג ביוני 1929 — בדיוק כאשר השפל הגדול החל. התוכנית מתה ללא חידוש. התשתית שבנתה פורקה. מענקים פדרליים לבריאות אמהות-תינוקות לא חודשו עד הכותרת החמישית (Title V) של חוק הביטוח הסוציאלי ב-1935 — ותוכנית בקנה המידה של הניו דיל לא הגיעה שוב לאמהות עניות עד מדיקייד ב-1965.",
        },
        structural_debt_generated: {
          patch_id: 'P_SHEPPARD_TOWNER_KILLED',
          patch_name: { en: 'Maternal Health Infrastructure Dismantled (1929)', he: 'תשתית בריאות האמהות פורקה (1929)' },
          penalty_points: 15,
          metrics_modifiers: {
            royal_treasury_or_federal_power: -8,
            social_cohesion_or_labor_protection: -12,
            institutional_debt_index: +12,
          },
        },
        world_comparison: {
          framing: {
            en: 'While the US dismantled its maternal health program in 1929, peer nations were building theirs:',
            he: 'בעוד ארה"ב פרקה את תוכנית בריאות האמהות שלה ב-1929, מדינות שוות-מעמד בנו את שלהן:',
          },
          entries: [
            {
              country_name: { en: 'United Kingdom', he: 'הממלכה המאוחדת' },
              country_flag: '🇬🇧',
              years: '1918',
              structural_choice: {
                en: "The UK's 1918 Maternal and Child Welfare Act created a permanent national framework for local authority maternal health services — midwives, clinics, and home visiting nurses as a statutory right.",
                he: "חוק רווחת האמהות והילדים הבריטי של 1918 יצר מסגרת לאומית קבועה לשירותי בריאות אמהות של רשות מקומית — מיילדות, מרפאות ואחיות ביקור ביתי כזכות חוקית.",
              },
              outcome_summary: {
                en: "United Kingdom: maternal mortality stayed stubbornly high through the 1920s everywhere — but Britain's Maternity and Child Welfare Act (1918) built permanent local clinics that survived the interwar years. When effective treatment arrived in the late 1930s, the infrastructure was standing. The US had dismantled its own in 1929.",
                he: "הממלכה המאוחדת: תמותת האמהות נותרה עקשנית וגבוהה לאורך שנות ה-20 בכל מקום — אך חוק רווחת האמהות והילדים הבריטי (1918) הקים מרפאות מקומיות קבועות ששרדו את שנות בין-המלחמות. כאשר הגיע טיפול יעיל בסוף שנות ה-30, התשתית כבר עמדה על תילה. ארה\"ב פירקה את שלה ב-1929.",
              },
              key_metric: {
                label: { en: 'Permanent maternal health infrastructure standing (1938)', he: 'תשתית קבועה לבריאות אמהות עומדת על תילה (1938)' },
                us_value: 'Dismantled 1929',
                their_value: 'Standing',
              },
            },
          ],
        },
      },
    },
  },
}
