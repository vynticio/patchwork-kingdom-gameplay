# Plan B — Statistical Data Research Plan
## Patchwork Kingdom: Sourcing & Integrating Real Historical Datasets

---

## Overview

The game's `historical_charts` and `macro_metrics` need to be populated with real, citable data. This plan catalogs every dataset needed, its authoritative source, its time range, and exactly which chart/widget it feeds. Data should be pulled and formatted into TypeScript-compatible arrays before being integrated.

---

## Dataset 1 — US Life Expectancy at Birth (1850–2023)

**Used by:** `CHART_LIFE_EXP` (across all eras)

**Required columns:** `year`, `us_total`, `us_male`, `us_female`, `us_white`, `us_black`, `oecd_average`

**Target resolution:** Every 5 years 1850–1920, every year 1921–2023

### Sources (priority order):

| Source | Coverage | URL / Reference |
|--------|----------|-----------------|
| CDC National Center for Health Statistics (NCHS) | 1900–2023 by year, race, sex | https://www.cdc.gov/nchs/hus/data-finder.htm — Table Life_exp |
| Berkeley Mortality Database (HMD) | 1933–present, very granular | https://www.mortality.org (US table) |
| Our World in Data — Life Expectancy | 1800–2023, global comparisons | https://ourworldindata.org/life-expectancy#data |
| Haines, M.R. (2000) "The Population of the United States, 1790–1920" | Pre-1900 estimates | Historical Statistics of the United States, Millennial Edition |
| UN World Population Prospects 2022 | Global/OECD averages | https://population.un.org/wpp/ |

**Format to produce:**
```typescript
// src/data/stats/lifeExpectancy.ts
export const LIFE_EXPECTANCY: Array<{
  year: number;
  us_total: number;
  us_white: number;
  us_black: number | null;  // null before reliable data
  oecd_avg: number | null;
}> = [
  { year: 1850, us_total: 38.3, us_white: 38.3, us_black: null, oecd_avg: null },
  { year: 1880, us_total: 39.4, us_white: 40.5, us_black: 33.0, oecd_avg: 40.0 },
  // ...
];
```

**Known data points already in the game (verify these):**

| Year | US Value | Source Note |
|------|----------|-------------|
| 1880 | 39.4 | Haines (2000) estimate |
| 1900 | 47.3 | NCHS |
| 1910 | 50.0 | NCHS |
| 1920 | 54.1 | NCHS |
| 1930 | 59.7 | NCHS |
| 1940 | 62.9 | NCHS |
| 1950 | 68.2 | NCHS |
| 1960 | 69.7 | NCHS |
| 1970 | 70.8 | NCHS |
| 1980 | 73.7 | NCHS |
| 1990 | 75.4 | NCHS |
| 2000 | 76.8 | NCHS |
| 2010 | 78.7 | NCHS |
| 2019 | 78.8 | NCHS (pre-COVID peak) |
| 2020 | 77.0 | NCHS (COVID impact) |
| 2021 | 76.1 | NCHS |
| 2022 | 77.5 | NCHS preliminary |

**Gap:** Pre-1900 data by race is poorly documented. Note this as a "data gap" in the Dashboard UI — this itself is historically significant.

---

## Dataset 2 — US Infant Mortality Rate (1850–2023)

**Used by:** `CHART_INFANT_MORT`

**Required columns:** `year`, `us_per_1000`, `global_per_1000`, `us_black_per_1000`, `us_white_per_1000`

### Sources:

| Source | Coverage |
|--------|----------|
| CDC NCHS — Infant Mortality Statistics | 1915–2022 (vital statistics system begins 1915) |
| Haines (2000) — Historical Statistics | 1850–1914 estimates |
| Our World in Data — Child Mortality | 1800–2020, global |
| UNICEF State of the World's Children | Global comparisons |
| WHO Global Health Observatory | 1990–present, cross-national |

**Known data points (verify):**

| Year | US per 1,000 | Notes |
|------|-------------|-------|
| 1850 | 216 | estimate |
| 1880 | 165 | estimate |
| 1900 | 120 | early vital stats |
| 1910 | 95 | |
| 1920 | 76 | |
| 1930 | 60 | |
| 1940 | 47 | |
| 1950 | 29 | |
| 1960 | 26 | |
| 1970 | 20 | |
| 1980 | 12.6 | |
| 1990 | 9.2 | |
| 2000 | 6.9 | |
| 2010 | 6.1 | |
| 2020 | 5.4 | |
| 2022 | 5.6 | slight increase |

**Critical story to tell:** US infant mortality vs. OECD peers diverges sharply after 1960 — the US falls behind despite being the wealthiest nation. In 2022, the US rate (5.6) is more than double the OECD average (~3.0). This is a key diagnostic metric for the `CHART_INFANT_MORT` widget.

**Racial disparity data (critical):** Black infant mortality has been ~2–2.5× white infant mortality consistently since data exists. This should be a separate series on the chart.

---

## Dataset 3 — Healthcare Expenditure as % of GDP (1929–2023)

**Used by:** `WIDGET_HEALTHCARE_GDP` (unlocked in E_MANAGED_CARE)

