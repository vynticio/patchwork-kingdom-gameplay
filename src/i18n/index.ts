export type Language = 'en' | 'he';

const translations = {
  en: {
    // App
    game_title: 'Patchwork Kingdom',
    game_subtitle: 'A Causal History of American Healthcare',
    lang_toggle: 'עברית',

    // Landing / Player Setup
    setup_tagline: 'A Causal History of American Healthcare',
    setup_pitch_1: 'Six eras. Fifteen real decisions. One system no one designed.',
    setup_pitch_2: 'Each turn, a genuine historical dilemma is presented — a moment where the outcome was contested. You choose a historical party, think through their logic, then vote on what that party actually advocated. The historical record then reveals itself, unconditionally.',
    setup_pitch_3: 'You are scored on how well you understand your party\'s structural position — not on changing history. The patches accumulate. The structural debt compounds. By the end, you will understand why the system is the way it is.',
    setup_players_label: 'WHO\'S PLAYING?',
    setup_player_placeholder: 'Player {n}',
    setup_add_player: '+ Add Player',
    setup_remove_player: 'Remove',
    start_game: 'Enter the First Era →',
    setup_how_title: 'How A Round Works',
    setup_step_1_title: 'Choose a historical party',
    setup_step_1_body: 'Take on the interests of Labor, Medicine, Industry, or Public Health for the dilemma at hand.',
    setup_step_2_title: 'Predict what it advocated',
    setup_step_2_body: 'Reason through your party\'s logic and vote on the position it actually took — then stake your confidence.',
    setup_step_3_title: 'The record reveals itself',
    setup_step_3_body: 'History resolves unconditionally. A structural patch is filed, the debt compounds, and the board grows.',
    setup_hotseat_label: 'HOT-SEAT · 1–3 PLAYERS',
    setup_pass_hint: 'Every player plays every dilemma. Pass the device when it\'s the next player\'s turn — the screen tells you whose seat it is.',
    setup_reel_footnote: 'Reel I · The Gilded Age · 1875 awaits',

    // Era Intro
    era_label: 'Era',
    years_label: 'Years',
    theme_label: 'Historical Context',
    proceed_to_dashboard: 'Proceed to Investigation',
    begin_investigation: 'Open the Dashboard →',

    // Catalyst Gate
    breaking_news: 'FROM THE RECORD',
    catalyst_year: 'Year',
    connects_to_debt: 'Structural debt',
    new_widget_unlocked: 'New Dashboard Widget Unlocked',
    dismiss_catalyst: 'Continue',

    // Dashboard
    dashboard_title: 'The Investigation Dashboard',
    widgets_active: 'widgets active',
    dashboard_gathering: 'Gathering Evidence',
    dashboard_patch_one: 'Structural Patch in Play',
    dashboard_patch_many: 'Structural Patches in Play',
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
    chart_source_label: 'Source',
    state_info_title: 'State Information',
    political_control: 'Political Control',
    local_regulations: 'Active Regulations',
    no_state_selected: 'Select a state to inspect its regulations',
    map_markers_label: 'Historical Sites',

    // Metric Panel
    metrics_title: 'National Health System Metrics',
    federal_power: 'Federal Authority',
    labor_protection: 'Labor Protection',
    market_cap: 'Private Market Power',
    debt_index: 'Institutional Debt',
    active_patches: 'Active Structural Patches',

    // Institutional Entity kinds
    entity_kind_organization: 'Organization',
    entity_kind_interest_group: 'Interest Group',
    entity_kind_politician: 'Politician',
    entity_kind_law: 'Law',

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
    glossary_quiz_title: 'Structural Inference',
    glossary_correct: "That's the structural read. +10",
    glossary_wrong: 'Not the structural cause — read the term, then reconsider.',
    glossary_close: 'Close',
    clickable_hint: '(reason about highlighted terms for bonus points)',
    // Lexicon — comprehension ladder
    lexicon_title: 'Lexicon',
    lexicon_read_room: 'Read the Room',
    lexicon_guess_prompt: 'From the sentence, what do you think this means?',
    lexicon_reveal_meaning: 'Reveal Meaning  +2',
    lexicon_good_read: '✓ Your reading held up.',
    lexicon_here_is_meaning: "Here's what it actually means:",
    lexicon_why_here: "Why it's in your Lexicon",
    lexicon_reason_about: 'Reason About This →',
    lexicon_mastered: 'Mastered',
    lexicon_mastered_no_points: 'Mastered — points go to first-try reasoning',
    lexicon_try_again: 'Reconsider →',
    lexicon_who: "Who's reading?",
    lexicon_new: 'new',
    lexicon_understood: 'Understood',
    lexicon_state_new: 'New',
    lexicon_ribbon: 'understood',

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
    game_over_subtitle: 'You have navigated {n} eras of American healthcare history. The patches you allowed define the system future generations inherit.',
    winner_label: 'Historical Champion',
    play_again: 'Start New Game',
    final_metrics: 'Final System State',

    // Verdict Dossier (ERA_SCORE_BOARD cinematic)
    verdict_meta: 'CASE FILE · {years} · VERDICT',
    verdict_title: 'Verdict On Record',
    verdict_classification: 'Classification',
    verdict_classification_value: 'STRUCTURAL — PERMANENT',
    verdict_positions: 'Positions Entered Into The Record',
    verdict_enacted: 'ENACTED',
    verdict_enacted_outcome: 'Enacted outcome',
    verdict_finding: 'Finding',
    verdict_filed_under: '— filed under Institutional Debt, {patches}',
    verdict_no_record: 'No positions were entered into the record this era — the case files remain sealed.',
    verdict_ledger: 'Ledger — Debt Incurred',
    verdict_penalty_pts: 'penalty −{pts} pts',
    verdict_standings: 'Standings — The Analysts',
    verdict_world: 'How Other Nations Chose — The Same Question',
    verdict_close_file: 'Close File',

    // Era cinematic
    cinematic_tap_to_continue: '— tap anywhere to continue —',
    mini_dashboard_toggle: 'Metrics',

    // Case Board overlay
    case_board_toggle: 'Case Board',
    case_board_eyebrow: 'Case Board',
    case_board_title: 'The Patch Chain — Structural Debt On Record',
    case_board_legend_on_record: 'On Record',
    case_board_legend_current: 'Current',
    case_board_legend_sealed: 'Sealed',
    case_board_legend_string: 'requires / enables',
    case_board_collapse: 'Collapse',
    case_board_tag_on_record: '✓ ON RECORD',
    case_board_tag_current: '◉ CURRENT',
    case_board_tag_sealed: 'SEALED',
    case_board_you_are_here: '◉ You are here',
    case_board_now_marker: '◄ now',
    case_board_current_note: 'being decided now',
    case_board_sealed_note: 'not yet reached',
    case_board_legend_catalyst: 'Catalyst',
    case_board_tag_catalyst: '⚡ SIGNAL',
    case_board_catalyst_note: 'triggering event',
    // Dashboard launcher panel (replaces the inline patch chain)
    case_board_launch_blurb: 'The evidence board — every structural patch on record and the catalysts that set them off, strung across the eras.',
    case_board_launch_meta: '{active} confirmed · {total} filed · {catalysts} catalysts',
    case_board_open_cta: 'Open Case Board',

    // Walkthrough
    walkthrough_skip: 'Skip Tutorial',
    walkthrough_next: 'Next →',
    walkthrough_done: 'Got It — Begin →',
    walkthrough_step_label: 'Step {n} of {total}',
    replay_tutorial: 'Replay Tutorial',

    // Step 1: The Game
    wt_s1_title: 'You Are a Historical Analyst',
    wt_s1_body: 'Six eras. Fifteen real decisions. One system no one designed. Each turn, a genuine historical dilemma appears. You choose a faction — labor, doctors, private industry, or public health — and think through their structural logic. Then you vote on what that faction actually advocated. The historical record reveals itself after every vote, unconditionally.',

    // Step 2: The Phases
    wt_s2_title: 'Each Dilemma Has Five Steps',
    wt_s2_phase_1_label: '1. Investigation',
    wt_s2_phase_1_desc: 'Study the era dashboard — charts, characters, active patches.',
    wt_s2_phase_2_label: '2. Pick Your Party',
    wt_s2_phase_2_desc: 'Each player chooses a historical faction to represent for this dilemma.',
    wt_s2_phase_3_label: '3. Party Deduction',
    wt_s2_phase_3_desc: 'Answer a question that tests whether you understand your party\'s structural interests.',
    wt_s2_phase_4_label: '4. Party Vote',
    wt_s2_phase_4_desc: 'Vote on the option your party historically advocated — not what you think is right.',
    wt_s2_phase_5_label: '5. Reveal',
    wt_s2_phase_5_desc: 'The historical record is shown. The structural patch applies unconditionally.',

    // Step 3: Scoring
    wt_s3_title: 'How Scoring Works',
    wt_s3_correct: '+20 pts — Your vote matched your party\'s historical position',
    wt_s3_wrong: '−10 to −15 pts — Misread your party\'s position (penalty varies)',
    wt_s3_deduction: '+20 pts — Correct party deduction',
    wt_s3_glossary: '+10 pts — Clicking a highlighted term and answering correctly',
    wt_s3_note: 'You cannot change history. You can only develop a better model of how structural interests shaped it.',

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
    glossary_panel_toggle: 'Lexicon',

    // Timeline Footer
    timeline_return_current: 'Return to current era',

    // Catalyst / Walkthrough
    walkthrough_got_it: 'Got it',

    // Widget walkthrough
    widget_walkthrough_label: 'New on your dashboard',
    widget_why: 'Why it appeared',
    widget_how: 'How to read it',
    widget_axes: 'What it measures',
    widget_sources: 'Sources',
    widget_marks_label: 'Marks on this chart',
    mark_era_band_desc: 'The tinted band marks the era you are in now — the game moves era by era, so "now" is a whole period, not a single year.',
    mark_event_dot_desc: 'Each amber dot ringed in white marks a decision or event that changed this line\'s direction.',
    mark_event_tooltip: 'changed this line\'s direction',
    // Source-tier MEANINGS — the A–D letters are internal to authoring and never shown to players.
    tier_meaning_A: 'Official source',
    tier_meaning_B: 'Established compiler',
    tier_meaning_C: 'Reputable estimate',
    tier_meaning_D: 'Weak source',
    widget_reopen_walkthrough: 'Explain this widget',

    // Party flow
    party_pick_step: 'Choose your party',
    party_pick_confirm: 'Confirm party',
    party_pick_eyebrow: 'Party Selection',
    party_pick_headline: 'Choose the interest you will represent.',
    party_pick_now_choosing: 'Now Choosing',
    party_pick_meta: 'FILE · {year} · SEAT THE INTERESTS',
    party_pick_intro: 'Pick the bloc whose interests you will play for the dilemma: “{dilemma}”. You will then predict what your party actually advocated in {year} — and live with how it fared.',
    party_pick_on_dilemma: 'On this dilemma →',
    party_pick_selected: 'Selected',
    party_pick_footer_note: 'Your party is fixed for this dilemma. Next: predict its {year} position.',
    party_pick_represent: 'Represent {party} →',
    desktop_party_title: 'Party Selection Wizard — File #1 ({year})',
    desktop_party_headline: 'Which interest will you represent?',
    desktop_party_subtitle: 'Select a bloc for this dilemma, then predict its position. Player: {player}',
    desktop_party_info: "ℹ Your bloc is locked for this dilemma. Next, you'll predict what it advocated in {year}.",
    desktop_back: '< Back',
    desktop_party_next: 'Next > ({party})',
    desktop_party_next_empty: 'Select a bloc to continue',
    party_deduction_step: 'Think like your party',
    deduction_prompt_intro: 'A question for your party:',
    deduction_confirm: 'Lock In Reasoning',
    desktop_deduction_title: 'Deduction Required — File #1 ({year})',
    desktop_deduction_legend: 'Deduction',
    desktop_deduction_confirm: 'Lock In Reasoning',
    party_vote_step: 'Cast your party vote',
    vote_party_question: 'Which option did your party historically advocate for?',
    vote_party_subtitle: 'Predict your party — not the country.',
    party_vote_confirm: 'Cast This Prediction',
    party_vote_skip: 'Skip',
    desktop_dil_title: 'Decision Required — File #1 ({year})',
    desktop_dil_caption: '{topic}. {year}.',
    pass_device_to: 'Pass device to',
    pass_ready: 'Ready',
    // Cinematic dilemma screens (deduction + vote)
    dilemma_file_label: 'FILE · {year}',
    dilemma_deduction_meta: 'FILE · {year} · THE REASONING',
    dilemma_vote_meta: 'FILE · {year} · THE QUESTION',
    dilemma_reveal_meta: 'FILE · {year} · THE RECORD',
    vote_positions_label: 'Positions on the floor',
    vote_option_label: 'Option {letter}',
    vote_player_turn: "{name}'s turn",
    vote_hotseat_hint: 'Hot-seat — pass the device when done',
    desktop_stake_label: 'Stake:',
    desktop_stake_placeholder: '— Choose a stake —',
    desktop_players_turn: "◆ {name}'S TURN",
    desktop_skip_vote: 'Skip',
    desktop_lock_in: 'OK — Lock In',
    coming_soon: 'Coming soon',
    era_content_pending: 'This era is still being researched. Continue the timeline to skip.',
    start_dilemma_cta: 'Confront the Decision',
    proceed_to_catalyst: 'Continue',

    // Reveal panel (Task 8.1)
    reveal_party_positions: "Each party's historical position",
    reveal_what_won: 'What actually happened',
    reveal_player_results: 'How players did',
    skipped: 'Skipped',
    correct_plus_20: '+20',
    wrong_minus: '−{pts}',
    reveal_deduction_label: 'Deduction',
    reveal_vote_label: 'Vote',
    reveal_correct_was: 'The correct reasoning was:',
    deduction_locked: '✓ Reasoning locked — revealed after the vote',
    reveal_seal_historical: 'HISTORICAL',
    reveal_seal_record: 'RECORD',
    reveal_won: 'WON',
    // Cinematic record reveal
    reveal_the_record: 'The Record',
    reveal_patch_line: 'Patch {patch} · permanent · −{penalty} penalty',
    desktop_rec_title: 'Historical Record — File #1 ({year})',
    desktop_rec_headline: 'The Record Is Sealed.',
    desktop_rec_debt: 'Structural Debt Applied · {total}',
    desktop_rec_positions: 'Party Positions',
    desktop_rec_enacted: 'ENACTED',
    desktop_rec_judgments: 'Player Judgments',
    desktop_rec_save: 'Save To Record',
    reveal_enter_record: 'Enter Into The Record',
    // Credibility stake (Engagement Layer · Instrument 1)
    stake_prompt: 'Stake your credibility',
    stake_hint: 'Confident and right pays most. Confident and wrong costs most.',
    stake_hedge: 'Hedge',
    stake_commit: 'Commit',
    stake_allin: 'All-in',
    stake_hedge_sub: 'half stake',
    stake_commit_sub: 'full stake',
    stake_allin_sub: 'high stake',
    // Mastery curve (Engagement Layer · Instrument 2)
    mastery_era_note: 'Mastery era — a correct structural call now pays a bonus.',
    mastery_bonus_label: 'mastery',
    reveal_staked_label: 'staked',

    // Replay (Task 8.2)
    replay_label: 'Explore',
    replay_try_other_party: 'Replay as another party (unscored)',

    // Catalyst rewind (Task 5)
    rewind_here: 'Rewind here ↺',
    rewind_confirm: 'Discard progress & replay from here?',
    rewind_confirm_yes: 'Rewind',
    rewind_cancel: 'Cancel',

    // Entity relationships (entity-graph feature)
    relation_supported: 'supported',
    relation_opposed: 'opposed',
    relation_enacted: 'enacted',
    relation_affiliated: 'affiliated with',
    relation_profited_from: 'profited from',
    relation_blocked: 'blocked',
    entity_relationships_label: 'Relationships',
    entity_dossier_label: 'Track record',
    entity_dossier_with: 'with',
    entity_dossier_against: 'against',

    // Patch chain evidence board
    patch_chain_heading: 'Structural Patch Chain',
    patch_chain_aria: 'Structural patch dependency chain',
    patch_chain_legend_catalyst: 'Catalyst pin',
    patch_chain_legend_active: 'Active file',
    patch_chain_legend_pending: 'Pending file',
    patch_chain_legend_confirmed: 'Confirmed chain',
    patch_chain_legend_potential: 'Potential chain',
    patch_chain_catalyst_open: 'Open catalyst dossier: {title}',
    patch_chain_close: 'Close',

    // Cinematic dashboard
    dash_meta_situation: 'SITUATION: {years}',
    dash_case_status: 'Case Status',
    dash_patches_on_record: '{n} structural patches on record',
    dash_live_metrics: 'National Health System — Live Metrics',
    docket_heading: 'Case Docket',
    docket_file_no: 'FILE №{n} · {year}',
    docket_next_up: 'NEXT UP',
    docket_sealed: 'SEALED',
    docket_on_record: '✓ ON RECORD',

    // Era trajectory chart
    trajectory_title: 'Structural Metrics — Era Trajectory',
    trajectory_federal: 'Federal Authority',
    trajectory_labor: 'Labor Protection',
    trajectory_market: 'Private Market',
    trajectory_debt: 'Structural Debt',

    // Desktop medium (Managed Care) dashboard chrome
    desktop_dash_title: 'Situation Report',
    desktop_dash_h1: 'National Health System',
    desktop_dash_status: 'Status as of {year}',
    desktop_dash_legend_docket: 'Case Docket',
    desktop_dash_legend_metrics: 'System Metrics',
    desktop_dash_legend_trajectory: 'Structural Metrics — Era Trajectory',
    desktop_dash_legend_entity: 'Institutional Ties — Entity Graph',
    desktop_dash_legend_spending: 'National Health Spending (% of GDP)',

    // Newsprint medium (Progressive) dashboard chrome
    newsprint_dash_volume: 'Vol. II — {era}',
    newsprint_dash_report: 'Situation Report · {year}',
    newsprint_dash_headline: 'Reform Surges, Yet No National Insurance Stands',
    newsprint_dash_live_figures: 'National Health System — Live Figures',
    newsprint_dash_chart_label: 'US Life Expectancy — The Slow Climb',
    newsprint_dash_ind_life_exp: 'LIFE EXPECTANCY · years (US)',
    newsprint_dash_ind_infant: 'INFANT MORTALITY · per 1,000',
    newsprint_dash_in_edition: 'In This Edition',
    newsprint_docket_file_no: 'FILE №{n} · {year}',
    newsprint_dash_state_union: 'State Of The Union',
    newsprint_dash_entity: 'Institutional Ties — Causal Entity Graph',
    newsprint_dash_trajectory: 'Structural Metrics — Era Trajectory',

    // Federal medium (New Deal) dashboard chrome
    federal_dash_tab: 'National Situation Schedule',
    federal_dash_form: 'FORM PWK-2 (REV. 1940)',
    federal_dash_h1: 'National Situation Schedule',
    federal_dash_era_line: 'THE NEW DEAL ERA · {years} · FEDERAL AUTHORITY ASCENDANT',
    federal_dash_metrics_label: 'System Metrics',
    federal_dash_indicators_label: 'Certified National Indicators',
    federal_dash_ind_life_exp: 'LIFE EXPECTANCY · years (US)',
    federal_dash_ind_infant: 'INFANT MORTALITY · per 1,000',
    federal_dash_chart_label: 'Coverage Trend',
    federal_dash_entity: 'Institutional Ties — Causal Entity Graph',
    federal_dash_trajectory: 'Structural Metrics — Era Trajectory',

    // Federal medium (New Deal) party-pick chrome
    federal_party_form: 'FORM PWK-4 · PARTY REGISTRATION',
    federal_party_headline: 'Register The Interest You Represent',
    federal_party_file_line: 'FILE №{n} · {year}',
    federal_party_assigning: 'ASSIGNING: {name}',
    federal_party_filed: 'FILED ✓',
    federal_party_footer: 'Registration is binding for this file. Next: certify the {year} position.',

    // Federal medium (New Deal) party-vote (determination) chrome
    federal_dil_form: 'FORM 1040-H · DETERMINATION REQUIRED',
    federal_dil_file_line: 'FILE №{n} · {year}',
    federal_photo_caption: '{topic}. {year}.',
    federal_dil_determination_label: 'Check One Determination',
    federal_stake_label: 'Stake:',
    federal_submit_determination: 'Submit Determination →',

    // Federal medium (New Deal) party-deduction chrome — derived (no handoff badge)
    federal_deduction_form: 'FORM PWK-3 · REASONING ON RECORD',

    // Federal medium (New Deal) reveal (record) chrome
    federal_rec_ruling_line: 'RULING ON RECORD · {patchId}',
    federal_rec_debt: 'Structural Debt Applied — {total}',
    federal_rec_positions_filed: 'Positions Filed',
    federal_rec_stamp_and_file: 'Stamp & File →',

    // Federal medium (New Deal) verdict dossier (case folder) chrome
    federal_ver_case_no: 'CASE №{id}',
    federal_ver_case_file: 'Case File · {years}',
    federal_ver_positions: 'Positions Entered Into The Record',
    federal_ver_ledger: 'Ledger — Debt Incurred',
    federal_ver_advance: 'Close File · Advance To {era} →',

    // Newsprint medium (Progressive) party-pick chrome
    newsprint_party_kicker: 'The Patchwork Clarion · Political Desk',
    newsprint_party_headline: 'Declare Your Interest',
    newsprint_file_line: 'File №{n} · {year} · {topic}',
    newsprint_file_line_no_n: 'File · {year} · {topic}',
    newsprint_party_footer: 'Your faction is set. Next: wager its {year} stance.',

    // Newsprint medium (Progressive) party-vote (editorial) chrome
    newsprint_dil_section: 'Editorial & Opinion',
    newsprint_dil_file_line: 'File №{n} · {year} · The Question Before Us',
    newsprint_dil_file_line_no_n: 'File · {year} · The Question Before Us',
    // Derived (no handoff badge) newsprint deduction masthead section title
    newsprint_deduction_section: 'Letters To The Editor',
    newsprint_photo_caption: '{topic}. {year}.',
    newsprint_dil_editorials: 'Two Editorials, Opposed',
    newsprint_dil_position: 'POSITION {letter}',
    newsprint_stake_label: 'Stake:',
    newsprint_go_to_press: 'Go To Press →',

    // Newsprint medium (Progressive) reveal (extra edition) chrome
    newsprint_rec_kicker: '— EXTRA · EXTRA —',
    newsprint_rec_headline: 'The Record Reveals',
    newsprint_rec_subline: 'What Actually Happened · {topic} · {year}',
    newsprint_rec_debt: 'Structural Debt Applied — Patch {patch} · −{penalty}',
    newsprint_rec_file_story: 'File The Story →',

    // Newsprint medium (Progressive) verdict dossier (clippings file) chrome
    newsprint_ver_case_file: 'Case File · {years}',
    newsprint_ver_advance: 'Close File · Advance To {era} →',

    // Greenbar medium (Great Society) dashboard chrome
    greenbar_dash_title: 'System Status Report',
    greenbar_dash_run_line: 'PATCHWORK KINGDOM /// IBM SYSTEM/360 /// JOB 0965 /// PAGE 001',
    greenbar_dash_box_right: '{era} · {years}',
    greenbar_dash_status_line: '>> STATUS: FEDERAL ROLE IN HEALTH CARE UNDER DEBATE. COVERAGE GAPS PERSIST.',
    greenbar_dash_metrics_label: 'System Metrics',
    greenbar_dash_indicators_label: 'National Indicators',
    greenbar_dash_ind_life_exp: 'LIFE EXPECTANCY · years (US)',
    greenbar_dash_ind_infant: 'INFANT MORTALITY · per 1,000',
    greenbar_dash_chart_label: 'Medicare Cost Trend',
    greenbar_dash_entity: 'Institutional Ties — Causal Entity Graph',
    greenbar_dash_trajectory: 'Structural Metrics — Era Trajectory',

    // Greenbar medium (Great Society) party pick chrome
    greenbar_party_title: 'Choose Your Party',
    greenbar_party_run_line: 'JOB 0965 /// PARTY ASSIGNMENT /// SELECT BLOC [1-4] /// OPERATOR: {name}',
    greenbar_party_instructions_1: '>> SELECT THE BLOC YOU WILL REPRESENT FOR FILE {n} ({topic}).',
    greenbar_party_instructions_2: '>> YOU WILL THEN PREDICT ITS {year} POSITION.',
    greenbar_party_selected: '◄ SELECTED',
    greenbar_party_footer: 'BLOC LOCKED FOR THIS JOB. NEXT > PREDICT {year} POSITION.',

    // Greenbar medium (Great Society) party vote chrome
    greenbar_dil_title: 'FILE {n} · {year}',
    greenbar_dil_run_line: 'JOB 0965 /// DECISION SUBROUTINE /// OPERATOR INPUT REQUIRED',
    greenbar_dil_status: 'HALT — AWAIT OPERATOR',
    greenbar_photo_caption: '{topic}. {year}.',
    greenbar_dil_determination_label: 'Select Option',
    greenbar_stake_label: 'STAKE:',
    greenbar_execute: 'Execute ▸',

    // Greenbar medium (Great Society) party deduction chrome (derived — no handoff badge)
    greenbar_deduction_title: 'Reasoning On Record',
    greenbar_deduction_run_line: 'JOB 0965 /// REASONING SUBROUTINE /// OPERATOR INPUT REQUIRED',

    // Greenbar medium (Great Society) reveal / execution log chrome
    greenbar_rec_title: 'RESULT: {option}',
    greenbar_rec_run_line: 'JOB 0965 /// EXECUTION LOG /// RESULT COMMITTED TO HISTORY',
    greenbar_rec_debt: '*** STRUCTURAL DEBT APPLIED · -{penalty} ***',
    greenbar_rec_party_positions: 'Party Positions',
    greenbar_rec_commit_to_record: 'Commit To Record ▸',

    // Greenbar medium (Great Society) verdict dossier (scoreboard) chrome
    greenbar_ver_case_file: 'CASE FILE {id}',
    greenbar_ver_positions: 'Positions Entered Into The Record',
    greenbar_ver_ledger: 'Ledger · Debt Incurred',
    greenbar_ver_punch_card: 'PUNCH CARD · {patchId}',
    greenbar_ver_advance: 'Close File · Advance To {era} ▸',

    // Desktop medium (Managed Care) scoreboard chrome
    desktop_ver_title: 'Case File Properties — {era}',
    desktop_ver_tab_verdict: 'Verdict',
    desktop_ver_tab_world: 'World',
    desktop_ver_tab_ledger: 'Ledger',
    desktop_ver_advance: 'Advance To {era} →',
  },
  he: {
    // App
    game_title: 'ממלכת הטלאים',
    game_subtitle: 'היסטוריה סיבתית של הבריאות האמריקאית',
    lang_toggle: 'English',

    // Landing / Player Setup
    setup_tagline: 'היסטוריה סיבתית של בריאות אמריקה',
    setup_pitch_1: 'שישה עידנים. חמישה עשר החלטות אמיתיות. מערכת אחת שאף אחד לא תכנן.',
    setup_pitch_2: 'בכל תור מוצגת דילמה היסטורית אמיתית — רגע שבו התוצאה הייתה שנויה במחלוקת. אתם בוחרים סיעה היסטורית, חושבים דרך ההיגיון שלה, ואז מצביעים על מה שאותה סיעה דגלה בו בפועל. הרשומה ההיסטורית מתגלה לאחר כל הצבעה, ללא תנאי.',
    setup_pitch_3: 'הניקוד שלכם מבוסס על עד כמה אתם מבינים את העמדה המבנית של הסיעה שלכם — לא על שינוי ההיסטוריה. הטלאים מצטברים. החוב המבני מתחזק. בסוף, תבינו למה המערכת היא כפי שהיא.',
    setup_players_label: 'מי משחק?',
    setup_player_placeholder: 'שחקן {n}',
    setup_add_player: '+ הוסף שחקן',
    setup_remove_player: 'הסר',
    start_game: 'פתח את העידן →',
    setup_how_title: 'איך עובד סיבוב',
    setup_step_1_title: 'בחרו סיעה היסטורית',
    setup_step_1_body: 'קחו על עצמכם את האינטרסים של העבודה, הרפואה, התעשייה או בריאות הציבור בדילמה שעל הפרק.',
    setup_step_2_title: 'נבאו במה היא דגלה',
    setup_step_2_body: 'חשבו דרך ההיגיון של הסיעה שלכם והצביעו על העמדה שהיא באמת נקטה — ואז המרו על מידת הביטחון שלכם.',
    setup_step_3_title: 'הרשומה נחשפת מעצמה',
    setup_step_3_body: 'ההיסטוריה מוכרעת ללא תנאי. טלאי מבני מתויק, החוב מצטבר, והלוח גדל.',
    setup_hotseat_label: 'הוט-סיט · 1–3 שחקנים',
    setup_pass_hint: 'כל שחקן משחק בכל דילמה. העבירו את המכשיר כשמגיע תור השחקן הבא — המסך יגיד של מי הכיסא.',
    setup_reel_footnote: 'סליל I · תור הזהב · 1875 מחכה',

    // Era Intro
    era_label: 'עידן',
    years_label: 'שנים',
    theme_label: 'הקשר היסטורי',
    proceed_to_dashboard: 'המשך לחקירה',
    begin_investigation: 'התחל חקירה ←',

    // Catalyst Gate
    breaking_news: '⚡ אירוע היסטורי מתפרץ',
    catalyst_year: 'שנה',
    connects_to_debt: 'חוב מבני',
    new_widget_unlocked: 'ווידג\'ט לוח בקרה חדש נפתח',
    dismiss_catalyst: 'המשך לחקירה',

    // Dashboard
    dashboard_title: 'לוח הבקרה החקירה',
    widgets_active: 'ווידג\'טים פעילים',
    dashboard_gathering: 'אוסף ראיות',
    dashboard_patch_one: 'טלאי מבני פעיל',
    dashboard_patch_many: 'טלאים מבניים פעילים',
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
    chart_source_label: 'מקור',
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

    // Institutional Entity kinds
    entity_kind_organization: 'ארגון',
    entity_kind_interest_group: 'קבוצת אינטרס',
    entity_kind_politician: 'פוליטיקאי',
    entity_kind_law: 'חוק',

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
    glossary_quiz_title: 'הסקה מבנית',
    glossary_correct: 'זו הקריאה המבנית. +10',
    glossary_wrong: 'לא הסיבה המבנית — קרא את המונח ושקול מחדש.',
    glossary_close: 'סגור',
    clickable_hint: '(הסק לגבי מונחים מסומנים לנקודות בונוס)',
    // Lexicon — סולם ההבנה
    lexicon_title: 'לקסיקון',
    lexicon_read_room: 'קרא את ההקשר',
    lexicon_guess_prompt: 'לפי המשפט, מה לדעתך משמעות הביטוי?',
    lexicon_reveal_meaning: 'חשוף משמעות  +2',
    lexicon_good_read: '✓ הקריאה שלך החזיקה.',
    lexicon_here_is_meaning: 'הנה מה שזה באמת אומר:',
    lexicon_why_here: 'מדוע זה בלקסיקון שלך',
    lexicon_reason_about: 'הסק לגבי זה →',
    lexicon_mastered: 'נשלט',
    lexicon_mastered_no_points: 'נשלט — הנקודות ניתנות להיסק בניסיון הראשון',
    lexicon_try_again: 'שקול מחדש →',
    lexicon_who: 'מי קורא?',
    lexicon_new: 'חדש',
    lexicon_understood: 'מובן',
    lexicon_state_new: 'חדש',
    lexicon_ribbon: 'מובנים',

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
    game_over_subtitle: 'ניווטת {n} עידנים של היסטוריית הבריאות האמריקאית. הטלאים שאפשרת מגדירים את המערכת שהדורות הבאים יורשים.',
    winner_label: 'אלוף היסטורי',
    play_again: 'התחל משחק חדש',
    final_metrics: 'מצב מערכת סופי',

    // Verdict Dossier (ERA_SCORE_BOARD cinematic)
    verdict_meta: 'תיק חקירה · {years} · פסק דין',
    verdict_title: 'פסק דין נרשם',
    verdict_classification: 'סיווג',
    verdict_classification_value: 'מבני — קבוע',
    verdict_positions: 'עמדות שנרשמו בפרוטוקול',
    verdict_enacted: 'נחקק',
    verdict_enacted_outcome: 'התוצאה שנחקקה',
    verdict_finding: 'ממצא',
    verdict_filed_under: '— תויק תחת חוב מוסדי, {patches}',
    verdict_no_record: 'לא נרשמו עמדות בפרוטוקול בעידן הזה — תיקי החקירה נותרו חתומים.',
    verdict_ledger: 'פנקס — חוב שנצבר',
    verdict_penalty_pts: 'קנס −{pts} נק׳',
    verdict_standings: 'דירוג — האנליסטים',
    verdict_world: 'איך מדינות אחרות בחרו — אותה שאלה',
    verdict_close_file: 'סגור תיק',

    // Era cinematic
    cinematic_tap_to_continue: '— הקש כדי להמשיך —',
    mini_dashboard_toggle: 'מדדים',

    // Case Board overlay
    case_board_toggle: 'לוח החקירה',
    case_board_eyebrow: 'לוח החקירה',
    case_board_title: 'שרשרת הטלאים — החוב המבני הרשום בתיק',
    case_board_legend_on_record: 'רשום בתיק',
    case_board_legend_current: 'נוכחי',
    case_board_legend_sealed: 'חתום',
    case_board_legend_string: 'דורש / מאפשר',
    case_board_collapse: 'סגירה',
    case_board_tag_on_record: '✓ רשום בתיק',
    case_board_tag_current: '◉ נוכחי',
    case_board_tag_sealed: 'חתום',
    case_board_you_are_here: '◉ אתם נמצאים כאן',
    case_board_now_marker: '◄ כעת',
    case_board_current_note: 'מוכרע בימים אלה',
    case_board_sealed_note: 'טרם נחשף',
    case_board_legend_catalyst: 'זרז',
    case_board_tag_catalyst: '⚡ אות',
    case_board_catalyst_note: 'אירוע מפעיל',
    // Dashboard launcher panel (replaces the inline patch chain)
    case_board_launch_blurb: 'לוח הראיות — כל טלאי מבני שנרשם והזרזים שהציתו אותו, מתוחים לאורך העידנים.',
    case_board_launch_meta: '{active} מאושרים · {total} בתיק · {catalysts} זרזים',
    case_board_open_cta: 'פתחו את לוח החקירה',

    // Walkthrough
    walkthrough_skip: 'דלג על מדריך',
    walkthrough_next: 'הבא →',
    walkthrough_done: 'הבנתי — התחל →',
    walkthrough_step_label: 'שלב {n} מתוך {total}',
    replay_tutorial: 'הצג מדריך מחדש',

    // Step 1: The Game
    wt_s1_title: 'אתה אנליסט היסטורי',
    wt_s1_body: 'שישה עידנים. חמישה עשר החלטות אמיתיות. מערכת אחת שאף אחד לא תכנן. בכל תור מופיעה דילמה היסטורית אמיתית. אתה בוחר סיעה — עבודה, רופאים, תעשייה פרטית או בריאות הציבור — וחושב דרך ההיגיון המבני שלה. לאחר מכן אתה מצביע על מה שאותה סיעה דגלה בו בפועל. הרשומה ההיסטורית מתגלה לאחר כל הצבעה, ללא תנאי.',

    // Step 2: The Phases
    wt_s2_title: 'כל דילמה כוללת חמישה שלבים',
    wt_s2_phase_1_label: '1. חקירה',
    wt_s2_phase_1_desc: 'עיין בלוח הבקרה של העידן — גרפים, דמויות, טלאים פעילים.',
    wt_s2_phase_2_label: '2. בחר סיעה',
    wt_s2_phase_2_desc: 'כל שחקן בוחר סיעה היסטורית שתייצג אותו בדילמה זו.',
    wt_s2_phase_3_label: '3. ניכוי סיעה',
    wt_s2_phase_3_desc: 'ענה על שאלה הבוחנת האם אתה מבין את האינטרסים המבניים של הסיעה שלך.',
    wt_s2_phase_4_label: '4. הצבעת סיעה',
    wt_s2_phase_4_desc: 'הצבע על האפשרות שהסיעה שלך דגלה בה היסטורית — לא מה שאתה חושב שנכון.',
    wt_s2_phase_5_label: '5. גילוי',
    wt_s2_phase_5_desc: 'הרשומה ההיסטורית מוצגת. הטלאי המבני מוחל ללא תנאי.',

    // Step 3: Scoring
    wt_s3_title: 'איך הניקוד עובד',
    wt_s3_correct: '+20 נקודות — ההצבעה שלך תאמה את עמדת הסיעה היסטורית',
    wt_s3_wrong: '−10 עד −15 נקודות — פספסת את עמדת הסיעה (הקנס משתנה)',
    wt_s3_deduction: '+20 נקודות — ניכוי סיעה נכון',
    wt_s3_glossary: '+10 נקודות — לחיצה על מונח מסומן ומענה נכון',
    wt_s3_note: 'לא ניתן לשנות את ההיסטוריה. ניתן רק לפתח מודל טוב יותר של האופן שבו אינטרסים מבניים עיצבו אותה.',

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
    glossary_panel_toggle: 'לקסיקון',

    // Timeline Footer
    timeline_return_current: 'חזור לעידן הנוכחי',

    // Catalyst / Walkthrough
    walkthrough_got_it: 'הבנתי',

    // Widget walkthrough
    widget_walkthrough_label: 'חדש בלוח הבקרה שלך',
    widget_why: 'למה זה הופיע',
    widget_how: 'איך לקרוא את זה',
    widget_axes: 'מה זה מודד',
    widget_sources: 'מקורות',
    widget_marks_label: 'סימונים על התרשים',
    mark_era_band_desc: 'הרצועה הצבועה מסמנת את העידן שבו אתם נמצאים כעת — המשחק מתקדם עידן אחר עידן, ולכן ה"עכשיו" הוא תקופה שלמה, לא שנה בודדת.',
    mark_event_dot_desc: 'כל נקודה כתומה מוקפת בלבן מסמנת החלטה או אירוע ששינו את כיוון הקו.',
    mark_event_tooltip: 'שינה את כיוון הקו',
    // משמעות דרגות המקור — האותיות A–D פנימיות לכתיבה ואינן מוצגות לשחקן.
    tier_meaning_A: 'מקור רשמי',
    tier_meaning_B: 'מקור משני מבוסס',
    tier_meaning_C: 'הערכה אמינה',
    tier_meaning_D: 'מקור חלש',
    widget_reopen_walkthrough: 'הסבר על הווידג׳ט הזה',

    // Party flow
    party_pick_step: 'בחר את המפלגה שלך',
    party_pick_confirm: 'אשר מפלגה',
    party_pick_eyebrow: 'בחירת מפלגה',
    party_pick_headline: 'בחרו את האינטרס שתייצגו.',
    party_pick_now_choosing: 'כעת בוחר',
    party_pick_meta: 'תיק · {year} · הושבת האינטרסים',
    party_pick_intro: 'בחרו את הגוש שאת האינטרסים שלו תשחקו בדילמה: ״{dilemma}״. לאחר מכן תנבאו במה המפלגה שלכם דגלה בפועל בשנת {year} — ותחיו עם התוצאה.',
    party_pick_on_dilemma: 'בדילמה הזו ←',
    party_pick_selected: 'נבחר',
    party_pick_footer_note: 'המפלגה שלך קבועה לדילמה זו. הבא: נבא את עמדתה בשנת {year}.',
    party_pick_represent: 'ייצג את {party} ←',
    desktop_party_title: 'אשף בחירת מפלגה — תיק מס׳ 1 ({year})',
    desktop_party_headline: 'איזה אינטרס תייצגו?',
    desktop_party_subtitle: 'בחרו גוש לדילמה זו, ולאחר מכן נבאו את עמדתו. שחקן: {player}',
    desktop_party_info: 'ℹ הגוש שלכם ננעל לדילמה זו. בשלב הבא תנבאו במה הוא דגל בשנת {year}.',
    desktop_back: '< חזור',
    desktop_party_next: 'הבא > ({party})',
    desktop_party_next_empty: 'בחרו גוש כדי להמשיך',
    party_deduction_step: 'חשוב כמו המפלגה שלך',
    deduction_prompt_intro: 'שאלה למפלגה שלך:',
    deduction_confirm: 'שלח תשובה',
    desktop_deduction_title: 'נדרש ניכוי — תיק מס׳ 1 ({year})',
    desktop_deduction_legend: 'ניכוי',
    desktop_deduction_confirm: 'שלח תשובה',
    party_vote_step: 'הצבע עבור המפלגה שלך',
    vote_party_question: 'על איזו אפשרות המפלגה שלך דגלה היסטורית?',
    vote_party_subtitle: 'נבא את המפלגה שלך — לא את המדינה.',
    party_vote_confirm: 'אשר הצבעה',
    party_vote_skip: 'דלג',
    desktop_dil_title: 'נדרשת החלטה — תיק מס׳ 1 ({year})',
    desktop_dil_caption: '{topic}. {year}.',
    pass_device_to: 'העבר מכשיר ל',
    pass_ready: 'מוכן',
    // Cinematic dilemma screens (deduction + vote)
    dilemma_file_label: 'תיק · {year}',
    dilemma_deduction_meta: 'תיק · {year} · ההנמקה',
    dilemma_vote_meta: 'תיק · {year} · השאלה',
    dilemma_reveal_meta: 'תיק · {year} · הרשומה',
    vote_positions_label: 'העמדות שעל הפרק',
    vote_option_label: 'אפשרות {letter}',
    vote_player_turn: 'התור של {name}',
    vote_hotseat_hint: 'מסך משותף — העבירו את המכשיר בסיום',
    desktop_stake_label: 'הימור:',
    desktop_stake_placeholder: '— בחרו הימור —',
    desktop_players_turn: '◆ התור של {name}',
    desktop_skip_vote: 'דלג',
    desktop_lock_in: 'אישור — נעילת הימור',
    coming_soon: 'בקרוב',
    era_content_pending: 'עידן זה עדיין נחקר. המשך את ציר הזמן כדי לדלג.',
    start_dilemma_cta: 'התחל דילמה',
    proceed_to_catalyst: 'המשך',

    // Reveal panel (Task 8.1)
    reveal_party_positions: 'עמדת כל מפלגה היסטורית',
    reveal_what_won: 'מה שקרה בפועל',
    reveal_player_results: 'איך השחקנים הסתדרו',
    skipped: 'דלג',
    correct_plus_20: '+20',
    wrong_minus: '−{pts}',
    reveal_deduction_label: 'הסקה',
    reveal_vote_label: 'הצבעה',
    reveal_correct_was: 'ההנמקה הנכונה הייתה:',
    deduction_locked: '✓ ההנמקה ננעלה — תיחשף אחרי ההצבעה',
    reveal_seal_historical: 'היסטורי',
    reveal_seal_record: 'תיעוד',
    reveal_won: 'ניצח',
    // Cinematic record reveal
    reveal_the_record: 'הרשומה',
    reveal_patch_line: 'טלאי {patch} · קבוע · קנס −{penalty}',
    desktop_rec_title: 'רשומה היסטורית — תיק מס׳ 1 ({year})',
    desktop_rec_headline: 'הרשומה נחתמה.',
    desktop_rec_debt: 'חוב מבני שהוחל · {total}',
    desktop_rec_positions: 'עמדות המפלגות',
    desktop_rec_enacted: 'התקבל',
    desktop_rec_judgments: 'הכרעות השחקנים',
    desktop_rec_save: 'שמור לרשומה',
    reveal_enter_record: 'הוסף לרשומה ההיסטורית',
    // Credibility stake (Engagement Layer · Instrument 1)
    stake_prompt: 'המר על האמינות שלך',
    stake_hint: 'בטוח וצודק — מרוויח הכי הרבה. בטוח וטועה — מפסיד הכי הרבה.',
    stake_hedge: 'גידור',
    stake_commit: 'התחייבות',
    stake_allin: 'הכל',
    stake_hedge_sub: 'חצי הימור',
    stake_commit_sub: 'הימור מלא',
    stake_allin_sub: 'הימור גבוה',
    // Mastery curve (Engagement Layer · Instrument 2)
    mastery_era_note: 'עידן שליטה — ניתוח מבני נכון מזכה כעת בבונוס.',
    mastery_bonus_label: 'שליטה',
    reveal_staked_label: 'הומר',

    // Replay (Task 8.2)
    replay_label: 'חקור',
    replay_try_other_party: 'שחק מחדש כמפלגה אחרת (ללא ניקוד)',

    // Catalyst rewind (Task 5)
    rewind_here: 'חזור לכאן ↺',
    rewind_confirm: 'לבטל התקדמות ולשחק מחדש מנקודה זו?',
    rewind_confirm_yes: 'חזור',
    rewind_cancel: 'ביטול',

    // Entity relationships (entity-graph feature)
    relation_supported: 'תמך/ה ב',
    relation_opposed: 'התנגד/ה ל',
    relation_enacted: 'חוקק/ה',
    relation_affiliated: 'משויך/ת ל',
    relation_profited_from: 'הרוויח/ה מ',
    relation_blocked: 'חסם/ה',
    entity_relationships_label: 'קשרים',
    entity_dossier_label: 'רקורד',
    entity_dossier_with: 'עם',
    entity_dossier_against: 'נגד',

    // Patch chain evidence board
    patch_chain_heading: 'שרשרת הטלאים המבנית',
    patch_chain_aria: 'שרשרת התלות של הטלאים המבניים',
    patch_chain_legend_catalyst: 'סיכת זרז',
    patch_chain_legend_active: 'תיק פעיל',
    patch_chain_legend_pending: 'תיק ממתין',
    patch_chain_legend_confirmed: 'שרשרת מאושרת',
    patch_chain_legend_potential: 'שרשרת אפשרית',
    patch_chain_catalyst_open: 'פתח/י תיק זרז: {title}',
    patch_chain_close: 'סגור',

    // Cinematic dashboard
    dash_meta_situation: 'מצב: {years}',
    dash_case_status: 'סטטוס התיק',
    dash_patches_on_record: '{n} טלאים מבניים ברשומות',
    dash_live_metrics: 'מערכת הבריאות הלאומית — מדדים חיים',
    docket_heading: 'לוח התיקים',
    docket_file_no: 'תיק מס׳ {n} · {year}',
    docket_next_up: 'הבא בתור',
    docket_sealed: 'חתום',
    docket_on_record: '✓ ברשומות',

    // Era trajectory chart
    trajectory_title: 'מדדים מבניים — מסלול העידנים',
    trajectory_federal: 'סמכות פדרלית',
    trajectory_labor: 'הגנת עבודה',
    trajectory_market: 'שוק פרטי',
    trajectory_debt: 'חוב מבני',

    // Desktop medium (Managed Care) dashboard chrome
    desktop_dash_title: 'דוח מצב',
    desktop_dash_h1: 'מערכת הבריאות הלאומית',
    desktop_dash_status: 'מצב נכון ל-{year}',
    desktop_dash_legend_docket: 'תיק המקרים',
    desktop_dash_legend_metrics: 'מדדי המערכת',
    desktop_dash_legend_trajectory: 'מדדים מבניים — מסלול העידן',
    desktop_dash_legend_entity: 'קשרים מוסדיים — גרף ישויות',
    desktop_dash_legend_spending: 'הוצאות בריאות לאומיות (% מהתמ״ג)',

    // Newsprint medium (Progressive) dashboard chrome
    newsprint_dash_volume: 'כרך ב׳ — {era}',
    newsprint_dash_report: 'דוח מצב · {year}',
    newsprint_dash_headline: 'הרפורמה גואה — אך ביטוח בריאות לאומי אין',
    newsprint_dash_live_figures: 'מערכת הבריאות הלאומית — נתונים חיים',
    newsprint_dash_chart_label: 'תוחלת חיים בארה״ב — הטיפוס האיטי',
    newsprint_dash_ind_life_exp: 'תוחלת חיים · שנים (ארה״ב)',
    newsprint_dash_ind_infant: 'תמותת תינוקות · לכל 1,000',
    newsprint_dash_in_edition: 'בגיליון זה',
    newsprint_docket_file_no: 'תיק מס׳ {n} · {year}',
    newsprint_dash_state_union: 'מצב המדינות',
    newsprint_dash_entity: 'קשרים מוסדיים — גרף ישויות סיבתי',
    newsprint_dash_trajectory: 'מדדים מבניים — מסלול העידן',

    // Federal medium (New Deal) dashboard chrome
    federal_dash_tab: 'לוח המצב הלאומי',
    federal_dash_form: 'טופס PWK-2 (מהדורה 1940)',
    federal_dash_h1: 'לוח המצב הלאומי',
    federal_dash_era_line: 'עידן הניו דיל · {years} · עליית הסמכות הפדרלית',
    federal_dash_metrics_label: 'מדדי המערכת',
    federal_dash_indicators_label: 'מדדים לאומיים מאושרים',
    federal_dash_ind_life_exp: 'תוחלת חיים · שנים (ארה״ב)',
    federal_dash_ind_infant: 'תמותת תינוקות · לכל 1,000',
    federal_dash_chart_label: 'מגמת הכיסוי הביטוחי',
    federal_dash_entity: 'קשרים מוסדיים — גרף ישויות סיבתי',
    federal_dash_trajectory: 'מדדים מבניים — מסלול העידן',

    // Federal medium (New Deal) party-pick chrome
    federal_party_form: 'טופס PWK-4 · רישום מפלגתי',
    federal_party_headline: 'רשמו את האינטרס שאתם מייצגים',
    federal_party_file_line: 'תיק מס׳ {n} · {year}',
    federal_party_assigning: 'המקצה: {name}',
    federal_party_filed: 'הוגש ✓',
    federal_party_footer: 'הרישום מחייב לתיק זה. הבא: אשרו את העמדה משנת {year}.',

    // Federal medium (New Deal) party-vote (determination) chrome
    federal_dil_form: 'טופס 1040-H · נדרשת הכרעה',
    federal_dil_file_line: 'תיק מס׳ {n} · {year}',
    federal_photo_caption: '{topic}. {year}.',
    federal_dil_determination_label: 'סמנו הכרעה אחת',
    federal_stake_label: 'הימור:',
    federal_submit_determination: '← הגשת הכרעה',

    // Federal medium (New Deal) party-deduction chrome — derived (no handoff badge)
    federal_deduction_form: 'טופס PWK-3 · הנמקה במרשם',

    // Federal medium (New Deal) reveal (record) chrome
    federal_rec_ruling_line: 'פסיקה במרשם · {patchId}',
    federal_rec_debt: 'חוב מבני נרשם — {total}',
    federal_rec_positions_filed: 'עמדות שהוגשו',
    federal_rec_stamp_and_file: '← חתימה ותיוק',

    // Federal medium (New Deal) verdict dossier (case folder) chrome
    federal_ver_case_no: 'תיק מס׳ {id}',
    federal_ver_case_file: 'תיק חקירה · {years}',
    federal_ver_positions: 'עמדות שנרשמו במרשם',
    federal_ver_ledger: 'פנקס — חוב שנרשם',
    federal_ver_advance: '← סגירת תיק · הלאה אל {era}',

    // Newsprint medium (Progressive) party-pick chrome
    newsprint_party_kicker: 'פטצ׳וורק קלריון · הדסק הפוליטי',
    newsprint_party_headline: 'הכריזו על האינטרס שלכם',
    newsprint_file_line: 'תיק מס׳ {n} · {year} · {topic}',
    newsprint_file_line_no_n: 'תיק · {year} · {topic}',
    newsprint_party_footer: 'הסיעה נקבעה. הבא: הימור על עמדתה ב־{year}.',

    // Newsprint medium (Progressive) party-vote (editorial) chrome
    newsprint_dil_section: 'מאמר המערכת',
    newsprint_dil_file_line: 'תיק מס׳ {n} · {year} · השאלה שלפנינו',
    newsprint_dil_file_line_no_n: 'תיק · {year} · השאלה שלפנינו',
    // Derived (no handoff badge) newsprint deduction masthead section title
    newsprint_deduction_section: 'מכתבים למערכת',
    newsprint_photo_caption: '{topic}. {year}.',
    newsprint_dil_editorials: 'שני מאמרי מערכת, זה מול זה',
    newsprint_dil_position: 'עמדה {letter}',
    newsprint_stake_label: 'הימור:',
    newsprint_go_to_press: '← לדפוס',

    // Newsprint medium (Progressive) reveal (extra edition) chrome
    newsprint_rec_kicker: '— מהדורה מיוחדת —',
    newsprint_rec_headline: 'התיעוד חושף',
    newsprint_rec_subline: 'מה שקרה בפועל · {topic} · {year}',
    newsprint_rec_debt: 'חוב מבני נרשם — תיקון {patch} · −{penalty}',
    newsprint_rec_file_story: '← תיוק הכתבה',

    // Newsprint medium (Progressive) verdict dossier (clippings file) chrome
    newsprint_ver_case_file: 'תיק חקירה · {years}',
    newsprint_ver_advance: '← סגירת תיק · הלאה אל {era}',

    // Greenbar medium (Great Society) dashboard chrome
    greenbar_dash_title: 'דוח מצב המערכת',
    greenbar_dash_run_line: 'PATCHWORK KINGDOM /// IBM SYSTEM/360 /// JOB 0965 /// PAGE 001',
    greenbar_dash_box_right: '{era} · {years}',
    greenbar_dash_status_line: '>> מצב: תפקיד הממשלה הפדרלית בבריאות שנוי במחלוקת. פערי הכיסוי נמשכים.',
    greenbar_dash_metrics_label: 'מדדי מערכת',
    greenbar_dash_indicators_label: 'מדדים לאומיים',
    greenbar_dash_ind_life_exp: 'תוחלת חיים · שנים (ארה״ב)',
    greenbar_dash_ind_infant: 'תמותת תינוקות · לכל 1,000',
    greenbar_dash_chart_label: 'מגמת עלות מדיקר',
    greenbar_dash_entity: 'קשרים מוסדיים — גרף ישויות סיבתי',
    greenbar_dash_trajectory: 'מדדים מבניים — מסלול העידן',

    // Greenbar medium (Great Society) party pick chrome
    greenbar_party_title: 'בחרו את המפלגה שלכם',
    greenbar_party_run_line: 'JOB 0965 /// שיוך מפלגתי /// בחרו גוש [1-4] /// מפעיל: {name}',
    greenbar_party_instructions_1: '>> בחרו את הגוש שתייצגו עבור תיק {n} ({topic}).',
    greenbar_party_instructions_2: '>> לאחר מכן תנבאו את עמדתו משנת {year}.',
    greenbar_party_selected: 'נבחר ◄',
    greenbar_party_footer: 'הגוש ננעל למשימה זו. הבא > חיזוי העמדה משנת {year}.',

    // Greenbar medium (Great Society) party vote chrome
    greenbar_dil_title: 'תיק {n} · {year}',
    greenbar_dil_run_line: 'JOB 0965 /// שגרת הכרעה /// נדרש קלט מפעיל',
    greenbar_dil_status: 'עצירה — ממתין למפעיל',
    greenbar_photo_caption: '{topic}. {year}.',
    greenbar_dil_determination_label: 'בחרו אפשרות',
    greenbar_stake_label: 'הימור:',
    greenbar_execute: '◂ ביצוע',

    // Greenbar medium (Great Society) party deduction chrome (derived — no handoff badge)
    greenbar_deduction_title: 'הנמקה לפרוטוקול',
    greenbar_deduction_run_line: 'JOB 0965 /// שגרת הנמקה /// נדרש קלט מפעיל',

    // Greenbar medium (Great Society) reveal / execution log chrome
    greenbar_rec_title: 'תוצאה: {option}',
    greenbar_rec_run_line: 'JOB 0965 /// יומן ביצוע /// התוצאה נרשמה בהיסטוריה',
    greenbar_rec_debt: '*** חוב מבני נרשם · -{penalty} ***',
    greenbar_rec_party_positions: 'עמדות מפלגתיות',
    greenbar_rec_commit_to_record: '◂ הזנה לרשומה',

    // Greenbar medium (Great Society) verdict dossier (scoreboard) chrome
    greenbar_ver_case_file: 'תיק {id}',
    greenbar_ver_positions: 'עמדות שנרשמו במרשם',
    greenbar_ver_ledger: 'פנקס · חוב שנרשם',
    greenbar_ver_punch_card: 'כרטיס ניקוב · {patchId}',
    greenbar_ver_advance: '◂ סגירת תיק · הלאה אל {era}',

    // Desktop medium (Managed Care) scoreboard chrome
    desktop_ver_title: 'מאפייני תיק — {era}',
    desktop_ver_tab_verdict: 'פסק דין',
    desktop_ver_tab_world: 'עולם',
    desktop_ver_tab_ledger: 'פנקס',
    desktop_ver_advance: 'המשך אל {era} ←',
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
