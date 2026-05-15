# Open Questions Before Kicking Off v1.4

The review catalogued ~38 recommended changes. This document distills the **decisions that must be made before v1.4 work begins** — questions where multiple recommendations branch on the same upstream choice, and where starting in the wrong direction wastes effort.

Each question is marked **BLOCKING** (must be answered before v1.4 scope is set) or **IMPORTANT** (must be answered during v1.4, not before kick-off). For each: the question, why it matters, the live options, who decides, and the decision deadline.

---

## A. Scope & commitment

### A1. Will the author publicly commit to a 12-month major-version freeze? [BLOCKING]

Strategic problem #1 in the review. The freeze is the foundation under most other recommendations — there's no point standardizing severity taxonomy if v1.5 reshuffles three weeks later.

**Options:**
- (a) Public 12-month freeze starting on v1.4 ship. v1.4.x additive-only, non-breaking.
- (b) 6-month freeze (lets you re-cut at year-end; weaker signal).
- (c) No formal freeze; soft commitment to slow down.

**Who decides:** Catalog owner + their sign-off authority.

**If A1 is (c), most of the rest of this checklist is moot.** Have a different conversation first.

### A2. What's the v1.4 scope? [BLOCKING]

The punch list has 38 items across 3 tiers (Ship before v1.4 / Address before v1.4 / Long-term). Likely too many for one release.

**Options:**
- (a) Tier 1 only — items 1–8, all mechanical. Smallest, safest release.
- (b) Tiers 1 + 2 — items 1–27. The "real" v1.4. ~15–20 weeks of work.
- (c) Tiers 1 + 2 + selected long-term items.

**Who decides:** Catalog owner + Hexagon engineering capacity owner.

### A3. What's the v1.4 ship-date target? [BLOCKING]

Drives A2 and D2.

---

## B. Pre-import bugs (mechanical fixes, low judgment)

### B1. Severity taxonomy resolution. [BLOCKING]

`inc.lifecycle` L1 says P0–P3; `inc.lifecycle.01` says P1–P4; `reg.event-tax.01` says P1–P4; `reg.svc-tier` uses P0–P3 *for services*. Every "P0/P1 incidents" denominator is currently undefined.

**Options:**
- (a) Distinct vocabularies: `service_tier = T0/T1/T2/T3`, `incident_severity = SEV0/SEV1/SEV2/SEV3`. Cleanest separation; biggest migration cost.
- (b) Unified P1–P4 everywhere.
- (c) P0–P3 for services, P1–P4 for incidents, accept the "P0/P1 services + P1/P2 incidents" mismatch as intentional.

**Side effects:** (a) and (b) are breaking changes for existing ratings/strings referencing severity. (c) requires explicit documentation of the asymmetry to prevent future re-introduction of the bug.

**Who decides:** SRE Lead + IM process owner.

### B2. Migration count baseline reconciliation. [BLOCKING]

Appendix B says v1.0 = 305 skills / 9 domains / 43 capacities; Changelog says 321 / 10 / 49. Pick one canonical and audit the v1.0 → v1.2 → v1.3 arithmetic.

**Who decides:** Catalog historian (whoever shipped v1.0).

### B3. `svc.bootstrap.04` TBD migration. [BLOCKING]

The v1.2 → v1.3 migration table leaves this one as "(TBD)."

**Options:**
- (a) Re-home into `cap.inspect.*` (resource-waste detection as continuous capacity health).
- (b) Define a concrete new `prv.lifecycle.*` skill.

**Who decides:** SRE Lead + `cap` capacity owner + `prv` capacity owner.

### B4. Coverage=1.0 rule violations. [BLOCKING]

`rel.chaos` and `reg.event-tax` violate the line-31 exception policy.

**Options:**
- (a) Add both to the exception list with documented justification.
- (b) Relax both to ≥ 0.99 with documented exclusions.
- (c) Mixed — extend exception for `reg.event-tax` (taxonomies are small and enumerable); relax `rel.chaos` to 0.99.

**Who decides:** SRE Lead.

---

## C. Strategic & architectural choices

### C1. Catalog naming. [BLOCKING]

Drives every downstream rename and the foreword.

**Options:**
- (a) Rename to `SRE Capability & Evidence Catalog`. Breaking change for any tooling referencing the catalog by name.
- (b) Keep "Skill Catalog"; add a foreword clarifying capability-vs-skill semantics.
- (c) Split into two artifacts: capability catalog (this doc, renamed) + a separate skill/persona map.

**Who decides:** Catalog owner + Hexagon engineering.

### C2. AI-L4 decoupling approach. [BLOCKING]

How we fix strategic problem #2 (L4 fused with "AI-enabled") and the acceptance-vs-accuracy gap.

