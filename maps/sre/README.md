# SRE Capability Catalog

The capability map for the Cloud Infrastructure SRE function — what the team must be able to do, organized in tiers and rated per-platform-workspace with evidence.

## Versions

| Version | Status | Folder |
|---|---|---|
| v1.0 | Confirmed (2026-04-23) | (not yet imported here) |
| v1.2 | Confirmed (2026-05-06) | (not yet imported here) |
| v1.3 | Confirmed (2026-05-14) | (uploaded — see `v1.4/reviews/critical-review-of-v1.3.md` for analysis) |
| **v1.4** | **In design (12-month roadmap)** | [v1.4/](v1.4/) |

## Conventions

- "Domain" — top-level grouping of related capabilities.
- "Capability" — the rated unit. (v1.4 rename from "capacity" — kept distinct from operational `cap.*` capacity, which is CPU / memory / headroom.)
- "Skill" — discrete capability with prerequisites; rolls up into a capability's L1–L4 ladder.
- "Workspace" — a per-platform rating context (Container / Traffic / Network / Storage / Shared-SRE).

## How to navigate v1.4

Start with [`v1.4/complete-map.md`](v1.4/complete-map.md). That document is the canonical reference and lists every domain, capability, applicability default, and criticality default.

For context on *why* v1.4 looks the way it does, read in order:
1. [`v1.4/reviews/critical-review-of-v1.3.md`](v1.4/reviews/critical-review-of-v1.3.md) — what was wrong with v1.3.
2. [`v1.4/planning/open-questions.md`](v1.4/planning/open-questions.md) — the 22 questions that scoped v1.4.
3. [`v1.4/planning/decisions-forward-plan.md`](v1.4/planning/decisions-forward-plan.md) — the answers + 12-month phasing.
4. [`v1.4/complete-map.md`](v1.4/complete-map.md) — the resulting map.
