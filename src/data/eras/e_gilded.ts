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
        data_source: {
          citation: {
            en: 'US (1900+): CDC/NCHS National Vital Statistics System; pre-1900 US & global: Human Mortality Database / Our World in Data.',
            he: 'ארה"ב (1900+): מערכת הסטטיסטיקה הלאומית של CDC/NCHS; לפני 1900 ארה"ב ועולמי: Human Mortality Database / Our World in Data.',
          },
          url: 'https://www.cdc.gov/nchs/nvss/life-expectancy.htm',
        },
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
        data_source: {
          citation: {
            en: 'US: CDC/NCHS Vital Statistics of the US 1890–1938 & MMWR (PMC6487507); global: Our World in Data estimates.',
            he: 'ארה"ב: CDC/NCHS סטטיסטיקה חיונית של ארה"ב 1890–1938 ו-MMWR; עולמי: אומדני Our World in Data.',
          },
          url: 'https://www.cdc.gov/nchs/products/vsus/vsus_1890_1938.htm',
        },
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
        data_source: {
          citation: {
            en: 'ICC railroad accident statistics (from 1889) & M. Aldrich, "History of Workplace Safety in the US, 1880–1970" (EH.net); National Safety Council. Rates are approximate per-1,000-employee fatalities.',
            he: 'סטטיסטיקת תאונות רכבת של ה-ICC (מ-1889) ומ. אולדריץ’, "תולדות בטיחות העבודה בארה"ב, 1880–1970" (EH.net); המועצה הלאומית לבטיחות. השיעורים מקורבים, לכל 1,000 מועסקים.',
          },
          url: 'https://eh.net/encyclopedia/history-of-workplace-safety-in-the-united-states-1880-1970-2/',
        },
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
              title: { en: 'Smallpox Vaccination Act (1881)', he: 'חוק חיסון אבעבועות שחורות (1881)' },
              impact_description: {
                en: 'New York mandates vaccination for public school enrollment — the first such law in a major state.',
                he: 'ניו יורק מחייבת חיסון לרישום לבית ספר ציבורי — החוק הראשון מסוגו במדינה גדולה.',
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
              title: { en: 'Compulsory Vaccination Law (1882)', he: 'חוק חיסון חובה (1882)' },
              impact_description: {
                en: "Massachusetts passes America's first statewide compulsory vaccination law, upheld by the Supreme Court in Jacobson v. Massachusetts (1905).",
                he: "מסצ'וסטס מעבירה את חוק חיסון החובה הראשון ברחבי המדינה באמריקה, אושר על ידי בית המשפט העליון בפרשת ג'ייקובסון נ' מסצ'וסטס (1905).",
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
        en: 'In 1887 alone, US railroads killed 2,070 workers and injured 20,028 more — one in every 357 employees killed, one in 35 injured. There is no federal compensation system. Injured workers sue under common law where three doctrines make recovery nearly impossible: "assumption of risk" (you knew the job was dangerous), "contributory negligence" (any fault by the worker bars all recovery), and the "fellow servant rule" (employers aren\'t liable if a coworker caused the injury). The company doctor, paid by the railroad, decides who is fit to return to work.',
        he: 'ב-1887 בלבד, רכבות ארה"ב הרגו 2,070 עובדים ופצעו עוד 20,028 — אחד מכל 357 עובדים נהרג, אחד מכל 35 נפצע. אין מערכת פיצויים פדרלית. עובדים פצועים תובעים לפי המשפט המקובל שם שלושה דוקטרינות הופכות פיצוי כמעט בלתי אפשרי: "הנחת סיכון", "רשלנות תורמת", ו"כלל העבד הנלווה". הרופא החברה, ששולם על ידי הרכבת, מחליט מי מתאים לחזור לעבודה.',
      },
      widget_unlock: {
        widget_id: 'WIDGET_RAILROAD_DEATHS',
        type: 'BAR_CHART',
        title: { en: 'Railroad Worker Deaths Per Year', he: 'מקרי מוות של עובדי רכבות לשנה' },
        description: { en: 'Annual fatalities in US railroad industry 1880–1910', he: 'תמותה שנתית בתעשיית הרכבות האמריקאית 1880–1910' },
      },
      graph_progression_update: {
        target_chart_id: 'CHART_LIFE_EXP',
        new_data_points: [
          { year: 1880, us_value: 39.4, global_value: 0, note: 'No worker compensation system' },
          { year: 1887, us_value: 39.8, global_value: 0, note: '2,070 railroad deaths — no recourse' },
        ],
      },
      connected_patch_ids: ['P_EMPLOYER_TIE'],
    },
    CE_PATENT_MED_BOOM: {
      id: 'CE_PATENT_MED_BOOM',
      title: { en: 'BULLETIN: Patent Medicine Industry Reaches $75 Million/Year', he: 'עדכון: תעשיית תרופות הפטנט מגיעה ל-75 מיליון דולר לשנה' },
      year: 1880,
      narrative_context: {
        en: 'By 1880 the US patent medicine industry generates $75 million annually. Soothing Syrup for teething babies contains morphine. Cocaine Toothache Drops are sold at every pharmacy. Lydia Pinkham\'s Vegetable Compound — 18% alcohol — is marketed to women for "female complaints." None require ingredient disclosure. Newspapers depend on patent medicine advertising revenue, making investigative coverage financially impossible. This market failure is what will eventually produce the FDA.',
        he: 'עד 1880, תעשיית תרופות הפטנט האמריקאית מייצרת 75 מיליון דולר בשנה. סירופ מרגיע לתינוקות מכיל מורפיין. טיפות קוקאין לכאב שיניים נמכרות בכל בית מרקחת. תרכובת הירק של לידיה פינקהאם — 18% אלכוהול — משווקת לנשים ל"תלונות נשיות". אף אחת מהן אינה דורשת גילוי רכיבים. עיתונים תלויים בהכנסות פרסום תרופות פטנט, מה שהופך סיקור חקירתי לבלתי אפשרי. כשל שוק זה הוא מה שיפיק בסופו של דבר את ה-FDA.',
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
          { year: 1875, us_value: 39.1, global_value: 0, note: 'Patent medicine market at $50M/yr' },
          { year: 1885, us_value: 39.5, global_value: 0, note: 'Market reaches $75M; no regulation' },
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
      characters_involved: ['C_PATENT_DOC', 'C_LABOR_LEADER'],
      revealed_relationships: [
        { from: 'C_PATENT_DOC', to: 'ORG_PATENT_MED', type: 'affiliated' },
        { from: 'C_LABOR_LEADER', to: 'ORG_PATENT_MED', type: 'opposed' },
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
            en: 'Physicians backed compulsory vaccination on scientific grounds — Jenner\'s method was proven effective. Crucially, a mandate also distinguished licensed physicians from patent medicine sellers who profited from bogus "smallpox cures," helping establish medical expertise as the legitimate authority.',
            he: 'רופאים תמכו בחיסון חובה על בסיס מדעי — שיטת ג\'נר הוכחה כיעילה. בנוסף, מנדט הבחין בין רופאים מורשים ומוכרי תרופות פטנט שהרוויחו מ"תרופות לאבעבועות" בוגוסות, מה שעזר לביסוס הסמכות הרפואית.',
          },
        },
        private_industry: {
          advocated_option_id: 'O_VOLUNTARY',
          rationale: {
            en: 'Patent medicine manufacturers opposed any mandate that would eliminate demand for their "smallpox cure" products — a multi-million dollar market. Factory owners invoked individual liberty to avoid liability for mandating injections on their workforce. Newspapers dependent on patent medicine advertising also suppressed pro-vaccine coverage.',
            he: 'יצרני תרופות פטנט התנגדו לכל מנדט שיבטל את הביקוש למוצרי "תרופת האבעבועות" שלהם. בעלי מפעלים הפעילו חירות אישית כדי להימנע מאחריות על מנדט זריקות לעובדיהם.',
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
            en: 'What specific commercial threat made the patent medicine industry mobilize against vaccination mandates in 1882?',
            he: 'איזה איום מסחרי ספציפי גרם לתעשיית תרופות הפטנט לגייס כוחות נגד מנדטי חיסון ב-1882?',
          },
          options: [
            {
              thesis_id: 'pi_vax_a',
              text: {
                en: 'Compulsory state vaccination would eliminate demand for their "smallpox cure" products — a multi-million dollar market built on the fear of the disease.',
                he: 'חיסון חובה ממלכתי יבטל את הביקוש למוצרי "תרופת האבעבועות" שלהם — שוק של מיליוני דולרים שנבנה על הפחד מהמחלה.',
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
        en: "Year: 1882. Smallpox kills thousands annually. Massachusetts proposes the nation's first statewide COMPULSORY vaccination law. Anti-vaccination leagues — some led by patent medicine sellers who profit from \"smallpox cures\" — lobby fiercely against it. The state legislature must vote. What happened in real history?",
        he: 'שנה: 1882. אבעבועות שחורות הורגות אלפים מדי שנה. מסצ\'וסטס מציעה את חוק חיסון החובה הראשון ברחבי המדינה. ליגות נגד חיסון — חלקן בהנהגת מוכרי תרופות פטנט המרוויחים מ"תרופות לאבעבועות שחורות" — מלובות בנחרצות נגדו. בית המחוקקים הממלכתי צריך להצביע. מה קרה בהיסטוריה האמיתית?',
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
          en: "Massachusetts passed America's first compulsory vaccination law in 1882. The Supreme Court upheld it in Jacobson v. Massachusetts (1905), establishing the precedent that states can override individual liberty for public health. Anti-vaccination movements, often funded by patent medicine interests, were defeated — temporarily. The structural irony: this law also created the legal architecture that would later be used to justify forced sterilizations.",
          he: "מסצ'וסטס עברה את חוק החיסון הכפוי הראשון באמריקה בשנת 1882. בית המשפט העליון אישרו בפרשת ג'ייקובסון נ' מסצ'וסטס (1905), וקבע את התקדים שמדינות יכולות לעקוף חירות אישית לטובת בריאות הציבור. תנועות נגד חיסון, שנתמכו לעתים קרובות על ידי תרופות פטנט, הובסו — בינתיים. האירוניה המבנית: חוק זה יצר גם את הארכיטקטורה המשפטית שתשמש מאוחר יותר להצדקת עיקורים כפויים.",
        },
        structural_debt_generated: {
          patch_id: 'P_VAX_MANDATE',
          patch_name: { en: 'Compulsory Vaccination Precedent (1882)', he: 'תקדים חיסון כפוי (1882)' },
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
      characters_involved: ['C_RAILROAD_CORP', 'C_LABOR_LEADER'],
      revealed_relationships: [
        { from: 'C_RAILROAD_CORP', to: 'C_LABOR_LEADER', type: 'opposed' },
      ],
      party_positions: {
        labor_consumer: {
          advocated_option_id: 'O_FEDERAL_COMP',
          rationale: {
            en: 'The Brotherhood of Locomotive Engineers and other railroad unions demanded federal mandatory compensation — state-by-state variation meant workers in weaker states had zero protection. Only federal law could override the railroad industry\'s political control of state legislatures.',
            he: 'אחוות הנהגים ואיגודי הרכבות האחרים דרשו פיצוי פדרלי חובה — שינויים ממדינה למדינה אומרים שלעובדים בתחומי שיפוט חלשים יותר אין הגנה. רק חוק פדרלי יכול לעקוף את השליטה הפוליטית של תעשיית הרכבות בבתי המחוקק של המדינות.',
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
            en: 'Public health reformers saw industrial injury as a structural health crisis requiring federal intervention. At 2,070 deaths per year — more than many epidemic outbreaks — railroad accidents were a preventable public health emergency that the industry had no incentive to address voluntarily.',
            he: 'מתקני בריאות הציבור ראו בפציעה תעשייתית משבר בריאות מבני הדורש התערבות פדרלית. ב-2,070 הרוגים בשנה — יותר מהתפרצויות מגפה רבות — תאונות הרכבת היו מצב חירום בריאותי שניתן היה למנוע.',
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
        en: "Year: 1887. Railroad accidents kill 2,000 workers and injure 20,000 more per year. The Interstate Commerce Act is debated in Congress. Labor unions demand mandatory workers' compensation for injured railroad employees. The Railroad Syndicate counters that voluntary company plans are sufficient. What did Congress actually do?",
        he: 'שנה: 1887. תאונות רכבת הורגות 2,000 עובדים ומחייבות 20,000 נוספים מדי שנה. חוק המסחר הבין-מדינתי נדון בקונגרס. איגודי עובדים דורשים פיצוי חובה לעובדי רכבות שנפצעו. איגוד הרכבות טוען שתוכניות חברה וולונטריות מספיקות. מה הקונגרס עשה בפועל?',
      },
      options: {
        O_FEDERAL_COMP: {
          title: { en: "Federal Mandatory Workers' Compensation", he: 'פיצוי פדרלי חובה לעובדים' },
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
                en: "The Workmen's Compensation Act of 1897 made employers legally liable for workplace injuries — independent of fault — requiring them to carry insurance or post bonds.",
                he: 'חוק פיצוי עובדים משנת 1897 הפך מעסיקים לאחראים משפטית לפציעות בעבודה — ללא קשר לאשמה — ודרש מהם לשאת ביטוח או להפקיד ערבויות.',
              },
              outcome_summary: {
                en: 'Workplace injury claims became enforceable without litigation; the employer-liability model kept coverage portable rather than tying it to a single company.',
                he: 'תביעות פציעה בעבודה הפכו לאכיפות ללא ליטיגציה; מודל אחריות המעסיק שמר על ניידות הכיסוי במקום לקשור אותו לחברה בודדת.',
              },
              key_metric: {
                label: { en: 'Workers with statutory injury coverage (%)', he: 'עובדים עם כיסוי פציעה חובה (%)' },
                us_value: '~2%',
                their_value: '~60%',
              },
            },
          ],
        },
      },
    },

    D_E0_PATENT_MED: {
      id: 'D_E0_PATENT_MED',
      year: 1891,
      topic: { en: 'Regulation of Patent Medicines', he: 'רגולציה על תרופות פטנט' },
      characters_involved: ['C_PATENT_DOC'],
      revealed_relationships: [
        { from: 'C_PATENT_DOC', to: 'ORG_PATENT_MED', type: 'affiliated' },
      ],
      party_positions: {
        labor_consumer: {
          advocated_option_id: 'O_LABEL_LAW',
          rationale: {
            en: 'Working-class families were the primary market for patent medicines — unable to afford physicians, they relied on these products for everything from infant teething to chronic pain. Morphine-laced "soothing syrups" created addiction in both mothers and babies. Ingredient disclosure would allow at least minimal consumer protection.',
            he: 'משפחות מהמעמד הפועל היו השוק העיקרי לתרופות פטנט — לא מסוגלים להרשות רופאים, הם הסתמכו על מוצרים אלה לכל דבר. גילוי רכיבים יאפשר לפחות הגנת צרכן מינימלית.',
          },
        },
        medical_profession: {
          advocated_option_id: 'O_LABEL_LAW',
          rationale: {
            en: 'Physicians were in direct competition with patent medicine sellers for patient fees. A labeling law would establish that medical treatment required professional diagnosis — not a drugstore shelf. The AMA had begun campaigns against "quack remedies" as part of its professional legitimation strategy.',
            he: 'רופאים היו בתחרות ישירה עם מוכרי תרופות פטנט על שכר טרחת המטופל. חוק תיוג יקבע שטיפול רפואי דורש אבחון מקצועי — לא מדף בית מרקחת. AMA החלה קמפיינים נגד "תרופות רמאות".',
          },
        },
        private_industry: {
          advocated_option_id: 'O_NO_REGULATION',
          rationale: {
            en: 'Patent medicine manufacturers had built a $75 million/year industry on undisclosed ingredients. Newspapers depending on their advertising revenue killed investigative coverage. Industry invoked "freedom of commerce" — any federal labeling requirement was the first step toward prohibition of their most profitable products.',
            he: 'יצרני תרופות פטנט בנו תעשייה של 75 מיליון דולר בשנה על רכיבים שלא נחשפו. התעשייה הפעילה "חופש מסחר" — כל דרישת תיוג פדרלית הייתה הצעד הראשון לעבר איסור מוצריהם הרווחיים ביותר.',
          },
        },
        public_health: {
          advocated_option_id: 'O_LABEL_LAW',
          rationale: {
            en: 'Public health reformers documented the morphine addiction epidemic created by patent medicines — particularly among women and infants. Without disclosure requirements, there was no mechanism to track or limit the spread of dependency. Labeling was seen as the minimal intervention that a captured Congress might accept.',
            he: 'מתקני בריאות הציבור תיעדו את מגפת ההתמכרות למורפין שנוצרה על ידי תרופות פטנט — במיוחד בקרב נשים ותינוקות. ללא דרישות גילוי, לא הייתה מנגנון למעקב או הגבלת התפשטות התלות.',
          },
        },
      },
      party_deductions: {
        labor_consumer: {
          question: {
            en: 'Why were working-class consumers the most harmed by unregulated patent medicines in the 1880s?',
            he: 'מדוע היו הצרכנים מהמעמד הפועל הנפגעים ביותר מתרופות פטנט בלתי מוסדרות בשנות ה-1880?',
          },
          options: [
            {
              thesis_id: 'lc_pm_a',
              text: {
                en: 'Unable to afford licensed physicians, they depended on patent medicines as primary care — meaning they received morphine for infant colic, alcohol for "female complaints," and cocaine for toothaches with no medical oversight.',
                he: 'לא מסוגלים להרשות רופאים מורשים, הם הסתמכו על תרופות פטנט כטיפול ראשוני — כלומר קיבלו מורפין לקוליק של תינוקות, אלכוהול ל"תלונות נשיות" וקוקאין לכאבי שיניים ללא פיקוח רפואי.',
              },
              is_correct: true,
            },
            {
              thesis_id: 'lc_pm_b',
              text: {
                en: 'Working-class neighborhoods were specifically targeted by patent medicine companies with misleading door-to-door sales tactics not used in wealthier areas.',
                he: 'שכונות מהמעמד הפועל היו ממוקדות ספציפית על ידי חברות תרופות פטנט עם טקטיקות מכירה מפתיחת דלת לדלת מטעות שלא שימשו באזורים עשירים יותר.',
              },
            },
            {
              thesis_id: 'lc_pm_c',
              text: {
                en: 'Patent medicines were imported and only available in working-class ethnic neighborhoods, creating geographic segregation in access to these products.',
                he: 'תרופות פטנט יובאו והיו זמינות רק בשכונות אתניות של המעמד הפועל, ויצרו הפרדה גיאוגרפית בגישה למוצרים אלה.',
              },
            },
          ],
          points_value: 20,
        },
        medical_profession: {
          question: {
            en: 'What professional strategy was behind the medical profession\'s support for patent medicine labeling laws in 1891?',
            he: 'מהי האסטרטגיה המקצועית מאחורי תמיכת המקצוע הרפואי בחוקי תיוג תרופות פטנט ב-1891?',
          },
          options: [
            {
              thesis_id: 'mp_pm_a',
              text: {
                en: 'Exposing patent medicines as containing addictive drugs would establish that real treatment required a licensed physician\'s diagnosis — not a drugstore shelf product, creating a professional monopoly on medical care.',
                he: 'חשיפת תרופות פטנט כמכילות סמים ממכרים תקבע שטיפול אמיתי דורש אבחון רופא מורשה — לא מוצר מדף בית מרקחת, ויצור מונופול מקצועי על טיפול רפואי.',
              },
              is_correct: true,
            },
            {
              thesis_id: 'mp_pm_b',
              text: {
                en: 'Physicians supported labeling because they had personal financial investments in the companies that would benefit from displacing patent medicines.',
                he: 'רופאים תמכו בתיוג כי היו להם השקעות פיננסיות אישיות בחברות שירוויחו מעקירת תרופות פטנט.',
              },
            },
            {
              thesis_id: 'mp_pm_c',
              text: {
                en: 'The AMA lobbied for labeling laws primarily to protect its members from malpractice suits when patients were harmed by the interactions of medications and physician prescriptions.',
                he: 'AMA לובתה לחוקי תיוג בעיקר כדי להגן על חבריה מתביעות רשלנות רפואית כאשר מטופלים נפגעו מאינטראקציות של תרופות ומרשמי רופאים.',
              },
            },
          ],
          points_value: 20,
        },
        private_industry: {
          question: {
            en: 'How did the patent medicine industry weaponize newspaper dependency to block federal regulation in 1891?',
            he: 'כיצד תעשיית תרופות הפטנט הפעילה את התלות בעיתונות כנשק נגד הרגולציה הפדרלית ב-1891?',
          },
          options: [
            {
              thesis_id: 'pi_pm_a',
              text: {
                en: 'Patent medicine companies wrote "red clause" contracts with newspapers: if any government regulation of patent medicines passed, the advertising contract was void — making editors financially dependent on blocking coverage of reform campaigns.',
                he: 'חברות תרופות פטנט כתבו חוזי "סעיף אדום" עם עיתונים: אם תעבור כל רגולציה ממשלתית על תרופות פטנט, חוזה הפרסום יהיה בטל — מה שהפך עורכים לתלויים כלכלית בחסימת סיקור קמפיינים לרפורמה.',
              },
              is_correct: true,
            },
            {
              thesis_id: 'pi_pm_b',
              text: {
                en: 'Patent medicine companies paid journalists directly to write favorable articles, and threatened libel lawsuits against any publication that criticized their products.',
                he: 'חברות תרופות פטנט שילמו לעיתונאים ישירות לכתוב מאמרים חיוביים, ואיימו בתביעות לשון הרע נגד כל פרסום שביקר את מוצריהן.',
              },
            },
            {
              thesis_id: 'pi_pm_c',
              text: {
                en: 'Industry founders sat on the boards of major newspapers and used their ownership positions to kill reform stories before they could reach editors.',
                he: 'מייסדי התעשייה ישבו בדירקטוריונים של עיתונים מרכזיים והשתמשו בעמדות הבעלות שלהם כדי להרוג סיפורי רפורמה לפני שהגיעו לעורכים.',
              },
            },
          ],
          points_value: 20,
        },
        public_health: {
          question: {
            en: 'Why did public health reformers focus on ingredient labeling rather than outright prohibition of addictive patent medicines in 1891?',
            he: 'מדוע התמקדו מתקני בריאות הציבור בתיוג רכיבים ולא באיסור מוחלט על תרופות פטנט ממכרות ב-1891?',
          },
          options: [
            {
              thesis_id: 'ph_pm_a',
              text: {
                en: 'Prohibition was politically impossible in 1891 — the industry\'s newspaper allies and laissez-faire Congress made it a non-starter. Labeling was the minimum reform that might survive the legislative process and at least enable consumers to make informed choices.',
                he: 'האיסור היה בלתי אפשרי פוליטית ב-1891 — בעלי ברית העיתונות של התעשייה והקונגרס הלאיסה-פייר הפכו אותו לבלתי מעשי. תיוג היה הרפורמה המינימלית שעשויה לשרוד את התהליך החקיקתי.',
              },
              is_correct: true,
            },
            {
              thesis_id: 'ph_pm_b',
              text: {
                en: 'Reformers genuinely believed that consumer information alone would destroy the market for addictive patent medicines, making prohibition unnecessary.',
                he: 'המתקנים האמינו כנה שמידע צרכני בלבד יהרוס את השוק לתרופות פטנט ממכרות, מה שיהפוך את האיסור לבלתי נחוץ.',
              },
            },
            {
              thesis_id: 'ph_pm_c',
              text: {
                en: 'Public health reformers had no legal authority to propose prohibition in 1891, so they focused on labeling as the only type of legislation within their professional jurisdiction.',
                he: 'למתקני בריאות הציבור לא הייתה סמכות משפטית להציע איסור ב-1891, ולכן התמקדו בתיוג כסוג החקיקה היחיד בתחום שיפוטם המקצועי.',
              },
            },
          ],
          points_value: 20,
        },
      },
      the_historical_dilemma: {
        en: 'Year: 1891. Patent medicines containing cocaine, morphine, and alcohol — marketed as cures for everything from "female weakness" to infant teething pain — generate $75 million per year. A coalition of physicians and journalists demands federal labeling requirements. What happened?',
        he: 'שנה: 1891. תרופות פטנט המכילות קוקאין, מורפין ואלכוהול — המשווקות כתרופות לכל דבר, מ"חולשת נשים" ועד כאבי שיניים של תינוקות — מייצרות 75 מיליון דולר בשנה. קואליציה של רופאים ועיתונאים דורשת דרישות תיוג פדרלי. מה קרה?',
      },
      options: {
        O_LABEL_LAW: {
          title: { en: 'Pass Federal Ingredient Labeling Law', he: 'העבר חוק תיוג רכיבים פדרלי' },
          represented_interest: { en: 'Medical Profession & Muckraking Press', he: 'המקצוע הרפואי ועיתונות החשיפה' },
        },
        O_NO_REGULATION: {
          title: { en: 'No Federal Action — States and Markets Will Regulate', he: 'ללא פעולה פדרלית — מדינות ושווקים יסדירו' },
          represented_interest: { en: 'Patent Medicine Industry', he: 'תעשיית תרופות הפטנט' },
        },
      },
      historical_truth_node: {
        historical_choice_id: 'O_NO_REGULATION',
        narrative_reveal: {
          en: "Federal regulation failed in 1891. The patent medicine industry successfully lobbied against any disclosure requirements, using \"freedom of commerce\" arguments. It would take Upton Sinclair's The Jungle (1906) and the deaths of children from poisoned \"soothing syrups\" to finally pass the Pure Food and Drug Act of 1906. Fifteen years of unregulated addiction created a nationwide morphine dependency crisis — particularly among women prescribed these medicines by doctors.",
          he: 'הרגולציה הפדרלית נכשלה בשנת 1891. תעשיית תרופות הפטנט לובתה בהצלחה נגד כל דרישות גילוי, תוך שימוש בטיעוני "חופש המסחר". יידרשו "הג\'ונגל" של אפטון סינקלייר (1906) ומותם של ילדים מ"סירופים מרגיעים" מורעלים כדי להעביר סופסוף את חוק מזון ותרופות טהורים משנת 1906. חמש עשרה שנות התמכרות בלתי מוסדרת יצרו משבר תלות מורפין לאומי — במיוחד בקרב נשים שנרשמו להן תרופות אלו על ידי רופאים.',
        },
        structural_debt_generated: {
          patch_id: 'P_PATENT_MED_VOID',
          patch_name: { en: 'Patent Medicine Regulatory Void (1891)', he: 'חלל רגולטורי תרופות פטנט (1891)' },
          penalty_points: 12,
          metrics_modifiers: {
            market_capitalization_private: +10,
            social_cohesion_or_labor_protection: -10,
            institutional_debt_index: +12,
          },
        },
      },
    },
  },
}
