# v1.4 Decisions Captured & Forward Plan

This document captures the decisions made on the 22 open questions and analyzes the combination's implications, hidden dependencies, and the follow-on questions those decisions trigger.

---

## Section 1 — Decisions captured

| ID | Decision | Notes |
|---|---|---|
| A1 | Freeze deferred until v1.4 finalization; commit then | Active planning phase explains current churn |
| A2 | Tier 1 + Tier 2 in scope (items 1–27) | "Real v1.4" |
| A3 | 12+ month timeline | v1.4 is a long-term program, not a release |
| B1 | `service_tier = T*`, `incident_severity = SEV*` | Distinct vocabularies |
| B2 | Migration counts not material at this phase | Deferred — see follow-on Q below |
| B3 | New `prv.lifecycle.*` skill | Re-home rejected |
| B4 | Mixed — extend exception for `reg.event-tax`; relax `rel.chaos` to ≥ 0.99 | Per review recommendation |
| C1 | Keep "Skill Catalog" name; add foreword | Conservative; no rename breaking-change |
| C2 | Both `automation_level` axis *and* AI-acceptance ↔ AI-quality pairing | Maximalist |
| C3 | Both `kb` and `biz` in v1.4 | New domains in scope |
| C4 | Tier-based presentation re-order in v1.4 | Foundations → Telemetry → Operational → Reliability → Special |
| C5 | Authority matrix signed off | `reg` (declared) / `plt.cmdb` (observed) / `reg.asset-relations` (derived) |
| C6 | Per-capacity ownership model ships with v1.4 | Schema + population |
| D1 | Hybrid — catalog owner writes schema, capacity owners contribute predicates | Distributed model with central schema |
| D2 | Traffic platform = pilot workspace | |
| D3 | `sec.compliance` decay stays at 365 days; other re-tunes accepted | Anchored to annual audit cycle |
| D4 | Platform owner attests denominator confidence states | Provisional / Verified / Certified |
| E1 | SRE Lead coordinates platform commitments | Centralized coordination |
| E2 | Org-level NOC aligns technical SLO ↔ business SLO | Existing entity — significant for `biz` viability |
| E3 | Security team aligned | |
| E4 | Compliance team aligned | |
| F1 | RFC-style governance | Written proposals, named approvers |
| F2 | v2.0 trigger = accumulated-pressure (N breaking-change requests) | Pragmatic |
| G | All conscious deferrals are in v1.4 scope | Maximalist — see implications below |

---

## Section 2 — What this combination implies

### 2.1 Scope is materially larger than "Tier 2"

A2 = Tier 1 + 2 (items 1–27) seemed like the bounded answer. G = "all of them in v1.4" promotes every previously-deferred item into scope. The combined scope is closer to *Tier 1 + 2 + 3*:

**Already-sized:**
- `kb` (proposed): 3 layers / 6 capacities / 36 skills
- `prv.lifecycle` new skill (B3): 1 skill
- AI-quality gates paired with acceptance gates (C2): touches ~10 existing L4 gates
- Ownership-model schema (C6): metadata addition across all ~65 capacities
- Authority matrix + denominator confidence states + denominator metadata + rating-dependency rule: schema + population across all capacities

**Not yet sized — need RFCs:**
- `biz` (Business Health Mapping): estimate 2–3 layers / 4–6 capacities / 20–30 skills
- AIOps cross-cutting domain: estimate 2–3 layers / 3–5 capacities / 15–25 skills (blocked on `kb.rag` L2+)
- Telemetry pipeline reliability: estimate 1 capacity / 5–8 skills (likely inside `obs` rather than new domain)
- Vendor / SaaS toolchain risk: estimate 1 capacity / 5–8 skills
- Team capability / training / hiring: estimate new domain `tm` — 2 layers / 3 capacities / 15–20 skills (different *kind* of concern — rates humans, not systems)
- Mesh observability: estimate 1 new capacity in `obs.infra` / 4–6 skills
- Customer commitments beyond status page: estimate 1 capacity in `inc.comms` or new sub-domain / 5–8 skills
- On-call equity: estimate 1 capacity in `inc.oncall` / 4–6 skills
- Secrets management as first-class: estimate 1 capacity bridging `chg.config` ↔ `sec` / 5–8 skills

**Headline expansion:** v1.3 = 12 domains / 59 capacities / 392 skills.

Estimated v1.4 = **14–15 domains / ~80 capacities / ~550–600 skills** (~50% growth).

