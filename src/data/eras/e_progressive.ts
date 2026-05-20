import type { Era } from '../../types'

export const E_PROGRESSIVE: Era = {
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
    CE_AALL_BILL: {
      id: 'CE_AALL_BILL',
      title: { en: 'BULLETIN: AALL Model Bill Introduced in State Legislatures', he: 'עדכון: הצעת חוק מודל של AALL מוצגת בבתי מחוקקים ממלכתיים' },
      year: 1916,
      narrative_context: {
        en: 'The American Association for Labor Legislation introduces model compulsory health insurance bills in New York, Massachusetts, and California simultaneously. The bills cover all workers earning under $1,200/year, modeled on Germany\'s 1883 law and Britain\'s 1911 National Insurance Act. The AMA\'s Council on Health and Public Instruction initially endorses the proposal in 1916 — then reverses. By 1920 the AMA denounces the same bill as "socialist." The reversal is not ideological: it reflects the Flexner consolidation completing. With physician supply now controlled, doctors\' incomes have doubled. They no longer need government to organize the profession; now they need government kept away from their fees.',
        he: 'האגודה האמריקאית לחקיקת עבודה מציגה הצעות חוק לביטוח בריאות חובה מודל בניו יורק, מסצ\'וסטס וקליפורניה בו-זמנית. הצעות החוק מכסות את כל העובדים המרוויחים פחות מ-1,200 דולר בשנה. ה-AMA תחילה תומך ב-1916 — ואז מתהפך. עד 1920 ה-AMA מגנה את אותה הצעת חוק כ"סוציאליסטית". ההיפוך אינו אידיאולוגי: הוא משקף את השלמת איחוד פלקסנר. הכנסות הרופאים הוכפלו; הם כבר לא צריכים ממשלה לארגן את המקצוע.',
      },
      widget_unlock: {
        widget_id: 'WIDGET_AALL_STATES',
        type: 'MAP',
        title: { en: 'States Considering Compulsory Health Insurance 1916–1920', he: 'מדינות השוקלות ביטוח בריאות חובה 1916–1920' },
        description: { en: 'Which states debated the AALL model bill and why they all failed', he: 'אילו מדינות דנו בהצעת חוק מודל AALL ומדוע כולן נכשלו' },
      },
      graph_progression_update: {
        target_chart_id: 'CHART_MED_SCHOOLS',
        new_data_points: [
          { year: 1916, us_value: 104, global_value: 0, note: 'AALL bills in 3 states — all defeated' },
          { year: 1920, us_value: 85, global_value: 0, note: 'AMA reversal complete; NHI dead for a decade' },
        ],
      },
    },
  },

  dilemmas: {
    D_E1_NHI: {
      id: 'D_E1_NHI',
      year: 1915,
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
      year: 1915,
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
}
