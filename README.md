# Capability Maps Workspace

Home for capability frameworks and the workflow mechanisms that govern them.

## Structure

```
capability-maps/
├── maps/              # Capability maps (one folder per framework)
│   └── sre/           # SRE Capability Catalog (the first map)
│       └── v1.4/      # Current version (in design)
└── workflows/         # Reusable workflow mechanisms shared across maps
    └── rfc-governance/   # RFC-style change process (the first workflow)
```

### `maps/<framework-id>/`

One folder per capability map. Each map has versioned sub-folders.

Each version (e.g. `v1.4/`) typically contains:

- `complete-map.md` — the canonical capability map for that version
- `reviews/` — critical reviews of prior versions, peer reviews
- `planning/` — open questions, decisions, forward plans
- `rfcs/` — RFCs (Requests for Comments) that change the map
- `decks/` — presentations introducing the map, with `source/` for the generator scripts

### `workflows/<workflow-id>/`

Workflow mechanisms that aren't owned by any single map — they're shared infrastructure across maps. RFC-style governance is the first one.

Each workflow typically contains:

- `README.md` — purpose and scope
- `adoption-guide.md` — the handbook
- `templates/` — fillable templates (e.g., the RFC template)
- `decks/` — rollout / onboarding presentations

## How to add a new capability map

1. Create `maps/<new-framework-id>/` (e.g. `maps/security/`, `maps/data-eng/`).
2. Inside, start the first version folder (e.g., `v0.1/`) with at minimum `complete-map.md`.
3. As the map matures, add `reviews/`, `planning/`, `rfcs/`, `decks/`.
4. Add a `README.md` at the map root explaining what it covers.

## How to add a new workflow mechanism

1. Create `workflows/<workflow-id>/` (e.g. `workflows/adr-process/`, `workflows/postmortem-process/`).
2. Add a `README.md` describing scope and applicability.
3. Add `adoption-guide.md`, `templates/`, `decks/` as the workflow matures.

## Current contents

| Path | What it is |
|---|---|
| `maps/sre/v1.4/complete-map.md` | The SRE Capability Catalog v1.4 — complete tier-organized map (14 domains, ~87 capabilities, ~540 skills) |
| `maps/sre/v1.4/reviews/critical-review-of-v1.3.md` | Multi-pass critical review of v1.3 (input to v1.4 design) |
| `maps/sre/v1.4/planning/open-questions.md` | 22 questions to settle before kick-off |
| `maps/sre/v1.4/planning/decisions-forward-plan.md` | Decisions captured + 12-month forward plan |
| `maps/sre/v1.4/decks/catalog-overview.pptx` | 32-slide marketing + how-to deck |
| `workflows/rfc-governance/adoption-guide.md` | RFC-style governance handbook (incl. 3 worked example RFCs) |
| `workflows/rfc-governance/templates/RFC-TEMPLATE.md` | Fillable RFC template |
| `workflows/rfc-governance/decks/adoption-rollout.pptx` | 16-slide working-group rollout deck |