This is a major-version-sized change in v1.4 numbering. Worth naming this honestly — it's effectively a v2.0 inside a v1.4 wrapper.

### 2.2 The "12-month timeline" is the safety valve

A3 reframes v1.4 from "release" to "year-long restructuring program." That makes G ≈ feasible, but only if work is properly phased. Without phasing, the program will pile-up against the v1.4 ship date.

### 2.3 RFC governance × ~30 work streams = governance throughput is a constraint

F1 = RFC-style means every meaningful change goes through written proposal + named approvers. With v1.4 spanning ~30 distinct work streams (mechanical bugs + 19 architectural items + 5–7 new capacity domains + 2–3 cross-cutting concerns + ownership model + tier reorder), that's 25–35 RFCs over 12 months — call it 2–3 RFCs per month, sustained.

That implies:
- A named RFC review group with allocated time.
- An RFC template (currently undefined).
- An SLA for approval (without one, RFCs become a bottleneck).
- A small number of approvers (RFC-style governance fails at scale of approvers).

### 2.4 AIOps blocked on `kb.rag` operational

AIOps cross-cutting domain (in G) needs `kb.rag` at L2+ to have anything to read from. Sequencing rule: AIOps RFC and skill design can start any time, but rating progression is gated on `kb.rag` reaching L2.

### 2.5 The "no conscious deferrals" stance has a hidden cost

By moving everything into v1.4, the team gives up the *signal* that "this is intentionally not now." When something inevitably slips (12-month programs always have slippage), the slipped items will look like *failures* rather than *recoveries*. Consider re-introducing a thin G' = "items we may move to v1.5 if year-end shows pressure" so the program has a release valve that isn't framed as failure.

### 2.6 D3 (compliance decay stays 365) is a defensible position to document

The review recommended tightening to ~90 days to match drift cadence. The decision to keep 365 days is defensible — the rating cycle is *audit-anchored* even if drift detection runs daily; the rating reflects "we passed the audit," not "we have zero drift right now." Worth documenting as a deliberate decision (ADR) rather than letting it look like an unaddressed review finding.

### 2.7 The org-level NOC (E2) is unusually good news for `biz`

`biz` is the hardest of the new domains to get right because it requires business-stakeholder buy-in on which metrics matter. With an org-level NOC already aligning technical and business SLOs, the domain has a natural authority and data source. This significantly de-risks `biz`. Worth a dedicated kick-off conversation with the NOC owner before the `biz` RFC.

---

## Section 3 — Forward questions that the answers trigger

These are new open questions, generated by the decisions above. **Bold = blocking for v1.4 phasing.**

### Q1. **Will pre-import bugs ship as v1.3.1 (interim) or wait for v1.4 final?**

B1, B3, B4 are all small, mechanical, low-judgment fixes. Holding them for 12 months means the catalog ships v1.4 RFCs through 2026 against a known-broken severity model. Strong recommendation: ship a v1.3.1 patch within 4 weeks of v1.4 kick-off carrying B1 + B3 + B4 + shorthand-ID expansion (item 3) + the migration TBD resolution. This is purely additive/corrective and doesn't compromise the eventual freeze.

### Q2. **What's the milestone structure within the 12 months?**

A 12-month linear program without milestones is at high risk of slipping. Suggested structure (see Section 5 for detail):
- Q1 (months 1–3): mechanical fixes + RFC framework + ownership model schema
- Q2 (months 4–6): `kb`, `biz`, ownership population, evidence predicates schema
- Q3 (months 7–9): pilot workspace evaluation, capacity-gap domain RFCs, AIOps design (post-`kb.rag` L2)
- Q4 (months 10–12): tier reorder, foreword, translation, integration, freeze announcement

### Q3. **Who's the RFC review group, and how big is it?**

F1 = RFC-style fails when the approver pool is too small (bottleneck) or too large (analysis paralysis). 3–5 approvers, with at least one rotating capacity owner, tends to work. Needs a name + roster.

### Q4. **What's the RFC template?**

Standard sections (Problem / Proposal / Alternatives Considered / Migration / Evidence Plan / Owners) save 30% of RFC authoring time. Worth writing once, in week 1.

### Q5. **What's the success criterion for the Traffic-platform pilot (D2)?**

D2 selected the workspace; not the pass/fail threshold. Review suggested: > 5% of team capacity consumed by evidence collection = fail (predicate consolidation required). Confirm this threshold and decide who declares the pilot passed.

### Q6. **`biz` domain authoritative business-metric source?**

