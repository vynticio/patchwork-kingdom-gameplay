import type { GameData } from '../types';

export const GAME_DATA: GameData = {
  // ─── CHARACTER REGISTRY ────────────────────────────────────────────────────
  registry: {
    characters: {
      C_PATENT_DOC: {
        id: 'C_PATENT_DOC',
        name: 'The Medicine Man',
        entity_type: 'individual',
        evolution_history: {
          E_GILDED: {
            displayed_name: 'Dr. Elias Ward, Patent Medicine Magnate',
            avatar_emoji: '🧪',
            meta_vibe: 'Entrepreneurial Huckster',
            symptom_hint: 'His title says "Dr." but no medical license is on the wall…',
            deduction_challenge: {
              question:
                'Dr. Ward boasts his "Soothing Syrup" cured 10,000 cases of "debility". What is the most likely explanation for this historical phenomenon?',
              options: [
                {
                  thesis_id: 'T1',
                  text: 'The syrup contained a genuine herbal breakthrough recognized by modern pharmacology.',
                  is_correct_if_patch_present: undefined,
                },
                {
                  thesis_id: 'T2',
                  text: 'High alcohol and opium content provided temporary symptom relief, creating dependency — not cures.',
                  is_correct_if_patch_present: 'P_PATENT_MED_VOID',
                },
                {
                  thesis_id: 'T3',
                  text: 'Government regulators had already verified his claims through peer-reviewed trials.',
                  is_correct_if_patch_present: undefined,
                },
              ],
              points_value: 20,
            },
          },
          E_PROGRESSIVE: {
            displayed_name: 'Dr. E. Ward, AMA Standards Committee Member',
            avatar_emoji: '⚕️',
            meta_vibe: 'Regulatory Gatekeeper',
            symptom_hint:
              'He now wears a respectable suit and quotes the Flexner Report — but who funds his committee?',
            deduction_challenge: {
              question:
                'Dr. Ward now champions "scientific medicine" and opposes national health insurance. Which structural patch best explains his career transformation?',
              options: [
                {
                  thesis_id: 'T4',
                  text: 'He personally discovered germ theory and became a public health hero.',
                  is_correct_if_patch_present: undefined,
                },
                {
                  thesis_id: 'T5',
                  text: 'The Flexner Report eliminated competitors; the AMA gained monopoly power over medical licensing, making opposition to public insurance financially rational.',
                  is_correct_if_patch_present: 'P_FLEXNER_MONOPOLY',
                },
                {
                  thesis_id: 'T6',
                  text: 'He converted to socialism and then reversed course after a trip to Europe.',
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
            displayed_name: 'Samuel Greaves, Knights of Labor Organizer',
            avatar_emoji: '✊',
            meta_vibe: 'Radical Reformer',
            symptom_hint:
              'He speaks of "eight hours for work, eight hours for rest" — but says nothing about who pays for a workplace injury.',
            deduction_challenge: {
              question:
                'Why did the Knights of Labor NOT push for employer-provided healthcare in their 1880s platform?',
              options: [
                {
                  thesis_id: 'T7',
                  text: 'Workers already had excellent municipal hospitals in every industrial city.',
                  is_correct_if_patch_present: undefined,
                },
                {
                  thesis_id: 'T8',
                  text: 'The movement prioritized wages and hours; tying healthcare to the employer was seen as a dangerous form of dependence that could bind workers to a single company.',
                  is_correct_if_patch_present: 'P_LABOR_VOID',
                },
                {
                  thesis_id: 'T9',
                  text: 'Federal law already mandated free hospital care for all industrial workers.',
                  is_correct_if_patch_present: undefined,
                },
              ],
              points_value: 20,
            },
          },
          E_PROGRESSIVE: {
            displayed_name: 'Samuel Greaves Jr., AALL Health Insurance Advocate',
            avatar_emoji: '📋',
            meta_vibe: 'Progressive Pragmatist',
            symptom_hint:
              'He now carries a draft bill for compulsory health insurance — a bill that will be buried without a vote.',
            deduction_challenge: {
              question:
                'The AALL\'s 1916 compulsory health insurance bill failed despite Progressive-era optimism. Which combination of patches best explains its defeat?',
              options: [
                {
                  thesis_id: 'T10',
                  text: 'Workers voted overwhelmingly against it in a national referendum.',
                  is_correct_if_patch_present: undefined,
                },
                {
                  thesis_id: 'T11',
                  text: 'The AMA\'s new monopoly power (P_FLEXNER_MONOPOLY) allowed it to label the bill "German socialism" during WWI, while the labor void from earlier decades (P_LABOR_VOID) left workers without a strong political coalition.',
                  is_correct_if_patch_present: 'P_NHI_DEFEAT',
                },
                {
                  thesis_id: 'T12',
                  text: 'The bill was declared unconstitutional by the Supreme Court before a vote.',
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
            displayed_name: 'Transcontinental Rail Syndicate',
            avatar_emoji: '🚂',
            meta_vibe: 'Industrial Titan',
            symptom_hint:
              'They built the nation\'s spine — and they decide who gets medical care after a track injury.',
            deduction_challenge: {
              question:
                'Railroad company medical plans in the 1880s were deducted from workers\' wages. What structural problem did this create?',
              options: [
                {
                  thesis_id: 'T13',
                  text: 'Workers received world-class care, as companies competed to attract talent with good benefits.',
                  is_correct_if_patch_present: undefined,
                },
                {
                  thesis_id: 'T14',
                  text: 'Healthcare became tied to employment and controlled by the employer — the origin of the employer-sponsored insurance model that persists today.',
                  is_correct_if_patch_present: 'P_EMPLOYER_TIE',
                },
                {
                  thesis_id: 'T15',
                  text: 'Workers refused to participate, preferring to self-insure through savings.',
                  is_correct_if_patch_present: undefined,
                },
              ],
              points_value: 20,
            },
          },
          E_PROGRESSIVE: {
            displayed_name: 'National Manufacturers Association',
            avatar_emoji: '🏭',
            meta_vibe: 'Anti-Regulation Lobby',
            symptom_hint:
              'They\'ve traded steam engines for lobbying power — and they oppose the AALL bill fiercely.',
            deduction_challenge: {
              question:
                'By 1916, manufacturers were the most organized opponents of compulsory health insurance. What made their opposition structurally decisive?',
              options: [
                {
                  thesis_id: 'T16',
                  text: 'They offered superior private health plans as an alternative and won public support.',
                  is_correct_if_patch_present: undefined,
                },
                {
                  thesis_id: 'T17',
                  text: 'The employer-tied insurance patch (P_EMPLOYER_TIE) gave them a financial stake in blocking any government competitor — changing the system would undermine their workforce control.',
                  is_correct_if_patch_present: 'P_EMPLOYER_TIE',
                },
                {
                  thesis_id: 'T18',
                  text: 'They were legally required to provide health insurance and opposed expanding the mandate.',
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
        name: 'The Gilded Age',
        years: '1875 – 1891',
        theme_description:
          'America industrializes at breakneck speed. No federal health authority exists. Patent medicines flood the market, railroad workers die uncompensated, and the first vaccination debates tear apart state legislatures.',


        era_dashboard: {
          demographics: {
            infant_mortality_rate: '165 per 1,000 live births',
            life_expectancy_us: '39.4 years',
          },
          historical_charts: {
            CHART_LIFE_EXP: {
              chart_title: 'US Life Expectancy vs. Global Average (Years)',
              axis_x_label: 'Year',
              axis_y_label: 'Life Expectancy (Years)',
              historical_data_up_to_now: {
                1840: { us_value: 38, global_value: 29 },
                1850: { us_value: 38.3, global_value: 29.5 },
                1860: { us_value: 39, global_value: 30 },
                1870: { us_value: 39.2, global_value: 30.5 },
                1880: { us_value: 39.4, global_value: 31 },
              },
            },
            CHART_INFANT_MORT: {
              chart_title: 'Infant Mortality Rate (per 1,000 live births)',
              axis_x_label: 'Year',
              axis_y_label: 'Deaths per 1,000',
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
                state_name: 'New York',
                political_control: 'DEM',
                fill_color_hex: '#3b82f6',
                active_local_regulations: [
                  {
                    reg_id: 'NY_VAC_1881',
                    title: 'Smallpox Vaccination Act (1881)',
                    impact_description:
                      'New York mandates vaccination for public school enrollment — the first such law in a major state.',
                  },
                ],
              },
              MA: {
                state_name: 'Massachusetts',
                political_control: 'REP',
                fill_color_hex: '#ef4444',
                active_local_regulations: [
                  {
                    reg_id: 'MA_VAC_1882',
                    title: 'Compulsory Vaccination Law (1882)',
                    impact_description:
                      'Massachusetts passes America\'s first statewide compulsory vaccination law, upheld by the Supreme Court in Jacobson v. Massachusetts (1905).',
                  },
                ],
              },
              TX: {
                state_name: 'Texas',
                political_control: 'DEM',
                fill_color_hex: '#3b82f6',
                active_local_regulations: [
                  {
                    reg_id: 'TX_NO_REG',
                    title: 'No State Medical Licensing (until 1907)',
                    impact_description:
                      'Texas has no medical licensing board. Anyone can practice medicine or sell patent medicines without qualification.',
                  },
                ],
              },
              PA: {
                state_name: 'Pennsylvania',
                political_control: 'REP',
                fill_color_hex: '#ef4444',
                active_local_regulations: [
                  {
                    reg_id: 'PA_RAILROAD',
                    title: 'Railroad Company Sickness Funds',
                    impact_description:
                      'Pennsylvania Railroad deducts 50 cents/month from workers\' wages for a company-run hospital fund — the nation\'s first large employer-sponsored health plan.',
                  },
                ],
              },
              IL: {
                state_name: 'Illinois',
                political_control: 'REP',
                fill_color_hex: '#ef4444',
                active_local_regulations: [
                  {
                    reg_id: 'IL_MEAT',
                    title: 'No Meat Inspection Standards',
                    impact_description:
                      'Chicago\'s meatpacking industry operates without sanitary oversight, contributing to widespread foodborne illness and typhoid fever.',
                  },
                ],
              },
              CA: {
                state_name: 'California',
                political_control: 'REP',
                fill_color_hex: '#ef4444',
                active_local_regulations: [
                  {
                    reg_id: 'CA_CHINESE_EX',
                    title: 'Chinese Exclusion Act Health Screening (1882)',
                    impact_description:
                      'Chinese immigrants are subjected to discriminatory "medical inspections" at ports of entry, establishing race-based health gatekeeping.',
                  },
                ],
              },
            },
            map_markers: [
              {
                marker_id: 'M_BELLEVUE',
                location_name: 'New York City, NY',
                marker_type: 'hospital',
                title: 'Bellevue Hospital Training School (1873)',
                description:
                  'First US nursing school based on Florence Nightingale principles — begins the professionalization of healthcare.',
              },
              {
                marker_id: 'M_JHU',
                location_name: 'Baltimore, MD',
                marker_type: 'institution',
                title: 'Johns Hopkins University (1876)',
                description:
                  'Founded as America\'s first research university; its medical school (1893) will transform US medicine.',
              },
            ],
          },
        },

        catalyst_events: {},  // No catalysts in Era 0

        dilemmas: {
          D_E0_VAX: {
            id: 'D_E0_VAX',
            topic: 'Mandatory Smallpox Vaccination',
            characters_involved: ['C_PATENT_DOC', 'C_LABOR_LEADER'],
            the_historical_dilemma:
              'Year: 1882. Smallpox kills thousands annually. Massachusetts proposes the nation\'s first statewide COMPULSORY vaccination law. Anti-vaccination leagues — some led by patent medicine sellers who profit from "smallpox cures" — lobby fiercely against it. The state legislature must vote. What happened in real history?',
            options: {
              O_MANDATE: {
                title: 'Pass the Mandatory Vaccination Law',
                represented_interest: 'Public Health Authority',
              },
              O_VOLUNTARY: {
                title: 'Keep Vaccination Voluntary Only',
                represented_interest: 'Individual Liberty Coalition',
              },
              O_COMPROMISE: {
                title: 'Mandate Only for School Enrollment',
                represented_interest: 'Progressive Moderates',
              },
            },
            historical_truth_node: {
              historical_choice_id: 'O_MANDATE',
              narrative_reveal:
                'Massachusetts passed America\'s first compulsory vaccination law in 1882. The Supreme Court upheld it in Jacobson v. Massachusetts (1905), establishing the precedent that states can override individual liberty for public health. Anti-vaccination movements, often funded by patent medicine interests, were defeated — temporarily. The structural irony: this law also created the legal architecture that would later be used to justify forced sterilizations.',
              structural_debt_generated: {
                patch_id: 'P_VAX_MANDATE',
                patch_name: 'Compulsory Vaccination Precedent (1882)',
                penalty_points: 10,
                metrics_modifiers: {
                  social_cohesion_or_labor_protection: -8,
                  royal_treasury_or_federal_power: +12,
                  institutional_debt_index: +8,
                },
              },
            },
          },

          D_E0_RAILROAD: {
            id: 'D_E0_RAILROAD',
            topic: 'Railroad Worker Compensation',
            characters_involved: ['C_RAILROAD_CORP', 'C_LABOR_LEADER'],
            the_historical_dilemma:
              'Year: 1887. Railroad accidents kill 2,000 workers and injure 20,000 more per year. The Interstate Commerce Act is debated in Congress. Labor unions demand mandatory workers\' compensation for injured railroad employees. The Railroad Syndicate counters that voluntary company plans are sufficient. What did Congress actually do?',
            options: {
              O_FEDERAL_COMP: {
                title: 'Federal Mandatory Workers\' Compensation',
                represented_interest: 'Labor Unions & Progressive Reformers',
              },
              O_STATE_RIGHTS: {
                title: 'Leave Compensation to Individual States',
                represented_interest: 'Railroad Corporations',
              },
              O_COMPANY_PLANS: {
                title: 'Encourage Voluntary Company Sickness Funds',
                represented_interest: 'Industry Self-Regulation Bloc',
              },
            },
            historical_truth_node: {
              historical_choice_id: 'O_COMPANY_PLANS',
              narrative_reveal:
                'The Interstate Commerce Act of 1887 regulated railroad rates but left worker compensation entirely to voluntary company plans. Railroads like Pennsylvania Railroad expanded company-run "sickness funds" deducted from wages. This created the foundational template for employer-sponsored health insurance — a pattern of tying healthcare to employment that would define the American system for the next 130 years. Workers who quit or were fired lost all coverage instantly.',
              structural_debt_generated: {
                patch_id: 'P_EMPLOYER_TIE',
                patch_name: 'Employment-Tied Healthcare Template (1887)',
                penalty_points: 15,
                metrics_modifiers: {
                  market_capitalization_private: +15,
                  social_cohesion_or_labor_protection: -12,
                  institutional_debt_index: +10,
                },
              },
            },
          },

          D_E0_PATENT_MED: {
            id: 'D_E0_PATENT_MED',
            topic: 'Regulation of Patent Medicines',
            characters_involved: ['C_PATENT_DOC'],
            the_historical_dilemma:
              'Year: 1891. Patent medicines containing cocaine, morphine, and alcohol — marketed as cures for everything from "female weakness" to infant teething pain — generate $75 million per year. A coalition of physicians and journalists demands federal labeling requirements. What happened?',
            options: {
              O_LABEL_LAW: {
                title: 'Pass Federal Ingredient Labeling Law',
                represented_interest: 'Medical Profession & Muckraking Press',
              },
              O_NO_REGULATION: {
                title: 'No Federal Action — States and Markets Will Regulate',
                represented_interest: 'Patent Medicine Industry',
              },
            },
            historical_truth_node: {
              historical_choice_id: 'O_NO_REGULATION',
              narrative_reveal:
                'Federal regulation failed in 1891. The patent medicine industry successfully lobbied against any disclosure requirements, using "freedom of commerce" arguments. It would take Upton Sinclair\'s The Jungle (1906) and the deaths of children from poisoned "soothing syrups" to finally pass the Pure Food and Drug Act of 1906. Fifteen years of unregulated addiction created a nationwide morphine dependency crisis — particularly among women prescribed these medicines by doctors.',
              structural_debt_generated: {
                patch_id: 'P_PATENT_MED_VOID',
                patch_name: 'Patent Medicine Regulatory Void (1891)',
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
        name: 'The Progressive Era',
        years: '1910 – 1920',
        theme_description:
          'The Flexner Report demolishes half of America\'s medical schools in one document. A reformist coalition proposes compulsory national health insurance — modeled on Germany\'s 1883 system. The AMA, the insurance industry, and the specter of "German socialism" mobilize to stop it. The system\'s destiny is decided in committee rooms and newspaper editorials.',


        era_dashboard: {
          demographics: {
            infant_mortality_rate: '95 per 1,000 live births',
            life_expectancy_us: '50.0 years',
          },
          historical_charts: {
            CHART_LIFE_EXP: {
              chart_title: 'US Life Expectancy vs. Global Average (Years)',
              axis_x_label: 'Year',
              axis_y_label: 'Life Expectancy (Years)',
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
              chart_title: 'Infant Mortality Rate (per 1,000 live births)',
              axis_x_label: 'Year',
              axis_y_label: 'Deaths per 1,000',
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
              chart_title: 'US Medical Schools (Open vs. Accredited)',
              axis_x_label: 'Year',
              axis_y_label: 'Number of Schools',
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
                state_name: 'New York',
                political_control: 'DEM',
                fill_color_hex: '#3b82f6',
                active_local_regulations: [
                  {
                    reg_id: 'NY_TRIANGLE',
                    title: 'Post-Triangle Shirtwaist Factory Fire Reforms (1911)',
                    impact_description:
                      '146 workers die in the Triangle fire. New York passes sweeping factory safety laws, creating a model for federal OSHA — but no health insurance requirement.',
                  },
                ],
              },
              MA: {
                state_name: 'Massachusetts',
                political_control: 'REP',
                fill_color_hex: '#ef4444',
                active_local_regulations: [
                  {
                    reg_id: 'MA_AALL',
                    title: 'AALL Model Bill Introduced (1916)',
                    impact_description:
                      'Massachusetts is the first state to formally consider the AALL\'s compulsory health insurance bill. It dies in committee.',
                  },
                ],
              },
              CA: {
                state_name: 'California',
                political_control: 'MIX',
                fill_color_hex: '#8b5cf6',
                active_local_regulations: [
                  {
                    reg_id: 'CA_AALL',
                    title: 'California Health Insurance Referendum (1918)',
                    impact_description:
                      'California puts compulsory health insurance to a public referendum. It fails 2-to-1, partly due to anti-German sentiment during WWI.',
                  },
                ],
              },
              MD: {
                state_name: 'Maryland',
                political_control: 'DEM',
                fill_color_hex: '#3b82f6',
                active_local_regulations: [
                  {
                    reg_id: 'MD_JHU_MED',
                    title: 'Johns Hopkins Medical School Becomes National Standard',
                    impact_description:
                      'Hopkins\' four-year science-based curriculum becomes the template endorsed by the Flexner Report, concentrating elite medical education on the East Coast.',
                  },
                ],
              },
              TN: {
                state_name: 'Tennessee',
                political_control: 'DEM',
                fill_color_hex: '#3b82f6',
                active_local_regulations: [
                  {
                    reg_id: 'TN_BLACK_MED',
                    title: 'Meharry Medical College Survives (1910)',
                    impact_description:
                      'One of only two Black medical schools to survive the Flexner Report. Meharry will train 40% of all Black physicians in the 20th century.',
                  },
                ],
              },
            },
            map_markers: [
              {
                marker_id: 'M_FLEXNER_CARNEGIE',
                location_name: 'Washington D.C.',
                marker_type: 'document',
                title: 'Flexner Report Published (1910)',
                description:
                  'The Carnegie Foundation publishes Abraham Flexner\'s report. 124 of 155 schools will close within 15 years. Medical education becomes standardized — and access sharply reduced.',
              },
              {
                marker_id: 'M_AALL_NY',
                location_name: 'New York City, NY',
                marker_type: 'legislation',
                title: 'AALL Health Insurance Campaign HQ (1915)',
                description:
                  'The American Association for Labor Legislation drafts model state bills for compulsory health insurance, covering workers earning under $1,200/year.',
              },
            ],
          },
        },

        catalyst_events: {
          CE_FLEXNER: {
            id: 'CE_FLEXNER',
            title: 'BULLETIN: The Flexner Report Is Published',
            year: 1910,
            narrative_context:
              'Abraham Flexner, a non-physician hired by the Carnegie Foundation, has spent 18 months visiting every medical school in America. His verdict is devastating: most are diploma mills. His 346-page report recommends closing 124 of 155 schools. The AMA — which secretly commissioned the study — immediately moves to enforce it. Within a decade, the number of medical schools will halve. Doctors\' incomes will double. Access to medicine will become stratified by class and race.',
            widget_unlock: {
              widget_id: 'WIDGET_MED_SCHOOLS',
              type: 'LINE_CHART',
              title: 'Medical Schools After Flexner',
              title_he: 'בתי ספר לרפואה לאחר פלקסנר',
              description: 'Tracks the collapse and consolidation of US medical schools 1910-1930',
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
            topic: 'National Compulsory Health Insurance',
            characters_involved: ['C_PATENT_DOC', 'C_LABOR_LEADER', 'C_RAILROAD_CORP'],
            the_historical_dilemma:
              'Year: 1916. The American Association for Labor Legislation proposes a model bill for compulsory health insurance — covering all workers earning under $1,200/year. Germany has had it since 1883. Britain since 1911. The AMA initially supports it, then reverses. The insurance industry calls it "un-American." World War I begins, and anything German becomes politically toxic. State legislatures in New York, Massachusetts, and California consider the bill. What happened in real history?',
            options: {
              O_PASS_NHI: {
                title: 'States Pass Compulsory Health Insurance',
                represented_interest: 'AALL, Settlement House Workers, Some Labor Unions',
              },
              O_VOLUNTARY_PLANS: {
                title: 'Defeat the Bills — Encourage Voluntary Commercial Insurance',
                represented_interest: 'AMA, Insurance Industry, Manufacturers\' Association',
              },
              O_FEDERAL_STUDY: {
                title: 'Refer to a Federal Commission for Further Study',
                represented_interest: 'Political Moderates (Wilson Administration)',
              },
            },
            historical_truth_node: {
              historical_choice_id: 'O_VOLUNTARY_PLANS',
              narrative_reveal:
                'Every state bill was defeated. The AMA reversed its initial support and called the proposal "compulsory sickness insurance" — a "German idea." The California referendum failed 2:1 in 1918, partly due to WWI anti-German hysteria. The AFL under Samuel Gompers — fearing that government insurance would undermine union-run mutual aid funds — also opposed it. This defeat locked in the model of voluntary, employer-based, commercial health insurance for another 50 years. The next serious federal attempt wouldn\'t come until FDR in 1935 — and he would drop it to save Social Security.',
              structural_debt_generated: {
                patch_id: 'P_NHI_DEFEAT',
                patch_name: 'National Health Insurance Defeat (1917)',
                penalty_points: 20,
                metrics_modifiers: {
                  market_capitalization_private: +20,
                  social_cohesion_or_labor_protection: -20,
                  royal_treasury_or_federal_power: -15,
                  institutional_debt_index: +18,
                },
              },
            },
          },

          D_E1_FLEXNER_MONOPOLY: {
            id: 'D_E1_FLEXNER_MONOPOLY',
            topic: 'Who Controls Medical Licensing?',
            characters_involved: ['C_PATENT_DOC', 'C_RAILROAD_CORP'],
            the_historical_dilemma:
              'Year: 1912. The Flexner Report has given the AMA extraordinary power to decide which medical schools — and therefore which doctors — are legitimate. State medical boards now require AMA accreditation. Homeopaths, eclectics, and osteopaths are being driven out. Should state governments retain independent oversight of medical licensing, or defer entirely to the AMA\'s private accreditation system?',
            options: {
              O_STATE_CONTROL: {
                title: 'States Maintain Independent Medical Licensing Boards',
                represented_interest: 'State Sovereignty Advocates & Alternative Medicine Practitioners',
              },
              O_AMA_MONOPOLY: {
                title: 'AMA Accreditation Becomes the De Facto National Standard',
                represented_interest: 'AMA & Johns Hopkins-Model Schools',
              },
            },
            historical_truth_node: {
              historical_choice_id: 'O_AMA_MONOPOLY',
              narrative_reveal:
                'State medical boards became legally dependent on AMA accreditation, effectively giving a private professional association government-backed monopoly power over who could practice medicine. This reduced the physician supply by 50% within 20 years, dramatically raising doctor salaries — and healthcare costs. The AMA used this power to oppose public health insurance for the next 60 years, calling it "socialized medicine." The irony: the same report that improved medical quality also made healthcare less accessible.',
              structural_debt_generated: {
                patch_id: 'P_FLEXNER_MONOPOLY',
                patch_name: 'AMA Licensing Monopoly (1912)',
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
        term: 'patent medicine',
        quiz: {
          question: 'What was a "patent medicine" in 19th-century America?',
          options: [
            {
              text: 'A drug tested and approved by the US Patent Office for medical safety',
              is_correct: false,
            },
            {
              text: 'A commercially sold remedy with a trademarked name but no required ingredient disclosure — often containing alcohol, opium, or cocaine',
              is_correct: true,
            },
            {
              text: 'A medicine produced by government-licensed pharmacies',
              is_correct: false,
            },
          ],
        },
      },
      TERM_FLEXNER: {
        term: 'Flexner Report',
        quiz: {
          question: 'The Flexner Report of 1910 primarily argued for:',
          options: [
            {
              text: 'Building more medical schools to serve rural Americans',
              is_correct: false,
            },
            {
              text: 'Closing the majority of US medical schools and standardizing training on a German university model funded by elite philanthropy',
              is_correct: true,
            },
            {
              text: 'Nationalizing medical education under federal control',
              is_correct: false,
            },
          ],
        },
      },
      TERM_STRUCTURAL_DEBT: {
        term: 'structural debt',
        quiz: {
          question: 'In the context of healthcare policy, "structural debt" refers to:',
          options: [
            {
              text: 'The national debt accumulated by funding Medicare and Medicaid',
              is_correct: false,
            },
            {
              text: 'The way early policy decisions create locked-in institutional patterns that constrain future choices, even when circumstances change',
              is_correct: true,
            },
            {
              text: 'Hospital bonds issued to finance construction projects',
              is_correct: false,
            },
          ],
        },
      },
      TERM_AALL: {
        term: 'compulsory health insurance',
        quiz: {
          question: 'Why did the AFL (American Federation of Labor) OPPOSE the AALL\'s compulsory health insurance bill in 1916?',
          options: [
            {
              text: 'Because AFL members already had private insurance and didn\'t need government help',
              is_correct: false,
            },
            {
              text: 'Because AFL leader Samuel Gompers feared that government-run insurance would make unions unnecessary, undermining labor\'s political power',
              is_correct: true,
            },
            {
              text: 'Because the AFL was legally prohibited from taking positions on healthcare policy',
              is_correct: false,
            },
          ],
        },
      },
      TERM_EMPLOYER_SPONSORED: {
        term: 'employer-sponsored insurance',
        quiz: {
          question: 'Which historical accident made employer-sponsored health insurance the US norm?',
          options: [
            {
              text: 'A 1942 WWII wage freeze exempted health benefits from caps — giving employers a tax-free way to attract workers without raising wages',
              is_correct: true,
            },
            {
              text: 'Congress mandated employer-provided insurance in the Wagner Act (1935)',
              is_correct: false,
            },
            {
              text: 'Employers voluntarily chose this model because workers preferred it over cash wages',
              is_correct: false,
            },
          ],
        },
      },
      TERM_JACOBSON: {
        term: 'Jacobson v. Massachusetts',
        quiz: {
          question: 'What did the Supreme Court establish in Jacobson v. Massachusetts (1905)?',
          options: [
            {
              text: 'That individuals have an absolute constitutional right to refuse medical treatment',
              is_correct: false,
            },
            {
              text: 'That states have the police power to mandate vaccinations for the common welfare, overriding individual liberty claims',
              is_correct: true,
            },
            {
              text: 'That the federal government, not states, controls public health law',
              is_correct: false,
            },
          ],
        },
      },
    },
  },
};

// Derived helpers
export const ERA_ORDER = ['E_GILDED', 'E_PROGRESSIVE'] as const;
export type EraId = typeof ERA_ORDER[number];

export const PLAYER_COLORS = ['#f59e0b', '#10b981', '#3b82f6', '#f43f5e'];
