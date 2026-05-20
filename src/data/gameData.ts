import type { GameData } from '../types';
import { E_GILDED }        from './eras/e_gilded'
import { E_PROGRESSIVE }   from './eras/e_progressive'
import { E_NEW_DEAL }      from './eras/e_new_deal'
import { E_GREAT_SOCIETY } from './eras/e_great_society'
import { E_MANAGED_CARE }  from './eras/e_managed_care'
import { E_ACA_ERA }       from './eras/e_aca_era'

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

          E_NEW_DEAL: {
            displayed_name: { en: 'Dr. Morris Fishbein, AMA Journal Editor', he: 'ד"ר מוריס פישביין, עורך כתב עת AMA' },
            avatar_emoji: '📰',
            meta_vibe: { en: '"Socialized Medicine" Crusader', he: 'צלבן "הרפואה המסוציאלת"' },
            symptom_hint: {
              en: 'He coined the phrase "socialized medicine" — a rhetorical weapon that will outlast his career by 80 years.',
              he: 'הוא טבע את הביטוי "רפואה מסוציאלת" — נשק רטורי שיאריך ימים את הקריירה שלו ב-80 שנה.',
            },
            deduction_challenge: {
              question: {
                en: "Dr. Fishbein charged AMA members $25 each to fund campaigns against FDR's health insurance proposals. Which earlier patch gave the AMA the financial leverage to mount this opposition?",
                he: 'ד"ר פישביין גבה מחברי AMA 25 דולר כל אחד למימון קמפיינים נגד הצעות ביטוח הבריאות של רוזוולט. איזה טלאי קודם נתן ל-AMA מינוף פיננסי להתנגדות?',
              },
              options: [
                {
                  thesis_id: 'T19',
                  text: {
                    en: 'The AMA collected dues from a small number of rural doctors who had no financial stake in the debate.',
                    he: 'ה-AMA גבה דמי חבר ממספר קטן של רופאים כפריים שלא היה להם עניין כלכלי בוויכוח.',
                  },
                  is_correct_if_patch_present: undefined,
                },
                {
                  thesis_id: 'T20',
                  text: {
                    en: "The AMA licensing monopoly (P_FLEXNER_MONOPOLY) had halved physician supply and doubled incomes — creating a well-funded guild with the resources to defeat government reform.",
                    he: 'מונופול הרישוי של ה-AMA (P_FLEXNER_MONOPOLY) חצה את אספקת הרופאים והכפיל הכנסות — יצר גילדה ממומנת עם משאבים לבטל רפורמה ממשלתית.',
                  },
                  is_correct_if_patch_present: 'P_FLEXNER_MONOPOLY',
                },
                {
                  thesis_id: 'T21',
                  text: {
                    en: 'The federal government funded the AMA as a quasi-governmental public health agency.',
                    he: 'הממשלה הפדרלית מימנה את ה-AMA כסוכנות בריאות ציבורית מעין-ממשלתית.',
                  },
                  is_correct_if_patch_present: undefined,
                },
              ],
              points_value: 20,
            },
          },
          E_GREAT_SOCIETY: {
            displayed_name: { en: 'Dr. Donovan Ward, AMA President — Operation Coffee Cup', he: 'ד"ר דונובן וורד, נשיא AMA — מבצע כוס הקפה' },
            avatar_emoji: '☕',
            meta_vibe: { en: 'Covert Resistance Commander', he: 'מפקד התנגדות סמויה' },
            symptom_hint: {
              en: "He mailed a record album to every physician's wife in America with instructions to host coffee parties and write 'spontaneous' letters to Congress.",
              he: "הוא שלח אלבום תקליטים לכל אשת רופא באמריקה עם הוראות לארח מסיבות קפה ולכתוב מכתבים 'ספונטניים' לקונגרס.",
            },
            deduction_challenge: {
              question: {
                en: "By 1961, the AMA deployed Ronald Reagan's voice on record albums to fight Medicare. Which prior patch best explains why the AMA was confident it could demand fee-for-service billing autonomy from any eventual government program?",
                he: 'עד 1961, ה-AMA הפעיל את קולו של רונלד רייגן בתקליטים נגד מדיקר. איזה טלאי קודם מסביר מדוע ה-AMA היה בטוח שיוכל לדרוש אוטונומיה בחיוב שכר-לשירות מכל תוכנית ממשלתית?',
              },
              options: [
                {
                  thesis_id: 'T22',
                  text: {
                    en: 'Medicare was constitutionally required to pay fee-for-service because price controls were ruled unconstitutional.',
                    he: 'מדיקר נדרש חוקתית לשלם שכר-לשירות מכיוון שפיקוח מחירים הוכרז כלא חוקתי.',
                  },
                  is_correct_if_patch_present: undefined,
                },
                {
                  thesis_id: 'T23',
                  text: {
                    en: "The NHI defeat (P_NHI_DEFEAT) had established 30 years of precedent that government programs must accommodate physician billing autonomy to win AMA cooperation — the AMA had learned it could trade acceptance for structural concessions.",
                    he: 'תבוסת ה-NHI (P_NHI_DEFEAT) קבעה 30 שנות תקדים שתוכניות ממשלה חייבות להתאים לאוטונומיה של חיוב רופאים לזכות בשיתוף פעולה של AMA — ה-AMA למד שיוכל להחליף קבלה בויתורים מבניים.',
                  },
                  is_correct_if_patch_present: 'P_NHI_DEFEAT',
                },
                {
                  thesis_id: 'T24',
                  text: {
                    en: 'Physician incomes had fallen so low during the Depression that the AMA had no choice but to accept government programs.',
                    he: 'הכנסות הרופאים ירדו כל כך נמוך במשבר שה-AMA לא היה לו ברירה אלא לקבל תוכניות ממשלה.',
                  },
                  is_correct_if_patch_present: undefined,
                },
              ],
              points_value: 25,
            },
          },
          E_MANAGED_CARE: {
            displayed_name: { en: 'Gerald Mossinghoff, PhRMA President', he: "ג'רלד מוסינהוף, נשיא PhRMA" },
            avatar_emoji: '💊',
            meta_vibe: { en: 'Pharmaceutical Industry Separatist', he: 'פורש מהתעשייה הפרמצויטית' },
            symptom_hint: {
              en: 'The pharmaceutical industry has separated from the AMA — it now fights its own battles for drug pricing freedom, with no government price anchor.',
              he: 'תעשיית התרופות נפרדה מה-AMA — כיום היא נלחמת בקרבות עצמאיים למען חופש תמחור תרופות, ללא עוגן מחיר ממשלתי.',
            },
            deduction_challenge: {
              question: {
                en: 'PhRMA successfully blocked drug budget caps in the Clinton health plan (1993). Which patch from the Great Society era explains why drug prices had become a structural vulnerability by then?',
                he: 'PhRMA חסמה בהצלחה תקרות תקציב תרופות בתוכנית קלינטון (1993). איזה טלאי מהעידן של החברה הגדולה מסביר מדוע מחירי תרופות הפכו לפגיעות מבנית?',
              },
              options: [
                {
                  thesis_id: 'T25',
                  text: {
                    en: 'Congress had passed legislation requiring pharmaceutical companies to charge only cost-plus pricing.',
                    he: 'הקונגרס העביר חקיקה המחייבת חברות תרופות לגבות מחיר עלות-פלוס בלבד.',
                  },
                  is_correct_if_patch_present: undefined,
                },
                {
                  thesis_id: 'T26',
                  text: {
                    en: "Medicare excluded drug coverage entirely (P_DUAL_SYSTEM) — drugs were sold without a government price anchor. As the elderly population grew, pharmaceutical companies could charge what the market bore with no public negotiating counterweight.",
                    he: 'מדיקר אי-כלל כיסוי תרופות לחלוטין (P_DUAL_SYSTEM) — תרופות נמכרו ללא עוגן מחיר ממשלתי. ככל שאוכלוסיית הקשישים גדלה, חברות תרופות יכלו לגבות מחיר שוק ללא משקל-נגד ציבורי.',
                  },
                  is_correct_if_patch_present: 'P_DUAL_SYSTEM',
                },
                {
                  thesis_id: 'T27',
                  text: {
                    en: "The FDA's approval requirements had reduced drug supply and driven up prices independently of any insurance structure.",
                    he: "דרישות האישור של ה-FDA הפחיתו אספקת תרופות והעלו מחירים ללא תלות במבנה הביטוח.",
                  },
                  is_correct_if_patch_present: undefined,
                },
              ],
              points_value: 25,
            },
          },
          E_ACA_ERA: {
            displayed_name: { en: 'Angela Braly, WellPoint / Anthem CEO', he: 'אנג\'לה בראלי, מנכ"לית WellPoint/Anthem' },
            avatar_emoji: '🏢',
            meta_vibe: { en: 'Reform Captor', he: 'כובשת הרפורמה' },
            symptom_hint: {
              en: "She no longer fights reform — she shapes it. The individual mandate requiring everyone to buy her product is the insurance industry's greatest legislative victory.",
              he: "היא כבר לא נלחמת ברפורמה — היא מעצבת אותה. מנדט הפרט המחייב כולם לקנות את מוצרה הוא הניצחון החקיקתי הגדול ביותר של תעשיית הביטוח.",
            },
            deduction_challenge: {
              question: {
                en: 'The insurance industry in 2009 negotiated the ACA rather than fighting it — accepting pre-existing condition rules in exchange for an individual mandate. Which patch from the managed care era best explains this strategic reversal?',
                he: 'תעשיית הביטוח ב-2009 ניהלה משא ומתן על חוק הטיפול הסביר במקום להילחם בו — קיבלה כללי מצבים קיימים בתמורה למנדט יחיד. איזה טלאי מעידן הטיפול המנוהל מסביר את ההיפוך האסטרטגי הזה?',
              },
              options: [
                {
                  thesis_id: 'T28',
                  text: {
                    en: 'The insurance industry had become non-profit and no longer had financial incentives to block reform.',
                    he: 'תעשיית הביטוח הפכה ללא-למטרות-רווח ולא היו לה עוד תמריצים כספיים לחסום רפורמה.',
                  },
                  is_correct_if_patch_present: undefined,
                },
                {
                  thesis_id: 'T29',
                  text: {
                    en: "The Clintoncare defeat (P_CLINTONCARE_FAIL) taught insurers that outright opposition generated public backlash; by 2009 the industry was large enough to be indispensable — shaping reform to require its own product was more profitable than blocking reform and risking a public-option backlash.",
                    he: 'תבוסת תוכנית קלינטון (P_CLINTONCARE_FAIL) לימדה מבטחים שהתנגדות מוחלטת מייצרת תגובת נגד; עד 2009 התעשייה הייתה גדולה מספיק להיות בלתי ניתנת לוויתור — עיצוב הרפורמה לדרוש את המוצר שלה היה רווחי יותר מחסימתה.',
                  },
                  is_correct_if_patch_present: 'P_CLINTONCARE_FAIL',
                },
                {
                  thesis_id: 'T30',
                  text: {
                    en: 'The Obama administration threatened nationalization of the insurance industry if it opposed the ACA.',
                    he: 'ממשל אובמה איים בהלאמת תעשיית הביטוח אם תתנגד לחוק הטיפול הסביר.',
                  },
                  is_correct_if_patch_present: undefined,
                },
              ],
              points_value: 25,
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

          E_NEW_DEAL: {
            displayed_name: { en: 'Walter Reuther, UAW / CIO Organizer', he: "וולטר רות'ר, מארגן UAW-CIO" },
            avatar_emoji: '🔧',
            meta_vibe: { en: 'Wartime Benefits Bargainer', he: 'מנהל משא ומתן על הטבות בזמן מלחמה' },
            symptom_hint: {
              en: "He tried to win health insurance through Congress — three times. After each defeat he turned to the bargaining table. That pivot changed what unions were for.",
              he: 'הוא ניסה לזכות בביטוח בריאות דרך הקונגרס — שלוש פעמים. לאחר כל תבוסה פנה לשולחן המשא ומתן. הפיבוט הזה שינה את מה שאיגודים הם בשבילם.',
            },
            deduction_challenge: {
              question: {
                en: 'After the Wagner-Murray-Dingell national health insurance bill failed for the third time in 1947, the CIO shifted from pursuing universal coverage to bargaining with employers for benefits. Which earlier patch explains why this shift had an irreversible structural consequence?',
                he: 'לאחר שהצעת החוק לביטוח בריאות לאומי ווגנר-מאריי-דינגל נכשלה בפעם השלישית ב-1947, ה-CIO עבר מרדיפה אחר כיסוי אוניברסלי למשא ומתן עם מעסיקים. איזה טלאי קודם מסביר מדוע לשינוי זה הייתה תוצאה מבנית בלתי הפיכה?',
              },
              options: [
                {
                  thesis_id: 'T31',
                  text: {
                    en: 'Labor had always preferred employer-based benefits and only reluctantly supported national health insurance.',
                    he: 'העבודה תמיד העדיפה הטבות מבוססות-מעסיק ותמכה בביטוח לאומי רק בחוסר רצון.',
                  },
                  is_correct_if_patch_present: undefined,
                },
                {
                  thesis_id: 'T32',
                  text: {
                    en: "The NHI defeat (P_NHI_DEFEAT) closed the legislative window; once unions bargained for and won employer coverage for their members, those members gained a financial stake in the employer-based system — making them defenders of the structure they had originally opposed.",
                    he: 'תבוסת ה-NHI (P_NHI_DEFEAT) סגרה את החלון החקיקתי; ברגע שאיגודים ניהלו משא ומתן וזכו בכיסוי מעסיק לחבריהם, לאותם חברים היה עניין כלכלי במערכת המבוססת-מעסיק — מה שהפך אותם למגינים על המבנה שהתנגדו לו מלכתחילה.',
                  },
                  is_correct_if_patch_present: 'P_NHI_DEFEAT',
                },
                {
                  thesis_id: 'T33',
                  text: {
                    en: 'The NLRB ruled that health benefits could not be subject to collective bargaining.',
                    he: 'ה-NLRB קבע שהטבות בריאות לא יכולות להיות נתונות למשא ומתן קיבוצי.',
                  },
                  is_correct_if_patch_present: undefined,
                },
              ],
              points_value: 25,
            },
          },
          E_GREAT_SOCIETY: {
            displayed_name: { en: 'Andrew Biemiller, AFL-CIO Legislative Director', he: 'אנדרו ביאמילר, מנהל חקיקה AFL-CIO' },
            avatar_emoji: '🤝',
            meta_vibe: { en: 'Medicare Champion, Two-Tier Defender', he: 'אלוף מדיקר, מגן שתי-שכבות' },
            symptom_hint: {
              en: "He's the primary organizational force behind Medicare. But he does not push to extend Medicare to working-age adults — his members already have union-negotiated coverage.",
              he: 'הוא הכוח הארגוני העיקרי מאחורי מדיקר. אך הוא לא דוחף להרחיב מדיקר למבוגרים בגיל עבודה — לחבריו כבר יש כיסוי מאוגד.',
            },
            deduction_challenge: {
              question: {
                en: "The AFL-CIO was the primary organizational force behind Medicare — but did not push to extend it to all working-age Americans. Which earlier patch best explains why labor's interest had narrowed to covering only retirees?",
                he: 'ה-AFL-CIO היה הכוח הארגוני העיקרי מאחורי מדיקר — אך לא דחף להרחיב אותו לכל האמריקאים בגיל עבודה. איזה טלאי קודם מסביר מדוע עניינה של העבודה צומצם לכיסוי גמלאים בלבד?',
              },
              options: [
                {
                  thesis_id: 'T34',
                  text: {
                    en: 'Union members opposed universal coverage because they believed wealthier workers would dominate a shared insurance pool.',
                    he: 'חברי האיגוד התנגדו לכיסוי אוניברסלי כי האמינו שעובדים עשירים יותר ישלטו בקופה המשותפת.',
                  },
                  is_correct_if_patch_present: undefined,
                },
                {
                  thesis_id: 'T35',
                  text: {
                    en: "The wartime tax exclusion (P_WAGE_FREEZE_TAX) had embedded employer benefits in union contracts — AFL-CIO members already had coverage, so labor's interest narrowed to retirees (who lost employer coverage at retirement) rather than replacing a system their active members now depended on and had bargained hard to win.",
                    he: 'הפטור ממס בזמן המלחמה (P_WAGE_FREEZE_TAX) הטמיע הטבות מעסיק בחוזים איגודיים — לחברי AFL-CIO כבר היה כיסוי, כך שעניין העבודה התמקד בגמלאים (שאיבדו כיסוי בפרישה) ולא בהחלפת מערכת שחבריהם הפעילים נשענו עליה ונאבקו קשה לזכות בה.',
                  },
                  is_correct_if_patch_present: 'P_WAGE_FREEZE_TAX',
                },
                {
                  thesis_id: 'T36',
                  text: {
                    en: 'Federal law prohibited union contracts from including healthcare provisions.',
                    he: 'החוק הפדרלי אסר על חוזי איגוד לכלול הוראות בריאות.',
                  },
                  is_correct_if_patch_present: undefined,
                },
              ],
              points_value: 25,
            },
          },
          E_MANAGED_CARE: {
            displayed_name: { en: 'Lane Kirkland, AFL-CIO President', he: 'ליין קירקלנד, נשיא AFL-CIO' },
            avatar_emoji: '📉',
            meta_vibe: { en: 'Declining Coalition', he: 'קואליציה דועכת' },
            symptom_hint: {
              en: 'Union membership has fallen from 35% to 12% of the workforce. He supports Clintoncare — but cannot deliver enough votes to pass it.',
              he: 'חברות האיגוד ירדה מ-35% ל-12% מכוח העבודה. הוא תומך בתוכנית קלינטון — אך לא יכול לגייס מספיק קולות לאישורה.',
            },
            deduction_challenge: {
              question: {
                en: "By 1993, labor could not deliver sufficient Congressional support to pass the Clinton health plan. Which Great Society patch explains why labor's coalition had become structurally insufficient for comprehensive reform?",
                he: 'עד 1993, העבודה לא יכלה לגייס תמיכה קונגרסיונאלית מספיקה לאישור תוכנית קלינטון. איזה טלאי של החברה הגדולה מסביר מדוע קואליציית העבודה הפכה לבלתי מספיקה מבנית לרפורמה מקיפה?',
              },
              options: [
                {
                  thesis_id: 'T37',
                  text: {
                    en: 'Union members had become predominantly wealthy and opposed reforms that would benefit lower-income workers.',
                    he: 'חברי האיגוד הפכו בעיקרם לעשירים והתנגדו לרפורמות שיועילו לעובדים בעלי הכנסה נמוכה.',
                  },
                  is_correct_if_patch_present: undefined,
                },
                {
                  thesis_id: 'T38',
                  text: {
                    en: "The dual-system structure (P_DUAL_SYSTEM) had fragmented labor's political coalition: union members with comprehensive employer coverage had different interests from the uninsured, and different again from Medicaid recipients — no single reform design satisfied all three simultaneously.",
                    he: 'מבנה שתי-המערכות (P_DUAL_SYSTEM) פצל את הקואליציה הפוליטית של העבודה: לחברי איגוד עם כיסוי מעסיק מקיף היו אינטרסים שונים מחסרי ביטוח, ושונים שוב ממקבלי מדיקייד — אף עיצוב רפורמה אחד לא ענה על שלושתם בו-זמנית.',
                  },
                  is_correct_if_patch_present: 'P_DUAL_SYSTEM',
                },
                {
                  thesis_id: 'T39',
                  text: {
                    en: "The AFL-CIO had officially endorsed the Republican Party's healthcare platform.",
                    he: 'ה-AFL-CIO אישר רשמית את פלטפורמת הבריאות של המפלגה הרפובליקנית.',
                  },
                  is_correct_if_patch_present: undefined,
                },
              ],
              points_value: 25,
            },
          },
          E_ACA_ERA: {
            displayed_name: { en: 'Jacob Hacker, Yale Political Scientist', he: "ג'ייקוב הקר, מדען פוליטי, יל" },
            avatar_emoji: '🎓',
            meta_vibe: { en: 'Structural Orphan', he: 'יתום מבני' },
            symptom_hint: {
              en: "He coined 'public option' from a think tank. He has never negotiated a union contract. Labor's interest now speaks through policy papers, not picket lines.",
              he: "הוא טבע 'אפשרות ציבורית' ממכון מחקר. הוא מעולם לא ניהל משא ומתן על חוזה איגודי. עניין העבודה כיום מדבר דרך מסמכי מדיניות, לא קווי שביתה.",
            },
            deduction_challenge: {
              question: {
                en: "Labor's healthcare interest in 2009 is expressed by academic think tanks rather than union bargaining. Which managed care era patch best explains this institutional transformation?",
                he: 'האינטרס של העבודה בבריאות ב-2009 מתבטא על ידי מכוני מחקר אקדמיים ולא על ידי מיקוח איגודי. איזה טלאי מעידן הטיפול המנוהל מסביר את השינוי המוסדי הזה?',
              },
              options: [
                {
                  thesis_id: 'T40',
                  text: {
                    en: 'Congress passed a law transferring healthcare policy authority from unions to universities.',
                    he: 'הקונגרס העביר חוק המעביר סמכות מדיניות בריאות מאיגודים לאוניברסיטאות.',
                  },
                  is_correct_if_patch_present: undefined,
                },
                {
                  thesis_id: 'T41',
                  text: {
                    en: "The Clintoncare defeat (P_CLINTONCARE_FAIL) demonstrated that labor-aligned electoral coalitions could no longer deliver comprehensive reform — as union density continued declining below 12%, the labor interest in healthcare migrated to elite policy advocacy because that was the only channel remaining.",
                    he: 'תבוסת תוכנית קלינטון (P_CLINTONCARE_FAIL) הדגימה שקואליציות בחירות מבוססות-עבודה כבר לא יכולות לספק רפורמה מקיפה — ככל שצפיפות האיגוד המשיכה לרדת מתחת ל-12%, האינטרס של העבודה בבריאות עבר לייצוג מדיניות עלית מכיוון שזה היה הערוץ היחיד שנותר.',
                  },
                  is_correct_if_patch_present: 'P_CLINTONCARE_FAIL',
                },
                {
                  thesis_id: 'T42',
                  text: {
                    en: 'The Supreme Court ruled that unions lacked legal standing to lobby Congress on healthcare policy.',
                    he: 'בית המשפט העליון קבע שלאיגודים חסר מעמד משפטי ללובות קונגרס בנושא מדיניות בריאות.',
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

          E_NEW_DEAL: {
            displayed_name: { en: 'Eric Johnston, US Chamber of Commerce', he: "אריק ג'ונסטון, לשכת המסחר האמריקאית" },
            avatar_emoji: '🏛️',
            meta_vibe: { en: 'Anti-New-Deal Business Bloc', he: 'גוש עסקים נגד הניו דיל' },
            symptom_hint: {
              en: 'He accepts Social Security — but only without the health provisions. Voluntary employer benefits are his preferred alternative to government insurance.',
              he: 'הוא מקבל ביטוח סוציאלי — אבל רק ללא הוראות הבריאות. הטבות מעסיק וולונטריות הן החלופה המועדפת לביטוח ממשלתי.',
            },
            deduction_challenge: {
              question: {
                en: 'The US Chamber of Commerce actively supported excluding health from the Social Security Act of 1935. Which earlier patch explains why large employers preferred company benefits over a government program?',
                he: 'לשכת המסחר האמריקאית תמכה באופן פעיל בהחרגת בריאות מחוק הביטוח הסוציאלי משנת 1935. איזה טלאי קודם מסביר מדוע מעסיקים גדולים העדיפו הטבות חברה על פני תוכנית ממשלתית?',
              },
              options: [
                {
                  thesis_id: 'T43',
                  text: {
                    en: 'Large employers had no existing healthcare arrangements and were indifferent to the outcome.',
                    he: 'למעסיקים גדולים לא היו הסדרי בריאות קיימים והם היו אדישים לתוצאה.',
                  },
                  is_correct_if_patch_present: undefined,
                },
                {
                  thesis_id: 'T44',
                  text: {
                    en: 'The employer-tied healthcare template (P_EMPLOYER_TIE) had already given large employers a workforce control mechanism through company benefit plans — a government program would dissolve the employment tie and reduce employer leverage over workers who could now leave without losing coverage.',
                    he: 'תבנית הבריאות הקשורה למעסיק (P_EMPLOYER_TIE) כבר נתנה למעסיקים גדולים מנגנון שליטה בכוח עבודה דרך תוכניות הטבות חברה — תוכנית ממשלתית הייתה מנתקת את הקשר לתעסוקה ומפחיתה את מינוף המעסיק על עובדים שיכולים כיום לעזוב מבלי לאבד כיסוי.',
                  },
                  is_correct_if_patch_present: 'P_EMPLOYER_TIE',
                },
                {
                  thesis_id: 'T45',
                  text: {
                    en: 'The Chamber of Commerce opposed health insurance because it would have required employers to hire more women.',
                    he: 'לשכת המסחר התנגדה לביטוח בריאות כי היה מחייב מעסיקים להעסיק יותר נשים.',
                  },
                  is_correct_if_patch_present: undefined,
                },
              ],
              points_value: 20,
            },
          },
          E_GREAT_SOCIETY: {
            displayed_name: { en: 'Dr. Thomas Frist Sr., HCA Co-Founder', he: 'ד"ר תומאס פריסט בכיר, מייסד-שותף HCA' },
            avatar_emoji: '🏥',
            meta_vibe: { en: 'Hospital Corporatizer', he: 'מאגד בתי חולים' },
            symptom_hint: {
              en: 'He was a heart surgeon who noticed Medicare paid better than private insurance. In 1968 he took the Hospital Corporation of America public on the NYSE.',
              he: 'הוא היה מנתח לב שהבחין שמדיקר שילם טוב יותר מביטוח פרטי. ב-1968 הוא העביר את תאגיד בתי החולים של אמריקה להנפקה ציבורית בבורסת ניו יורק.',
            },
            deduction_challenge: {
              question: {
                en: 'HCA was founded 3 years after Medicare and went public on the NYSE in 1968. Which New Deal era patch best explains why Medicare created an extraordinary profit opportunity for investor-owned hospital chains?',
                he: 'HCA נוסדה 3 שנים לאחר מדיקר ועברה להנפקה ציבורית ב-1968. איזה טלאי מעידן הניו דיל מסביר מדוע מדיקר יצר הזדמנות רווח יוצאת דופן לרשתות בתי חולים בבעלות משקיעים?',
              },
              options: [
                {
                  thesis_id: 'T46',
                  text: {
                    en: 'Medicare used fixed per-procedure fees deliberately set above market rates to attract hospital participation.',
                    he: 'מדיקר השתמש בשכר טרחה קבוע לפרוצדורה שנקבע במכוון מעל תעריפי שוק למשוך השתתפות בתי חולים.',
                  },
                  is_correct_if_patch_present: undefined,
                },
                {
                  thesis_id: 'T47',
                  text: {
                    en: "When health was excluded from Social Security in 1935 (P_SOCIAL_SEC_NO_HEALTH), no cost-control precedent was established — so when Medicare arrived in 1965, Congress had to buy hospital cooperation with open-ended 'usual, customary, reasonable' reimbursement. Any facility that built beds and billed Medicare received a guaranteed revenue stream with no budget ceiling.",
                    he: "כאשר בריאות הוחרגה מהביטוח הסוציאלי ב-1935 (P_SOCIAL_SEC_NO_HEALTH), לא נוצר תקדים פיקוח עלויות — כך שכאשר מדיקר הגיע ב-1965, הקונגרס נאלץ לקנות שיתוף פעולה של בתי חולים עם החזר 'רגיל, מנהגי, סביר' פתוח. כל מתקן שבנה מיטות וחייב מדיקר קיבל זרם הכנסות מובטח ללא תקרת תקציב.",
                  },
                  is_correct_if_patch_present: 'P_SOCIAL_SEC_NO_HEALTH',
                },
                {
                  thesis_id: 'T48',
                  text: {
                    en: 'State laws required all hospitals to be publicly traded companies after Medicare passed.',
                    he: 'חוקי מדינה חייבו את כל בתי החולים להיות חברות ציבוריות נסחרות לאחר אישור מדיקר.',
                  },
                  is_correct_if_patch_present: undefined,
                },
              ],
              points_value: 25,
            },
          },
          E_MANAGED_CARE: {
            displayed_name: { en: 'Rick Scott, Columbia / HCA CEO', he: 'ריק סקוט, מנכ"ל Columbia/HCA' },
            avatar_emoji: '💼',
            meta_vibe: { en: 'For-Profit Consolidator', he: 'מאחד למטרות-רווח' },
            symptom_hint: {
              en: 'His company owned 343 hospitals at its peak — then came the $1.7 billion Medicare fraud settlement. He resigned, was not personally charged, and ran for Governor of Florida.',
              he: 'חברתו הייתה הבעלים של 343 בתי חולים בשיאה — ואז הגיע הסדר הונאת מדיקר בשווי 1.7 מיליארד דולר. הוא התפטר, לא הואשם אישית, וגר מועמדות לתפקיד מושל פלורידה.',
            },
            deduction_challenge: {
              question: {
                en: 'Columbia/HCA was found to have systematically overbilled Medicare throughout the 1990s. Which Great Society era patch explains why this billing fraud was structurally predictable?',
                he: 'Columbia/HCA נמצאה כמחייבת-יתר שיטתית של מדיקר לאורך שנות ה-90. איזה טלאי מעידן החברה הגדולה מסביר מדוע הונאת חיוב זו הייתה צפויה מבנית?',
              },
              options: [
                {
                  thesis_id: 'T49',
                  text: {
                    en: 'Columbia/HCA invented billing codes that no government auditor understood, making fraud technically legal.',
                    he: 'Columbia/HCA המציאה קודי חיוב שאף מבקר ממשלתי לא הבין, מה שהפך הונאה לחוקית מבחינה טכנית.',
                  },
                  is_correct_if_patch_present: undefined,
                },
                {
                  thesis_id: 'T50',
                  text: {
                    en: "Medicare's fee-for-service structure (P_FEE_FOR_SERVICE) paid providers for each service rendered with no global budget — once investor-owned chains entered, the financial incentive was to maximize billable services per admission. The structure rewarded volume regardless of medical necessity; fraud was the logical endpoint of that incentive.",
                    he: "מבנה שכר-לשירות של מדיקר (P_FEE_FOR_SERVICE) שילם לספקים עבור כל שירות שניתן ללא תקציב כולל — ברגע שרשתות בבעלות משקיעים נכנסו, התמריץ הכספי היה למקסם שירותים חייבים לאשפוז. המבנה שכר נפח ללא תלות בצורך רפואי; הונאה הייתה נקודת הסיום ההגיונית של אותו תמריץ.",
                  },
                  is_correct_if_patch_present: 'P_FEE_FOR_SERVICE',
                },
                {
                  thesis_id: 'T51',
                  text: {
                    en: 'The AMA required HCA to join as a member organization, creating a conflict of interest that prevented fraud reporting.',
                    he: 'ה-AMA דרש מ-HCA להצטרף כארגון חבר, מה שיצר ניגוד עניינים שמנע דיווח על הונאה.',
                  },
                  is_correct_if_patch_present: undefined,
                },
              ],
              points_value: 25,
            },
          },
          E_ACA_ERA: {
            displayed_name: { en: 'KKR & Blackstone — Healthcare Divisions', he: 'KKR ובלקסטון — חטיבות בריאות' },
            avatar_emoji: '📊',
            meta_vibe: { en: 'Financial Engineer', he: 'מהנדס פיננסי' },
            symptom_hint: {
              en: "They never built a hospital. They buy the billing companies, the physician groups, the staffing agencies. The patient never sees their name on the door.",
              he: 'הם מעולם לא בנו בית חולים. הם קונים את חברות החיוב, קבוצות הרופאים, סוכנויות כוח אדם. המטופל לעולם לא רואה את שמם על הדלת.',
            },
            deduction_challenge: {
              question: {
                en: 'Private equity entered healthcare en masse after 2010, specializing in emergency medicine staffing and physician practice acquisition. Which managed care patch created the structural conditions for financial engineering to be more profitable than direct patient care?',
                he: 'הון פרטי נכנס לבריאות בהמוניו לאחר 2010, התמחה בכוח אדם לרפואת חירום ורכישת פרקטיקות רופאים. איזה טלאי מעידן הטיפול המנוהל יצר את התנאים המבניים להנדסה פיננסית שתהיה רווחית יותר מטיפול ישיר?',
              },
              options: [
                {
                  thesis_id: 'T52',
                  text: {
                    en: 'Congress passed legislation in 2009 specifically authorizing private equity acquisitions of physician practices.',
                    he: 'הקונגרס העביר חקיקה ב-2009 המאשרת במיוחד רכישות הון פרטי של פרקטיקות רופאים.',
                  },
                  is_correct_if_patch_present: undefined,
                },
                {
                  thesis_id: 'T53',
                  text: {
                    en: "ERISA preemption (P_ERISA_PREEMPTION) exempts self-insured employer plans from state insurance law — private equity could acquire out-of-network physician groups whose billing practices were legally invisible to state consumer protections, enabling 'surprise billing' strategies impossible under fully-regulated state insurance.",
                    he: 'פטור ERISA (P_ERISA_PREEMPTION) פוטר תוכניות מעסיק שמבטחות-עצמן מחוק ביטוח ממלכתי — הון פרטי יכול היה לרכוש קבוצות רופאים מחוץ לרשת שנוהלות החיוב שלהן היו בלתי נראות משפטית להגנות הצרכן הממלכתיות, מה שאיפשר אסטרטגיות "חיוב מפתיע" שאינן אפשריות תחת ביטוח ממלכתי מוסדר במלואו.',
                  },
                  is_correct_if_patch_present: 'P_ERISA_PREEMPTION',
                },
                {
                  thesis_id: 'T54',
                  text: {
                    en: "Medical licensing laws were relaxed after the ACA passed, allowing non-physicians to own medical practices.",
                    he: "חוקי הרישוי הרפואי הוקלו לאחר אישור חוק הטיפול הסביר, מה שאיפשר לגורמים שאינם רופאים לבעול פרקטיקות רפואיות.",
                  },
                  is_correct_if_patch_present: undefined,
                },
              ],
              points_value: 25,
            },
          },
        },
      },
    },
  },

  // ─── TIMELINE ──────────────────────────────────────────────────────────────
  timeline: {
    eras: {
      E_GILDED,
      E_PROGRESSIVE,
      E_NEW_DEAL,
      E_GREAT_SOCIETY,
      E_MANAGED_CARE,
      E_ACA_ERA,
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
      TERM_BLUE_CROSS: {
        term: { en: 'Blue Cross', he: 'בלו קרוס' },
        quiz: {
          question: { en: 'Why did hospitals create Blue Cross prepayment plans in the early 1930s?', he: 'מדוע בתי חולים הקימו תוכניות תשלום מוקדם של בלו קרוס בתחילת שנות ה-30?' },
          options: [
            {
              text: { en: 'To give low-income patients charity care funded by wealthy donors', he: 'כדי לתת לחולים ממעמד נמוך טיפול צדקה הממומן על ידי תורמים עשירים' },
              is_correct: false,
            },
            {
              text: { en: 'Because the Depression left hospitals with empty beds and unpaid bills — monthly subscriber fees guaranteed steady revenue regardless of illness', he: 'כי השפל הכלכלי הותיר בתי חולים עם מיטות ריקות וחשבונות לא משולמים — דמי מנוי חודשיים הבטיחו הכנסות יציבות ללא קשר למחלה' },
              is_correct: true,
            },
            {
              text: { en: 'To comply with New Deal regulations requiring hospitals to offer insurance', he: 'כדי לציית לתקנות הניו דיל שדרשו מבתי חולים להציע ביטוח' },
              is_correct: false,
            },
          ],
        },
      },
      TERM_FEE_FOR_SERVICE: {
        term: { en: 'fee-for-service', he: 'תשלום עבור שירות' },
        quiz: {
          question: { en: 'What structural incentive does fee-for-service payment create for physicians?', he: 'איזו תמריץ מבני יוצרת שיטת התשלום עבור שירות עבור רופאים?' },
          options: [
            {
              text: { en: 'To minimize patient visits in order to reduce overhead costs', he: 'למזער ביקורי מטופלים כדי להפחית עלויות תקורה' },
              is_correct: false,
            },
            {
              text: { en: 'To deliver more procedures, tests, and visits regardless of whether they improve outcomes — because each unit of service generates revenue', he: 'לספק יותר פרוצדורות, בדיקות וביקורים ללא קשר לשיפור התוצאות — כי כל יחידת שירות מייצרת הכנסה' },
              is_correct: true,
            },
            {
              text: { en: 'To coordinate with other physicians to reduce duplicated tests', he: 'לתאם עם רופאים אחרים כדי להפחית בדיקות כפולות' },
              is_correct: false,
            },
          ],
        },
      },
      TERM_MEDICARE: {
        term: { en: 'Medicare', he: 'מדיקר' },
        quiz: {
          question: { en: 'Why was Medicare structured as an insurance program rather than a direct government health service?', he: 'מדוע מדיקר עוצב כתוכנית ביטוח ולא כשירות בריאות ממשלתי ישיר?' },
          options: [
            {
              text: { en: 'Because insurance administration was cheaper than running government hospitals', he: 'כי ניהול ביטוח היה זול יותר מהפעלת בתי חולים ממשלתיים' },
              is_correct: false,
            },
            {
              text: { en: 'The AMA demanded fee-for-service reimbursement and physician autonomy as conditions for not blocking the bill — so the program was designed around the existing private-practice structure', he: 'ה-AMA דרשה החזר תשלום עבור שירות ואוטונומיה רפואית כתנאים לאי-חסימת החוק — לכן התוכנית עוצבה סביב מבנה הפרקטיקה הפרטית הקיים' },
              is_correct: true,
            },
            {
              text: { en: 'Congress believed private insurance companies were more efficient than government at managing healthcare claims', he: 'הקונגרס האמין שחברות ביטוח פרטיות יעילות יותר מהממשלה בניהול תביעות בריאות' },
              is_correct: false,
            },
          ],
        },
      },
      TERM_HMO: {
        term: { en: 'Health Maintenance Organization (HMO)', he: 'ארגון תחזוקת בריאות (HMO)' },
        quiz: {
          question: { en: 'What was the core theory behind the HMO Act of 1973?', he: 'מה הייתה התיאוריה המרכזית מאחורי חוק ה-HMO משנת 1973?' },
          options: [
            {
              text: { en: 'That government price controls on hospitals would reduce insurance premiums', he: 'שפיקוח ממשלתי על מחירים בבתי חולים יפחית את פרמיות הביטוח' },
              is_correct: false,
            },
            {
              text: { en: 'That prepaid group practice would align physician incentives with keeping patients healthy rather than maximizing procedures', he: 'שפרקטיקה קבוצתית בתשלום מוקדם תיישר את תמריצי הרופאים עם שמירה על בריאות המטופלים במקום מיקסום פרוצדורות' },
              is_correct: true,
            },
            {
              text: { en: 'That large employer groups could negotiate lower rates than individuals — creating market-based cost competition', he: 'שקבוצות מעסיקים גדולות יכולות לנהל משא ומתן על תעריפים נמוכים יותר מאנשים פרטיים — ויצרו תחרות עלויות מבוססת שוק' },
              is_correct: false,
            },
          ],
        },
      },
      TERM_ERISA: {
        term: { en: 'ERISA preemption', he: 'עקיפת מדינות על ידי ERISA' },
        quiz: {
          question: { en: 'How did ERISA (1974) accidentally reshape the health insurance landscape?', he: 'כיצד ERISA (1974) עיצב מחדש במקרה את נוף ביטוח הבריאות?' },
          options: [
            {
              text: { en: 'By creating a federal mandate that all employers with more than 50 workers offer health coverage', he: 'על ידי יצירת מנדט פדרלי שכל המעסיקים עם יותר מ-50 עובדים יציעו כיסוי בריאות' },
              is_correct: false,
            },
            {
              text: { en: 'Its preemption clause shielded self-insured employer plans from state insurance regulation — letting large employers design benefits without state mandates, consumer protections, or premium taxes', he: 'סעיף העקיפה שלו הגן על תוכניות מעסיקים שמבטחים עצמם מרגולציית ביטוח מדינתית — אפשר למעסיקים גדולים לעצב הטבות ללא מנדטים מדינתיים, הגנות צרכנים, או מסי פרמיה' },
              is_correct: true,
            },
            {
              text: { en: 'By establishing the first federal reinsurance program for catastrophic health claims', he: 'על ידי הקמת תוכנית ביטוח-משנה פדרלית ראשונה לתביעות בריאות קטסטרופליות' },
              is_correct: false,
            },
          ],
        },
      },
      TERM_INDIVIDUAL_MANDATE: {
        term: { en: 'individual mandate', he: 'מנדט אישי' },
        quiz: {
          question: { en: 'Why did the ACA include an individual mandate to purchase insurance?', he: 'מדוע ה-ACA כלל מנדט אישי לרכישת ביטוח?' },
          options: [
            {
              text: { en: 'To raise revenue for the federal government through penalty payments', he: 'כדי לגייס הכנסות לממשל הפדרלי דרך תשלומי קנסות' },
              is_correct: false,
            },
            {
              text: { en: 'Because banning pre-existing condition denials without a mandate would let healthy people wait until sick to buy insurance — causing a premium death spiral', he: 'כי איסור על דחיית תנאים קודמים ללא מנדט יאפשר לאנשים בריאים לחכות עד שיחלו כדי לקנות ביטוח — וגרימת ספירלת מוות של פרמיות' },
              is_correct: true,
            },
            {
              text: { en: 'To guarantee minimum enrollment levels that insurers needed to enter state exchanges', he: 'כדי להבטיח רמות הרשמה מינימליות שהמבטחים היו צריכים כדי להיכנס לבורסות המדינה' },
              is_correct: false,
            },
          ],
        },
      },
      TERM_MEDICAID_GAP: {
        term: { en: 'Medicaid coverage gap', he: 'פער כיסוי מדיקייד' },
        quiz: {
          question: { en: 'What created the Medicaid coverage gap after the ACA passed?', he: 'מה יצר את פער כיסוי המדיקייד לאחר מעבר ה-ACA?' },
          options: [
            {
              text: { en: 'Congress excluded childless adults from Medicaid eligibility in the original ACA text', he: 'הקונגרס אסר על זכאות מדיקייד למבוגרים ללא ילדים בטקסט המקורי של ה-ACA' },
              is_correct: false,
            },
            {
              text: { en: 'NFIB v. Sebelius (2012) made Medicaid expansion optional — states that refused left residents earning below the subsidy threshold with neither Medicaid nor exchange subsidies', he: 'NFIB נ\' סבליוס (2012) הפך את הרחבת מדיקייד לאופציונלית — מדינות שסירבו השאירו תושבים שהרוויחו מתחת לסף הסובסידיה ללא מדיקייד ולא סובסידיות בורסה' },
              is_correct: true,
            },
            {
              text: { en: 'Budget sequestration in 2013 cut federal Medicaid matching funds below the level needed for expansion', he: 'הסדר ה-sequestration בתקציב 2013 קיצץ את כספי ההתאמה הפדרליים של מדיקייד מתחת לרמה הנדרשת להרחבה' },
              is_correct: false,
            },
          ],
        },
      },
    },
  },
};

// Derived helpers
export const eraOrder = ['E_GILDED', 'E_PROGRESSIVE', 'E_NEW_DEAL', 'E_GREAT_SOCIETY', 'E_MANAGED_CARE', 'E_ACA_ERA'] as const;
export type EraId = typeof eraOrder[number];