E2 says the org-level NOC aligns technical ↔ business SLO. Does that mapping already exist as a queryable artifact, or does v1.4 need to *build* it? If the latter, `biz` is a much bigger lift than `kb`.

### Q7. **Ownership-model population owner.**

C6 ships the schema *and* populates it. With ~80 capacities × 5 fields = ~400 cells to populate, who fills them? Suggested approach: SRE Lead pre-populates Capability owner and Rating authority from existing roster; capacity owners self-fill Implementation track, Evidence owner, Platform/product owner. Allocate 2 weeks for population.

### Q8. **Will the L1-L4 ladder reframe (L0 absent → L4 optimized) apply retroactively?**

Item 33 in the long-term roadmap is the relabeling. If G = "all in v1.4" includes this, every existing rating needs evaluation under the new ladder, which is a major migration. Confirm whether retroactive or forward-only.

### Q9. **When does the v1.3.x → v1.4 alias mapping freeze?**

Existing ratings on `evt.*` (v1.2 rename) and `svc.*` (v1.3 rename) sit on alias maps. v1.4 will add more renames (severity strings, possibly capacity moves). At some point the alias map needs to freeze and historical rating data archived. Likely end-of-v1.4 task; worth scheduling.

### Q10. **B2 ("ignore numbers") — when is the data-consistency milestone?**

Eventually Hexagon needs consistent totals for import. Suggest: Q4 (months 10–11), as part of the integration/freeze prep. Don't let it slide past ship.

### Q11. **Do we sketch `biz` and AIOps domains the way we sketched `kb`?**

Both are in scope but neither has an L1-L4 ladder, capacity list, or skill enumeration yet. Suggest: `biz` sketch in month 2 (after NOC conversation), AIOps sketch in month 3 (concurrent with `kb` RFC).

### Q12. **AI-quality pairing across existing AI-acceptance L4 gates — who builds the labeled blind-sample audit set?**

C2 = pair every AI-acceptance gate with an AI-quality gate. That requires a labeled-blind-sample audit process. Who owns the labeling, the auditor pool, the sample-size policy? D1 (hybrid evidence predicate ownership) covers the schema; the labeling operations are a separate question.

### Q13. **Translation bundle (zh-CN) maintainer.**

G includes translation bundle update. Who's the translator? Native-speaker SRE or external? Translation lags risk; needs a process, not just a one-time pass.

### Q14. **Industry-alignment statement — publish in catalog or as standalone addendum?**

G includes this. Embedded vs standalone is a presentation choice but affects whether it counts toward the freeze.

---

## Section 4 — Risk register

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| 12-month timeline slips; freeze can't start on schedule | High | High | Milestone-based plan + monthly checkpoint reviews + an explicit "slip-to-v1.5" valve |
| RFC bottleneck strangles throughput | Medium | High | Named small approver pool + SLA + standard template |
| ~30 RFCs concurrent → reviewer fatigue | Medium | Medium | Group related RFCs (e.g., all G-items by domain) into bundled RFCs |
| `biz` domain stalls on business-stakeholder availability | Medium | High | E2 says NOC is aligned — verify in month 1 |
| AIOps starts before `kb.rag` is ready | Medium | Medium | Explicit gate: AIOps L1 rating requires `kb.rag ≥ L2` |
| Evidence predicates regime exceeds team capacity (> 5%) | Medium | High | Pilot workspace early (Q2–Q3) provides signal before full rollout |
| L4 AI-quality pairing has no labeled set in year one | High | Medium | Build labeled-set as a Q2 deliverable, not parallel to gate adoption |
| Decisions captured in this doc drift as planning evolves | High | Medium | Lock decisions into ADRs after v1.4 design phase ends |
| Active planning phase (A1) keeps decisions fluid past kick-off | Medium | High | Set explicit "design freeze" date (~ month 3) before execution starts |
| 14–15 domains by v1.4 ship makes the catalog cognitively unwieldy | Medium | Medium | Tier reorder (C4) is the visual mitigation; consider also a domain-quick-reference card |

---

## Section 5 — Suggested 12-month phasing

### Q1 (months 1–3): Foundations & framework

