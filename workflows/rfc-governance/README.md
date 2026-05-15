# RFC-Style Governance

A workflow mechanism for changing capability maps (and other shared artifacts) via written proposals reviewed by named approvers.

## When to use

Any catalog-side change that should outlive a Slack thread:

- New / removed / renamed domains, capabilities, or skills
- L-level gate threshold changes
- Decay-window changes
- Schema changes (denominator metadata, ownership fields, applicability)
- Migration semantics

## When NOT to use

- Workspace-side rating decisions
- Evidence collection / re-evidence runs
- Day-to-day execution
- Typo fixes in already-approved RFCs
- Translations of approved RFCs

## Where to start

1. Read [`adoption-guide.md`](adoption-guide.md) — the handbook. Sections 7, 8, 9 contain three fully worked example RFCs.
2. Use [`templates/RFC-TEMPLATE.md`](templates/RFC-TEMPLATE.md) as the starting point for any new RFC.
3. For onboarding the working group, run the [`decks/adoption-rollout.pptx`](decks/adoption-rollout.pptx) presentation (16 slides, ~30 minutes).

## Applicability across maps

This workflow is map-agnostic. The same RFC mechanism applies to:

- `maps/sre/` — SRE Capability Catalog (active)
- any future capability map under `maps/`

Each map keeps its own `rfcs/` folder. The mechanism (template, approver pool, SLA, lifecycle) is shared from here.

## Decks

| File | Audience | Length |
|---|---|---|
| [`decks/adoption-rollout.pptx`](decks/adoption-rollout.pptx) | Working group adopting RFCs | 16 slides |

Source generator: [`decks/source/adoption-rollout.js`](decks/source/adoption-rollout.js). Run with `node adoption-rollout.js` (requires `pptxgenjs`).
