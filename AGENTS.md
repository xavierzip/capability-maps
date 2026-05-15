# AGENTS.md

This file provides guidance to Codex (Codex.ai/code) when working with code in this repository.

## Repository purpose

This is a documentation-and-governance workspace, not a software project. It holds **capability maps** for different engineering functions (each under `maps/<framework>/`) and the **reusable workflow mechanisms** that govern them (under `workflows/`). The first and currently active map is the SRE Capability Catalog (`maps/sre/`); the first workflow is RFC-style governance (`workflows/rfc-governance/`). The structure is designed to host additional maps (e.g., `maps/security/`, `maps/data-eng/`) as they are created.

There are no build systems, test suites, or CI pipelines. The only runnable code is the deck-generator scripts under each map's or workflow's `decks/source/`.

## Generating decks

Deck source files are standalone Node.js scripts using `pptxgenjs`. To regenerate a deck, run the script from its own directory:

```bash
cd maps/sre/v1.4/decks/source
npm install pptxgenjs   # first time only
node catalog-overview.js

cd workflows/rfc-governance/decks/source
node adoption-rollout.js
```

Each script writes a `.pptx` file alongside the source. The matching `.pdf` is a manual export — re-export from PowerPoint/Keynote after regenerating.

## Key files

| File | Role |
|---|---|
| `maps/sre/v1.4/complete-map.md` | **Authoritative reference** — every domain, capability, applicability, and criticality for v1.4 |
| `workflows/rfc-governance/templates/RFC-TEMPLATE.md` | Starting point for every new RFC |
| `workflows/rfc-governance/adoption-guide.md` | Full RFC handbook; sections 7–9 contain three worked example RFCs |
| `maps/sre/v1.4/rfcs/` | Where new RFCs are placed |
| `maps/sre/v1.4/planning/decisions-forward-plan.md` | Settled decisions + 12-month roadmap |

## Terminology

- **Domain** — top-level grouping (e.g., `reg`, `obs`, `inc`).
- **Capability** — the rated unit (v1.4 renamed from "capacity"). Do **not** use "capacity" for rated units.
- **Skill** — a discrete sub-item with prerequisites; rolls up into a capability's L1–L4 ladder.
- **Workspace** — a per-platform rating context: Container / Traffic / Network / Storage / Shared-SRE.
- **Exception:** the `cap.*` domain ("Capacity & Resource Management") keeps "Capacity" in its names because it refers to operational resource headroom (CPU/memory), not the framework's rated unit.

## SRE Catalog structure (`maps/sre/v1.4/`)

Five tiers inside the SRE map, always preserved in this order:

1. **Foundations / substrates** — `reg`, `plt`, `prv`, `kb`
2. **Telemetry** — `obs`, `mon`, `cap`
3. **Operational workflow** — `chg`, `inc`, `sec`
4. **Reliability engineering** — `rel`, `biz`, `aio`
5. **Special modes** — `tm`, `evt`

`kb` (Knowledge & Documentation) is a domain within the SRE map, not a repo-level concept. Each capability row in `maps/sre/v1.4/complete-map.md` carries: ID, name, purpose, status, applicability (`all` / `selected` / `org-only` / `opt`), and criticality (`P0` / `P1` / `P2`).

## How to propose a catalog change (RFC)

1. Copy `workflows/rfc-governance/templates/RFC-TEMPLATE.md` into `maps/sre/v1.4/rfcs/`.
2. Name it `RFC-YYYY-NNN-short-title.md` (NNN is the next available zero-padded counter for the year).
3. Fill all required sections: Problem, Proposal, Alternatives considered, Migration impact.
4. Tag named Approvers and Notified stakeholders in the header.
5. SLA: 5 business days for first reviewer pass, 10 for full sign-off.

RFC scope (catalog-side only): new/removed/renamed domains, capabilities, skills; L-level gate changes; decay-window changes; schema changes. Workspace-side rating decisions, evidence collection, and typo fixes in approved RFCs do **not** need RFCs.

## Visual style (decks)

All deck source files share the **Ocean Blueprint** palette — deep navy (`0F1E3D`) as dominant, teal (`2E7B8C`) as accent, amber (`E89B3C`) as highlight. Fonts: Georgia (headings), Calibri (body), Courier New (monospace). Maintain this palette for any new or modified deck scripts.

## Localization (ZH and future locales)

Translations live in a `zh/` subfolder inside each translatable unit, mirroring only the files that warrant translation. Governance artifacts (`rfcs/`, `planning/`, `reviews/`) are EN-only and are not replicated.

```
maps/sre/v1.4/
  complete-map.md          ← EN (authoritative)
  zh/
    complete-map.md        ← ZH translation

workflows/rfc-governance/
  adoption-guide.md        ← EN (authoritative)
  zh/
    adoption-guide.md      ← ZH translation
  templates/
    RFC-TEMPLATE.md        ← EN
    zh/
      RFC-TEMPLATE.md      ← ZH (so authors can draft RFCs in either language)
```

**EN is always the authoritative source of truth.** Any substantive change goes into the EN file first (and through an RFC if required), then is reflected in the ZH file. If EN and ZH conflict, EN wins.

To add a new locale, create a `<locale>/` subfolder following the same pattern.

## File naming conventions

- Markdown: `kebab-case.md`
- RFC IDs: `RFC-YYYY-NNN-short-title.md`
- Decks: `kebab-case.pptx` / `.pdf`, source in `decks/source/kebab-case.js`
- New top-level folders must include a `README.md`

## Imported Claude Cowork project instructions

This project is the canonical workspace for capability maps and the workflow
mechanisms that govern them.

Structure:
- maps/<framework>/<version>/ — capability maps (canonical: maps/sre/v1.4/)
- workflows/<id>/ — reusable workflow mechanisms (canonical: workflows/rfc-governance/)
- READMEs at each level explain scope and navigation.

Terminology:
- "Domain" — top-level grouping
- "Capability" — the rated unit (renamed from "capacity" in v1.4; do NOT
  use "capacity" for rated units)
- "Skill" — discrete capability with prerequisites, rolls up to a capability
- "Workspace" — per-platform rating context (Container / Traffic / Network /
  Storage / Shared-SRE)
- Note: cap.* domain ("Capacity & Resource Management") retains "capacity"
  because that refers to operational resource (CPU / memory / headroom),
  not the framework rated unit.

When working on this project:
- Treat maps/sre/v1.4/complete-map.md as the authoritative reference for
  the SRE Capability Catalog.
- Catalog-side changes go through RFCs. Use workflows/rfc-governance/
  templates/RFC-TEMPLATE.md and place new RFCs in maps/sre/v1.4/rfcs/.
- For visual consistency, decks use the Ocean Blueprint palette (deep
  navy + teal + amber) defined in the deck source .js files.
- Always preserve the tier structure: Foundations → Telemetry →
  Operational → Reliability → Special.

Conventions:
- File naming: kebab-case markdown (e.g., complete-map.md), pptx and pdf
  for decks, .js for deck source.
- RFC IDs follow RFC-YYYY-NNN-short-title.md.
- Add a README.md whenever you create a new top-level folder.