**Required columns:** `year`, `us_pct_gdp`, `uk_pct_gdp`, `canada_pct_gdp`, `germany_pct_gdp`, `oecd_avg_pct_gdp`

### Sources:

| Source | Coverage |
|--------|----------|
| CMS National Health Expenditure Accounts (NHEA) | 1960–2022 (official US series) |
| OECD Health Statistics | 1970–2023, all OECD countries |
| World Bank — Health Expenditure % of GDP | 1995–2022 |
| Chernew & Newhouse (2011) — "Healthcare Spending Growth" | Historical pre-1960 estimates |

**Key data points:**

| Year | US % GDP | UK % GDP | Germany % GDP | OECD Avg |
|------|----------|----------|---------------|----------|
| 1929 | ~2.5% | ~1.8% | ~2.0% | ~2.0% |
| 1950 | 4.4% | 3.5% | 3.2% | ~3.5% |
| 1960 | 5.0% | 3.9% | 4.8% | 4.0% |
| 1970 | 6.9% | 4.5% | 5.9% | 5.1% |
| 1980 | 8.9% | 5.6% | 8.8% | 7.0% |
| 1990 | 12.1% | 6.0% | 8.5% | 7.7% |
| 2000 | 13.3% | 7.0% | 10.4% | 8.4% |
| 2010 | 17.4% | 9.4% | 11.6% | 9.6% |
| 2019 | 16.8% | 10.2% | 11.7% | 8.8% |
| 2021 | 18.3% | 12.0% | 12.8% | 9.6% |

**Narrative hook:** US crosses 10% of GDP in 1983 — higher than any peer. The divergence from OECD average is the most striking single data series in the entire game. Should be animated as a catalyst moment.

---

## Dataset 4 — Uninsured Rate (1940–2023)

**Used by:** `WIDGET_UNINSURED_RATE` (unlocked during AIDS crisis catalyst)

**Required columns:** `year`, `pct_uninsured_total`, `pct_uninsured_black`, `pct_uninsured_hispanic`, `pct_uninsured_white`

### Sources:

| Source | Coverage |
|--------|----------|
| Census Bureau — Current Population Survey (CPS) | 1987–2023 |
| Kaiser Family Foundation — Health Insurance Coverage | 1994–2023 |
| Gallup Health and Healthcare Survey | 2008–2023 |
| Urban Institute historical estimates | 1940–1986 |

**Key milestones:**

| Year | Uninsured % | Context |
|------|-------------|---------|
| 1940 | ~85% | Before employer insurance spreads |
| 1960 | ~25% | Post-WWII employer insurance boom |
| 1965 | ~22% | Medicare/Medicaid enacted |
| 1975 | ~14% | Post-Medicaid expansion |
| 1980 | ~14% | |
| 1990 | ~15% | Rising again post-Reagan |
| 2000 | ~16% | |
| 2010 | ~16% | Pre-ACA peak |
| 2014 | ~13% | ACA first year |
| 2016 | ~8.8% | ACA low point |
| 2019 | ~9.2% | Post-mandate repeal |
| 2022 | ~8.0% | COVID special enrollment |

---

## Dataset 5 — Physicians Per Capita (1860–2023)

**Used by:** `CHART_MED_SCHOOLS` widget (expands its meaning beyond school count)

**Required columns:** `year`, `physicians_per_100k`, `nurses_per_100k`

### Sources:

| Source | Coverage |
|--------|----------|
| AMA Physician Characteristics and Distribution | 1970–present |
| Starr, Paul — "The Social Transformation of American Medicine" (1982) | 1860–1970 historical |
| OECD Health Statistics — Physicians per 1,000 pop | 1960–2023, cross-national |

**Key story:** Physician supply per capita DECLINED after the Flexner Report (1910–1950) as planned supply restriction worked. It recovered only with the Health Professions Educational Assistance Act (1963). The US today has fewer physicians per capita than most OECD peers.

| Year | US per 100k | Germany per 100k | France per 100k |
|------|-------------|------------------|-----------------|
| 1880 | 175 | 40 | 45 |
| 1910 | 157 | 50 | 55 |
| 1930 | 125 | 65 | 70 |
| 1950 | 135 | 80 | 90 |
| 1970 | 155 | 165 | 150 |
| 1990 | 220 | 280 | 265 |
| 2010 | 245 | 370 | 320 |
| 2020 | 260 | 425 | 330 |

---

## Dataset 6 — US Birth Rate & Death Rate (1800–2023)

**Used by:** Macro metrics panel, demographic sidebar

**Required columns:** `year`, `birth_rate_per_1000`, `death_rate_per_1000`, `natural_growth_rate`

### Sources:

| Source | Coverage |
|--------|----------|
| CDC National Vital Statistics Reports | 1900–2023 |
| Census Bureau — Historical Statistics of the US | 1800–1970 |
| Our World in Data — Fertility Rate | 1800–2023 |

**Key turning points to mark in the game:**

