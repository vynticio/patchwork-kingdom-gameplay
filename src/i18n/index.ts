export type Language = 'en' | 'he';

const translations = {
  en: {
    // App
    game_title: 'Patchwork Kingdom',
    game_subtitle: 'A Causal History of American Healthcare',
    lang_toggle: 'עברית',

    // Landing / Player Setup
    setup_tagline: 'A Causal History of American Healthcare',
    setup_pitch_1: 'Six eras. Fifteen real decisions. One system that no one designed.',
    setup_pitch_2: 'Each turn, a genuine historical dilemma is presented — a moment where the outcome was contested. You vote on what you think actually happened. Then the historical record reveals itself, unconditionally.',
    setup_pitch_3: 'You are scored on the quality of your prediction, not on changing history. The patches accumulate. The structural debt compounds. By the end, you will understand why the system is the way it is.',
    setup_players_label: 'WHO\'S PLAYING?',
    setup_player_placeholder: 'Player {n}',
    setup_add_player: '+ Add Player',
    setup_remove_player: 'Remove',
    start_game: 'Begin the Era →',

    // Era Intro
    era_label: 'Era',
    years_label: 'Years',
    theme_label: 'Historical Context',
    proceed_to_dashboard: 'Proceed to Investigation',
    begin_investigation: 'Begin Investigation →',

    // Catalyst Gate
    breaking_news: '⚡ BREAKING HISTORICAL EVENT',
    catalyst_year: 'Year',
    new_widget_unlocked: 'New Dashboard Widget Unlocked',
    dismiss_catalyst: 'Continue to Investigation',

    // Dashboard
    dashboard_title: 'The Investigation Dashboard',
    demographics_tab: 'Demographics',
    charts_tab: 'Historical Charts',
    map_tab: 'Political Geography',
    widgets_tab: 'Unlocked Widgets',
    infant_mortality: 'Infant Mortality Rate',
    life_expectancy: 'Life Expectancy (US)',
    proceed_to_characters: 'Begin This Dilemma',
    dilemma_player_select_title: "Who's Playing This Round?",
    dilemma_player_select_subtitle: 'Choose how many players are participating in this dilemma.',
    player_count_solo: '1 — Solo',
    player_count_two: '2 — Pair',
    player_count_three: '3 — Group',
    us_data: 'United States',
    global_avg: 'Global Average',
    state_info_title: 'State Information',
    political_control: 'Political Control',
    local_regulations: 'Active Regulations',
    no_state_selected: 'Click a state on the map to see details',
    map_markers_label: 'Historical Sites',

    // Metric Panel
    metrics_title: 'National Health System Metrics',
    federal_power: 'Federal Authority',
    labor_protection: 'Labor Protection',
    market_cap: 'Private Market Power',
    debt_index: 'Institutional Debt',
    active_patches: 'Active Structural Patches',

    // Character Registry
    character_title: 'Character Registry — Detective Phase',
    character_subtitle: 'Examine how historical actors have evolved. Identify the structural forces shaping their behavior.',
    symptom_hint_label: 'Analyst Note',
    deduction_label: 'Deduction Challenge',
    submit_deduction: 'Submit Deduction',
    correct_deduction: '✓ Correct Deduction (+{pts} pts)',
    wrong_deduction: '✗ Incorrect Deduction',
    proceed_to_dilemma: 'Proceed to The Dilemma',
    character_evolution: 'Character Evolution',

    // Glossary Quiz
    glossary_quiz_title: 'Historical Term Quiz',
    glossary_correct: 'Correct! +10 points',
    glossary_wrong: 'Incorrect.',
    glossary_close: 'Close',
    clickable_hint: '(click highlighted terms for bonus points)',

    // Dilemma Modal
    dilemma_title: 'The Historical Dilemma',
    dilemma_topic: 'Topic',
    secret_vote_title: 'Secret Historical Judgment',
    secret_vote_subtitle: 'What do you believe actually happened in history?',
    pass_device: 'Pass the device to the next player',
    player_voting: "{name}'s Turn — Cover the Screen",
    your_vote_cast: 'Vote Recorded. Pass the device.',
    reveal_title: 'The Historical Record Reveals…',
    what_happened: 'What Actually Happened',
    structural_debt_label: 'Structural Debt Created',
    patch_applied: 'PATCH APPLIED TO THE SYSTEM',
    metrics_changed: 'National Metrics Shift',
    player_was: 'was',
    correct_guess: 'CORRECT',
    wrong_guess: 'WRONG',
    points_earned: '+{pts} points',
    points_lost: '−{pts} points',
    next_dilemma: 'Next Dilemma',
    end_era: 'End of Era',

    // Score Board
    era_complete: 'Era Complete',
    scoreboard_title: 'Score Report',
    rank_label: 'Rank',
    score_label: 'Score',
    patches_label: 'Active System Patches',
    next_era: 'Proceed to Next Era',
    game_over_title: 'The Final Ledger',
    game_over_subtitle: 'You have navigated two eras of American healthcare history. The patches you allowed define the system future generations inherit.',
    winner_label: 'Historical Champion',
    play_again: 'Start New Game',
    final_metrics: 'Final System State',
  },
  he: {
    // App
    game_title: 'ממלכת הטלאים',
    game_subtitle: 'היסטוריה סיבתית של הבריאות האמריקאית',
    lang_toggle: 'English',

    // Landing / Player Setup
    setup_tagline: 'היסטוריה סיבתית של בריאות אמריקה',
    setup_pitch_1: 'שישה עידנים. חמישה עשר החלטות אמיתיות. מערכת אחת שאף אחד לא תכנן.',
    setup_pitch_2: 'בכל תור מוצגת דילמה היסטורית אמיתית — רגע שבו התוצאה הייתה שנויה במחלוקת. אתם מצביעים על מה שלדעתכם קרה בפועל. ואז הרשומה ההיסטורית מתגלה, ללא תנאי.',
    setup_pitch_3: 'הניקוד שלכם מבוסס על איכות התחזית, לא על שינוי ההיסטוריה. הטלאים מצטברים. החוב המבני מתחזק. בסוף, תבינו למה המערכת היא כפי שהיא.',
    setup_players_label: 'מי משחק?',
    setup_player_placeholder: 'שחקן {n}',
    setup_add_player: '+ הוסף שחקן',
    setup_remove_player: 'הסר',
    start_game: 'פתח את העידן →',

    // Era Intro
    era_label: 'עידן',
    years_label: 'שנים',
    theme_label: 'הקשר היסטורי',
    proceed_to_dashboard: 'המשך לחקירה',
    begin_investigation: 'התחל חקירה ←',

    // Catalyst Gate
    breaking_news: '⚡ אירוע היסטורי מתפרץ',
    catalyst_year: 'שנה',
    new_widget_unlocked: 'ווידג\'ט לוח בקרה חדש נפתח',
    dismiss_catalyst: 'המשך לחקירה',

    // Dashboard
    dashboard_title: 'לוח הבקרה החקירה',
    demographics_tab: 'דמוגרפיה',
    charts_tab: 'גרפים היסטוריים',
    map_tab: 'גיאוגרפיה פוליטית',
    widgets_tab: 'ווידג\'טים שנפתחו',
    infant_mortality: 'תמותת תינוקות',
    life_expectancy: 'תוחלת חיים (ארה"ב)',
    proceed_to_characters: 'התחל דילמה זו',
    dilemma_player_select_title: 'מי משחק בסיבוב הזה?',
    dilemma_player_select_subtitle: 'בחר כמה שחקנים משתתפים בדילמה זו.',
    player_count_solo: '1 — לבד',
    player_count_two: '2 — זוג',
    player_count_three: '3 — קבוצה',
    us_data: 'ארצות הברית',
    global_avg: 'ממוצע עולמי',
    state_info_title: 'מידע מדינה',
    political_control: 'שליטה פוליטית',
    local_regulations: 'תקנות פעילות',
    no_state_selected: 'לחץ על מדינה במפה לפרטים',
    map_markers_label: 'אתרים היסטוריים',

    // Metric Panel
    metrics_title: 'מדדי מערכת הבריאות הלאומית',
    federal_power: 'סמכות פדרלית',
    labor_protection: 'הגנת עבודה',
    market_cap: 'כוח שוק פרטי',
    debt_index: 'חוב מוסדי',
    active_patches: 'טלאי מבנה פעילים',

    // Character Registry
    character_title: 'מאגר דמויות — שלב הבלש',
    character_subtitle: 'בחן כיצד שחקנים היסטוריים התפתחו. זהה את הכוחות המבניים המעצבים את התנהגותם.',
    symptom_hint_label: 'הערת אנליסט',
    deduction_label: 'אתגר ניכוי',
    submit_deduction: 'שלח ניכוי',
    correct_deduction: '✓ ניכוי נכון (+{pts} נקודות)',
    wrong_deduction: '✗ ניכוי שגוי',
    proceed_to_dilemma: 'המשך לדילמה',
    character_evolution: 'התפתחות דמות',

    // Glossary Quiz
    glossary_quiz_title: 'חידון מונח היסטורי',
    glossary_correct: 'נכון! +10 נקודות',
    glossary_wrong: 'שגוי.',
    glossary_close: 'סגור',
    clickable_hint: '(לחץ על מונחים מסומנים לנקודות בונוס)',

    // Dilemma Modal
    dilemma_title: 'הדילמה ההיסטורית',
    dilemma_topic: 'נושא',
    secret_vote_title: 'שיפוט היסטורי סודי',
    secret_vote_subtitle: 'מה אתה מאמין שקרה באמת בהיסטוריה?',
    pass_device: 'העבר את המכשיר לשחקן הבא',
    player_voting: 'תורו של {name} — כסה את המסך',
    your_vote_cast: 'הצבעה נרשמה. העבר את המכשיר.',
    reveal_title: 'הרשומה ההיסטורית מגלה…',
    what_happened: 'מה שקרה באמת',
    structural_debt_label: 'חוב מבני שנוצר',
    patch_applied: 'טלאי הוחל על המערכת',
    metrics_changed: 'שינוי במדדים לאומיים',
    player_was: 'היה',
    correct_guess: 'נכון',
    wrong_guess: 'שגוי',
    points_earned: '+{pts} נקודות',
    points_lost: '−{pts} נקודות',
    next_dilemma: 'דילמה הבאה',
    end_era: 'סוף עידן',

    // Score Board
    era_complete: 'העידן הסתיים',
    scoreboard_title: 'דוח ניקוד',
    rank_label: 'דירוג',
    score_label: 'ניקוד',
    patches_label: 'טלאי מערכת פעילים',
    next_era: 'המשך לעידן הבא',
    game_over_title: 'הספר הסופי',
    game_over_subtitle: 'ניווטת שני עידנים של היסטוריית הבריאות האמריקאית. הטלאים שאפשרת מגדירים את המערכת שהדורות הבאים יורשים.',
    winner_label: 'אלוף היסטורי',
    play_again: 'התחל משחק חדש',
    final_metrics: 'מצב מערכת סופי',
  },
} as const;

export type TranslationKey = keyof typeof translations.en;

export function useT(lang: Language) {
  return function t(key: TranslationKey, vars?: Record<string, string | number>): string {
    const str = translations[lang][key] as string ?? translations.en[key] as string ?? key;
    if (!vars) return str;
    return Object.entries(vars).reduce(
      (s, [k, v]) => s.replace(`{${k}}`, String(v)),
      str
    );
  };
}
