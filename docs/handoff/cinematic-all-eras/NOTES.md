# Cinematic (All Eras) Handoff — Decoded Reference

`source.decoded.html` is a decoded, readable rendering of the design handoff bundle. The
original file embeds its actual markup as a JSON-quoted string inside a
`<script type="__bundler/template">` tag (with `<` etc. escaped), plus a bundler-runtime
`<script src="...">` reference that has no relevance to implementation. `scripts/decode-handoff.mjs`
extracts and unescapes the template string and drops the bundler runtime tag, so the file below
can be read and line-referenced directly.

## Badge-id → line-number map

Verified against this decode run (`bun scripts/decode-handoff.mjs`, 2026-07-08):

| Era | dash | party | dil | rec | ver |
|---|---|---|---|---|---|
| e0 Gilded | 744 | 850 | 874 | 910 | 946 |
| e1 Progressive | 997 | 1096 | 1112 | 1141 | 1175 |
| e2 New Deal | 1224 | 1325 | 1341 | 1367 | 1399 |
| e3 Great Society | 1449 | 1543 | 1565 | 1594 | 1632 |
| e4 Managed Care | 1687 | 1781 | 1803 | 1830 | 1871 |
| e5 ACA | 1922 | 2003 | 2022 | 2042 | 2072 |

All 30 badge ids (`e{0-5}-{dash,party,dil,rec,ver}`) plus the two section anchors below were
re-grepped directly against `source.decoded.html` and match this table exactly.

Also note `#start` = line 536, `#board` = line 607.

## Provenance

Ground truth = `~/Downloads/Patchwork Kingdom - Cinematic Screens (All Eras).html`; this file is its decoded template, docs-only, regenerate with `bun scripts/decode-handoff.mjs`.

1200px canvas is a REFERENCE width — all implementation must be responsive (see the plan at docs/plans/2026-07-07-cinematic-all-eras-full-fidelity.md).

This decoded file supersedes an older `design_handoff_cinematic_screens_v2/*.dc.html` reference if one is ever found elsewhere in the repo — this file wins.

## Preview reskin helper

Paste `preview-apply.js` into the Preview console, then call `__pkApply('desktop')` etc. to preview any medium's chrome without playing through. Re-run at each `preview_resize` breakpoint.
