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
    widgets_active: 'widgets active',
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

    // Era cinematic
    cinematic_tap_to_continue: '— tap anywhere to continue —',
    mini_dashboard_toggle: 'Metrics',

    // Walkthrough
    walkthrough_skip: 'Skip Tutorial',
    walkthrough_next: 'Next →',
    walkthrough_done: 'Got It — Begin →',
    walkthrough_step_label: 'Step {n} of {total}',
    replay_tutorial: 'Replay Tutorial',

    // Step 1: The Game
    wt_s1_title: 'You Are a Historical Analyst',
    wt_s1_body: 'Six eras. Fifteen real decisions. One system no one designed. Each turn, a genuine historical dilemma appears — a moment where the outcome was genuinely contested. You predict what actually happened. The historical record then reveals itself, unconditionally.',

    // Step 2: The Phases
    wt_s2_title: 'Each Round Has Five Phases',
    wt_s2_phase_1_label: '1. Investigation',
    wt_s2_phase_1_desc: 'Study the era dashboard — demographics, charts, political geography.',
    wt_s2_phase_2_label: '2. Character Registry',
    wt_s2_phase_2_desc: 'Examine how historical actors evolved. Deduce why they behave as they do.',
    wt_s2_phase_3_label: '3. The Dilemma',
    wt_s2_phase_3_desc: 'Read the historical dilemma. Each player casts a secret vote.',
    wt_s2_phase_4_label: '4. Reveal',
    wt_s2_phase_4_desc: 'The historical record reveals what actually happened. No exceptions.',
    wt_s2_phase_5_label: '5. Score Report',
    wt_s2_phase_5_desc: 'Points awarded for correct predictions. Structural debt accumulates regardless.',

    // Step 3: Scoring
    wt_s3_title: 'How Scoring Works',
    wt_s3_correct: '+20 pts — Correct prediction',
    wt_s3_wrong: '−10 to −15 pts — Wrong prediction (penalty varies by dilemma)',
    wt_s3_deduction: '+20 pts — Correct character deduction',
    wt_s3_glossary: '+10 pts — Clicking a highlighted term and answering correctly',
    wt_s3_note: 'You cannot change history. You can only develop a better model of how it worked.',

    // Step 4: Structural Debt
    wt_s4_title: 'What is Structural Debt?',
    wt_s4_body: 'Every resolved dilemma leaves a "patch" — an institutional residue that shapes what future actors can and cannot do. These patches accumulate across eras. By the end, the system you see today emerges not from any plan, but from the weight of accumulated patches.',

    // Step 5: The Metrics
    wt_s5_title: 'The Four National Metrics',
    wt_s5_federal_label: 'Federal Authority',
    wt_s5_federal_desc: 'How much centralized power the federal government holds over healthcare.',
    wt_s5_labor_label: 'Labor Protection',
    wt_s5_labor_desc: 'The strength of worker and patient-side bargaining power.',
    wt_s5_market_label: 'Private Market Power',
    wt_s5_market_desc: 'How dominant commercial and private actors are in the system.',
    wt_s5_debt_label: 'Institutional Debt',
    wt_s5_debt_desc: 'Accumulated structural weight from all patches applied so far.',
    wt_s5_tension_note: 'No configuration makes all four metrics good simultaneously. That is the point.',

    // World Comparison
    world_compare_title: 'International Comparison',
    world_compare_countries: 'countries',
    world_compare_their_choice: 'Their Path',
    world_compare_outcome: 'What It Produced',
    world_compare_us: 'United States',

    // GM-1: Default player count
    default_player_count_label: 'Default Players Per Dilemma',
    default_player_count_hint: 'You can adjust this before each individual dilemma.',

    // GM-2: Per-dilemma stepper
    adjusted_from_default: 'Adjusted from default ({default})',

    // GM-3: Party selection
    party_select_title: 'Choose Your Institutional Lens',
    party_select_subtitle: 'Your party shapes your analytical perspective — not your vote. History is unconditional.',
    party_confirm: 'Lock In This Lens →',
    party_pass_device: 'Pass the device to the next player.',
    party_all_selected: 'All players have chosen their lens.',
    party_begin: 'Begin the Investigation →',

    // GM-4: Deduction hot-seat
    deduction_pass_device: 'Pass the device to the next player for deductions.',
    deduction_player_turn: "{name}'s Turn — Deduction Phase",
    deduction_ready: "I'm Ready →",

    // Glossary Panel (PG-2)
    glossary_panel_title: 'Glossary',
    glossary_collecting_for: 'Collecting for:',
    glossary_terms_collected: 'terms',
    glossary_search_placeholder: 'Search terms…',
    glossary_no_results: 'No terms match your search.',
    glossary_panel_toggle: 'Glossary',

    // Timeline Footer
    timeline_return_current: 'Return to current era',

    // Catalyst / Walkthrough
    new_metric_introduced: 'New metric introduced',
    walkthrough_new_metric: 'A new metric joins the dashboard',
    walkthrough_got_it: 'Got it',

    // Party flow
    party_pick_step: 'Choose your party',
    party_pick_confirm: 'Confirm party',
    party_deduction_step: 'Think like your party',
    deduction_prompt_intro: 'A question for your party:',
    deduction_confirm: 'Submit answer',
    party_vote_step: 'Cast your party vote',
    vote_party_question: 'Which option did your party historically advocate for?',
    vote_party_subtitle: 'Predict your party — not the country.',
    party_vote_confirm: 'Confirm vote',
    party_vote_skip: 'Skip',
    priming_metric_label: 'Context',
    pass_device_to: 'Pass device to',
    pass_ready: 'Ready',
    coming_soon: 'Coming soon',
    era_content_pending: 'This era is still being researched. Continue the timeline to skip.',
    start_dilemma_cta: 'Begin dilemma',

    // Reveal panel (Task 8.1)
    reveal_party_positions: "Each party's historical position",
    reveal_what_won: 'What actually happened',
    reveal_player_results: 'How players did',
    skipped: 'Skipped',
    correct_plus_20: '+20',
    wrong_minus: '−{pts}',

    // Replay (Task 8.2)
    replay_label: 'Explore',
    replay_try_other_party: 'Replay as another party (unscored)',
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
    widgets_active: 'ווידג\'טים פעילים',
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
    debt_index: 'חוב מבני',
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

    // Era cinematic
    cinematic_tap_to_continue: '— הקש כדי להמשיך —',
    mini_dashboard_toggle: 'מדדים',

    // Walkthrough
    walkthrough_skip: 'דלג על מדריך',
    walkthrough_next: 'הבא →',
    walkthrough_done: 'הבנתי — התחל →',
    walkthrough_step_label: 'שלב {n} מתוך {total}',
    replay_tutorial: 'הצג מדריך מחדש',

    // Step 1: The Game
    wt_s1_title: 'אתה אנליסט היסטורי',
    wt_s1_body: 'שישה עידנים. חמישה עשר החלטות אמיתיות. מערכת אחת שאף אחד לא תכנן. בכל תור מופיעה דילמה היסטורית אמיתית — רגע שבו התוצאה הייתה שנויה במחלוקת. אתה מנבא מה שקרה בפועל. הרשומה ההיסטורית מתגלה, ללא תנאי.',

    // Step 2: The Phases
    wt_s2_title: 'כל סיבוב כולל חמישה שלבים',
    wt_s2_phase_1_label: '1. חקירה',
    wt_s2_phase_1_desc: 'עיין בלוח הבקרה של העידן — דמוגרפיה, גרפים, גיאוגרפיה פוליטית.',
    wt_s2_phase_2_label: '2. מאגר דמויות',
    wt_s2_phase_2_desc: 'בחן כיצד שחקנים היסטוריים התפתחו. נכה מדוע הם מתנהגים כפי שהם מתנהגים.',
    wt_s2_phase_3_label: '3. הדילמה',
    wt_s2_phase_3_desc: 'קרא את הדילמה ההיסטורית. כל שחקן מצביע בהצבעה סודית.',
    wt_s2_phase_4_label: '4. גילוי',
    wt_s2_phase_4_desc: 'הרשומה ההיסטורית מגלה מה שקרה בפועל. ללא יוצאים מן הכלל.',
    wt_s2_phase_5_label: '5. דוח ניקוד',
    wt_s2_phase_5_desc: 'נקודות מוענקות על תחזיות נכונות. חוב מבני מצטבר ללא קשר.',

    // Step 3: Scoring
    wt_s3_title: 'איך הניקוד עובד',
    wt_s3_correct: '+20 נקודות — תחזית נכונה',
    wt_s3_wrong: '−10 עד −15 נקודות — תחזית שגויה (הקנס משתנה לפי הדילמה)',
    wt_s3_deduction: '+20 נקודות — ניכוי דמות נכון',
    wt_s3_glossary: '+10 נקודות — לחיצה על מונח מסומן ומענה נכון',
    wt_s3_note: 'לא ניתן לשנות את ההיסטוריה. ניתן רק לפתח מודל טוב יותר של האופן שבו היא פעלה.',

    // Step 4: Structural Debt
    wt_s4_title: 'מהו חוב מבני?',
    wt_s4_body: 'כל דילמה שנפתרת משאירה "טלאי" — שאריות מוסדיות המעצבות מה שיכולים ולא יכולים לעשות שחקנים עתידיים. הטלאים הללו מצטברים לאורך עידנים. בסוף, המערכת שאנו רואים היום צמחה לא מתוך תוכנית כלשהי, אלא מכובד הטלאים שהצטברו.',

    // Step 5: The Metrics
    wt_s5_title: 'ארבעת המדדים הלאומיים',
    wt_s5_federal_label: 'סמכות פדרלית',
    wt_s5_federal_desc: 'כמה כוח מרכזי מחזיקה הממשלה הפדרלית על הבריאות.',
    wt_s5_labor_label: 'הגנת עבודה',
    wt_s5_labor_desc: 'עוצמת כוח המיקוח מצד עובדים ומטופלים.',
    wt_s5_market_label: 'כוח שוק פרטי',
    wt_s5_market_desc: 'עד כמה שחקנים מסחריים ופרטיים שולטים במערכת.',
    wt_s5_debt_label: 'חוב מבני',
    wt_s5_debt_desc: 'משקל מבני מצטבר מכל הטלאים שהוחלו עד כה.',
    wt_s5_tension_note: 'אין תצורה שבה כל ארבעת המדדים טובים בו-זמנית. זה הנקודה.',

    // World Comparison
    world_compare_title: 'השוואה בינלאומית',
    world_compare_countries: 'מדינות',
    world_compare_their_choice: 'המסלול שלהם',
    world_compare_outcome: 'מה שהוא הניב',
    world_compare_us: 'ארצות הברית',

    // GM-1: Default player count
    default_player_count_label: 'מספר שחקנים כברירת מחדל',
    default_player_count_hint: 'ניתן לשנות זאת לפני כל דילמה בנפרד.',

    // GM-2: Per-dilemma stepper
    adjusted_from_default: 'שונה מברירת המחדל ({default})',

    // GM-3: Party selection
    party_select_title: 'בחר את העדשה המוסדית שלך',
    party_select_subtitle: 'המפלגה שלך מעצבת את הפרספקטיבה האנליטית שלך — לא את הצבעה שלך. ההיסטוריה אינה מותנית.',
    party_confirm: 'נעל עדשה זו →',
    party_pass_device: 'העבר את המכשיר לשחקן הבא.',
    party_all_selected: 'כל השחקנים בחרו את העדשה שלהם.',
    party_begin: 'התחל את החקירה →',

    // GM-4: Deduction hot-seat
    deduction_pass_device: 'העבר את המכשיר לשחקן הבא לניכויים.',
    deduction_player_turn: 'תורו של {name} — שלב הניכוי',
    deduction_ready: 'אני מוכן →',

    // Glossary Panel (PG-2)
    glossary_panel_title: 'מילון מונחים',
    glossary_collecting_for: 'אוסף עבור:',
    glossary_terms_collected: 'מונחים',
    glossary_search_placeholder: 'חפש מונחים…',
    glossary_no_results: 'לא נמצאו מונחים תואמים.',
    glossary_panel_toggle: 'מילון',

    // Timeline Footer
    timeline_return_current: 'חזור לעידן הנוכחי',

    // Catalyst / Walkthrough
    new_metric_introduced: 'מדד חדש הוצג',
    walkthrough_new_metric: 'מדד חדש מצטרף ללוח הבקרה',
    walkthrough_got_it: 'הבנתי',

    // Party flow
    party_pick_step: 'בחר את המפלגה שלך',
    party_pick_confirm: 'אשר מפלגה',
    party_deduction_step: 'חשוב כמו המפלגה שלך',
    deduction_prompt_intro: 'שאלה למפלגה שלך:',
    deduction_confirm: 'שלח תשובה',
    party_vote_step: 'הצבע עבור המפלגה שלך',
    vote_party_question: 'על איזו אפשרות המפלגה שלך דגלה היסטורית?',
    vote_party_subtitle: 'נבא את המפלגה שלך — לא את המדינה.',
    party_vote_confirm: 'אשר הצבעה',
    party_vote_skip: 'דלג',
    priming_metric_label: 'הקשר',
    pass_device_to: 'העבר מכשיר ל',
    pass_ready: 'מוכן',
    coming_soon: 'בקרוב',
    era_content_pending: 'עידן זה עדיין נחקר. המשך את ציר הזמן כדי לדלג.',
    start_dilemma_cta: 'התחל דילמה',

    // Reveal panel (Task 8.1)
    reveal_party_positions: 'עמדת כל מפלגה היסטורית',
    reveal_what_won: 'מה שקרה בפועל',
    reveal_player_results: 'איך השחקנים הסתדרו',
    skipped: 'דלג',
    correct_plus_20: '+20',
    wrong_minus: '−{pts}',

    // Replay (Task 8.2)
    replay_label: 'חקור',
    replay_try_other_party: 'שחק מחדש כמפלגה אחרת (ללא ניקוד)',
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
