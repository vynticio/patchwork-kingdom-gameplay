# Data sourcing: three independent sources, tiered A–D

The point of requiring three sources is trust. A player is asked to reason about *structure* from
these lines, so the lines must be defensible. One citation can be cherry-picked or wrong; three
*independent* series that tell the same story can't easily all be wrong in the same direction.
"Relayable from three sources" means: the same series can be reconstructed, within tolerance, from
any one of the three — they corroborate each other.

## What counts as three *independent* sources

Independent = different data-producing organisations or methodologies, not three URLs from one body.

- ✅ CDC/NCHS vital statistics **+** Our World in Data (compiles independent estimates) **+** a
  peer-reviewed reconstruction (e.g. Human Mortality Database).
- ✅ US Census CPS ASEC **+** KFF analysis of NHIS **+** CBO historical tables.
- ❌ Three different pages on cdc.gov. That's one source.
- ❌ A think-tank blog citing OWID, plus OWID, plus a news article citing OWID. That's one source
  laundered three ways — trace each back and dedupe.

When two of your candidates ultimately draw from the *same upstream dataset*, they collapse into
one. Trace provenance before counting.

## Reconciliation (the "relayable" test)

Line the three series up year-by-year for a few overlapping years. They will rarely be identical;
they should be *close* and move together.

- If they agree within a small band → author the value as the best/primary estimate and note the
  spread only if it's material.
- If one diverges sharply → figure out why (different definition? different population? different
  base year?). Either reconcile the definitions or drop the outlier and find another source. Do
  **not** average incompatible definitions into a meaningless middle number.
- Record which source you took each stretch of the curve from if you had to splice (common for
  long runs: pre-1900 from a historical reconstruction, modern from a statistical agency). The
  existing charts do exactly this — see `CHART_LIFE_EXP` in `src/data/eras/e_gilded.ts`.

## The credibility tier rubric

Assign each source one tier. Tiers describe the *source's* authority for *this* series, not the
topic in general. The A–D letter is **authoring-internal** — it lives in the data (`tier: 'A'`) but
the player never sees the letter; the info popup renders its *meaning* ("Official source",
"Established compiler", …). Pick the letter honestly; the UI translates it.

| Tier | Meaning | Typical examples |
|------|---------|------------------|
| **A** | Primary official statistics — the body that *produces* the measurement. | CDC/NCHS, US Census Bureau, BLS, CMS, CBO, WHO, OECD official series |
| **B** | Established secondary compiler or peer-reviewed reconstruction with transparent method. | Our World in Data, Human Mortality Database, KFF analyses, NBER working papers, academic monographs |
| **C** | Reputable estimate with a defensible method but more assumptions / narrower review. | Think-tank reports (Commonwealth Fund, Urban Institute), industry actuarial series, single peer-reviewed paper with limited replication |
| **D** | Weak: single-outlet, undocumented method, or clearly derivative. Use only to *illustrate*, never as the load-bearing source. | News-outlet charts, advocacy-group figures, undated web tables |

Rules of thumb:

- Aim for **at least one Tier A or B** as the load-bearing source. Three Tier-C/D sources is not a
  trustworthy trio, even if there are three of them.
- Prefer diversity of tier over three of the same — an A + B + C trio triangulates better than
  three B's, because it spans official measurement, independent compilation, and a third method.
- Tier D should be rare. If a series can only be supported by Tier-D sources, flag it to the user;
  it may not belong in the game.

## What to record per source

For each of the three, capture (you'll place these in the chart's `data_sources` array — see
`references/authoring.md`):

- **citation** — bilingual `LS`. Name the producing org and the specific series/report, not just a
  domain. Good: *"US Census Bureau, CPS ASEC health-insurance coverage tables"*. Bad: *"census.gov"*.
- **url** — a stable link to the series or report (optional but strongly preferred).
- **tier** — `'A' | 'B' | 'C' | 'D'`.

## Honesty gate

If, after genuine searching, you can only stand behind two sources, **do not fabricate a third**.
Report the two you have, their tiers, and what you couldn't corroborate, and let the user decide
whether to ship with two, keep looking, or drop the chart. A padded citation quietly poisons the
one thing the three-source rule exists to protect.
