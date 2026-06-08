import type { GlossaryTerm } from '../types';

export const glossaryTerms: Record<string, GlossaryTerm> = {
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
};

/**
 * Earliest era index at which each term becomes historically active and may be
 * shown. Prevents future-era spoilers (e.g. Medicare, HMO, ERISA in the Gilded
 * Age). Assigned by the history of the concept, not by literal string scans
 * (which false-hit on foreshadowing mentions). Terms absent here default to 0.
 * Era order: 0 Gilded · 1 Progressive · 2 New Deal · 3 Great Society · 4 Managed Care · 5 ACA.
 */
export const glossaryTermUnlockEra: Record<string, number> = {
  TERM_PATENT_MEDICINE: 0,
  TERM_JACOBSON: 0,        // 1905 ruling, cited in the Gilded smallpox reveal
  TERM_STRUCTURAL_DEBT: 0, // foundational meta-concept, taught up front
  TERM_FLEXNER: 1,         // 1910
  TERM_AALL: 1,            // ~1915
  TERM_EMPLOYER_SPONSORED: 2, // WWII wage controls
  TERM_BLUE_CROSS: 2,      // 1929–30s
  TERM_FEE_FOR_SERVICE: 2,
  TERM_MEDICARE: 3,        // 1965
  TERM_HMO: 4,             // 1973
  TERM_ERISA: 4,           // 1974
  TERM_INDIVIDUAL_MANDATE: 5, // ACA
  TERM_MEDICAID_GAP: 5,       // ACA
};