- Ship **v1.3.1 patch** carrying B1, B3, B4, shorthand-ID expansion, and migration TBD resolution. Resolves pre-import bugs without waiting for v1.4 final.
- Define RFC template + approver roster (Q3, Q4 above).
- Open RFCs for: ownership-model schema (C6), denominator metadata (item 11), denominator confidence states (item 12), rating-dependency rule (item 13), `automation_level` axis (C2-part-1).
- Sketch `kb` skill list and finalize L1–L4 ladders (the proposal from the review is a starting draft).
- Kick-off conversation with NOC owner for `biz` mapping (E2).
- Author glossary + executive summary (items 7, 8).
- Author authority-matrix one-pager (C5).

**Milestone 1 (end of month 3):** v1.3.1 shipped; RFC framework live; `kb` and ownership-model RFCs approved.

### Q2 (months 4–6): New domains design & evidence regime

- Open RFCs for: `biz` domain, AIOps cross-cutting design (gated start), capacity-gap domains (telemetry pipeline reliability, vendor risk, team capability, mesh observability, customer commitments, on-call equity, secrets management).
- Start `kb` and `biz` platform builds (PM Track, coordinated by SRE Lead via E1).
- Ship `evidence_predicates.yaml` schema + start capacity-owner contributions (D1).
- Begin pilot-workspace evidence regime on Traffic platform (D2).
- Populate ownership model across all capacities (Q7).
- Author AI-quality labeled-set process and tooling (Q12).
- Author industry-alignment statement.

**Milestone 2 (end of month 6):** All RFCs approved; ownership model populated; pilot workspace 1 quarter into evidence regime; `kb.rag` and `kb.authoring` reaching L2.

### Q3 (months 7–9): Build & validate

- Continue platform builds for `kb`, `biz`, capacity-gap domains.
- AIOps RFC active and skill design starts (once `kb.rag` ≥ L2 from Milestone 2).
- Pilot workspace publishes evidence-cost report; decide on predicate consolidation if > 5% threshold breached (Q5).
- Apply C2 AI-quality pairing to existing AI-acceptance L4 gates with labeled audit sets.
- Start L1–L4 ladder reframe authoring (item 33); decide retroactive vs forward-only (Q8).
- Begin worked-example authoring.

**Milestone 3 (end of month 9):** Pilot evaluation complete; AI-quality pairing in place; new capacity domains at L1 across the board.

### Q4 (months 10–12): Integration & freeze prep

- Tier-based presentation re-order applied (C4).
- Migration count reconciliation (Q10, B2-deferred).
- Alias-map freeze (Q9).
- Translation bundle update (Q13).
- Worked example finalized.
- Foreword and capability-vs-skill positioning (C1).
- ADRs locked for all major decisions (especially D3 audit-anchor rationale).
- Final RFC review and integration testing for Hexagon import.

**Milestone 4 (end of month 12):** v1.4 ships; 12-month freeze formally begins; ADRs published; RFC framework hands off to ongoing governance under F1.

---

## Section 6 — Immediate next actions (next 2 weeks)

1. **Stand up the RFC framework.** Template + approver roster + SLA. Without this, work item #1 starts in the wrong shape.
2. **Schedule the NOC conversation** for the `biz` mapping (E2). The earlier this happens, the lower the `biz` risk.
3. **Ship the v1.3.1 patch plan** for pre-import bugs (Q1). Don't wait 12 months for severity to be correct.
4. **Lock the v1.4 design-freeze date** (suggested: end of month 3). This is the moment "active planning" (A1) ends and execution begins; without an explicit date, planning will continue forever.
5. **Name the catalog owner.** With ~30 RFCs and a 12-month program, single-point accountability is essential. The review repeatedly uses "the author" — the actual person needs a name on the program.
6. **Convert the 22 decisions in Section 1 into ADRs.** They will otherwise drift. Especially D3 (compliance 365-day defense) and G (no conscious deferrals) — both deserve explicit rationale on record.
7. **Update the Critical Review punch list** to reflect the decisions. Items that are now decided no longer need to be open recommendations.

---

## Section 7 — Summary

The combined decision set creates an aggressive but defensible v1.4: full-scope architectural normalization (Tier 1+2), three to four new domains (`kb`, `biz`, AIOps, possibly `tm` for team capability), capacity-gap domains, ownership model, evidence regime, tier reorder, and full deferral resolution — across a 12-month timeline under RFC governance.

The two highest-risk decisions are:
- **G = no conscious deferrals**, which removes the program's release valve.
- **A1 = freeze deferred to v1.4 final**, which only works if the design-freeze date inside v1.4 is enforced.

Both can be managed, but require explicit milestone discipline (Section 5) and a named release-valve mechanism in case Q3 or Q4 slips.

The bones are good. The 12-month plan deserves the discipline.
