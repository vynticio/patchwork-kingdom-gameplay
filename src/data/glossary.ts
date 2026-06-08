import type { GlossaryTerm } from '../types';

export const glossaryTerms: Record<string, GlossaryTerm> = {
  TERM_PATENT_MEDICINE: {
    term: { en: 'patent medicine', he: 'תרופת פטנט' },
    gloss: { en: 'A bottled remedy sold by brand name with its ingredients kept secret — often mostly alcohol, opium, or cocaine.', he: 'תרופה בבקבוק הנמכרת בשם מותג כשרכיביה נשמרים בסוד — לעתים קרובות בעיקר אלכוהול, אופיום או קוקאין.' },
    structural_role: { en: 'With no agency to test or label drugs, this unregulated trade set the baseline the first reformers had to fight.', he: 'בהיעדר רשות לבדוק או לתייג תרופות, סחר בלתי-מפוקח זה קבע את קו הבסיס שהמתקנים הראשונים נאלצו להיאבק בו.' },
    context_guess: {
      options: [
        { text: { en: 'An official medicine tested and approved by the government', he: 'תרופה רשמית שנבדקה ואושרה על ידי הממשלה' }, is_plausible_reading: false },
        { text: { en: 'A branded remedy sold with no proof of what is inside', he: 'תרופה ממותגת הנמכרת ללא הוכחה מה יש בתוכה' }, is_plausible_reading: true },
        { text: { en: 'A prescription written by a licensed physician', he: 'מרשם שנכתב על ידי רופא מורשה' }, is_plausible_reading: false },
      ],
    },
    quiz: {
      question: { en: 'Given the era\'s structural conditions, why could the patent-medicine trade grow to $75 million a year unchecked?', he: 'בהינתן התנאים המבניים של התקופה, מדוע יכלה תעשיית תרופות הפטנט לצמוח ל-75 מיליון דולר בשנה ללא בקרה?' },
      options: [
        {
          text: { en: 'Manufacturers were uniquely dishonest profiteers preying on a gullible public', he: 'היצרנים היו רודפי בצע חסרי יושר במיוחד שטרפו על ציבור תמים' },
          is_correct: false,
        },
        {
          text: { en: 'No federal authority existed to require ingredient disclosure or test safety — the absence of any regulatory patch left the market entirely self-governing', he: 'לא הייתה רשות פדרלית שתחייב גילוי רכיבים או בדיקת בטיחות — היעדר כל טלאי רגולטורי הותיר את השוק שולט בעצמו לחלוטין' },
          is_correct: true,
        },
        {
          text: { en: 'Ordinary people had no access to trained physicians, so they had no alternative', he: 'לאנשים רגילים לא הייתה גישה לרופאים מוסמכים, כך שלא הייתה להם חלופה' },
          is_correct: false,
        },
      ],
    },
  },
  TERM_FLEXNER: {
    term: { en: 'Flexner Report', he: 'דוח פלקסנר' },
    gloss: { en: 'A 1910 report that judged US medical schools and pushed to close most of them in favor of one elite training model.', he: 'דוח משנת 1910 ששפט את בתי הספר לרפואה בארה"ב ודחף לסגור את רובם לטובת מודל הכשרה עילית אחד.' },
    structural_role: { en: 'It let the organized profession shrink the supply of doctors — raising their status and locking in a scarcity that still shapes access.', he: 'הוא איפשר למקצוע המאורגן לצמצם את היצע הרופאים — להעלות את מעמדם ולנעול מחסור שעדיין מעצב את הנגישות.' },
    context_guess: {
      options: [
        { text: { en: 'A survey praising the variety of American medical schools', he: 'סקר המשבח את מגוון בתי הספר לרפואה באמריקה' }, is_plausible_reading: false },
        { text: { en: 'A report used to close most medical schools and standardize the rest', he: 'דוח ששימש לסגירת רוב בתי הספר לרפואה ולתקנון השאר' }, is_plausible_reading: true },
        { text: { en: 'A federal law that nationalized medical training', he: 'חוק פדרלי שהלאים את ההכשרה הרפואית' }, is_plausible_reading: false },
      ],
    },
    quiz: {
      question: { en: 'Why did the Flexner Report\'s call to close most US medical schools succeed so completely?', he: 'מדוע הצליחה כל כך קריאת דוח פלקסנר לסגור את רוב בתי הספר לרפואה בארה"ב?' },
      options: [
        {
          text: { en: 'Reformers were finally brave enough to stand up to corrupt diploma mills', he: 'המתקנים היו סוף-סוף אמיצים מספיק כדי להתעמת עם מפעלי תעודות מושחתים' },
          is_correct: false,
        },
        {
          text: { en: 'It aligned with the organized profession\'s structural interest in restricting physician supply — fewer doctors meant higher status and incomes — and elite philanthropic money backed it with no public body to counterbalance', he: 'הוא תאם את האינטרס המבני של המקצוע המאורגן בהגבלת היצע הרופאים — פחות רופאים פירושו מעמד והכנסה גבוהים יותר — וכסף נדבנות עילית גיבה אותו ללא גוף ציבורי מאזן', },
          is_correct: true,
        },
        {
          text: { en: 'A new federal licensing law enforced its recommendations nationwide', he: 'חוק רישוי פדרלי חדש אכף את המלצותיו ברחבי המדינה' },
          is_correct: false,
        },
      ],
    },
  },
  TERM_STRUCTURAL_DEBT: {
    term: { en: 'structural debt', he: 'חוב מבני' },
    gloss: { en: 'An old institutional arrangement that outlives its original reason and quietly limits what later choices are even possible.', he: 'הסדר מוסדי ישן ששורד מעבר לסיבתו המקורית ומגביל בשקט אילו בחירות מאוחרות בכלל אפשריות.' },
    structural_role: { en: 'This is the lens of the entire game — every patch you watch get applied becomes part of it.', he: 'זו העדשה של המשחק כולו — כל טלאי שאתה רואה מוחל הופך לחלק ממנו.' },
    context_guess: {
      options: [
        { text: { en: 'Money a hospital still owes on its buildings', he: 'כסף שבית חולים עדיין חייב על מבניו' }, is_plausible_reading: false },
        { text: { en: 'A past decision that constrains today\'s options long after its reason is gone', he: 'החלטה מהעבר שמגבילה את האפשרויות של היום זמן רב לאחר שסיבתה חלפה' }, is_plausible_reading: true },
        { text: { en: 'A policy everyone now agrees was simply a mistake', he: 'מדיניות שכולם מסכימים כעת שהייתה פשוט טעות' }, is_plausible_reading: false },
      ],
    },
    quiz: {
      question: { en: 'What makes an institutional arrangement count as "structural debt" rather than just an old policy?', he: 'מה הופך הסדר מוסדי ל"חוב מבני" ולא סתם מדיניות ישנה?' },
      options: [
        {
          text: { en: 'It was, in hindsight, a mistake that everyone now agrees should be undone', he: 'בדיעבד הוא היה טעות שכולם מסכימים כעת שיש לבטל' },
          is_correct: false,
        },
        {
          text: { en: 'It persists and constrains future choices long after the conditions that created it are gone — later actors inherit it without ever having chosen it', he: 'הוא נמשך ומגביל בחירות עתידיות זמן רב לאחר שהתנאים שיצרו אותו חלפו — שחקנים מאוחרים יורשים אותו מבלי שבחרו בו מעולם' },
          is_correct: true,
        },
        {
          text: { en: 'It is the monetary cost a government still owes for past health programs', he: 'זו העלות הכספית שממשלה עדיין חייבת עבור תוכניות בריאות מהעבר' },
          is_correct: false,
        },
      ],
    },
  },
  TERM_AALL: {
    term: { en: 'compulsory health insurance', he: 'ביטוח בריאות חובה' },
    gloss: { en: 'Government-required health coverage for workers — proposed in the United States in the 1910s and defeated.', he: 'כיסוי בריאות נדרש-בחוק לעובדים — הוצע בארה"ב בשנות ה-10 של המאה ה-20 ונדחה.' },
    structural_role: { en: 'Its defeat — opposed even by labor — left the US without the public insurance baseline other nations built.', he: 'תבוסתו — שאף העבודה התנגדה לה — הותירה את ארה"ב ללא קו הבסיס של ביטוח ציבורי שמדינות אחרות בנו.' },
    context_guess: {
      options: [
        { text: { en: 'Optional coverage employers could choose to offer', he: 'כיסוי אופציונלי שמעסיקים יכלו לבחור להציע' }, is_plausible_reading: false },
        { text: { en: 'Government-mandated coverage for workers', he: 'כיסוי שהוטל על ידי הממשלה לעובדים' }, is_plausible_reading: true },
        { text: { en: 'Insurance available only to the elderly', he: 'ביטוח הזמין רק לקשישים' }, is_plausible_reading: false },
      ],
    },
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
    gloss: { en: 'Health coverage you get through your job, rather than buying it yourself or getting it from the government.', he: 'כיסוי בריאות שאתה מקבל דרך מקום העבודה שלך, במקום לקנות אותו בעצמך או לקבלו מהממשלה.' },
    structural_role: { en: 'A WWII tax accident made this the US default — the patch that explains why losing a job means losing coverage.', he: 'תאונת מס במלחמת העולם השנייה הפכה זאת לברירת המחדל בארה"ב — הטלאי שמסביר מדוע אובדן עבודה פירושו אובדן כיסוי.' },
    context_guess: {
      options: [
        { text: { en: 'Insurance bought directly by each individual', he: 'ביטוח הנרכש ישירות על ידי כל אדם' }, is_plausible_reading: false },
        { text: { en: 'Coverage provided to you through your workplace', he: 'כיסוי הניתן לך דרך מקום העבודה שלך' }, is_plausible_reading: true },
        { text: { en: 'A government insurance program for veterans', he: 'תוכנית ביטוח ממשלתית לחיילים משוחררים' }, is_plausible_reading: false },
      ],
    },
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
    gloss: { en: 'A 1905 Supreme Court ruling that a state may require vaccination for public health, even over an individual\'s objection.', he: 'פסיקת בית המשפט העליון משנת 1905 שמדינה רשאית לחייב חיסון למען בריאות הציבור, אף על פני התנגדות הפרט.' },
    structural_role: { en: 'It established state "police power" over health — the lever the US used in place of any federal authority.', he: 'היא ביססה את "סמכות השיטור" של המדינה על בריאות — המנוף שארה"ב השתמשה בו במקום כל רשות פדרלית.' },
    context_guess: {
      options: [
        { text: { en: 'A ruling that individuals may always refuse treatment', he: 'פסיקה שאנשים רשאים תמיד לסרב לטיפול' }, is_plausible_reading: false },
        { text: { en: 'A ruling that states may mandate vaccination for public welfare', he: 'פסיקה שמדינות רשאיות לחייב חיסון לרווחת הציבור' }, is_plausible_reading: true },
        { text: { en: 'A ruling giving the federal government control of health', he: 'פסיקה המעניקה לממשל הפדרלי שליטה על בריאות' }, is_plausible_reading: false },
      ],
    },
    quiz: {
      question: { en: 'Given the structural conditions of the era, which pressure best explains why the Court upheld compulsory vaccination over individual liberty?', he: 'בהינתן התנאים המבניים של התקופה, איזה לחץ מסביר בצורה הטובה ביותר מדוע בית המשפט אישר חיסון חובה על פני חירות הפרט?' },
      options: [
        {
          text: { en: 'The justices personally valued public health more than they valued individual freedom', he: 'השופטים העריכו אישית את בריאות הציבור יותר מאשר את חירות הפרט' },
          is_correct: false,
        },
        {
          text: { en: 'With no federal health authority and epidemics crossing state lines, state police power was the only enforceable tool the structure left open — the Court ratified the lever that already existed', he: 'בהיעדר רשות בריאות פדרלית ומגפות החוצות גבולות בין מדינות, סמכות השיטור של המדינה הייתה הכלי האכיף היחיד שהמבנה הותיר פתוח — בית המשפט אישרר את המנוף שכבר היה קיים' },
          is_correct: true,
        },
        {
          text: { en: 'Federal public-health law already required the states to comply', he: 'חוק בריאות הציבור הפדרלי כבר חייב את המדינות לציית' },
          is_correct: false,
        },
      ],
    },
  },
  TERM_BLUE_CROSS: {
    term: { en: 'Blue Cross', he: 'בלו קרוס' },
    gloss: { en: 'An early prepaid hospital plan — you pay a small monthly fee, and the hospital covers your stay if you need one.', he: 'תוכנית בית חולים מוקדמת בתשלום מראש — אתה משלם דמי מנוי חודשיים קטנים, ובית החולים מכסה את שהותך אם תזדקק לה.' },
    structural_role: { en: 'Born to keep Depression-era hospitals solvent, it normalized private insurance before any public system existed.', he: 'נולדה כדי לשמור על כושר הפירעון של בתי חולים בתקופת השפל, היא הפכה ביטוח פרטי לנורמה לפני שהתקיימה מערכת ציבורית כלשהי.' },
    context_guess: {
      options: [
        { text: { en: 'A charity giving free care to the poor', he: 'צדקה הנותנת טיפול חינם לעניים' }, is_plausible_reading: false },
        { text: { en: 'A monthly-fee plan guaranteeing hospitals steady income', he: 'תוכנית דמי-מנוי חודשיים המבטיחה לבתי חולים הכנסה יציבה' }, is_plausible_reading: true },
        { text: { en: 'A government insurance program', he: 'תוכנית ביטוח ממשלתית' }, is_plausible_reading: false },
      ],
    },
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
    gloss: { en: 'Paying doctors for each separate test, visit, or procedure — rather than for keeping you healthy.', he: 'תשלום לרופאים עבור כל בדיקה, ביקור או פרוצדורה בנפרד — במקום עבור שמירה על בריאותך.' },
    structural_role: { en: 'This payment rule rewards doing more, not doing better — the cost engine later reforms keep trying to defuse.', he: 'כלל תשלום זה מתגמל עשייה רבה יותר, לא טובה יותר — מנוע העלויות שרפורמות מאוחרות ממשיכות לנסות לנטרל.' },
    context_guess: {
      options: [
        { text: { en: 'Paying doctors a flat salary regardless of work done', he: 'תשלום לרופאים משכורת קבועה ללא קשר לעבודה' }, is_plausible_reading: false },
        { text: { en: 'Paying for each individual procedure or visit', he: 'תשלום עבור כל פרוצדורה או ביקור בנפרד' }, is_plausible_reading: true },
        { text: { en: 'Paying only when the patient actually gets better', he: 'תשלום רק כשהמטופל באמת מבריא' }, is_plausible_reading: false },
      ],
    },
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
    gloss: { en: 'The federal health-insurance program for Americans aged 65 and older, created in 1965.', he: 'תוכנית ביטוח הבריאות הפדרלית לאמריקאים בני 65 ומעלה, שנוצרה ב-1965.' },
    structural_role: { en: 'To pass it, the government built it around existing private practice and fee-for-service — entrenching both.', he: 'כדי להעבירה, הממשלה בנתה אותה סביב הפרקטיקה הפרטית הקיימת והתשלום-עבור-שירות — והשרישה את שניהם.' },
    context_guess: {
      options: [
        { text: { en: 'Insurance for low-income children', he: 'ביטוח לילדים ממשפחות מעוטות הכנסה' }, is_plausible_reading: false },
        { text: { en: 'Federal insurance for people aged 65 and older', he: 'ביטוח פדרלי לאנשים בני 65 ומעלה' }, is_plausible_reading: true },
        { text: { en: 'A private insurer that only covers retirees', he: 'מבטח פרטי המכסה רק גמלאים' }, is_plausible_reading: false },
      ],
    },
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
    gloss: { en: 'A health plan that pays a group of providers a fixed amount to keep you well, instead of per procedure.', he: 'תוכנית בריאות המשלמת לקבוצת ספקים סכום קבוע כדי לשמור על בריאותך, במקום לפי פרוצדורה.' },
    structural_role: { en: 'Designed to flip the fee-for-service incentive — the first big attempt to make "keep patients healthy" the profitable choice.', he: 'נועדה להפוך את תמריץ התשלום-עבור-שירות — הניסיון הגדול הראשון להפוך את "שמירה על בריאות המטופלים" לבחירה הרווחית.' },
    context_guess: {
      options: [
        { text: { en: 'A hospital that only treats emergencies', he: 'בית חולים המטפל רק במקרי חירום' }, is_plausible_reading: false },
        { text: { en: 'A plan paying providers to keep you healthy, not per procedure', he: 'תוכנית המשלמת לספקים לשמור על בריאותך, לא לפי פרוצדורה' }, is_plausible_reading: true },
        { text: { en: 'A government board that sets hospital prices', he: 'ועדה ממשלתית הקובעת מחירי בתי חולים' }, is_plausible_reading: false },
      ],
    },
    quiz: {
      question: { en: 'Which earlier structural patch was the HMO model built to counteract?', he: 'איזה טלאי מבני קודם נועד מודל ה-HMO לנטרל?' },
      options: [
        {
          text: { en: 'Doctors had simply grown greedy and needed to be policed', he: 'הרופאים פשוט נעשו חמדנים והיה צורך לפקח עליהם' },
          is_correct: false,
        },
        {
          text: { en: 'The fee-for-service incentive — paying physicians per procedure drove costs up without improving outcomes, so prepaid group practice was meant to flip the incentive toward keeping patients healthy', he: 'תמריץ התשלום-עבור-שירות — תשלום לרופאים לפי פרוצדורה העלה עלויות מבלי לשפר תוצאות, ולכן פרקטיקה קבוצתית בתשלום מוקדם נועדה להפוך את התמריץ לכיוון שמירה על בריאות המטופלים' },
          is_correct: true,
        },
        {
          text: { en: 'The employer-group discount, which individuals could not match', he: 'הנחת קבוצת המעסיקים, שאנשים פרטיים לא יכלו להשתוות אליה' },
          is_correct: false,
        },
      ],
    },
  },
  TERM_ERISA: {
    term: { en: 'ERISA preemption', he: 'עקיפת מדינות על ידי ERISA' },
    gloss: { en: 'A 1974 law\'s clause that shields employer health plans from state insurance rules.', he: 'סעיף בחוק משנת 1974 המגן על תוכניות בריאות של מעסיקים מפני כללי ביטוח מדינתיים.' },
    structural_role: { en: 'It quietly handed large employers a way to design benefits free of state mandates — fragmenting regulation for decades.', he: 'הוא העניק בשקט למעסיקים גדולים דרך לעצב הטבות ללא מנדטים מדינתיים — ופיצל את הרגולציה למשך עשורים.' },
    context_guess: {
      options: [
        { text: { en: 'A law requiring every employer to offer coverage', he: 'חוק המחייב כל מעסיק להציע כיסוי' }, is_plausible_reading: false },
        { text: { en: 'A clause exempting employer plans from state insurance rules', he: 'סעיף הפוטר תוכניות מעסיקים מכללי ביטוח מדינתיים' }, is_plausible_reading: true },
        { text: { en: 'A federal fund that reinsures very large claims', he: 'קרן פדרלית המבטחת-משנה תביעות גדולות מאוד' }, is_plausible_reading: false },
      ],
    },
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
    gloss: { en: 'A rule requiring people to carry health insurance or pay a penalty.', he: 'כלל המחייב אנשים להחזיק ביטוח בריאות או לשלם קנס.' },
    structural_role: { en: 'It existed to stop people waiting until sick to buy in — the patch holding the ACA\'s coverage rules together.', he: 'הוא נועד למנוע מאנשים לחכות עד שיחלו כדי להצטרף — הטלאי שמחזיק יחד את כללי הכיסוי של ה-ACA.' },
    context_guess: {
      options: [
        { text: { en: 'A tax charged to insurance companies', he: 'מס המוטל על חברות ביטוח' }, is_plausible_reading: false },
        { text: { en: 'A requirement that individuals carry insurance or pay a penalty', he: 'דרישה שאנשים יחזיקו ביטוח או ישלמו קנס' }, is_plausible_reading: true },
        { text: { en: 'A minimum enrollment quota imposed on insurers', he: 'מכסת הרשמה מינימלית המוטלת על מבטחים' }, is_plausible_reading: false },
      ],
    },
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
    gloss: { en: 'The hole where people are too poor for ACA subsidies but live in a state that refused to expand Medicaid — so they get neither.', he: 'החור שבו אנשים עניים מדי לסובסידיות ה-ACA אך חיים במדינה שסירבה להרחיב את מדיקייד — כך שאינם מקבלים אף אחד מהם.' },
    structural_role: { en: 'Two patches colliding: subsidies assumed Medicaid would cover the poorest, until a ruling made expansion optional.', he: 'שני טלאים מתנגשים: הסובסידיות הניחו שמדיקייד יכסה את העניים ביותר, עד שפסיקה הפכה את ההרחבה לאופציונלית.' },
    context_guess: {
      options: [
        { text: { en: 'A waiting period before Medicaid benefits begin', he: 'תקופת המתנה לפני שהטבות מדיקייד מתחילות' }, is_plausible_reading: false },
        { text: { en: 'People too poor for subsidies but in states that refused Medicaid expansion', he: 'אנשים עניים מדי לסובסידיות אך במדינות שסירבו להרחבת מדיקייד' }, is_plausible_reading: true },
        { text: { en: 'A cap on how much Medicaid pays per person', he: 'תקרה על כמה שמדיקייד משלם לאדם' }, is_plausible_reading: false },
      ],
    },
    quiz: {
      question: { en: 'Why did making Medicaid expansion "optional" produce a coverage gap rather than just slower expansion?', he: 'מדוע הפיכת הרחבת המדיקייד ל"אופציונלית" יצרה פער כיסוי ולא רק הרחבה איטית יותר?' },
      options: [
        {
          text: { en: 'Congress deliberately wrote the poorest adults out of the law to save money', he: 'הקונגרס בכוונה הוציא את המבוגרים העניים ביותר מהחוק כדי לחסוך כסף' },
          is_correct: false,
        },
        {
          text: { en: 'The ACA built its subsidies assuming the poorest would be covered by Medicaid — so when states refused expansion, people below the poverty line fell beneath the subsidy floor and qualified for neither', he: 'ה-ACA בנה את הסובסידיות שלו בהנחה שהעניים ביותר יכוסו על ידי מדיקייד — ולכן כשמדינות סירבו להרחבה, אנשים מתחת לקו העוני נפלו אל מתחת לרצפת הסובסידיה ולא היו זכאים לאף אחת מהן' },
          is_correct: true,
        },
        {
          text: { en: 'Federal budget cuts reduced the matching funds states needed to expand', he: 'קיצוצי תקציב פדרליים הפחיתו את כספי ההתאמה שמדינות נזקקו להם כדי להתרחב' },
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