| Year | Event | Birth Rate | Death Rate |
|------|-------|-----------|-----------|
| 1800 | Early Republic | 55 | 25 |
| 1880 | Gilded Age | 40 | 20 |
| 1920 | Post-WWI | 28 | 13 |
| 1946 | Baby Boom begins | 24 | 10 |
| 1957 | Baby Boom peak | 25.7 | 9.6 |
| 1973 | Below replacement | 14.8 | 9.3 |
| 2020 | COVID mortality spike | 11.0 | 10.3 (highest gap close since 1918) |
| 2022 | Post-COVID | 11.1 | 10.0 |

---

## Dataset 7 — Medical School Count (1860–2023)

**Used by:** `CHART_MED_SCHOOLS` / `WIDGET_MED_SCHOOLS`

Already partially populated. Needs:
- 1860–1909: School counts from Starr (1982) and Flexner original report
- 1910–1960: Carnegie/AMA annual reports (cited in historical literature)
- 1960–present: AAMC Data Book

---

## Dataset 8 — Out-of-Pocket Healthcare Costs Per Capita (1929–2023)

**Used by:** `WIDGET_COST_PER_CAPITA`

### Source: CMS National Health Expenditure Accounts — Table 1

Inflation-adjust all figures to 2022 dollars.

| Year | OOP per capita (2022$) | Context |
|------|----------------------|---------|
| 1929 | ~$200 | Mostly all costs were out-of-pocket |
| 1950 | ~$450 | |
| 1965 | ~$800 | Pre-Medicare |
| 1980 | ~$1,200 | |
| 2000 | ~$2,100 | |
| 2010 | ~$2,800 | |
| 2020 | ~$3,200 | |
| 2022 | ~$3,500 | |

---

## Dataset 9 — Projection Data (2023–2038)

**Used by:** Future-facing widgets showing where current patches lead

### Sources:
- CMS Office of the Actuary — National Health Expenditure Projections 2023–2031
- UN Population Division — US projections through 2100
- OECD Health at a Glance — projections
- Social Security Trustees Report — Medicare solvency projections

**Key projections to surface:**
- Healthcare as % GDP: projected to reach 19.7% by 2031 (CMS Actuary)
- Medicare trust fund depletion: projected 2031 (2023 Trustees Report)
- Uninsured rate if ACA subsidies expire: ~18% (CBO 2023)
- Physician shortage: projected 86,000 by 2036 (AAMC)

---

## Data Pipeline Process

### Step 1: Download raw CSVs
For each dataset, download from the primary source and save to:
```
src/data/raw/
  life_expectancy_cdc.csv
  infant_mortality_nchs.csv
  healthcare_gdp_oecd.csv
  uninsured_census.csv
  physicians_ama.csv
  vital_stats_cdc.csv
  med_schools_aamc.csv
  oop_costs_cms.csv
```

### Step 2: Clean & transform
Write a one-time Node.js/Python script at `scripts/processStats.ts` that:
- Reads each CSV
- Validates ranges and fills gaps using linear interpolation
- Outputs typed TypeScript arrays to `src/data/stats/`
- Flags data gaps as `null` with a `note` field

### Step 3: Cross-reference with game events
For each major patch applied in the game, annotate the corresponding data series with the patch ID. Example:
```typescript
{ year: 1965, us_value: 50.0, global_value: 38.0,
  patch_event: 'P_MEDICARE_MEDICAID',
  note: 'Medicare enacted — coverage expands to 19M elderly immediately' }
```
This drives the chart annotation UI (vertical dashed lines with patch labels).

### Step 4: Validate projections
For 2023–2038 data, add a visual distinction in charts (dashed line, lighter color, "Projected" label) with source attribution.

---

## Data Quality Notes

| Dataset | Known Issues | Mitigation |
|---------|-------------|------------|
| Pre-1900 life expectancy | Undercount of non-white populations | Flag as estimate; cite Haines (2000) |
| Pre-1915 infant mortality | No national vital statistics before 1915 | Use state-level data for MA/NY as proxies |
| Uninsured rate pre-1987 | No CPS data — only survey estimates | Use Urban Institute reconstructions; mark as estimated |
| OOP costs pre-1929 | No NHE accounts before 1929 | Historical estimates from Rosner (1982) |
| Projection data | High uncertainty post-2030 | Show confidence intervals; cite source prominently |

---

## Research Session Plan (for Claude WebSearch)

Run these searches in order to verify and fill gaps:

1. `"US life expectancy 1880 1890 1900" site:cdc.gov OR site:census.gov`
2. `"infant mortality United States historical" site:cdc.gov "table"`
3. `"national health expenditure 1960" site:cms.gov "percent of gdp"`
4. `"uninsured rate 1963 1964 1965 United States" historical`
5. `"Flexner report 1910 medical schools number closed"`
6. `"OECD health statistics life expectancy 2022" cross national comparison`
7. `"CBO ACA mandate repeal uninsured projections 2023"`
8. `"Medicare trust fund depletion 2031" trustees report`
9. `"physician shortage AAMC 2036 projection"`
10. `"birth rate United States 1880 census historical statistics"`

---

*This plan pairs with Plan A for data structure. The actual research and CSV processing should happen in a dedicated WebSearch + Bash session before any new era data is written to gameData.*
