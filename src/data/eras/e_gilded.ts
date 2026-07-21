import type { Era } from '../../types'

export const E_GILDED: Era = {
  id: 'E_GILDED',
  name: { en: 'The Gilded Age', he: 'העידן המוזהב' },
  years: '1875 – 1891',
  theme_description: {
    en: 'America industrializes at breakneck speed. No federal health authority exists. Patent medicines flood the market, railroad workers die uncompensated, and the first vaccination debates tear apart state legislatures.',
    he: 'אמריקה מתעשייה במהירות מסחררת. אין רשות בריאות פדרלית. תרופות פטנט שוטפות את השוק, פועלי רכבות מתים ללא פיצוי, ומחלוקות חיסון ראשונות קורעות בתי מחוקקים ברמת המדינה.',
  },

  era_dashboard: {
    demographics: {
      infant_mortality_rate: { en: '165 per 1,000 live births', he: '165 לכל 1,000 לידות חי' },
      life_expectancy_us: { en: '39.4 years', he: '39.4 שנים' },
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
        walkthrough: {
          why: {
            en: 'Life expectancy is the broadest read on whether the health system is working at all. It anchors the dashboard so every later decision can be judged against the single number people care about most.',
            he: 'תוחלת חיים היא המדד הרחב ביותר לשאלה האם מערכת הבריאות בכלל עובדת. היא מעגנת את לוח הבקרה כדי שכל הכרעה מאוחרת תיבחן מול המספר היחיד שחשוב לאנשים יותר מכל.',
          },
          how: {
            en: 'Watch how far the US line sits above the global average and whether that lead grows or stalls. In this era the gap is thin — the US has wealth but almost no public health machinery, so a rich country is barely outliving the world.',
            he: 'עקבו עד כמה קו ארה"ב גבוה מהממוצע העולמי והאם הפער גדל או נתקע. בעידן הזה הפער דק — לארה"ב יש עושר אך כמעט אין מנגנון בריאות ציבורי, כך שמדינה עשירה בקושי חיה יותר מהעולם.',
          },
        },
        historical_data_up_to_now: {
          1840: { us_value: 38, global_value: 29 },
          1850: { us_value: 38.3, global_value: 29.5 },
          1860: { us_value: 39, global_value: 30 },
          1870: { us_value: 39.2, global_value: 30.5 },
          1880: { us_value: 39.4, global_value: 31 },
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
        walkthrough: {
          why: {
            en: 'Infant mortality is the most sensitive early-warning signal in public health — it reacts to sanitation, clean water, and access to care long before life expectancy does. It appears here so you can see the system\'s floor, not just its average.',
            he: 'תמותת תינוקות היא אות האזהרה המוקדם הרגיש ביותר בבריאות הציבור — היא מגיבה לתברואה, מים נקיים וגישה לטיפול הרבה לפני תוחלת החיים. היא מופיעה כאן כדי שתראו את רצפת המערכת, לא רק את הממוצע שלה.',
          },
          how: {
            en: 'Lower is better here — a falling line is progress. Compare the rate of decline to the global line: where the US falls faster, something structural (a sanitation law, a vaccination mandate) is usually doing the work.',
            he: 'כאן נמוך יותר טוב — קו יורד הוא התקדמות. השוו את קצב הירידה לקו העולמי: היכן שארה"ב יורדת מהר יותר, בדרך כלל משהו מבני (חוק תברואה, מנדט חיסון) עושה את העבודה.',
          },
        },
        historical_data_up_to_now: {
          1850: { us_value: 216, global_value: 230 },
          1860: { us_value: 200, global_value: 225 },
          1870: { us_value: 185, global_value: 218 },
          1880: { us_value: 165, global_value: 210 },
        },
      },
      CHART_RAILROAD_DEATHS: {
        chart_title: { en: 'Railroad Worker Fatality Rate (per 1,000 employees)', he: 'שיעור תמותת עובדי רכבת (לכל 1,000 מועסקים)' },
        axis_x_label: { en: 'Year', he: 'שנה' },
        axis_y_label: { en: 'Deaths per 1,000 workers', he: 'מקרי מוות לכל 1,000 עובדים' },
        walkthrough: {
          why: {
            en: 'This is the human cost that forced the 1887 compensation dilemma onto the agenda. Track it to see whether the structural fix — who pays when a worker is maimed — actually reached the people dying.',
            he: 'זהו המחיר האנושי שדחף את דילמת הפיצויים של 1887 לסדר היום. עקבו אחריו כדי לראות אם התיקון המבני — מי משלם כשעובד נפצע — אכן הגיע לאנשים שמתו.',
          },
          how: {
            en: 'Watch the slope. The rate barely moves until the Safety Appliance Act (1893) forces automatic couplers and air brakes, then falls steadily as federal liability (1908) and state workers’ comp (1910s) take hold — the line going flat is the issue ceasing to be structurally urgent.',
            he: 'עקבו אחר השיפוע. השיעור כמעט אינו זז עד שחוק אביזרי הבטיחות (1893) כופה מצמדים אוטומטיים ובלמי אוויר, ואז יורד בהתמדה עם אחריות פדרלית (1908) ופיצויי עובדים מדינתיים (שנות ה-1910) — קו שמתיישר הוא הסוגיה שחדלה להיות דחופה מבנית.',
          },
        },
        data_sources: [
          {
            citation: {
              en: 'ICC (Interstate Commerce Commission) railroad accident statistics, official annual reports (from 1889).',
              he: 'ICC (Interstate Commerce Commission) — סטטיסטיקת תאונות רכבת, דוחות שנתיים רשמיים (מ-1889).',
            },
            tier: 'A',
          },
          {
            citation: {
              en: 'M. Aldrich, "History of Workplace Safety in the US, 1880–1970" (EH.net encyclopedia) — peer-reviewed reconstruction.',
              he: 'מ. אולדריץ׳, "תולדות בטיחות העבודה בארה"ב, 1880–1970" (אנציקלופדיית EH.net) — שחזור עם ביקורת עמיתים.',
            },
            url: 'https://eh.net/encyclopedia/history-of-workplace-safety-in-the-united-states-1880-1970-2/',
            tier: 'B',
          },
          {
            citation: {
              en: 'National Safety Council — Accident Facts / Injury Facts historical fatality series.',
              he: 'National Safety Council — סדרת תמותה היסטורית Accident Facts / Injury Facts.',
            },
            url: 'https://injuryfacts.nsc.org/',
            tier: 'C',
          },
        ],
        historical_data_up_to_now: {
          1880: { us_value: 3.2, global_value: 0 },
          1885: { us_value: 3.1, global_value: 0 },
          1889: { us_value: 3.0, global_value: 0 },
          1893: { us_value: 2.8, global_value: 0 },
          1900: { us_value: 2.5, global_value: 0 },
          1907: { us_value: 2.2, global_value: 0 },
          1910: { us_value: 1.9, global_value: 0 },
          1920: { us_value: 1.3, global_value: 0 },
          1930: { us_value: 0.8, global_value: 0 },
          1940: { us_value: 0.5, global_value: 0 },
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
              reg_id: 'NY_VAC_1881',
              title: { en: 'NY School Vaccination Law (1862)', he: 'חוק חיסון לבתי ספר בניו יורק (1862)' },
              impact_description: {
                en: 'New York mandates vaccination for public school enrollment — a school-entry requirement that follows Massachusetts\' own 1855 precedent.',
                he: 'ניו יורק מחייבת חיסון לרישום לבית ספר ציבורי — דרישת רישום שבאה בעקבות התקדים של מסצ\'וסטס משנת 1855.',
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
              reg_id: 'MA_VAC_1882',
              title: { en: 'Compulsory Vaccination Enforced (1855–1905)', he: 'חיסון חובה נאכף (1855–1905)' },
              impact_description: {
                en: "Massachusetts' compulsory vaccination law (1809; school requirement 1855) is enforced through the era and upheld by the Supreme Court in Jacobson v. Massachusetts (1905).",
                he: "חוק חיסון החובה של מסצ'וסטס (1809; דרישת רישום לבית ספר משנת 1855) נאכף לאורך התקופה ואושר על ידי בית המשפט העליון בפרשת ג'ייקובסון נ' מסצ'וסטס (1905).",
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
              reg_id: 'TX_NO_REG',
              title: { en: 'No State Medical Licensing (until 1907)', he: 'ללא רישוי רפואי ממלכתי (עד 1907)' },
              impact_description: {
                en: 'Texas has no medical licensing board. Anyone can practice medicine or sell patent medicines without qualification.',
                he: 'לטקסס אין לוח רישוי רפואי. כל אחד יכול לעסוק ברפואה או למכור תרופות פטנט ללא כישורים.',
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
              reg_id: 'PA_RAILROAD',
              title: { en: 'Railroad Company Sickness Funds', he: 'קרנות מחלה של חברות הרכבות' },
              impact_description: {
                en: "Pennsylvania Railroad deducts 50 cents/month from workers' wages for a company-run hospital fund — the nation's first large employer-sponsored health plan.",
                he: "רכבת פנסילבניה מנכה 50 סנט לחודש ממשכורות עובדים לקרן בית חולים שמנוהלת על ידי החברה — תוכנית הבריאות הגדולה הראשונה של מעסיק בארץ.",
              },
            },
          ],
        },
        IL: {
          state_name: { en: 'Illinois', he: 'אילינוי' },
          political_control: 'REP',
          fill_color_hex: '#ef4444',
          active_local_regulations: [
            {
              reg_id: 'IL_MEAT',
              title: { en: 'No Meat Inspection Standards', he: 'ללא תקני בדיקת בשר' },
              impact_description: {
                en: "Chicago's meatpacking industry operates without sanitary oversight, contributing to widespread foodborne illness and typhoid fever.",
                he: 'תעשיית עיבוד הבשר בשיקגו פועלת ללא פיקוח תברואתי, ותורמת למחלות מזון נרחבות וקדחת טיפוס.',
              },
            },
          ],
        },
        CA: {
          state_name: { en: 'California', he: 'קליפורניה' },
          political_control: 'REP',
          fill_color_hex: '#ef4444',
          active_local_regulations: [
            {
              reg_id: 'CA_CHINESE_EX',
              title: { en: 'Chinese Exclusion Act Health Screening (1882)', he: 'בדיקות הבריאות של חוק ההדרה הסיני (1882)' },
              impact_description: {
                en: 'Chinese immigrants are subjected to discriminatory "medical inspections" at ports of entry, establishing race-based health gatekeeping.',
                he: 'מהגרים סינים נתונים ל"בדיקות רפואיות" מפלות בנמלי כניסה, ומקימות שמירת שערים בריאותית מבוססת גזע.',
              },
            },
          ],
        },
      },
      map_markers: [
        {
          marker_id: 'M_BELLEVUE',
          location_name: { en: 'New York City, NY', he: 'ניו יורק, ניו יורק' },
          marker_type: 'hospital',
          title: { en: 'Bellevue Hospital Training School (1873)', he: 'בית ספר לאחיות של בית חולים בלוויו (1873)' },
          description: {
            en: 'First US nursing school based on Florence Nightingale principles — begins the professionalization of healthcare.',
            he: 'בית הספר לאחיות הראשון בארה"ב המבוסס על עקרונות פלורנס נייטינגייל — מתחיל את מיקצוע הבריאות.',
          },
        },
        {
          marker_id: 'M_JHU',
          location_name: { en: 'Baltimore, MD', he: 'בולטימור, מרילנד' },
          marker_type: 'institution',
          title: { en: 'Johns Hopkins University (1876)', he: "אוניברסיטת ג'ונס הופקינס (1876)" },
          description: {
            en: "Founded as America's first research university; its medical school (1893) will transform US medicine.",
            he: 'נוסדה כאוניברסיטת המחקר הראשונה באמריקה; בית הספר לרפואה שלה (1893) ישנה את הרפואה האמריקאית.',
          },
        },
      ],
    },
  },

  catalyst_events: {
    CE_RAILROAD_ACCIDENT: {
      id: 'CE_RAILROAD_ACCIDENT',
      title: { en: 'BULLETIN: Railroad Workers Die — No Compensation Exists', he: 'עדכון: פועלי רכבות מתים — אין פיצויים' },
      year: 1887,
      narrative_context: {
        en: 'When the Interstate Commerce Commission published its first casualty census (1889), US railroads had killed 1,972 workers and injured 20,028 more in a single year — roughly one in every 357 employees killed, one in 35 injured. There is no federal compensation system. Injured workers sue under common law where three doctrines make recovery nearly impossible: "assumption of risk" (you knew the job was dangerous), "contributory negligence" (any fault by the worker bars all recovery), and the "fellow servant rule" (employers aren\'t liable if a coworker caused the injury). The company doctor, paid by the railroad, decides who is fit to return to work.',
        he: 'כאשר ה-Interstate Commerce Commission פרסמה את מפקד הנפגעים הראשון שלה (1889), רכבות ארה"ב הרגו 1,972 עובדים ופצעו עוד 20,028 בשנה אחת — בקירוב אחד מכל 357 עובדים נהרג, אחד מכל 35 נפצע. אין מערכת פיצויים פדרלית. עובדים פצועים תובעים לפי המשפט המקובל שם שלושה דוקטרינות הופכות פיצוי כמעט בלתי אפשרי: "הנחת סיכון", "רשלנות תורמת", ו"כלל העבד הנלווה". הרופא החברה, ששולם על ידי הרכבת, מחליט מי מתאים לחזור לעבודה.',
      },
      widget_unlock: {
        widget_id: 'WIDGET_RAILROAD_DEATHS',
        type: 'BAR_CHART',
        title: { en: 'Railroad Worker Casualty Rate (% of workforce killed or injured)', he: 'שיעור נפגעי עובדי רכבות (% מכוח העבודה שנהרג או נפצע)' },
        description: { en: 'In 1889: 0.28% of railroad workers killed, 2.9% injured — fewer than 1 in 10 received any compensation under common law', he: 'ב-1889: 0.28% מעובדי הרכבות נהרגו, 2.9% נפצעו — פחות מאחד מכל עשרה קיבל פיצוי כלשהו לפי המשפט המקובל' },
      },
      graph_progression_update: {
        target_chart_id: 'CHART_RAILROAD_DEATHS',
        new_data_points: [
          { year: 1889, us_value: 3.0, global_value: 0, note: '1,972 killed, 20,028 injured — the ICC\'s first casualty census' },
          { year: 1890, us_value: 3.0, global_value: 0, note: 'No federal compensation law — voluntary company funds dominant' },
        ],
      },
      connected_patch_ids: ['P_EMPLOYER_TIE'],
    },
    CE_PATENT_MED_BOOM: {
      id: 'CE_PATENT_MED_BOOM',
      title: { en: 'BULLETIN: Patent Medicine Industry Reaches $75 Million/Year', he: 'עדכון: תעשיית תרופות הפטנט מגיעה ל-75 מיליון דולר לשנה' },
      year: 1905,
      narrative_context: {
        en: 'By the early 1900s the US patent medicine industry generates $75 million annually. Soothing Syrup for teething babies contains morphine. Cocaine Toothache Drops are sold at every pharmacy. Lydia Pinkham\'s Vegetable Compound — 18% alcohol — is marketed to women for "female complaints." None require ingredient disclosure. Newspapers depend on patent medicine advertising revenue, making investigative coverage financially impossible. This market failure is what will eventually produce the FDA.',
        he: 'עד תחילת שנות ה-1900, תעשיית תרופות הפטנט האמריקאית מייצרת 75 מיליון דולר בשנה. סירופ מרגיע לתינוקות מכיל מורפיין. טיפות קוקאין לכאב שיניים נמכרות בכל בית מרקחת. תרכובת הירק של לידיה פינקהאם — 18% אלכוהול — משווקת לנשים ל"תלונות נשיות". אף אחת מהן אינה דורשת גילוי רכיבים. עיתונים תלויים בהכנסות פרסום תרופות פטנט, מה שהופך סיקור חקירתי לבלתי אפשרי. כשל שוק זה הוא מה שיפיק בסופו של דבר את ה-FDA.',
      },
      widget_unlock: {
        widget_id: 'WIDGET_PATENT_MED_MARKET',
        type: 'BAR_CHART',
        title: { en: 'Patent Medicine Market Size', he: 'גודל שוק תרופות הפטנט' },
        description: { en: 'Annual revenue of the US patent medicine industry 1860–1906', he: 'הכנסות שנתיות של תעשיית תרופות הפטנט האמריקאית 1860–1906' },
      },
      graph_progression_update: {
        target_chart_id: 'CHART_LIFE_EXP',
        new_data_points: [
          { year: 1875, us_value: 39.1, global_value: 30.8, note: 'No federal drug regulation — life expectancy stagnant vs. global average' },
          { year: 1885, us_value: 39.5, global_value: 31.3, note: 'Wealthy country, thin health margin — unregulated market era' },
        ],
      },
      connected_patch_ids: ['P_PATENT_MED_VOID'],
    },
  },

  dilemmas: {
    D_E0_VAX: {
      id: 'D_E0_VAX',
      year: 1882,
      topic: { en: 'Mandatory Smallpox Vaccination', he: 'חיסון אבעבועות שחורות חובה' },
      characters_involved: [],
      revealed_relationships: [
        { from: 'ORG_LEGITIMATE_MED', to: 'ORG_PATENT_MED', type: 'opposed' },
        { from: 'ORG_PATENT_MED', to: 'PARTY_PRIVATE_INDUSTRY', type: 'affiliated' },
        { from: 'ORG_LEGITIMATE_MED', to: 'PARTY_MEDICAL_PROFESSION', type: 'affiliated' },
      ],
      party_positions: {
        labor_consumer: {
          advocated_option_id: 'O_MANDATE',
          rationale: {
            en: 'Factory workers lived in dense tenements where smallpox spread rapidly. Unions argued that mandatory vaccination was a collective protection — refusing it exposed fellow workers to lethal risk. The mandate also blocked employers from sending infected workers back to the floor.',
            he: 'פועלי מפעלים חיו בדירות צפופות בהן אבעבועות שחורות התפשטו במהירות. האיגודים טענו שחיסון חובה הוא הגנה קולקטיבית. המנדט גם חסם מעסיקים מלשלוח עובדים מודבקים בחזרה לרצפת הייצור.',
          },
        },
        medical_profession: {
          advocated_option_id: 'O_MANDATE',
          rationale: {
            en: "Physicians backed compulsory vaccination on scientific grounds — Jenner's method was proven effective. Crucially, a mandate also distinguished licensed physicians from irregular practitioners and patent medicine sellers whose competing remedies depended on the disease staying untreated, helping establish medical expertise as the legitimate authority.",
            he: "רופאים תמכו בחיסון חובה על בסיס מדעי — שיטת ג'נר הוכחה כיעילה. בנוסף, מנדט הבחין בין רופאים מורשים ובין מרפאים בלתי מוסמכים ומוכרי תרופות פטנט שתרופותיהם המתחרות היו תלויות בהישארות המחלה ללא טיפול, מה שעזר לביסוס הסמכות הרפואית.",
          },
        },
        private_industry: {
          advocated_option_id: 'O_VOLUNTARY',
          rationale: {
            en: "Patent medicine manufacturers and irregular practitioners opposed any mandate that strengthened the licensed profession's claim to sole authority over prevention — enforced vaccination sidelined their competing remedies. Factory owners invoked individual liberty to avoid liability for mandating injections on their workforce. Newspapers dependent on patent medicine advertising also suppressed pro-vaccine coverage.",
            he: "יצרני תרופות פטנט ומרפאים בלתי מוסמכים התנגדו לכל מנדט שחיזק את טענת המקצוע המורשה לסמכות בלעדית על מניעת המחלה — חיסון נאכף דחק הצידה את תרופותיהם המתחרות. בעלי מפעלים הפעילו חירות אישית כדי להימנע מאחריות על מנדט זריקות לעובדיהם.",
          },
        },
        public_health: {
          advocated_option_id: 'O_MANDATE',
          rationale: {
            en: 'Public health boards were the primary drivers of compulsory vaccination. Epidemic disease crosses property lines and state borders — no individual refusal could contain an outbreak. State-level mandates were the only enforceable tool available in the absence of federal authority.',
            he: 'לשכות בריאות הציבור היו המניעים העיקריים של חיסון חובה. מחלה מגפתית חוצה קווי רכוש וגבולות מדינה — שום סירוב אינדיבידואלי אינו יכול להכיל התפרצות.',
          },
        },
      },
      party_deductions: {
        labor_consumer: {
          question: {
            en: 'Why did labor unions favor mandatory vaccination over a voluntary approach in 1882?',
            he: 'מדוע העדיפו איגודי עבודה חיסון חובה על פני גישה וולונטרית ב-1882?',
          },
          options: [
            {
              thesis_id: 'lc_vax_a',
              text: {
                en: 'Factory epidemics cost workers their jobs and lives — with no compensation system existing, a preventable death was a catastrophe with no recourse.',
                he: 'מגפות מפעלים עלו לעובדים בעבודתם ובחייהם — ללא מערכת פיצויים, מוות שניתן היה למנוע היה אסון ללא תקנה.',
              },
              is_correct: true,
            },
            {
              thesis_id: 'lc_vax_b',
              text: {
                en: 'Labor unions wanted government control over all aspects of worker health, including decisions normally left to individuals.',
                he: 'איגודי עבודה רצו שליטה ממשלתית על כל היבטי בריאות העובד, כולל החלטות שהושארו בדרך כלל לאנשים פרטיים.',
              },
            },
            {
              thesis_id: 'lc_vax_c',
              text: {
                en: 'Union leaders had personal ties to the medical establishment and promoted mandatory vaccination as a gesture of solidarity.',
                he: 'מנהיגי איגודים היו בעלי קשרים אישיים עם ההסתדרות הרפואית וקידמו חיסון חובה כמחווה של סולידריות.',
              },
            },
          ],
          points_value: 20,
        },
        medical_profession: {
          question: {
            en: 'Beyond saving lives, what structural advantage did compulsory vaccination offer to the medical profession in 1882?',
            he: 'מעבר להצלת חיים, איזו יתרון מבנית הציעה חיסון חובה למקצוע הרפואה ב-1882?',
          },
          options: [
            {
              thesis_id: 'mp_vax_a',
              text: {
                en: 'It established scientific medicine\'s authority over patent medicine sellers — a mandate required a licensed physician to administer, not a drugstore clerk.',
                he: 'הוא ביסס את סמכות הרפואה המדעית מעל מוכרי תרופות פטנט — מנדט דרש רופא מורשה לתת את החיסון, לא פקיד בית מרקחת.',
              },
              is_correct: true,
            },
            {
              thesis_id: 'mp_vax_b',
              text: {
                en: 'Physicians negotiated high government per-vaccination fees, making mandatory vaccination a lucrative income stream.',
                he: 'רופאים ניהלו משא ומתן על עמלות ממשלתיות גבוהות לחיסון, מה שהפך חיסון חובה לזרם הכנסה משתלם.',
              },
            },
            {
              thesis_id: 'mp_vax_c',
              text: {
                en: 'Medical associations feared legal liability for smallpox outbreaks if they had not advocated for prevention.',
                he: 'אגודות רפואיות חששו מאחריות משפטית להתפרצויות אבעבועות שחורות אם לא דגלו במניעה.',
              },
            },
          ],
          points_value: 20,
        },
        private_industry: {
          question: {
            en: 'Which commercial actors had a material stake in weakening vaccination enforcement in the 1880s?',
            he: 'אילו גורמים מסחריים היה להם אינטרס ממשי בהחלשת אכיפת החיסון בשנות ה-80 של המאה ה-19?',
          },
          options: [
            {
              thesis_id: 'pi_vax_a',
              text: {
                en: "Irregular practitioners and patent-medicine sellers whose remedies competed with orthodox preventive medicine — every enforced mandate strengthened the licensed profession's claim to sole authority.",
                he: 'מרפאים בלתי מוסמכים ומוכרי תרופות פטנט שתרופותיהם התחרו ברפואה המונעת הממוסדת — כל אכיפת מנדט חיזקה את טענת המקצוע המורשה לסמכות בלעדית.',
              },
              is_correct: true,
            },
            {
              thesis_id: 'pi_vax_b',
              text: {
                en: 'Factory owners feared that mandatory vaccination would give the government precedent to inspect their facilities for other health hazards.',
                he: 'בעלי מפעלים חששו שחיסון חובה ייתן לממשלה תקדים לפקח על מתקניהם לגבי סכנות בריאות אחרות.',
              },
            },
            {
              thesis_id: 'pi_vax_c',
              text: {
                en: 'Industry opposed vaccination mandates because they wanted to develop and sell their own proprietary vaccines without competition from state programs.',
                he: 'התעשייה התנגדה למנדטי חיסון כי רצתה לפתח ולמכור חיסונים קנייניים משלה ללא תחרות מתוכניות ממלכתיות.',
              },
            },
          ],
          points_value: 20,
        },
        public_health: {
          question: {
            en: 'What legal principle did public health reformers invoke to justify state authority to override individual refusal of vaccination?',
            he: 'איזה עיקרון משפטי הפעילו מתקני בריאות הציבור להצדקת סמכות המדינה לעקוף את סירוב הפרט לחיסון?',
          },
          options: [
            {
              thesis_id: 'ph_vax_a',
              text: {
                en: 'Epidemic disease is inherently communal — an unvaccinated person is not only a private risk but a vector that transmits harm to others who have no recourse.',
                he: 'מחלה מגפתית היא מטבעה קהילתית — אדם לא מחוסן אינו רק סיכון פרטי אלא וקטור המעביר נזק לאחרים שאין להם תרופה.',
              },
              is_correct: true,
            },
            {
              thesis_id: 'ph_vax_b',
              text: {
                en: 'The government has an absolute duty of care for citizens\' physical welfare that supersedes any right to refuse medical treatment.',
                he: 'לממשלה יש חובת טיפול מוחלטת לרווחה הגופנית של האזרחים שעולה על כל זכות לסרב לטיפול רפואי.',
              },
            },
            {
              thesis_id: 'ph_vax_c',
              text: {
                en: 'Public health boards argued that children, as future citizens, had no right to refuse vaccination regardless of parental wishes.',
                he: 'לשכות בריאות הציבור טענו שלילדים, כאזרחי העתיד, אין זכות לסרב לחיסון ללא קשר לרצון ההורים.',
              },
            },
          ],
          points_value: 20,
        },
      },
      the_historical_dilemma: {
        en: "Year: 1882. Smallpox still kills thousands annually. Massachusetts has had a compulsory vaccination law on the books since 1809 — and a school-entry requirement since 1855 — but enforcement is contested in every outbreak. Anti-vaccination leagues (the Anti-Vaccination Society of America formed in 1879) campaign on personal liberty and fears of contaminated vaccine lymph, joined by irregular practitioners whose 'cures' compete with vaccination. Legislatures across the country must decide: hold the line on compulsion, or retreat to voluntary persuasion? What happened in real history?",
        he: 'שנה: 1882. אבעבועות שחורות עדיין הורגות אלפים מדי שנה. במסצ\'וסטס קיים חוק חיסון חובה מאז 1809 — ודרישת חיסון לרישום לבית ספר מאז 1855 — אך האכיפה שנויה במחלוקת בכל התפרצות. ליגות נגד חיסון (Anti-Vaccination Society of America שנוסדה ב-1879) נאבקות בשם החירות האישית והחשש מנוזל חיסון מזוהם, ומצטרפים אליהן מרפאים בלתי מוסמכים ש"תרופותיהם" מתחרות בחיסון. בתי המחוקקים ברחבי הארץ צריכים להחליט: לשמור על קו האכיפה, או לסגת לשכנוע וולונטרי? מה קרה בהיסטוריה האמיתית?',
      },
      options: {
        O_MANDATE: {
          title: { en: 'Pass the Mandatory Vaccination Law', he: 'העבר את חוק חיסון החובה' },
          represented_interest: { en: 'Public Health Authority', he: 'רשות בריאות הציבור' },
        },
        O_VOLUNTARY: {
          title: { en: 'Keep Vaccination Voluntary Only', he: 'השאר את החיסון וולונטרי בלבד' },
          represented_interest: { en: 'Individual Liberty Coalition', he: 'קואליציה לחירות הפרט' },
        },
        O_COMPROMISE: {
          title: { en: 'Mandate Only for School Enrollment', he: 'חובה רק לרישום לבית ספר' },
          represented_interest: { en: 'Progressive Moderates', he: 'מתונים פרוגרסיביים' },
        },
      },
      historical_truth_node: {
        historical_choice_id: 'O_MANDATE',
        narrative_reveal: {
          en: "The states held the line. Massachusetts kept and enforced its compulsory law — and when Cambridge fined pastor Henning Jacobson for refusing vaccination, the Supreme Court upheld the state in Jacobson v. Massachusetts (1905), establishing that states may override individual liberty for public health. The same police-power logic had already let states hand medicine its licensing monopoly (Dent v. West Virginia, 1889). Anti-vaccination movements were defeated — temporarily. The structural irony: the Jacobson precedent later supplied the legal architecture cited to justify forced sterilization in Buck v. Bell (1927).",
          he: "המדינות שמרו על עמדתן. מסצ'וסטס שימרה ואכפה את חוק החובה שלה — וכאשר קיימברידג' קנסה את הכומר הנינג ג'ייקובסון על סירובו להתחסן, בית המשפט העליון תמך במדינה בפרשת ג'ייקובסון נ' מסצ'וסטס (1905), וקבע שמדינות רשאיות לעקוף חירות אישית לטובת בריאות הציבור. אותו הגיון של סמכות המשטרה כבר איפשר למדינות להעניק לרפואה את מונופול הרישוי שלה (Dent v. West Virginia, 1889). תנועות נגד חיסון הובסו — בינתיים. האירוניה המבנית: התקדים של ג'ייקובסון סיפק מאוחר יותר את הארכיטקטורה המשפטית שצוטטה להצדקת עיקור כפוי בפרשת Buck v. Bell (1927).",
        },
        structural_debt_generated: {
          patch_id: 'P_VAX_MANDATE',
          patch_name: { en: 'State Police Power over Public Health (1809–1905)', he: 'סמכות המשטרה הממלכתית על בריאות הציבור (1809–1905)' },
          penalty_points: 10,
          metrics_modifiers: {
            social_cohesion_or_labor_protection: -8,
            royal_treasury_or_federal_power: +12,
            institutional_debt_index: +8,
          },
        },
        world_comparison: {
          framing: {
            en: 'At the same moment, other industrialized nations faced the same vaccination question — and chose differently:',
            he: 'באותו רגע, מדינות מתועשות אחרות עמדו בפני אותה שאלת חיסון — ובחרו אחרת:',
          },
          entries: [
            {
              country_name: { en: 'United Kingdom', he: 'הממלכה המאוחדת' },
              country_flag: '🇬🇧',
              years: '1867–1898',
              structural_choice: {
                en: 'Enacted compulsory vaccination in 1867, then added a "conscientious objector" exemption in 1898 after sustained resistance.',
                he: 'חוקק חיסון חובה ב-1867, ואז הוסיף פטור "מתנגד מצפוני" ב-1898 לאחר התנגדות מתמשכת.',
              },
              outcome_summary: {
                en: 'Near-elimination of smallpox by 1900, but the exemption clause became a structural precedent for later anti-vaccination movements.',
                he: 'ביעור כמעט מוחלט של אבעבועות שחורות עד 1900, אך סעיף הפטור הפך לתקדים מבני לתנועות נגד חיסון מאוחרות יותר.',
              },
              key_metric: {
                label: { en: 'Smallpox mortality rate (per 100,000)', he: 'שיעור תמותה מאבעבועות שחורות (ל-100,000)' },
                us_value: '26.4',
                their_value: '8.1',
              },
            },
            {
              country_name: { en: 'Germany', he: 'גרמניה' },
              country_flag: '🇩🇪',
              years: '1874',
              structural_choice: {
                en: 'Imperial Germany passed the Vaccination Act of 1874 — universal, mandatory, state-enforced, with no exemptions.',
                he: 'גרמניה הקיסרית חוקקה את חוק החיסון של 1874 — אוניברסלי, חובה, מאכף על ידי המדינה, ללא פטורים.',
              },
              outcome_summary: {
                en: 'Smallpox was effectively eliminated in Prussia by 1886. The centralized enforcement model became the template for German social insurance two years later.',
                he: 'אבעבועות שחורות בוערו בפועל בפרוסיה עד 1886. מודל האכיפה הריכוזי הפך לתבנית לביטוח הסוציאלי הגרמני שנתיים לאחר מכן.',
              },
              key_metric: {
                label: { en: 'Smallpox mortality rate (per 100,000)', he: 'שיעור תמותה מאבעבועות שחורות (ל-100,000)' },
                us_value: '26.4',
                their_value: '1.3',
              },
            },
          ],
        },
      },
    },

    D_E0_RAILROAD: {
      id: 'D_E0_RAILROAD',
      year: 1887,
      topic: { en: 'Railroad Worker Compensation', he: 'פיצוי לפועלי רכבות' },
      characters_involved: [],
      revealed_relationships: [
        { from: 'ORG_RAILROADS', to: 'PARTY_LABOR_CONSUMER', type: 'opposed' },
        { from: 'ORG_RAILROADS', to: 'PARTY_MEDICAL_PROFESSION', type: 'affiliated' },
        { from: 'ORG_RAILROADS', to: 'PARTY_PRIVATE_INDUSTRY', type: 'affiliated' },
      ],
      party_positions: {
        labor_consumer: {
          advocated_option_id: 'O_FEDERAL_COMP',
          rationale: {
            en: "The Brotherhood of Locomotive Engineers and the other railroad brotherhoods ran their own member-funded insurance and disability funds — and fought the fellow-servant rule in state courts and legislatures, demanding employer liability laws. Their position pointed toward compensation guaranteed by law rather than by the company: protection that followed the worker, not the employer's goodwill.",
            he: 'אחוות הנהגים ואחוות הרכבות האחרות ניהלו קרנות ביטוח ונכות משלהן במימון חברים — ונאבקו נגד "כלל העבד הנלווה" בבתי משפט ובתי מחוקקים ממלכתיים, ודרשו חוקי אחריות מעסיקים. עמדתם כיוונה לפיצוי המובטח בחוק ולא בחסדי החברה: הגנה שעוקבת אחרי העובד, לא אחרי רצונו הטוב של המעסיק.',
          },
        },
        medical_profession: {
          advocated_option_id: 'O_COMPANY_PLANS',
          rationale: {
            en: 'Company physicians were embedded in railroad corporate structures — Pennsylvania Railroad\'s hospital fund employed dozens of doctors on retainer. Company plans kept physician employment stable and insulated from political uncertainty. Federal compensation threatened to bring government oversight to medical decisions about workers\' fitness to return.',
            he: 'רופאי החברה היו משולבים במבני תאגידי הרכבות. תוכניות החברה שמרו על יציבות העסקת הרופאים. פיצוי פדרלי איים להביא פיקוח ממשלתי על החלטות רפואיות לגבי כשירות העובדים לחזור.',
          },
        },
        private_industry: {
          advocated_option_id: 'O_COMPANY_PLANS',
          rationale: {
            en: 'Railroad corporations including Pennsylvania Railroad and Union Pacific lobbied for voluntary company sickness funds — which they controlled. The employer-run model meant the company doctor decided who was injured enough to claim, and workers who quit or were fired lost all coverage.',
            he: 'תאגידי הרכבות כולל פנסילבניה ויוניון פסיפיק לובתו לטובת קרנות מחלה וולונטריות של חברות שהם שלטו בהן. מודל בבעלות המעסיק אומר שרופא החברה מחליט מי נפצע מספיק לתבוע.',
          },
        },
        public_health: {
          advocated_option_id: 'O_FEDERAL_COMP',
          rationale: {
            en: 'Public health reformers saw industrial injury as a structural health crisis requiring federal intervention. At nearly 2,000 deaths per year — more than many epidemic outbreaks — railroad accidents were a preventable public health emergency that the industry had no incentive to address voluntarily.',
            he: 'מתקני בריאות הציבור ראו בפציעה תעשייתית משבר בריאות מבני הדורש התערבות פדרלית. בכמעט 2,000 הרוגים בשנה — יותר מהתפרצויות מגפה רבות — תאונות הרכבת היו מצב חירום בריאותי שניתן היה למנוע.',
          },
        },
      },
      party_deductions: {
        labor_consumer: {
          question: {
            en: 'Why did railroad unions specifically demand federal (not state) mandatory compensation in 1887?',
            he: 'מדוע דרשו איגודי הרכבות ספציפית פיצוי פדרלי (ולא ממלכתי) חובה ב-1887?',
          },
          options: [
            {
              thesis_id: 'lc_rr_a',
              text: {
                en: 'Railroad corporations controlled most state legislatures through campaign donations and lobbying — only federal law operated above that influence.',
                he: 'תאגידי הרכבות שלטו ברוב בתי המחוקק הממלכתיים באמצעות תרומות ולובי — רק חוק פדרלי פועל מעל ההשפעה הזו.',
              },
              is_correct: true,
            },
            {
              thesis_id: 'lc_rr_b',
              text: {
                en: 'Union members preferred federal administration because it would allow them to elect the compensation board members directly.',
                he: 'חברי האיגוד העדיפו ניהול פדרלי כי זה יאפשר להם לבחור את חברי לשכת הפיצויים ישירות.',
              },
            },
            {
              thesis_id: 'lc_rr_c',
              text: {
                en: 'Federal compensation was more generous than state plans based on the experience of workers in the few states that had already passed legislation.',
                he: 'הפיצוי הפדרלי היה נדיב יותר מתוכניות ממלכתיות על סמך ניסיון העובדים במדינות הבודדות שכבר העבירו חקיקה.',
              },
            },
          ],
          points_value: 20,
        },
        medical_profession: {
          question: {
            en: 'Why did company physicians embedded in railroad sickness funds favor voluntary plans over federal mandatory compensation?',
            he: 'מדוע העדיפו רופאי החברה המשולבים בקרנות מחלה של רכבות תוכניות וולונטריות על פיצוי פדרלי חובה?',
          },
          options: [
            {
              thesis_id: 'mp_rr_a',
              text: {
                en: 'Federal compensation would bring government oversight to medical decisions about workers\' fitness — threatening the physician\'s authority to determine who qualified for benefits.',
                he: 'פיצוי פדרלי יביא פיקוח ממשלתי על החלטות רפואיות לגבי כשירות העובדים — איום על סמכות הרופא לקבוע מי זכאי לגמלאות.',
              },
              is_correct: true,
            },
            {
              thesis_id: 'mp_rr_b',
              text: {
                en: 'Federal plans paid lower per-visit fees than private company arrangements, reducing physician income.',
                he: 'תוכניות פדרליות שילמו עמלות נמוכות יותר לביקור מהסדרי חברות פרטיות, מה שהפחית את הכנסת הרופא.',
              },
            },
            {
              thesis_id: 'mp_rr_c',
              text: {
                en: 'Physicians with railroad company positions believed federal intervention would force them to join a national medical union against their professional interests.',
                he: 'רופאים בעמדות חברת הרכבות האמינו שהתערבות פדרלית תאלץ אותם להצטרף לאיגוד רפואי לאומי נגד האינטרסים המקצועיים שלהם.',
              },
            },
          ],
          points_value: 20,
        },
        private_industry: {
          question: {
            en: 'What structural advantage did employer-controlled sickness funds give railroad corporations over a federal compensation system?',
            he: 'איזה יתרון מבני נתנו קרנות המחלה בשליטת המעסיק לתאגידי הרכבות על פני מערכת פיצויים פדרלית?',
          },
          options: [
            {
              thesis_id: 'pi_rr_a',
              text: {
                en: 'The company doctor — paid by the railroad — decided who qualified for benefits. Workers fired or who quit lost all coverage. The corporation retained full control over the claims process.',
                he: 'רופא החברה — ששולם על ידי הרכבת — קבע מי זכאי לגמלאות. עובדים שפוטרו או התפטרו איבדו את כל הכיסוי. התאגיד שמר על שליטה מלאה בתהליך התביעות.',
              },
              is_correct: true,
            },
            {
              thesis_id: 'pi_rr_b',
              text: {
                en: 'Company plans were more profitable than federal alternatives because railroads invested the fund reserves in their own stock.',
                he: 'תוכניות החברה היו רווחיות יותר מחלופות פדרליות כי הרכבות השקיעו את רזרבות הקרן במניות שלהן.',
              },
            },
            {
              thesis_id: 'pi_rr_c',
              text: {
                en: 'Voluntary plans were exempt from federal antitrust scrutiny, allowing railroad corporations to coordinate their healthcare benefit levels without legal risk.',
                he: 'תוכניות וולונטריות היו פטורות מבדיקה פדרלית אנטיטראסט, ומאפשרות לתאגידי הרכבות לתאם את רמות הטבות הבריאות שלהם ללא סיכון משפטי.',
              },
            },
          ],
          points_value: 20,
        },
        public_health: {
          question: {
            en: 'Public health reformers framed railroad worker injuries as a public health crisis rather than a labor dispute. What made this framing strategically important?',
            he: 'מתקני בריאות הציבור מסגרו את פציעות פועלי הרכבות כמשבר בריאות הציבור ולא כסכסוך עבודה. מה עשה מסגור זה חשוב אסטרטגית?',
          },
          options: [
            {
              thesis_id: 'ph_rr_a',
              text: {
                en: 'A public health frame bypassed the legal doctrine that workers "assumed the risk" when taking dangerous employment — epidemic disease has no such assumption.',
                he: 'מסגור בריאות הציבור עקף את הדוקטרינה המשפטית שעובדים "הניחו את הסיכון" בקחתם עבודה מסוכנת — למחלה מגפתית אין הנחה כזו.',
              },
              is_correct: true,
            },
            {
              thesis_id: 'ph_rr_b',
              text: {
                en: 'Public health framing allowed reformers to access federal funds earmarked for epidemic control, bypassing the need for new congressional appropriations.',
                he: 'מסגור בריאות הציבור אפשר למתקנים לגשת לכספים פדרליים המיועדים לבקרת מגפות, תוך עקיפת הצורך בהקצאות חדשות של הקונגרס.',
              },
            },
            {
              thesis_id: 'ph_rr_c',
              text: {
                en: 'Framing injuries as a health issue gave physicians professional standing to testify before Congress, lending scientific credibility to the labor movement\'s demands.',
                he: 'מסגור פציעות כבעיית בריאות נתן לרופאים מעמד מקצועי להעיד בפני הקונגרס, ומקנה אמינות מדעית לדרישות תנועת העבודה.',
              },
            },
          ],
          points_value: 20,
        },
      },
      the_historical_dilemma: {
        en: "Year: 1887. Railroad accidents kill 2,000 workers and injure 20,000 more per year. The Interstate Commerce Act is debated in Congress. Labor unions demand federal employers'-liability reform — abolishing the fellow-servant rule that let railroads escape injury claims. The Railroad Syndicate counters that voluntary company plans are sufficient. No federal liability bill reached a vote — the real decision was made by default. The question is why the default won. What did Congress actually do?",
        he: "שנה: 1887. תאונות רכבת הורגות 2,000 עובדים ומחייבות 20,000 נוספים מדי שנה. חוק המסחר הבין-מדינתי נדון בקונגרס. איגודי עובדים דורשים רפורמת אחריות מעסיקים פדרלית — ביטול 'כלל העבד הנלווה' שאפשר לרכבות להתחמק מתביעות פציעה. איגוד הרכבות טוען שתוכניות חברה וולונטריות מספיקות. אף הצעת חוק לאחריות פדרלית לא הגיעה להצבעה — ההחלטה האמיתית התקבלה כברירת מחדל. השאלה היא מדוע ברירת המחדל ניצחה. מה הקונגרס עשה בפועל?",
      },
      options: {
        O_FEDERAL_COMP: {
          title: { en: "Federal Employers'-Liability Reform", he: 'רפורמת אחריות מעסיקים פדרלית' },
          represented_interest: { en: 'Labor Unions & Progressive Reformers', he: 'איגודי עובדים ומתקנים פרוגרסיביים' },
        },
        O_STATE_RIGHTS: {
          title: { en: 'Leave Compensation to Individual States', he: 'השאר פיצוי למדינות בודדות' },
          represented_interest: { en: 'Railroad Corporations', he: 'תאגידי הרכבות' },
        },
        O_COMPANY_PLANS: {
          title: { en: 'Encourage Voluntary Company Sickness Funds', he: 'עודד קרנות מחלה וולונטריות של חברות' },
          represented_interest: { en: 'Industry Self-Regulation Bloc', he: 'גוש הרגולציה העצמית של התעשייה' },
        },
      },
      historical_truth_node: {
        historical_choice_id: 'O_COMPANY_PLANS',
        narrative_reveal: {
          en: "The Interstate Commerce Act of 1887 regulated railroad rates but left worker compensation entirely to voluntary company plans. Railroads like Pennsylvania Railroad expanded company-run \"sickness funds\" deducted from wages. This created the foundational template for employer-sponsored health insurance — a pattern of tying healthcare to employment that would define the American system for the next 130 years. Workers who quit or were fired lost all coverage instantly.",
          he: 'חוק המסחר הבין-מדינתי משנת 1887 הסדיר את תעריפי הרכבות אך השאיר את פיצוי העובדים לתוכניות חברה וולונטריות. רכבות כמו פנסילבניה הרחיבו "קרנות מחלה" של חברה שנוכו ממשכורות. זה יצר את התבנית הבסיסית לביטוח בריאות מסובסד על ידי המעסיק — תבנית של קשירת בריאות לתעסוקה שתגדיר את המערכת האמריקאית במשך 130 השנים הבאות. עובדים שפוטרו או התפטרו איבדו את כל הכיסוי באופן מידי.',
        },
        structural_debt_generated: {
          patch_id: 'P_EMPLOYER_TIE',
          patch_name: { en: 'Employment-Tied Healthcare Template (1887)', he: 'תבנית בריאות קשורה לתעסוקה (1887)' },
          penalty_points: 15,
          metrics_modifiers: {
            market_capitalization_private: +15,
            social_cohesion_or_labor_protection: -12,
            institutional_debt_index: +10,
          },
        },
        world_comparison: {
          framing: {
            en: 'At the same moment, peer industrial nations were building very different frameworks for worker health protection:',
            he: 'באותו רגע, מדינות תעשייתיות שוות-מעמד בנו מסגרות שונות מאוד להגנת בריאות העובד:',
          },
          entries: [
            {
              country_name: { en: 'Germany', he: 'גרמניה' },
              country_flag: '🇩🇪',
              years: '1883–1889',
              structural_choice: {
                en: 'Bismarck enacted statutory sickness insurance (1883), accident insurance (1884), and old-age pensions (1889) — a tripartite state-mandated system financed by employers, workers, and government.',
                he: 'ביסמרק חוקק ביטוח מחלה חובה (1883), ביטוח תאונות (1884) וקצבאות גיל (1889) — מערכת תלת-צדדית בחובת המדינה שמומנה על ידי מעסיקים, עובדים וממשלה.',
              },
              outcome_summary: {
                en: 'By 1890, 4.7 million German workers had statutory health coverage; the system created no employment tie — coverage followed the worker, not the job.',
                he: 'עד 1890, ל-4.7 מיליון עובדים גרמנים היה כיסוי בריאות חובה; המערכת לא יצרה קשר לתעסוקה — הכיסוי עקב אחרי העובד, לא אחרי העבודה.',
              },
              key_metric: {
                label: { en: 'Workers with statutory health coverage (%)', he: 'עובדים עם כיסוי בריאות חובה (%)' },
                us_value: '<5%',
                their_value: '~30%',
              },
            },
            {
              country_name: { en: 'United Kingdom', he: 'הממלכה המאוחדת' },
              country_flag: '🇬🇧',
              years: '1897',
              structural_choice: {
                en: "The Workmen's Compensation Act of 1897 made employers legally liable for workplace injuries — independent of fault — in the enumerated dangerous trades.",
                he: 'חוק פיצוי עובדים משנת 1897 הפך מעסיקים לאחראים משפטית לפציעות בעבודה — ללא קשר לאשמה — בענפים המסוכנים המנויים בחוק.',
              },
              outcome_summary: {
                en: 'Workplace injury claims became enforceable without litigation in the covered trades; the employer-liability model kept coverage portable rather than tying it to a single company.',
                he: 'תביעות פציעה בעבודה הפכו לאכיפות ללא ליטיגציה בענפים המכוסים; מודל אחריות המעסיק שמר על ניידות הכיסוי במקום לקשור אותו לחברה בודדת.',
              },
              key_metric: {
                label: { en: 'Workers in the enumerated dangerous trades with statutory injury coverage (%), 1897', he: 'עובדים בענפים המסוכנים המנויים בחוק עם כיסוי פציעה חובה (%), 1897' },
                us_value: '~2%',
                their_value: '~40%',
              },
            },
          ],
        },
      },
    },

    D_E0_PATENT_MED: {
      id: 'D_E0_PATENT_MED',
      year: 1906,
      topic: { en: 'How Far Should Federal Drug Regulation Go?', he: 'עד כמה צריכה להגיע הרגולציה הפדרלית על תרופות?' },
      characters_involved: [],
      revealed_relationships: [
        { from: 'ORG_LEGITIMATE_MED', to: 'ORG_PATENT_MED', type: 'opposed' },
      ],
      the_historical_dilemma: {
        en: "Year: 1906. The jungle of American drug commerce has been exposed. Muckraker Samuel Hopkins Adams documents 264 patent medicine frauds in Collier's Weekly. Upton Sinclair's 'The Jungle' has turned public opinion. Congress is finally ready to act. Two camps form: one wants ingredient disclosure labels only (truthful labeling — you can sell poison if you say so). The other, led by Harvey Wiley's Bureau of Chemistry, demands a federal ban on adulterated and misbranded drugs with real teeth — seizure of offending goods and prosecution of sellers, not just a label requirement. The difference is enormous. What did Congress actually do?",
        he: 'שנה: 1906. הג\'ונגל של מסחר התרופות האמריקאי נחשף. העיתונאי סמואל הופקינס אדמס תיעד 264 הונאות תרופות פטנט ב-Collier\'s Weekly. ה"ג\'ונגל" של אפטון סינקלייר הפך את דעת הקהל. הקונגרס מוכן סוף סוף לפעול. שני מחנות מתגבשים: האחד רוצה רק תוויות גילוי רכיבים (תיוג אמיתי — אפשר למכור רעל אם אתה אומר זאת). השני, בהובלת לשכת הכימיה של הרווי ווילי, דורש איסור פדרלי על סמים מזויפים ומתויגים-לא-נכון עם שיניים אמיתיות — תפיסת סחורה פוגעת והעמדה לדין של מוכרים, לא רק דרישת תיוג. ההבדל עצום. מה הקונגרס עשה בפועל?',
      },
      options: {
        O_DISCLOSURE_ONLY: {
          title: { en: 'Disclosure Labels — Honest Ingredients Required, Safety Not Tested', he: 'תוויות גילוי — רכיבים אמיתיים נדרשים, בטיחות לא נבדקת' },
          represented_interest: { en: "Drug industry, 'Pure Food' compromise coalition", he: "תעשיית התרופות, קואליציית הפשרה של 'מזון טהור'" },
        },
        O_STRONG_ADULTERATION: {
          title: { en: 'Federal Adulteration Ban with Seizure Power', he: 'איסור זיוף פדרלי עם סמכות תפיסה' },
          represented_interest: { en: 'Harvey Wiley (Bureau of Chemistry) — ban and seize adulterated/misbranded goods', he: 'הרווי ווילי (לשכת הכימיה) — לאסור ולתפוס סחורות מזויפות/מתויגות-לא-נכון' },
        },
      },
      party_positions: {
        labor_consumer: {
          advocated_option_id: 'O_STRONG_ADULTERATION',
          rationale: {
            en: "Working-class families — the primary buyers of patent medicines — were the main victims of adulterated and dangerous products. They had no time or means to evaluate ingredient lists. What they needed was a government with real power to pull dangerous products off the shelf and prosecute the sellers, not merely a rule that the poison be truthfully named. Disclosure labels meant nothing to an illiterate immigrant who just wanted the syrup she gave her baby to actually be gone from the shelves if it was dangerous.",
            he: "משפחות מהמעמד הפועל — הקונים העיקריים של תרופות פטנט — היו הקורבנות העיקריים של מוצרים מזויפים ומסוכנים. לא היה להם זמן או אמצעים להעריך רשימות רכיבים. מה שהם היו צריכים היה ממשלה עם סמכות אמיתית להסיר מוצרים מסוכנים מהמדף ולהעמיד מוכרים לדין, ולא רק כלל שהרעל יתויג בכנות. תוויות גילוי לא אמרו דבר לאזרח מהגר אנאלפביתי שרצה שהסירופ שנתן לתינוקה פשוט ייעלם מהמדפים אם היה מסוכן.",
          },
        },
        medical_profession: {
          advocated_option_id: 'O_STRONG_ADULTERATION',
          rationale: {
            en: "Harvey Wiley, the Bureau of Chemistry's chief and the main author of the Pure Food and Drug Act, fought for a ban on adulterated and misbranded drugs backed by real seizure and prosecution power. Physicians supported him — their professional authority depended on a sharp line between medicine and poison, enforced by a federal agency willing to act, not just require a label. Disclosure alone meant quacks could keep selling as long as they listed their cocaine content honestly.",
            he: "הרווי ווילי, ראש לשכת הכימיה ומחבר העיקרי של חוק המזון והתרופות הטהורים, נלחם על איסור סמים מזויפים ומתויגים-לא-נכון מגובה בסמכות תפיסה והעמדה לדין אמיתית. רופאים תמכו בו — הסמכות המקצועית שלהם הייתה תלויה בקו חד בין רפואה לרעל, נאכף על ידי סוכנות פדרלית מוכנה לפעול, לא רק לדרוש תווית. גילוי לבד אומר שרמאים יכלו להמשיך למכור כל עוד הם מפרטים בכנות את תוכן הקוקאין שלהם.",
          },
        },
        private_industry: {
          advocated_option_id: 'O_DISCLOSURE_ONLY',
          rationale: {
            en: "Patent medicine manufacturers accepted disclosure labels as a survival compromise — they could continue selling alcohol-and-opium tonics as long as the label was honest. Wiley's proposed adulteration ban, backed by seizure and prosecution power, would have let the Bureau of Chemistry pull their products from shelves and take them to court — a much greater threat than a labeling rule they could comply with cheaply. The industry preferred the minimal intervention: tell the truth on the label, but let the market decide if people want to buy it, with no agency empowered to stop the sale outright.",
            he: "יצרני תרופות פטנט קיבלו תוויות גילוי כפשרת הישרדות — הם יכלו להמשיך למכור טוניקים אלכוהוליים ואופיומיים כל עוד התווית כנה. איסור הזיוף שהציע ווילי, מגובה בסמכות תפיסה והעמדה לדין, היה מאפשר ללשכת הכימיה להסיר את מוצריהם מהמדפים ולהעמידם לדין — איום גדול בהרבה מכלל תיוג שיכלו לציית לו בזול. התעשייה העדיפה את ההתערבות המינימלית: אמור אמת על התווית, אבל תן לשוק להחליט אם אנשים רוצים לקנות, ללא סוכנות המוסמכת לעצור את המכירה לחלוטין.",
          },
        },
        public_health: {
          advocated_option_id: 'O_STRONG_ADULTERATION',
          rationale: {
            en: "Public health reformers understood the asymmetry: a sick person cannot evaluate whether a cure is safe. The information problem cannot be solved by labeling alone — you need an agency with the power to seize adulterated goods and prosecute sellers, not just require a truthful list of ingredients. Harvey Wiley's poison squad experiments (1902–1907, where volunteers ate questionable preservatives) were proof-of-concept that government testing of food and drug safety was possible and necessary — which is exactly why reformers wanted the agency to have enforcement teeth, not just a labeling mandate.",
            he: "מתקני בריאות הציבור הבינו את האסימטריה: אדם חולה לא יכול להעריך אם תרופה בטוחה. לא ניתן לפתור את בעיית המידע רק על ידי תיוג — צריך סוכנות עם סמכות לתפוס סחורה מזויפת ולהעמיד מוכרים לדין, לא רק לדרוש רשימת רכיבים כנה. ניסויי 'כנופיית הרעל' של הרווי ווילי (1902–1907, שבהם התנדבו אנשים לאכול חומרים משמרים מפוקפקים) היו הוכחת-מושג שבדיקות ממשלתיות של בטיחות מזון ותרופות אפשריות ונחוצות — ובדיוק לכן המתקנים רצו שלסוכנות יהיו שיניים לאכיפה, לא רק מנדט תיוג.",
          },
        },
      },
      party_deductions: {
        labor_consumer: {
          question: {
            en: "Why was ingredient disclosure labeling an inadequate protection for working-class consumers in 1906 — even if all labels were completely honest?",
            he: "מדוע תיוג גילוי רכיבים היה הגנה לא מספקת לצרכנים מהמעמד הפועל ב-1906 — אפילו אם כל התוויות היו כנות לחלוטין?",
          },
          options: [
            {
              thesis_id: 'lc_pm06_a',
              text: {
                en: "The primary buyers of patent medicines — immigrant and poor working families — were often functionally illiterate in English; even honest labels in a language they couldn't read offered no protection.",
                he: "הקונים העיקריים של תרופות פטנט — משפחות מהגרות ועניות — היו לעתים קרובות אנאלפביתיים בפועל באנגלית; אפילו תוויות כנות בשפה שלא יכלו לקרוא לא הציעו הגנה.",
              },
              is_correct: true,
            },
            {
              thesis_id: 'lc_pm06_b',
              text: {
                en: "Disclosure labels would have driven patent medicine prices up, since manufacturers would pass the labeling compliance costs onto consumers who couldn't afford the increases.",
                he: "תוויות גילוי היו מעלות את מחירי תרופות הפטנט, מכיוון שהיצרנים היו מגלגלים את עלויות הציות לתיוג על צרכנים שלא יכלו להרשות לעצמם את העליות.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'lc_pm06_c',
              text: {
                en: "Labor unions opposed disclosure labels because they wanted manufacturers to be required to purchase liability insurance before selling, which would have been more financially protective for injured workers.",
                he: "איגודי עבודה התנגדו לתוויות גילוי מכיוון שרצו שיצרנים יידרשו לרכוש ביטוח אחריות לפני המכירה, שהיה מגן כלכלית יותר לעובדים שנפגעו.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        medical_profession: {
          question: {
            en: "Harvey Wiley's 'poison squad' experiments (1902–1907) were controversial — volunteers ate questionable preservatives under controlled conditions. What was the strategic purpose of these experiments beyond the data they produced?",
            he: "ניסויי 'כנופיית הרעל' של הרווי ווילי (1902–1907) היו שנויים במחלוקת — מתנדבים אכלו חומרים משמרים מפוקפקים בתנאים מבוקרים. מה היה המטרה האסטרטגית של הניסויים הללו מעבר לנתונים שייצרו?",
          },
          options: [
            {
              thesis_id: 'mp_pm06_a',
              text: {
                en: "The experiments demonstrated that government institutions had the technical capacity to test food and drug safety — establishing the proof-of-concept that a regulatory agency could do what the market wasn't doing.",
                he: "הניסויים הוכיחו שלמוסדות ממשלתיים יש את הכושר הטכני לבדוק בטיחות מזון ותרופות — ביסוס הוכחת-מושג שסוכנות רגולטורית יכולה לעשות את מה שהשוק לא עשה.",
              },
              is_correct: true,
            },
            {
              thesis_id: 'mp_pm06_b',
              text: {
                en: "Wiley designed the experiments to produce publicizable scandals — photographs of sick volunteers that newspapers would publish, building the public pressure needed to pass reform legislation.",
                he: "ווילי תכנן את הניסויים כדי לייצר שערוריות שניתן לפרסם — תצלומים של מתנדבים חולים שעיתונים יפרסמו, בונה את הלחץ הציבורי הדרוש לאישור חקיקת רפורמה.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'mp_pm06_c',
              text: {
                en: "Physicians supported the poison squad as a way to establish federal research funding for medicine — creating a government-funded laboratory structure that would later benefit academic medicine.",
                he: "רופאים תמכו בכנופיית הרעל כדרך לביסוס מימון מחקר פדרלי לרפואה — יצירת מבנה מעבדה ממומן ממשלתית שיועיל מאוחר יותר לרפואה אקדמית.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        private_industry: {
          question: {
            en: "Patent medicine manufacturers accepted disclosure labels as a 'survival compromise' in 1906. What specific feature of disclosure-only regulation allowed their most profitable products to survive?",
            he: "יצרני תרופות פטנט קיבלו תוויות גילוי כ'פשרת הישרדות' ב-1906. אילו תכונה ספציפית של רגולציה-גילוי-בלבד אפשרה למוצריהם הרווחיים ביותר לשרוד?",
          },
          options: [
            {
              thesis_id: 'pi_pm06_a',
              text: {
                en: "Disclosure required only honest labeling of ingredients — it did not require proof that those ingredients were safe or effective. Cocaine Toothache Drops could remain legal as long as the label said 'cocaine.'",
                he: "גילוי דרש רק תיוג כנה של רכיבים — לא נדרשה הוכחה שהרכיבים הללו בטוחים או יעילים. טיפות קוקאין לכאב שיניים יכלו להישאר חוקיות כל עוד התווית אמרה 'קוקאין.'",
              },
              is_correct: true,
            },
            {
              thesis_id: 'pi_pm06_b',
              text: {
                en: "Manufacturers successfully lobbied for an exemption from disclosure requirements for products sold directly by physicians, preserving their most medically-endorsed revenue stream.",
                he: "יצרנים לחצו בהצלחה לפטור מדרישות גילוי למוצרים שנמכרו ישירות על ידי רופאים, שמרו על זרם ההכנסות המאושר רפואית ביותר שלהם.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'pi_pm06_c',
              text: {
                en: "The disclosure-only approach was structured to expire after five years, giving the industry time to lobby for permanent exemptions before the law could be extended.",
                he: "גישת הגילוי-בלבד הייתה מובנית להתפוגג לאחר חמש שנים, נותנת לתעשייה זמן ללחוץ על פטורים קבועים לפני שהחוק יוכל להארך.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
        public_health: {
          question: {
            en: "The 1906 Pure Food and Drug Act empowered the Bureau of Chemistry to police label truthfulness but not to remove a dangerous drug from the market outright. Given only that structure — a truth-in-labeling law with no power to ban a proven-dangerous product — what specific gap did this leave in federal drug regulation?",
            he: "חוק המזון והתרופות הטהורים של 1906 העניק ללשכת הכימיה סמכות לאכוף אמיתות תוויות אבל לא להסיר תרופה מסוכנת מהשוק לחלוטין. בהינתן רק מבנה זה — חוק אמיתות-בתיוג ללא סמכות לאסור מוצר מוכח-מסוכן — איזה פער ספציפי זה השאיר ברגולציית התרופות הפדרלית?",
          },
          options: [
            {
              thesis_id: 'ph_pm06_a',
              text: {
                en: "As long as a manufacturer told the truth about what a drug contained, the Bureau of Chemistry had no authority to keep it off the market — even a compound already known to be dangerous in normal use could be sold legally, provided the label was accurate. The law reached truth-telling, not harm.",
                he: "כל עוד יצרן אמר את האמת על תוכן התרופה, ללשכת הכימיה לא הייתה סמכות להשאירה מחוץ לשוק — אפילו תרכובת שכבר ידועה כמסוכנת בשימוש רגיל יכלה להימכר באופן חוקי, בתנאי שהתווית הייתה מדויקת. החוק הגיע לאמיתות, לא לנזק.",
              },
              is_correct: true,
            },
            {
              thesis_id: 'ph_pm06_b',
              text: {
                en: "The Bureau of Chemistry could ban a dangerous drug outright, but only after a full trial in federal court — a process so slow that manufacturers could sell an entire production run before any ban took effect, making the enforcement power real but too delayed to matter.",
                he: "ללשכת הכימיה הייתה סמכות לאסור תרופה מסוכנת לחלוטין, אך רק לאחר משפט מלא בבית משפט פדרלי — תהליך איטי כל כך שיצרנים יכלו למכור מהדורת ייצור שלמה לפני שאיסור כלשהו נכנס לתוקף, מה שהפך את סמכות האכיפה לאמיתית אך איטית מדי כדי לשנות משהו.",
              },
              is_correct: false,
            },
            {
              thesis_id: 'ph_pm06_c',
              text: {
                en: "The Act's labeling requirements applied only to drugs marketed to adults — products marketed for infants and children were exempt from the disclosure rule entirely, since Congress assumed parents would consult a physician before use.",
                he: "דרישות התיוג של החוק חלו רק על תרופות המשווקות למבוגרים — מוצרים המשווקים לתינוקות וילדים היו פטורים לחלוטין מכלל הגילוי, מכיוון שהקונגרס הניח שהורים יתייעצו עם רופא לפני השימוש.",
              },
              is_correct: false,
            },
          ],
          points_value: 20,
        },
      },
      historical_truth_node: {
        historical_choice_id: 'O_DISCLOSURE_ONLY',
        narrative_reveal: {
          en: "Congress passed the Pure Food and Drug Act of 1906 — a disclosure law, not a safety law. The Bureau of Chemistry (Harvey Wiley's agency, precursor to the FDA) could prosecute for mislabeling, but it could not remove a product from the market simply because it was dangerous. A drug company could sell a lethal compound as long as the label accurately listed its ingredients. This structural limitation persisted for 31 years — until the 1937 Massengill Sulfanilamide disaster killed 107 people and Congress passed the Food, Drug, and Cosmetic Act of 1938, which finally required pre-market safety proof. The FDA we know today — an agency with power to require safety testing before sale — was born from this 1906 failure, not from 1906 itself.",
          he: "הקונגרס העביר את חוק המזון והתרופות הטהורים של 1906 — חוק גילוי, לא חוק בטיחות. לשכת הכימיה (הסוכנות של הרווי ווילי, קודמת ה-FDA) יכלה לתבוע בגין תיוג שגוי, אבל לא יכלה להסיר מוצר מהשוק רק מכיוון שהיה מסוכן. חברת תרופות יכלה למכור תרכובת קטלנית כל עוד התווית פירטה בדיוק את רכיביה. המגבלה המבנית הזו נמשכה 31 שנה — עד שאסון הסולפאנילמיד של מסנגיל ב-1937 הרג 107 אנשים והקונגרס העביר את חוק המזון, התרופות והקוסמטיקה של 1938, שסוף סוף דרש הוכחת בטיחות לפני השוק. ה-FDA שאנחנו מכירים היום — סוכנות עם כוח לדרוש בדיקות בטיחות לפני מכירה — נולד מכישלון 1906 זה, לא מ-1906 עצמו.",
        },
        structural_debt_generated: {
          patch_id: 'P_PATENT_MED_VOID',
          patch_name: { en: 'Drug Disclosure Without Safety Approval (1906)', he: 'גילוי תרופות ללא אישור בטיחות (1906)' },
          penalty_points: 12,
          metrics_modifiers: {
            royal_treasury_or_federal_power: +8,
            market_capitalization_private: +10,
            institutional_debt_index: +10,
          },
        },
        world_comparison: {
          framing: {
            en: 'At the same moment, other nations were taking different structural approaches to drug safety:',
            he: 'באותו רגע, מדינות אחרות נקטו גישות מבניות שונות לבטיחות תרופות:',
          },
          entries: [
            {
              country_name: { en: 'United Kingdom', he: 'הממלכה המאוחדת' },
              country_flag: '🇬🇧',
              years: '1868–1906',
              structural_choice: {
                en: "The Pharmacy Act of 1868 restricted the sale of listed poisons — including opium — to registered pharmacists, decades before the US regulated anything an American could buy from a catalog.",
                he: "חוק בתי המרקחת הבריטי של 1868 הגביל את מכירת הרעלים הרשומים — כולל אופיום — לרוקחים רשומים בלבד, עשרות שנים לפני שארה\"ב הסדירה משהו שאמריקאי יכל לקנות מקטלוג.",
              },
              outcome_summary: {
                en: "Britain restricted who could sell dangerous substances 38 years before the US required even honest labeling — a point-of-sale control the US would not attempt until 1906.",
                he: "בריטניה הגבילה מי רשאי למכור חומרים מסוכנים 38 שנה לפני שארה\"ב דרשה אפילו תיוג כנה — בקרת נקודת מכירה שארה\"ב לא ניסתה עד 1906.",
              },
              key_metric: {
                label: { en: 'Years until point-of-sale drug control', he: 'שנים עד לבקרת מכירת תרופות' },
                us_value: '38 years after 1868 (1906)',
                their_value: '0 (built-in from 1868)',
              },
            },
          ],
        },
      },
    },
  },
}
