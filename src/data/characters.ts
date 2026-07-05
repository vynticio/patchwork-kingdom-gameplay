import type { Character } from '../types';

export const characters: Record<string, Character> = {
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
      },
      E_PROGRESSIVE: {
        displayed_name: { en: 'Dr. E. Ward, AMA Standards Committee Member', he: 'ד"ר א. וורד, חבר ועדת הסטנדרטים של ה-AMA' },
        avatar_emoji: '⚕️',
        meta_vibe: { en: 'Regulatory Gatekeeper', he: 'שומר הסף הרגולטורי' },
        symptom_hint: {
          en: 'He now wears a respectable suit and quotes the Flexner Report — but who funds his committee?',
          he: 'כיום הוא לובש חליפה מכובדת ומצטט את דוח פלקסנר — אבל מי מממן את ועדתו?',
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
      },
      E_GREAT_SOCIETY: {
        displayed_name: { en: 'Dr. Donovan Ward, AMA President — Operation Coffee Cup', he: 'ד"ר דונובן וורד, נשיא AMA — מבצע כוס הקפה' },
        avatar_emoji: '☕',
        meta_vibe: { en: 'Covert Resistance Commander', he: 'מפקד התנגדות סמויה' },
        symptom_hint: {
          en: "He mailed a record album to every physician's wife in America with instructions to host coffee parties and write 'spontaneous' letters to Congress.",
          he: "הוא שלח אלבום תקליטים לכל אשת רופא באמריקה עם הוראות לארח מסיבות קפה ולכתוב מכתבים 'ספונטניים' לקונגרס.",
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
      },
      E_ACA_ERA: {
        displayed_name: { en: 'Angela Braly, WellPoint / Anthem CEO', he: 'אנג\'לה בראלי, מנכ"לית WellPoint/Anthem' },
        avatar_emoji: '🏢',
        meta_vibe: { en: 'Reform Captor', he: 'כובשת הרפורמה' },
        symptom_hint: {
          en: "She no longer fights reform — she shapes it. The individual mandate requiring everyone to buy her product is the insurance industry's greatest legislative victory.",
          he: "היא כבר לא נלחמת ברפורמה — היא מעצבת אותה. מנדט הפרט המחייב כולם לקנות את מוצרה הוא הניצחון החקיקתי הגדול ביותר של תעשיית הביטוח.",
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
      },
      E_PROGRESSIVE: {
        displayed_name: { en: 'Samuel Greaves Jr., AALL Health Insurance Advocate', he: "סמואל גריבס ג'וניור, תומך ביטוח בריאות AALL" },
        avatar_emoji: '📋',
        meta_vibe: { en: 'Progressive Pragmatist', he: 'פרגמטיסט פרוגרסיבי' },
        symptom_hint: {
          en: 'He now carries a draft bill for compulsory health insurance — a bill that will be buried without a vote.',
          he: 'הוא נושא כיום טיוטת הצעת חוק לביטוח בריאות חובה — הצעת חוק שתיקבר ללא הצבעה.',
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
      },
      E_GREAT_SOCIETY: {
        displayed_name: { en: 'Andrew Biemiller, AFL-CIO Legislative Director', he: 'אנדרו ביאמילר, מנהל חקיקה AFL-CIO' },
        avatar_emoji: '🤝',
        meta_vibe: { en: 'Medicare Champion, Two-Tier Defender', he: 'אלוף מדיקר, מגן שתי-שכבות' },
        symptom_hint: {
          en: "He's the primary organizational force behind Medicare. But he does not push to extend Medicare to working-age adults — his members already have union-negotiated coverage.",
          he: 'הוא הכוח הארגוני העיקרי מאחורי מדיקר. אך הוא לא דוחף להרחיב מדיקר למבוגרים בגיל עבודה — לחבריו כבר יש כיסוי מאוגד.',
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
      },
      E_ACA_ERA: {
        displayed_name: { en: 'Jacob Hacker, Yale Political Scientist', he: "ג'ייקוב הקר, מדען פוליטי, יל" },
        avatar_emoji: '🎓',
        meta_vibe: { en: 'Structural Orphan', he: 'יתום מבני' },
        symptom_hint: {
          en: "He coined 'public option' from a think tank. He has never negotiated a union contract. Labor's interest now speaks through policy papers, not picket lines.",
          he: "הוא טבע 'אפשרות ציבורית' ממכון מחקר. הוא מעולם לא ניהל משא ומתן על חוזה איגודי. עניין העבודה כיום מדבר דרך מסמכי מדיניות, לא קווי שביתה.",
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
      },
      E_PROGRESSIVE: {
        displayed_name: { en: 'National Manufacturers Association', he: 'עמותת היצרנים הלאומית' },
        avatar_emoji: '🏭',
        meta_vibe: { en: 'Anti-Regulation Lobby', he: 'לובי נגד רגולציה' },
        symptom_hint: {
          en: "They've traded steam engines for lobbying power — and they oppose the AALL bill fiercely.",
          he: 'הם המירו מנועי קיטור בכוח לובינג — והם מתנגדים בחריפות להצעת החוק של ה-AALL.',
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
      },
      E_GREAT_SOCIETY: {
        displayed_name: { en: 'Dr. Thomas Frist Sr., HCA Co-Founder', he: 'ד"ר תומאס פריסט בכיר, מייסד-שותף HCA' },
        avatar_emoji: '🏥',
        meta_vibe: { en: 'Hospital Corporatizer', he: 'מאגד בתי חולים' },
        symptom_hint: {
          en: 'He was a heart surgeon who noticed Medicare paid better than private insurance. He founded the Hospital Corporation of America in 1968 and took it public the next year.',
          he: 'הוא היה מנתח לב שהבחין שמדיקר שילם טוב יותר מביטוח פרטי. הוא ייסד את תאגיד בתי החולים של אמריקה ב-1968 והעביר אותו להנפקה ציבורית בשנה שלאחר מכן.',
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
      },
      E_ACA_ERA: {
        displayed_name: { en: 'KKR & Blackstone — Healthcare Divisions', he: 'KKR ובלקסטון — חטיבות בריאות' },
        avatar_emoji: '📊',
        meta_vibe: { en: 'Financial Engineer', he: 'מהנדס פיננסי' },
        symptom_hint: {
          en: "They never built a hospital. They buy the billing companies, the physician groups, the staffing agencies. The patient never sees their name on the door.",
          he: 'הם מעולם לא בנו בית חולים. הם קונים את חברות החיוב, קבוצות הרופאים, סוכנויות כוח אדם. המטופל לעולם לא רואה את שמם על הדלת.',
        },
      },
    },
  },
};
