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
        historical_data_up_to_now: {
          1850: { us_value: 216, global_value: 230 },
          1860: { us_value: 200, global_value: 225 },
          1870: { us_value: 185, global_value: 218 },
          1880: { us_value: 165, global_value: 210 },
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
    },
  },

  dilemmas: {
    D_E0_VAX: {
      id: 'D_E0_VAX',
      year: 1882,
      topic: { en: 'Mandatory Smallpox Vaccination', he: 'חיסון אבעבועות שחורות חובה' },
      characters_involved: ['C_PATENT_DOC', 'C_LABOR_LEADER'],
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
