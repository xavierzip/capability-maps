# SRE Capability Catalog — v1.4 (in design)

Status: **active design phase, 12-month roadmap.** Freeze begins when v1.4 ships.

## Quick links

- **The map itself:** [`complete-map.md`](complete-map.md)
- **The handbook for changing it:** [`../../../workflows/rfc-governance/adoption-guide.md`](../../../workflows/rfc-governance/adoption-guide.md)
- **Marketing & how-to deck:** [`decks/catalog-overview.pptx`](decks/catalog-overview.pptx) ([PDF](decks/catalog-overview.pdf))

## Folders

| Folder | Contents |
|---|---|
| [`reviews/`](reviews/) | Critical review of v1.3 — the input that shaped v1.4 design |
| [`planning/`](planning/) | Open questions, decisions, 12-month forward plan |
| [`rfcs/`](rfcs/) | RFC documents that propose / record changes to the map |
| [`decks/`](decks/) | Presentations — `source/` holds the generator scripts |

## Headline shape

- **14 domains** across 5 tiers (Foundations → Telemetry → Operational → Reliability → Special)
- **~87 capabilities** (60 carried from v1.3 + 27 new)
- **~540 skills** (392 carried + ~148 new)
- 4 new domains: `kb` (Knowledge), `biz` (Business Health), `aio` (AIOps), `tm` (Team Capability & Operating Model)

## How to use the map

1. **Validate** — read [`complete-map.md`](complete-map.md), flag wrong placements or missing capabilities.
2. **Stratify per workspace** — mark applicability for your platform (Container / Traffic / Network / Storage / Shared-SRE).
3. **Rate current** — with evidence, no attestation.
4. **Set targets** — `target_level` + `target_date` per capability.
5. **Plan & prioritize** — gap analysis weighted by criticality and dependencies.
6. **Review quarterly** — re-evidence Decaying ratings, close gaps, set next targets.

## How to change the map

All catalog-side changes go through RFCs. See the [adoption guide](../../../workflows/rfc-governance/adoption-guide.md) and put new RFCs in [`rfcs/`](rfcs/) using the [template](../../../workflows/rfc-governance/templates/RFC-TEMPLATE.md).

The first 8 RFCs in the queue are listed at the end of the adoption guide.

## Decks

| File | Audience | Length |
|---|---|---|
| [`decks/catalog-overview.pptx`](decks/catalog-overview.pptx) | Mixed (leadership + practitioners) | 32 slides |

Source generator: [`decks/source/catalog-overview.js`](decks/source/catalog-overview.js). Run with `node catalog-overview.js` (requires `pptxgenjs`).