**Options:**
- (a) Add an `automation_level` axis (manual / scripted / automated / ML-augmented). L4 measures outcome; automation_level captures how. Existing AI-gated L4 ratings get annotated, not downgraded.
- (b) Pair every AI-acceptance metric with an AI-quality metric (reviewer agreement / retroactive error rate / outcome correlation). Existing L4 ratings carry forward; quality gate evaluated next cycle.
- (c) Both (a) and (b).

**Who decides:** Catalog owner + measurement-standards group.

### C3. Are `kb` and `biz` in v1.4 scope? [BLOCKING]

Both are full new domains. Significant work; significant value.

**Options:**
- (a) Both in v1.4. Aggressive; high payoff but expands surface area inside the freeze.
- (b) `kb` in v1.4, `biz` deferred to v1.5+.
- (c) Both deferred. v1.4 is normalization-only.

**Tension with A1 (freeze):** Whatever's not in v1.4 sits on top of v1.x as known gaps for 12 months. If neither `kb` nor `biz` is in v1.4, the AI-acceptance gates and business-outcome mapping critiques remain unaddressed for a year.

**Who decides:** Catalog owner + Engineering PM.

### C4. Presentation re-order (architectural tiers). [IMPORTANT]

Cheap to do alongside other v1.4 work; pairs naturally with the freeze.

**Options:**
- (a) Yes — tier-based resequence in v1.4 ship.
- (b) Defer to v1.4.1 (additive, non-breaking).
- (c) No.

**Who decides:** Catalog owner.

### C5. Authority matrix sign-off (`reg` vs `plt.cmdb` vs `reg.asset-relations`). [BLOCKING for capacity-boundary work]

Needs agreement from the teams who own each side.

**Who decides:** Joint sign-off — `reg` owner + `plt.cmdb` owner.

### C6. Per-capacity ownership model adoption. [IMPORTANT]

Five fields (Capability owner / Platform owner / Evidence owner / Implementation track / Rating authority). Adding the schema is mechanical; populating it isn't.

**Decision:** Ship the schema in v1.4 (additive) and populate over the freeze window, or block v1.4 on full population?

**Who decides:** Catalog owner.

---

## D. Evidence regime & measurement

### D1. Who builds and owns `evidence_predicates.yaml`? [BLOCKING]

The catalog references it; it doesn't exist. Without it, every gate is attestation in disguise.

**Options:**
- (a) Catalog owner + a dedicated Ops Excellence engineer (centralized).
- (b) Distributed — capacity owners write their own predicates.
- (c) Hybrid — catalog owner writes schema; capacity owners contribute predicates against it.

**Who decides:** Catalog owner + Hexagon engineering.

### D2. Pilot workspace selection. [BLOCKING for the evidence-cost validation]

The "is the evidence regime affordable" question can only be answered empirically.

