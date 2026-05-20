import type { GameData } from '../types';

export const gameData: GameData = {
  // ─── CHARACTER REGISTRY ────────────────────────────────────────────────────
  registry: {
    characters: {
      C_PATENT_DOC: {
        id: 'C_PATENT_DOC',
        name: 'The Medicine Man',
        entity_type: 'individual',
        evolution_history: {
          E_GILDED: {
            displayed_name: { en: 'Dr. Elias Ward, Patent Medicine Magnate', he: 'ד"ר אליאס וורד, מנכ"ל תרופות פטנט' },
            avatar_emoji: '🧪',
            meta_vibe: { en: 'Entrepreneurial Huckster', he: 'רמאי יזמי' },
            symptom_hint: {
              en: 'His title says "Dr." but no medical license is on the wall…',
              he: 'התואר שלו אומר "ד"ר" אבל אין רישיון רפואי על הקיר...',
            },
            deduction_challenge: {
              question: {
                en: 'Dr. Ward boasts his "Soothing Syrup" cured 10,000 cases of "debility". What is the most likely explanation for this historical phenomenon?',
                he: 'ד"ר וורד מתפאר שה"סירופ המרגיע" שלו ריפא 10,000 מקרים של "תשישות". מה ההסבר הסביר ביותר לתופעה ההיסטורית הזו?',
              },
              options: [
                {
                  thesis_id: 'T1',
                  text: {
                    en: 'The syrup contained a genuine herbal breakthrough recognized by modern pharmacology.',
                    he: 'הסירופ הכיל פריצת דרך עשבונית אמיתית המוכרת על ידי הפרמקולוגיה המודרנית.',
                  },
                  is_correct_if_patch_present: undefined,
                },
                {
                  thesis_id: 'T2',
                  text: {
                    en: 'High alcohol and opium content provided temporary symptom relief, creating dependency — not cures.',
                    he: 'תוכן גבוה של אלכוהול ואופיום סיפק הקלה זמנית בסימפטומים, ויצר תלות — לא ריפוי.',
                  },
                  is_correct_if_patch_present: 'P_PATENT_MED_VOID',
                },
                {
                  thesis_id: 'T3',
                  text: {
                    en: 'Government regulators had already verified his claims through peer-reviewed trials.',
                    he: 'הרגולטורים הממשלתיים כבר אימתו את טענותיו דרך ניסויים עם ביקורת עמיתים.',
                  },
                  is_correct_if_patch_present: undefined,
                },
              ],
              points_value: 20,
            },
          },
          E_PROGRESSIVE: {
            displayed_name: { en: 'Dr. E. Ward, AMA Standards Committee Member', he: 'ד"ר א. וורד, חבר ועדת הסטנדרטים של ה-AMA' },
            avatar_emoji: '⚕️',
            meta_vibe: { en: 'Regulatory Gatekeeper', he: 'שומר הסף הרגולטורי' },
            symptom_hint: {
              en: 'He now wears a respectable suit and quotes the Flexner Report — but who funds his committee?',
              he: 'כיום הוא לובש חליפה מכובדת ומצטט את דוח פלקסנר — אבל מי מממן את ועדתו?',
            },
            deduction_challenge: {
              question: {
                en: 'Dr. Ward now champions "scientific medicine" and opposes national health insurance. Which structural patch best explains his career transformation?',
                he: 'ד"ר וורד כיום מגן על "רפואה מדעית" ומתנגד לביטוח בריאות לאומי. איזה טלאי מבני מסביר בצורה הטובה ביותר את שינוי הקריירה שלו?',
              },
              options: [
                {
                  thesis_id: 'T4',
                  text: {
                    en: 'He personally discovered germ theory and became a public health hero.',
                    he: 'הוא גילה אישית את תיאוריית החיידקים והפך לגיבור בריאות הציבור.',
                  },
                  is_correct_if_patch_present: undefined,
                },
                {
                  thesis_id: 'T5',
                  text: {
                    en: 'The Flexner Report eliminated competitors; the AMA gained monopoly power over medical licensing, making opposition to public insurance financially rational.',
                    he: 'דוח פלקסנר ביטל מתחרים; ה-AMA קיבל כוח מונופול על רישוי רפואי, מה שהפך את ההתנגדות לביטוח ציבורי לרציונלית כלכלית.',
                  },
                  is_correct_if_patch_present: 'P_FLEXNER_MONOPOLY',
                },
                {
                  thesis_id: 'T6',
                  text: {
                    en: 'He converted to socialism and then reversed course after a trip to Europe.',
                    he: 'הוא אימץ סוציאליזם ואז עשה פרסה לאחר ביקור באירופה.',
                  },
                  is_correct_if_patch_present: undefined,
                },
              ],
              points_value: 20,
            },
          },
        },
      },

      C_LABOR_LEADER: {
        id: 'C_LABOR_LEADER',
        name: 'The Labor Organizer',
        entity_type: 'individual',
        evolution_history: {
          E_GILDED: {
            displayed_name: { en: 'Samuel Greaves, Knights of Labor Organizer', he: 'סמואל גריבס, מארגן אבירי העמל' },
            avatar_emoji: '✊',
            meta_vibe: { en: 'Radical Reformer', he: 'מתקן רדיקלי' },
            symptom_hint: {
              en: 'He speaks of "eight hours for work, eight hours for rest" — but says nothing about who pays for a workplace injury.',
              he: 'הוא מדבר על "שמונה שעות עבודה, שמונה שעות מנוחה" — אבל לא אומר כלום על מי משלם עבור פציעה במקום העבודה.',
            },
            deduction_challenge: {
              question: {
                en: 'Why did the Knights of Labor NOT push for employer-provided healthcare in their 1880s platform?',
                he: 'מדוע אבירי העמל לא דחפו לבריאות מסופקת על ידי המעסיק בפלטפורמה שלהם בשנות ה-1880?',
              },
              options: [
                {
                  thesis_id: 'T7',
                  text: {
                    en: 'Workers already had excellent municipal hospitals in every industrial city.',
                    he: 'לעובדים כבר היו בתי חולים עירוניים מצוינים בכל עיר תעשייתית.',
                  },
                  is_correct_if_patch_present: undefined,
                },
                {
                  thesis_id: 'T8',
                  text: {
                    en: 'The movement prioritized wages and hours; tying healthcare to the employer was seen as a dangerous form of dependence that could bind workers to a single company.',
                    he: 'התנועה העדיפה שכר ושעות; קשירת הבריאות למעסיק נתפסה כצורה מסוכנת של תלות שיכולה לקשור עובדים לחברה בודדת.',
                  },
                  is_correct_if_patch_present: 'P_LABOR_VOID',
                },
                {
                  thesis_id: 'T9',
                  text: {
                    en: 'Federal law already mandated free hospital care for all industrial workers.',
                    he: 'החוק הפדרלי כבר חייב טיפול חינם בבית חולים לכל עובדי התעשייה.',
                  },
                  is_correct_if_patch_present: undefined,
                },
              ],
              points_value: 20,
            },
          },
          E_PROGRESSIVE: {
            displayed_name: { en: 'Samuel Greaves Jr., AALL Health Insurance Advocate', he: "סמואל גריבס ג'וניור, תומך ביטוח בריאות AALL" },
            avatar_emoji: '📋',
            meta_vibe: { en: 'Progressive Pragmatist', he: 'פרגמטיסט פרוגרסיבי' },
            symptom_hint: {
              en: 'He now carries a draft bill for compulsory health insurance — a bill that will be buried without a vote.',
              he: 'הוא נושא כיום טיוטת הצעת חוק לביטוח בריאות חובה — הצעת חוק שתיקבר ללא הצבעה.',
            },
            deduction_challenge: {
              question: {
                en: "The AALL's 1916 compulsory health insurance bill failed despite Progressive-era optimism. Which combination of patches best explains its defeat?",
                he: 'הצעת החוק לביטוח בריאות חובה של ה-AALL משנת 1916 נכשלה למרות האופטימיות של עידן הפרוגרסיביזם. איזה שילוב של טלאים מסביר בצורה הטובה ביותר את כישלונה?',
              },
              options: [
                {
                  thesis_id: 'T10',
                  text: {
                    en: 'Workers voted overwhelmingly against it in a national referendum.',
                    he: 'העובדים הצביעו בנחרצות נגדה במשאל עם לאומי.',
                  },
                  is_correct_if_patch_present: undefined,
                },
                {
                  thesis_id: 'T11',
                  text: {
                    en: "The AMA's new monopoly power (P_FLEXNER_MONOPOLY) allowed it to label the bill \"German socialism\" during WWI, while the labor void from earlier decades (P_LABOR_VOID) left workers without a strong political coalition.",
                    he: 'כוח המונופול החדש של ה-AMA (P_FLEXNER_MONOPOLY) אפשר לו לכנות את הצעת החוק "סוציאליזם גרמני" בזמן מלחמת העולם הראשונה, בעוד שהחלל בתחום העבודה מהעשורים הקודמים (P_LABOR_VOID) השאיר את העובדים ללא קואליציה פוליטית חזקה.',
                  },
                  is_correct_if_patch_present: 'P_NHI_DEFEAT',
                },
                {
                  thesis_id: 'T12',
                  text: {
                    en: 'The bill was declared unconstitutional by the Supreme Court before a vote.',
                    he: 'הצעת החוק הוכרזה כבלתי חוקתית על ידי בית המשפט העליון לפני הצבעה.',
                  },
                  is_correct_if_patch_present: undefined,
                },
              ],
              points_value: 25,
            },
          },
        },
      },

      C_RAILROAD_CORP: {
        id: 'C_RAILROAD_CORP',
        name: 'The Railroad Barons',
        entity_type: 'organization',
        evolution_history: {
          E_GILDED: {
            displayed_name: { en: 'Transcontinental Rail Syndicate', he: 'איגוד הרכבות הבין-יבשתי' },
            avatar_emoji: '🚂',
            meta_vibe: { en: 'Industrial Titan', he: 'טיטאן תעשייתי' },
            symptom_hint: {
              en: "They built the nation's spine — and they decide who gets medical care after a track injury.",
              he: 'הם בנו את עמוד השדרה של האומה — והם מחליטים מי יקבל טיפול רפואי לאחר פציעה על הפסים.',
            },
            deduction_challenge: {
              question: {
                en: "Railroad company medical plans in the 1880s were deducted from workers' wages. What structural problem did this create?",
                he: 'תוכניות הבריאות של חברות הרכבות בשנות ה-1880 נוכו משכר העובדים. איזו בעיה מבנית יצר הדבר?',
              },
              options: [
                {
                  thesis_id: 'T13',
                  text: {
                    en: 'Workers received world-class care, as companies competed to attract talent with good benefits.',
                    he: 'העובדים קיבלו טיפול ברמה עולמית, כשחברות התחרו למשוך כישרונות עם הטבות טובות.',
                  },
                  is_correct_if_patch_present: undefined,
                },
                {
                  thesis_id: 'T14',
                  text: {
                    en: 'Healthcare became tied to employment and controlled by the employer — the origin of the employer-sponsored insurance model that persists today.',
                    he: 'הבריאות נקשרה לתעסוקה ונשלטה על ידי המעסיק — מקור מודל ביטוח הבריאות המסובסד על ידי המעסיק הנמשך עד היום.',
                  },
                  is_correct_if_patch_present: 'P_EMPLOYER_TIE',
                },
                {
                  thesis_id: 'T15',
                  text: {
                    en: 'Workers refused to participate, preferring to self-insure through savings.',
                    he: 'העובדים סירבו להשתתף, ועדיפו לבטח עצמם דרך חסכונות.',
                  },
                  is_correct_if_patch_present: undefined,
                },
              ],
              points_value: 20,
            },
          },
          E_PROGRESSIVE: {
            displayed_name: { en: 'National Manufacturers Association', he: 'עמותת היצרנים הלאומית' },
            avatar_emoji: '🏭',
            meta_vibe: { en: 'Anti-Regulation Lobby', he: 'לובי נגד רגולציה' },
            symptom_hint: {
              en: "They've traded steam engines for lobbying power — and they oppose the AALL bill fiercely.",
              he: 'הם המירו מנועי קיטור בכוח לובינג — והם מתנגדים בחריפות להצעת החוק של ה-AALL.',
            },
            deduction_challenge: {
              question: {
                en: 'By 1916, manufacturers were the most organized opponents of compulsory health insurance. What made their opposition structurally decisive?',
                he: 'עד 1916, היצרנים היו המתנגדים המאורגנים ביותר לביטוח בריאות חובה. מה הפך את התנגדותם לגורלית מבנית?',
              },
              options: [
                {
                  thesis_id: 'T16',
                  text: {
                    en: 'They offered superior private health plans as an alternative and won public support.',
                    he: 'הם הציעו תוכניות בריאות פרטיות עדיפות כחלופה וזכו לתמיכת הציבור.',
                  },
                  is_correct_if_patch_present: undefined,
                },
                {
                  thesis_id: 'T17',
                  text: {
                    en: 'The employer-tied insurance patch (P_EMPLOYER_TIE) gave them a financial stake in blocking any government competitor — changing the system would undermine their workforce control.',
                    he: 'טלאי ביטוח הקשור למעסיק (P_EMPLOYER_TIE) נתן להם עניין כלכלי בחסימת כל מתחרה ממשלתי — שינוי המערכת היה מערער את שליטתם בכוח העבודה.',
                  },
                  is_correct_if_patch_present: 'P_EMPLOYER_TIE',
                },
                {
                  thesis_id: 'T18',
                  text: {
                    en: 'They were legally required to provide health insurance and opposed expanding the mandate.',
                    he: 'הם היו מחויבים משפטית לספק ביטוח בריאות ולכן התנגדו להרחבת המנדט.',
                  },
                  is_correct_if_patch_present: undefined,
                },
              ],
              points_value: 20,
            },
          },
        },
      },
    },
  },

  // ─── TIMELINE ──────────────────────────────────────────────────────────────
  timeline: {
    eras: {
      // ═══════════════════════════════════════════════════════════════════════
      E_GILDED: {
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

        catalyst_events: {},  // No catalysts in Era 0

        dilemmas: {
          D_E0_VAX: {
            id: 'D_E0_VAX',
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
      },

      // ═══════════════════════════════════════════════════════════════════════
      E_PROGRESSIVE: {
        id: 'E_PROGRESSIVE',
        name: { en: 'The Progressive Era', he: 'העידן המתקדם' },
        years: '1910 – 1920',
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
              chart_title: { en: 'US Medical Schools (Open vs. Accredited)', he: 'בתי ספר לרפואה בארה"ב (פתוחים לעומת מוסמכים)' },
              axis_x_label: { en: 'Year', he: 'שנה' },
              axis_y_label: { en: 'Number of Schools', he: 'מספר בתי ספר' },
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
              en: 'Abraham Flexner, a non-physician hired by the Carnegie Foundation, has spent 18 months visiting every medical school in America. His verdict is devastating: most are diploma mills. His 346-page report recommends closing 124 of 155 schools. The AMA — which secretly commissioned the study — immediately moves to enforce it. Within a decade, the number of medical schools will halve. Doctors\' incomes will double. Access to medicine will become stratified by class and race.',
              he: 'אברהם פלקסנר, לא-רופא שהועסק על ידי קרן קרנגי, בילה 18 חודשים בביקור בכל בית ספר לרפואה באמריקה. פסיקתו מסוכנת: רובם הם מפעלי תארים. דוחו בן 346 עמוד ממליץ לסגור 124 מתוך 155 בתי ספר. ה-AMA — שהזמין בסוד את המחקר — עובר מיידית לאכיפתו. תוך עשור, מספר בתי הספר לרפואה יחצה. הכנסות הרופאים יוכפלו. הגישה לרפואה תהיה מרובדת לפי מעמד וגזע.',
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
          },
        },

        dilemmas: {
          D_E1_NHI: {
            id: 'D_E1_NHI',
            topic: { en: 'National Compulsory Health Insurance', he: 'ביטוח בריאות לאומי חובה' },
            characters_involved: ['C_PATENT_DOC', 'C_LABOR_LEADER', 'C_RAILROAD_CORP'],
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
                      en: 'By 1913, 14 million Germans had statutory coverage; life expectancy in industrial cities exceeded the US by 4 years by 1920.',
                      he: 'עד 1913, ל-14 מיליון גרמנים היה כיסוי חובה; תוחלת החיים בערים תעשייתיות עלתה על זו של ארה"ב ב-4 שנים עד 1920.',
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
            topic: { en: 'Who Controls Medical Licensing?', he: 'מי שולט ברישוי הרפואי?' },
            characters_involved: ['C_PATENT_DOC', 'C_RAILROAD_CORP'],
            the_historical_dilemma: {
              en: "Year: 1912. The Flexner Report has given the AMA extraordinary power to decide which medical schools — and therefore which doctors — are legitimate. State medical boards now require AMA accreditation. Homeopaths, eclectics, and osteopaths are being driven out. Should state governments retain independent oversight of medical licensing, or defer entirely to the AMA's private accreditation system?",
              he: 'שנה: 1912. דוח פלקסנר העניק ל-AMA כוח יוצא דופן להחליט אילו בתי ספר לרפואה — ולכן אילו רופאים — הם לגיטימיים. לוחות הרפואה הממלכתיים כיום דורשים הסמכת AMA. הומיאופתים, אקלקטיים ואוסטאופתים מוסרים. האם ממשלות המדינה צריכות לשמור על פיקוח עצמאי על רישוי רפואי, או לדחות לחלוטין למערכת ההסמכה הפרטית של ה-AMA?',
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
            historical_truth_node: {
              historical_choice_id: 'O_AMA_MONOPOLY',
              narrative_reveal: {
                en: 'State medical boards became legally dependent on AMA accreditation, effectively giving a private professional association government-backed monopoly power over who could practice medicine. This reduced the physician supply by 50% within 20 years, dramatically raising doctor salaries — and healthcare costs. The AMA used this power to oppose public health insurance for the next 60 years, calling it "socialized medicine." The irony: the same report that improved medical quality also made healthcare less accessible.',
                he: 'לוחות הרפואה הממלכתיים נהיו תלויים משפטית בהסמכת AMA, ובכך נתנו לאגודה מקצועית פרטית כוח מונופול מגובה ממשלתית על מי שמותר לו לעסוק ברפואה. זה הפחית את אספקת הרופאים ב-50% תוך 20 שנה, והעלה דרמטית את שכר הרופאים — ואת עלויות הבריאות. ה-AMA השתמש בכוח זה כדי להתנגד לביטוח בריאות ציבורי במשך 60 השנים הבאות, וכינה אותו "רפואה מסוציאלת". האירוניה: אותו דוח ששיפר את איכות הרפואה הפך אותה גם ליותר בלתי נגישה.',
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
        },
      },
    },
  },

  // ─── GLOSSARY ──────────────────────────────────────────────────────────────
  glossary: {
    clickable_terms: {
      TERM_PATENT_MEDICINE: {
        term: { en: 'patent medicine', he: 'תרופת פטנט' },
        quiz: {
          question: { en: 'What was a "patent medicine" in 19th-century America?', he: 'מה הייתה "תרופת פטנט" באמריקה של המאה ה-19?' },
          options: [
            {
              text: { en: 'A drug tested and approved by the US Patent Office for medical safety', he: 'תרופה שנבדקה ואושרה על ידי משרד הפטנטים האמריקאי לבטיחות רפואית' },
              is_correct: false,
            },
            {
              text: { en: 'A commercially sold remedy with a trademarked name but no required ingredient disclosure — often containing alcohol, opium, or cocaine', he: 'תרופה הנמכרת מסחרית עם שם מסחרי אך ללא חשיפת רכיבים חובה — לעתים קרובות מכילה אלכוהול, אופיום או קוקאין' },
              is_correct: true,
            },
            {
              text: { en: 'A medicine produced by government-licensed pharmacies', he: 'תרופה המיוצרת על ידי בתי מרקחת ממשלתיים מורשים' },
              is_correct: false,
            },
          ],
        },
      },
      TERM_FLEXNER: {
        term: { en: 'Flexner Report', he: 'דוח פלקסנר' },
        quiz: {
          question: { en: 'The Flexner Report of 1910 primarily argued for:', he: 'דוח פלקסנר משנת 1910 טען בעיקר בעד:' },
          options: [
            {
              text: { en: 'Building more medical schools to serve rural Americans', he: 'בניית עוד בתי ספר לרפואה לשרת אמריקאים כפריים' },
              is_correct: false,
            },
            {
              text: { en: 'Closing the majority of US medical schools and standardizing training on a German university model funded by elite philanthropy', he: 'סגירת רוב בתי הספר לרפואה בארה"ב ותקנון ההכשרה על מודל אוניברסיטה גרמנית ממומן על ידי נדבנות עלית' },
              is_correct: true,
            },
            {
              text: { en: 'Nationalizing medical education under federal control', he: 'הלאמת החינוך הרפואי תחת שליטה פדרלית' },
              is_correct: false,
            },
          ],
        },
      },
      TERM_STRUCTURAL_DEBT: {
        term: { en: 'structural debt', he: 'חוב מבני' },
        quiz: {
          question: { en: 'In the context of healthcare policy, "structural debt" refers to:', he: 'בהקשר של מדיניות בריאות, "חוב מבני" מתייחס ל:' },
          options: [
            {
              text: { en: 'The national debt accumulated by funding Medicare and Medicaid', he: 'החוב הלאומי שנצבר ממימון מדיקר ומדיקייד' },
              is_correct: false,
            },
            {
              text: { en: 'The way early policy decisions create locked-in institutional patterns that constrain future choices, even when circumstances change', he: 'האופן שבו החלטות מדיניות מוקדמות יוצרות תבניות מוסדיות נעולות שמגבילות בחירות עתידיות, גם כשהנסיבות משתנות' },
              is_correct: true,
            },
            {
              text: { en: 'Hospital bonds issued to finance construction projects', he: 'אגרות חוב של בתי חולים שהונפקו למימון פרויקטי בנייה' },
              is_correct: false,
            },
          ],
        },
      },
      TERM_AALL: {
        term: { en: 'compulsory health insurance', he: 'ביטוח בריאות חובה' },
        quiz: {
          question: { en: "Why did the AFL (American Federation of Labor) OPPOSE the AALL's compulsory health insurance bill in 1916?", he: 'מדוע ה-AFL (ההסתדרות האמריקאית של העבודה) התנגדה להצעת החוק לביטוח בריאות חובה של ה-AALL בשנת 1916?' },
          options: [
            {
              text: { en: "Because AFL members already had private insurance and didn't need government help", he: 'כי לחברי ה-AFL כבר היה ביטוח פרטי ולא הזדקקו לעזרה ממשלתית' },
              is_correct: false,
            },
            {
              text: { en: "Because AFL leader Samuel Gompers feared that government-run insurance would make unions unnecessary, undermining labor's political power", he: "כי מנהיג ה-AFL סמואל גומפרס חשש שביטוח ממשלתי יהפוך את האיגודים למיותרים, ויחליש את הכוח הפוליטי של העבודה" },
              is_correct: true,
            },
            {
              text: { en: 'Because the AFL was legally prohibited from taking positions on healthcare policy', he: 'כי ה-AFL היה אסור משפטית לנקוט עמדות בנושא מדיניות בריאות' },
              is_correct: false,
            },
          ],
        },
      },
      TERM_EMPLOYER_SPONSORED: {
        term: { en: 'employer-sponsored insurance', he: 'ביטוח מסובסד על ידי המעסיק' },
        quiz: {
          question: { en: 'Which historical accident made employer-sponsored health insurance the US norm?', he: 'איזו תאונה היסטורית הפכה את ביטוח הבריאות המסובסד על ידי המעסיק לנורמה האמריקאית?' },
          options: [
            {
              text: { en: 'A 1942 WWII wage freeze exempted health benefits from caps — giving employers a tax-free way to attract workers without raising wages', he: 'הקפאת שכר במלחמת העולם השנייה בשנת 1942 פטרה הטבות בריאות מתקרות — נתנה למעסיקים דרך פטורה ממס למשוך עובדים מבלי להעלות שכר' },
              is_correct: true,
            },
            {
              text: { en: 'Congress mandated employer-provided insurance in the Wagner Act (1935)', he: 'הקונגרס חייב ביטוח מסופק על ידי המעסיק בחוק וגנר (1935)' },
              is_correct: false,
            },
            {
              text: { en: 'Employers voluntarily chose this model because workers preferred it over cash wages', he: 'מעסיקים בחרו במודל זה מרצון כי עובדים העדיפו אותו על שכר במזומן' },
              is_correct: false,
            },
          ],
        },
      },
      TERM_JACOBSON: {
        term: { en: 'Jacobson v. Massachusetts', he: "ג'ייקובסון נ' מסצ'וסטס" },
        quiz: {
          question: { en: 'What did the Supreme Court establish in Jacobson v. Massachusetts (1905)?', he: "מה קבע בית המשפט העליון בפרשת ג'ייקובסון נ' מסצ'וסטס (1905)?" },
          options: [
            {
              text: { en: 'That individuals have an absolute constitutional right to refuse medical treatment', he: 'שלאנשים יש זכות חוקתית מוחלטת לסרב לטיפול רפואי' },
              is_correct: false,
            },
            {
              text: { en: 'That states have the police power to mandate vaccinations for the common welfare, overriding individual liberty claims', he: 'שלמדינות יש סמכות שיטור לחייב חיסונים לטובת הכלל, תוך עקיפת תביעות חירות אישיות' },
              is_correct: true,
            },
            {
              text: { en: 'That the federal government, not states, controls public health law', he: 'שהממשל הפדרלי, ולא המדינות, שולט בחוק בריאות הציבור' },
              is_correct: false,
            },
          ],
        },
      },
    },
  },
};

// Derived helpers
export const eraOrder = ['E_GILDED', 'E_PROGRESSIVE'] as const;
export type EraId = typeof eraOrder[number];