**Sub-questions:**
- Which platform/workspace? (Container / Traffic / Network / Storage / Shared-SRE)
- Time-box? (One quarter is the review's recommendation.)
- SRE-hour budget? (What's the "too expensive" threshold — 5% of team capacity? 10%?)
- Does the pilot run *before* v1.4 ship (delays v1.4) or *after* (no signal at ship time)?

**Who decides:** SRE Engineering Lead.

### D3. Decay window re-tuning. [IMPORTANT]

Three specific revisions proposed in the review: `sec.compliance` 365 → ~90 (match drift cadence), `obs.log-mgmt` 180 → 90, `reg.svc-tier` 180 ↔ 365 (resolve decay-vs-review-cadence inversion).

**Who decides:** Each capacity owner + measurement-standards group.

### D4. Denominator confidence states adoption. [IMPORTANT]

Provisional / Verified / Certified. Who attests Verified vs Certified? What's the audit cadence?

**Who decides:** `reg.*` owners + measurement-standards group.

---

## E. Stakeholder dependencies

### E1. Platform-team commitments for PM-Track items. [BLOCKING for PM-Track promises]

Many recommendations require platform work that SRE can't ship alone: status page for `inc.comms`, runtime EBP for `rel.slo`, secrets management integration for `chg.config`, KB platform for `kb`, business-metric ingestion for `biz`, visual orchestration for `prv.portal`, HR-system sync for `reg.svc-owner`.

**Question:** Who's signed up for what, by when?

Without explicit platform-team commitments, PM-Track items become orphan promises — the framework rates "needs platform work" forever.

**Who decides:** Engineering PM + capacity owners.

### E2. Business stakeholder buy-in for `biz` domain. [BLOCKING if `biz` is in scope]

Mapping technical SLOs to business metrics requires Finance/Product/CFO alignment on which business metrics matter and how they're measured.

**Who decides:** Catalog owner + business stakeholder.

### E3. Security team alignment. [IMPORTANT]

Cross-cutting items: shift-left policy-as-code (developer-local), secrets management integration in `chg.config`, `sec` placement as Foundation tier, `prv.permissions` enforcement extensions beyond the portal.

**Who decides:** Catalog owner + Security Lead.

### E4. Compliance team alignment. [IMPORTANT]

The `sec.compliance` decay-vs-audit-cadence reconciliation needs compliance team input.

**Who decides:** Compliance Lead + `sec.compliance` capacity owner.

---

## F. Governance

### F1. v1.4 governance model. [BLOCKING]

The catalog mentions `SRE_Capability_View_Standard.md` for governance but doesn't describe the process. v1.4 is the moment to formalize.

**Options:**
- (a) RFC-style: proposed changes go through written review with named approvers.
- (b) Committee-style: standing review group meets on cadence.
- (c) Author-driven: single owner + advisors.

**Who decides:** Catalog owner + management.

### F2. What triggers v2.0 (major version, breaking changes allowed)? [IMPORTANT]

The freeze applies to v1.x. v2.0 will eventually be needed.

**Options:**
- (a) Time-based — 12 months after v1.4.
- (b) Accumulated-pressure — when N breaking-change requests accumulate.
- (c) Externally driven — Hexagon major version bump, regulatory change, etc.

**Who decides:** Catalog owner.

---

## G. Conscious deferrals (record explicitly)

Things to deliberately mark "not in v1.4" so they don't show up as bugs in v1.5 retrospectives:

- **Industry alignment statement** (DORA / Google SRE / WAF / ITIL / Aone-Blueking) — publish in catalog body or as an addendum?
- **Worked example** (end-to-end fictional service onboarded → rated → decayed → re-evidenced) — author or commission?
- **Translation bundle update** (zh-CN) — in v1.4 or deferred?
- **AIOps cross-cutting domain** — post-`kb.rag` only.
- **Remaining capacity gaps** — telemetry pipeline reliability, vendor risk, team capability, mesh observability, customer commitments, on-call equity, knowledge management of ADRs specifically.

---

## Suggested v1.4 kick-off agenda

For a ~90-minute kick-off meeting:

1. **(15 min) A1 + A2 + A3.** Without freeze and scope, nothing else lands.
2. **(20 min) B1–B4.** Pre-import bug decisions. Quick if the right people are in the room.
3. **(20 min) C1, C2, C3.** Catalog name, AI-L4 decoupling, `kb`/`biz` in scope.
4. **(15 min) D1, D2, E1.** Evidence-predicate ownership, pilot workspace, platform-team commitments.
5. **(15 min) F1 and G.** Governance model and conscious deferrals.
6. **(5 min) Calendar.** Schedule follow-ups for IMPORTANT-but-not-blocking items (C4, C6, D3, D4, E2, E3, E4, F2).

If A1 lands at "no freeze," stop the agenda; the v1.4 effort needs to be re-scoped before any of the other decisions are useful.

---

## Decision matrix at a glance

| ID | Question | Type | Decision deadline |
|---|---|---|---|
| A1 | 12-month freeze commitment | BLOCKING | Before kick-off |
| A2 | v1.4 scope (tier 1 / 1+2 / 1+2+select 3) | BLOCKING | Kick-off |
| A3 | v1.4 ship date | BLOCKING | Kick-off |
| B1 | Severity taxonomy | BLOCKING | Kick-off |
| B2 | Migration count baseline | BLOCKING | Kick-off |
| B3 | `svc.bootstrap.04` TBD | BLOCKING | Kick-off |
| B4 | Coverage=1.0 rule | BLOCKING | Kick-off |
| C1 | Catalog name | BLOCKING | Kick-off |
| C2 | AI-L4 decoupling | BLOCKING | Kick-off |
| C3 | `kb` / `biz` in scope | BLOCKING | Kick-off |
| C4 | Presentation re-order | IMPORTANT | Mid-v1.4 |
| C5 | Authority matrix sign-off | BLOCKING for boundary work | Kick-off |
| C6 | Ownership model adoption | IMPORTANT | Mid-v1.4 |
| D1 | `evidence_predicates.yaml` owner | BLOCKING | Kick-off |
| D2 | Pilot workspace | BLOCKING for cost validation | Kick-off |
| D3 | Decay window re-tuning | IMPORTANT | Mid-v1.4 |
| D4 | Denominator confidence adoption | IMPORTANT | Mid-v1.4 |
| E1 | Platform-team PM-Track commitments | BLOCKING for PM-Track | Before kick-off |
| E2 | Business stakeholder buy-in (`biz`) | BLOCKING if `biz` in scope | Before kick-off |
| E3 | Security team alignment | IMPORTANT | Early v1.4 |
| E4 | Compliance team alignment | IMPORTANT | Early v1.4 |
| F1 | v1.4 governance model | BLOCKING | Kick-off |
| F2 | v2.0 trigger | IMPORTANT | During v1.4 |

13 blocking / 8 important / 1 conditional. The author can ship a stronger v1.4 by walking this list before scoping than by working any single recommendation in isolation.
