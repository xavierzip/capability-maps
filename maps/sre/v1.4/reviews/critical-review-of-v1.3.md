# Critical Review — SRE Skill Catalog v1.3

> Reviewer brief: unflinching critique optimized for signal, covering conceptual coherence, measurement validity, operational viability, gaps, and industry alignment. Strengths acknowledged briefly; the rest is the sharp end.
>
> This pass integrates findings from three peer reviews (Codex, ChatGPT, and a CN-context review referencing Alibaba/Tencent/Aone/Blueking platform practice). Structural sanity (38 layers / 59 capacities / 392 skills, unique IDs, resolving prerequisite references) was independently verified.
>
> Attribution at a glance: strategic critique (framework velocity, L4↔AI fusion, evidence-collection cost, industry alignment, gaps) is mine. Pre-import bug catches (severity taxonomy, migration counts, shorthand IDs, coverage=1.0 rule violations) from Codex. Skill-vs-capability framing, portal-bypass observation, generalized rating-dependency rule, denominator confidence states, and editorial improvements from ChatGPT. Business-value layer, self-healing-over-notification framing, AI accuracy-vs-acceptance distinction, AIOps cross-cutting domain proposal, Major Incident Management distinction, automated runtime EBP, and several `chg`/`cap`/`rel` reframes from the CN review.

---

## TL;DR

This is a serious, internally-coherent attempt at a measurable SRE capability framework. The v1.2 introduction of `reg` and v1.3's `prv` extraction are genuine intellectual progress. But the catalog has five structural problems plus mechanical bugs that, left unaddressed, will undermine the whole effort.

**Strategic problems:**

1. **Framework velocity contradicts the framework's own premise.** Declares "annual iteration" but shipped v1.0 → v1.2 → v1.3 in 21 days, +28% skills. Ratings with 30–365 day decay cannot be measured against an 8-day moving target.
2. **L4 is fused with "AI-enabled," and where AI is measured, the metric is acceptance not accuracy.** Nearly every L4 gate requires ML-grade automation; meanwhile gates like `auto_postmortem_draft_rate`, `ai_draft_acceptance_rate`, and `sop_top1_accept_rate` reward use, not correctness. A hallucinating LLM can hit acceptance targets while making the system worse.
3. **The evidence-collection load is unsustainable.** ~400 predicates × per-platform workspaces × decay-driven re-verification, with `evidence_predicates.yaml` referenced but not shipped.
4. **The document is called a "Skill Catalog" but mostly catalogs platform capabilities, not human skills.** "Operate a distributed tracing backend," "Auto-generate dashboards," "Enforce permission checks" — these are system features, not engineer competencies. The misnomer drives a persistent accountability ambiguity.
5. **No business-value layer.** The framework rates infrastructure and service maturity but doesn't tie technical SLOs to business outcomes as a horizontal concern. `rel.slo.09` exists as a single skill ("Tie SLOs to business outcomes") but is buried at skill granularity. In practice, SRE catalogs without a business-value spine get marginalized by leadership the first time prioritization tightens.

**Pre-import bugs (mechanical, but blocking):**

6. **Severity taxonomy is internally inconsistent.** `inc.lifecycle` L1 says P0–P3; `inc.lifecycle.01` says P1–P4; `reg.event-tax.01` says P1–P4; `reg.svc-tier` uses P0–P3 *for services*. Every "P0/P1 incidents" denominator is literally undefined.
7. **Migration history counts contradict.** Appendix B says v1.0 had 305 skills / 9 domains / 43 capacities; the Changelog says 321 / 10 / 49.
8. **Shorthand IDs in `Requires` columns won't survive parsing.** `obs.infra.01–05`, `svc.cluster.01–04`, `reg.event-tax.01–04`, `cap.inspect.*`, "(TBD)".
9. **Coverage=1.0 rule is violated** in `rel.chaos` and `reg.event-tax` without exception status.

---

## What's genuinely strong

- **`reg` as denominator-of-truth (v1.2).** Centralizing the denominators is a real conceptual advance.
- **Decay windows.** Treating capability ratings as decaying assets is correct and rare.
- **L4 measurability (v1.2).** Replacing "AI-enabled" predicates with quantitative outcomes was the right call.
- **Evidence over attestation.** Healthy guardrail.
- **`evt` as configuration-of-base-capabilities, not parallel.** Eliminates double-counting.
- **`prv` extraction (v1.3).** Separating identity from operational authorization closes a real gap that mirrors what large internal platforms (Alibaba's operations portals, Tencent's Blueking) converged on independently.
- **Structurally clean as a data artifact.** Stated counts match contents; IDs unique; simple prerequisite references resolve.

---

## Pre-import integrity issues (ship before v1.4)

### Severity taxonomy is inconsistent

Three different schemes for the same concept:

- `inc.lifecycle` L1 criterion: "Severity levels defined (P0–P3)"
- `inc.lifecycle.01` skill: "Define incident severity classification: P1 / P2 / P3 / P4"
- `reg.event-tax.01`: "incident severity taxonomy (P1–P4)"
- `reg.svc-tier`: P0/P1/P2/P3 — *for services*, not incidents

**Fix:** Adopt distinct vocabularies. `service_tier = T0/T1/T2/T3` and `incident_severity = SEV0/SEV1/SEV2/SEV3` is cleanest. If staying with Ps:

- **P0** existential / company-wide / severe customer impact
- **P1** major production incident
- **P2** degraded service / partial impact
- **P3** minor incident / low urgency
- **P4** ticket-level operational issue, not a formal incident

### Migration history counts contradict

Pick a canonical v1.0 baseline; audit totals across the Totals row, migration tables, and changelog.

### Shorthand IDs in `Requires` columns will break import

Expand `obs.infra.01–05`, `svc.cluster.01–04`, `reg.event-tax.01–04`, `cap.inspect.*`, "(TBD)" to explicit comma-separated IDs.

### Coverage=1.0 rule violations

Either update the exception list (defensible for `reg.event-tax`) or relax to ≥0.99.

### Unresolved TBD in migration table

`svc.bootstrap.04` maps to "`cap.inspect.*` recommended; or new `prv.lifecycle` skill (TBD)." Decide between (a) re-home into `cap.inspect`, or (b) define a concrete `prv.lifecycle` skill.

---

## Conceptual coherence

### The framework is changing far too fast to be a measurement baseline

v1.0 (2026-04-23) → v1.2 (2026-05-06) → v1.3 (2026-05-14), 28% churn in three weeks. A measurement baseline must be stable enough for period-over-period comparison.

**Fix:** Commit publicly to a 12-month major-version freeze. v1.x within that window must be additive-only and non-breaking. Move migration history into an iteration log separate from the catalog itself.

### The "Skill Catalog" name is structurally wrong

Most entries describe what a platform must *do*, not what an engineer must *know how to do*. Quarterly reviews will conflate "team has capability" with "individual engineers have skill."

**Fix:** Either rename to `SRE Capability & Evidence Catalog`, or split into two layers:

| Layer | Purpose |
|---|---|
| Capability catalog | What the platform / SRE function must be able to do |
| Skill / persona map | Which human roles need what competencies to operate, govern, or improve each capability |

### The framework has no business-value spine

The catalog rates Infra, Service, Reliability, Security — but nowhere is there a horizontal "Business Health" layer that maps technical SLOs onto business outcomes (revenue, GMV, transaction success, user-perceived latency by journey). `rel.slo.09` ("Tie SLOs to business outcomes") is a single skill at L3 granularity inside a sub-capacity, not a first-class concern.

This matters operationally:

- During budget pressure, infrastructure work that doesn't show up in a business dashboard gets cut first.
- During an incident, "we're at 30 min MTTR" lands differently than "we lost $X in GMV in 30 min." The catalog measures the former, not the latter.
- "Cost-per-request" is mentioned in `obs.golden.07` as L4, but unit economics need their own framing as a cross-cutting concern, not buried under metrics instrumentation.

**Fix:** Add a horizontal layer (or new Domain) — `biz` (Business Health Mapping) — covering:

- Mapping of every P0/P1 service to a named business metric (GMV, transaction success, retention, etc.).
- Real-time business-health dashboard alongside technical SLO dashboards.
- Incident impact quantification in business units (not just error budget consumed).
- Change-window awareness of business cycles (don't deploy on payroll day, peak commerce hours).

### PM Track vs SRE ownership is not cleanly separated

Combined with the principle that "PM Track dependencies do not change SRE operational-capability ownership," Appendix A's PM-Track classification creates accountability ambiguity. Add an explicit per-capacity ownership model:

| Field | Example |
|---|---|
| Capability owner | SRE |
| Platform / product owner | Infra PM / platform team |
| Evidence owner | SRE Ops Excellence |
| Implementation track | SRE / PM / Hybrid |
| Rating authority | Hexagon reviewer / SRE lead |

Push `Implementation track` to per-skill granularity — a `Platform: None` capacity often contains process skills that are pure SRE practice (templates, stakeholder lists, SLO definitions, SOP templates, manual readiness checklists, manual forecasting). Classifying the whole capacity as PM Track over-charges Engineering and under-claims SRE practice.

### Domain sequence reflects history, not architecture

The 1–13 ordering is historical accretion (1–10 from v1.0, `reg` added as 11 in v1.2, `prv` added as 12 in v1.3, `kb` proposed as 13). Architecturally, this gets the wrong end up:

- `reg` gates every "all P0/P1 services" denominator in domains 1–10 — yet reads as Domain 11.
- `prv` is the provisioning substrate `svc` and `plt` depend on — yet reads as Domain 12.
- `kb` (proposed) sits under multiple consumers in `inc`, `emg`, and `obs` — would read as Domain 13.

Readers encounter operational capabilities before the substrates those capabilities are built on. The generalized rating-dependency rule (Measurement Validity, above) becomes counter-intuitive: capacities can't be rated above their dependencies, but the dependencies are physically at the *bottom* of the catalog.

**Don't renumber.** Domain IDs (`reg`, `obs`, `prv`, …) are stable identifiers in Hexagon, ratings data, migration scripts, and prerequisite chains throughout the catalog. Re-numbering breaks all of that — exactly the framework-velocity churn the review's first strategic critique warned against.

**Re-sequence the presentation instead.** The domain ID is the durable identifier; the section order is just rendering. Reorganize the catalog body and Table of Contents into architectural tiers:

| Tier | Domains | Why this tier |
|---|---|---|
| 1 — Foundations / substrates | `reg`, `plt`, `prv`, `kb` *(proposed)*, `biz` *(proposed)*, `sec` | What everything else reads from or is gated by |
| 2 — Telemetry | `obs` | The detection substrate |
| 3 — Operational workflow | `svc`, `chg`, `cap`, `inc`, `emg` | Day-to-day SRE work |
| 4 — Reliability engineering | `rel` | SLO / chaos / DR / resilience — derived from operations |
| 5 — Special modes | `evt` | Event-window configuration of base capabilities |

Judgment calls in this draft:

- **`sec` as Foundation** rather than cross-cutting or special. Most published frameworks elevate security; the catalog's `sec.iam` / `sec.compliance` gate many operational flows. Reasonable either way; flagging the choice explicitly.
- **`obs` in its own tier** rather than collapsed into Foundations or Operational. It's substrate-ish (other domains read from it) and operational-ish (rated daily). Standalone keeps both flavors honest.
- **`rel` downstream of operations**, not Foundation. SLOs feel foundational but are *defined* operationally after observing real traffic and incidents.
- **`cap` operational**, not Foundation. `cap.registry` reads from `obs.golden.02/03`; derived, not primitive.

Cosmetic effects to expect:

- The Totals table, Source Cross-Mapping, and Appendix C (Decay Windows Summary) re-sort. Purely presentational; no data change.
- A global grep for "Domain N" prose references should switch to the durable ID (e.g., "see Domain 11" → "see `reg`"), so re-ordering doesn't strand cross-references.

Pair this with the v1.4 freeze commitment (strategic problem #1): a presentation-only re-order is exactly the kind of additive, non-breaking change that's safe inside a major-version freeze. Together, they signal "we're improving how the framework reads, not what it measures."

### The "Layer" abstraction earns nothing

Demote to cosmetic section breaks; stop counting "38 layers" as a meaningful unit.

### The terminology stack is muddled

*Capability*, *capacity*, *skill*, *domain*, *layer*, *track*, *gate*, *predicate*, *denominator* — several overlap. "Capacity" is overloaded (operational vs capability-bundle). "Skill" is both a leaf unit and a synonym for the catalog's content. Pick one of each.

### `Hexagon` and several other terms are undefined

Internal jargon used without introduction: `Hexagon`, `RZ`, `AZ`, `TTFD`, `SOT`, `PM Track`, `decay window`, `evidence predicate`, `Intent state`, `Decaying state`. Add a glossary up front.

### Source-of-truth boundaries need an authority matrix

- `reg` owns *declared* identity and taxonomy.
- `plt.cmdb` owns *observed* instance state.
- `reg.asset-relations` owns the *derived* graph joining them.

### Several capacity boundaries are blurry in practice

- **`svc.cluster` vs `prv.pipeline`.** `svc.cluster.01` is thin orchestration over `prv.pipeline.06` + a CMDB write.
- **`prv.permissions` vs `sec.iam`.** Operationally these live in the same RBAC in most platforms.
- **`inc.comms.02` vs `inc.lifecycle.05`.** Both are auto-notify on P1/P2 declaration. Either merge or rename to make the additive content explicit.
- **`inc.lifecycle` does not distinguish ordinary incidents from Major Incidents.** P0/P1 in industry practice triggers a *different* response — distinct command chain, dedicated comms bridge, decision-support kit, executive escalation cadence. The catalog treats this as a degree, not a kind. Add an explicit Major Incident process either as a sub-capacity or as separate gates within `inc.lifecycle` and `inc.comms`.

---

## Measurement validity

### Many L4 thresholds are aesthetically chosen, not derived

A non-exhaustive list:

- `rca_top1_accuracy >= 0.65` — labeled set built by whom?
- `slo_business_alignment_score >= 0.80` — score on what scale?
- `burnout_score < 0.20` — undefined.
- `change_failure_rate < 0.10` — DORA Elite is <15%, so L3 already *is* industry-best. Why is L4 = better than industry-best?
- `cost_optimization_savings_pct_per_quarter >= 10` — ~40% annualized; mathematically impossible for five years. *And* it measures the wrong thing — quarterly savings is exhaustible while resource-utilization is steady-state. A better metric: `cluster_cpu_p99_utilization >= 0.50` *and* `idle_resource_auto_reclaim_rate >= 0.80`. Resource hygiene is a renewable signal; savings-percentage isn't.
- `mttd_p50_seconds <= 60` — sub-minute median requires heavy synthetic probing that fuels the alert noise other gates penalize.

Each L4 threshold should cite either a measured industry baseline or its derivation.

### AI metrics measure acceptance, not accuracy

`auto_postmortem_draft_rate >= 0.90`, `ai_draft_acceptance_rate >= 0.60` (`emg.sop-lib`), `sop_top1_accept_rate >= 0.70` (`obs.alert-sop`), `auto_correction_pr_rate >= 0.50` (`obs.log-qual`) — these all reward *throughput of AI output the team didn't reject*. None measure correctness.

Failure mode: an LLM that confidently produces plausible-but-wrong postmortems, SOP recommendations, and config corrections will hit every acceptance target while making the system slowly worse — and the catalog will rate the team as L4.

**Fix:** Pair every AI-acceptance metric with a quality metric:

- Acceptance rate ≥ X **AND** independent-reviewer agreement ≥ Y on a blind sample (e.g., 20 per quarter).
- Acceptance rate ≥ X **AND** retroactive-error rate ≤ Z (drafts later flagged wrong / drafts accepted).
- Acceptance rate ≥ X **AND** correlation between accepted-AI-output and incident-rate-reduction (Spearman) ≥ W.

Without a quality dimension, every AI-gated L4 is attestation that the team can be persuaded by an LLM.

### L4 ML-style metrics need full evaluation contracts

For each metric, `evidence_predicates.yaml` should specify:

`metric_name`, `population`, `time_window`, `sample_size_min`, `label_source`, `reviewer`, `calculation_method` (macro / tier-weighted / micro), `exclusion_policy`, `confidence_threshold`, `baseline`.

The "what happens when there are too few P0/P1 incidents in the window" case must be specified.

### Goodhart's Law lands on at least a dozen L4 gates

- `actionable_pages_p95_per_shift <= 3` — incentive to declassify pages.
- `mean_p1_mttr_minutes <= 30` — incentive to declare resolution early.
- `internal_detection_rate >= 0.95` — incentive to log every blip as internal detection.
- `coverage >= 0.99` everywhere — incentive to scope denominators downward.
- `rel.chaos` L4 measures *findings-to-backlog rate* — this rewards "ceremony chaos" (running experiments to generate findings) over the actual purpose of chaos engineering, which is *exercising the response playbook*. Better metric: `emergency_plan_coverage_validated_by_chaos >= 0.90`. Chaos engineering is for verifying that recovery procedures still work, not for finding new bugs.

Add a Goodhart-defense mechanism: periodic blind sample audits, outcome correlation checks, explicit exclusion registers.

### Several gates are logically uncomfortable

- **`obs.alert-def` L4** requires *both* `actionable_pages_p95 ≤ 3` *and* `auto_remediation_success_rate ≥ 0.80` — "actionable page" needs a redefinition post-remediation.
- **`rel.dr` L4** scores against a tabletop set curated by the people being measured.
- **`reg.svc-tier` L4** validates against post-incident impact — but only services that have had incidents have ground truth.

### Coverage ≥ 0.99 across most capacities is operationally heroic

Relax L4 default to 0.95; reserve 0.99/1.0 for capacities where leak-rate matters; introduce an explicit *exclusion register*.

### Decay windows are right in concept, but a few are mis-tuned

- `sec.compliance: 365 days` — should match drift cadence, not audit cadence.
- `obs.log-mgmt: 180 days` — drifts faster.
- `reg.svc-tier: 180 days` decay vs annual L3 review — internally contradictory.

### Add a generalized rating-dependency rule

> A capacity cannot be rated above the lowest maturity level required by any mandatory upstream denominator or enforcement dependency.

Distinguish *hard* dependencies from *soft* dependencies. Without this rule, `obs.topo` can be L4 while `reg.deployment-map` is L1, making the deployment-map reconciliation gate vacuous.

### Add denominator confidence states

| State | Meaning |
|---|---|
| Provisional | Manual or partially reconciled denominator |
| Verified | Reconciled against CI/CD, CMDB, ownership, runtime signals |
| Certified | Reviewed within decay window; eligible for formal scoring |

Block L3/L4 ratings in dependent domains unless the relevant `reg` denominator is at least `Verified`.

---

## Operational viability

### Coverage denominators aren't yet machine-safe

Most capacity blocks describe denominators in prose only. Add `denominator_source`, `numerator_formula`, `coverage_formula` as structured fields per capacity.

### The evidence-collection cost will eat the framework alive

~400 predicates × workspaces × decay windows. ~40% of sampled predicates have no obvious automated check. Prototype on one workspace for one quarter; if > 5% of SRE capacity consumed, consolidate.

### Add per-capacity evidence examples

For each capacity:
```
Valid evidence:
- Grafana dashboard URL: <pattern>
- CI gate config path: <path>
- Hexagon evidence job ID: <id format>
- Last successful verification timestamp
```

### The skill prerequisite DAG is large and invisible

Ship a `requires.dot` artifact. Identify the bootstrap set.

### Bootstrapping has at least one chicken-and-egg

`reg.svc-catalog.03` requires `chg.cicd.05`; most "all P0/P1 services" denominators implicitly require `reg.svc-catalog` at L2+. Name the foundational set.

### Per-platform workspaces aren't visible in the catalog

Pick a workspace aggregation rule (max / min / weighted average) and document.

### `prv.permissions` enforcement is too portal-centric

The new domain closes a real gap, but enforcement "at the operations portal entry point" doesn't cover the privileged paths that bypass the portal: direct CLI / SSH / kubectl, CI/CD pipeline runners with broad service accounts, cloud-provider consoles, break-glass accounts, direct provider API calls.

Recommendations: downstream policy enforcement at the resource layer; break-glass workflow with expiry, MFA, mandatory after-action review; tamper-evident audit logs; continuous reconciliation between declared permissions and effective IAM / cloud permissions; detection of out-of-band privileged actions.

### `prv.portal` is operationally underdone for 2026

L3/L4 frame the portal as "all 5 layers covered, manual approvals modeled as workflow steps." That was state-of-the-art in 2022. By 2026, large internal platforms (Alibaba's Aone, Tencent Blueking) ship visual orchestration: drag-and-drop composition of provisioning / expansion / decommission flows, no-code SOP authoring, runbook-as-canvas. This lowers the SRE skill floor and accelerates non-platform-engineer contribution.

**Fix:** Add an L4 criterion for portal — visual workflow composition, no-code SOP authoring, or equivalent end-user-programmability — with a measured adoption metric.

### Automated runtime Error Budget Policy is missing

`rel.slo.06` enforces error budget policy as a *feature freeze* trigger; `rel.slo.11` gates CI/CD. Both are change-time controls. Missing: *runtime* response — when SLO is actively burning, auto-throttle, auto-degrade non-critical features, auto-shed load. This is what Error Budget Policy enforcement actually looks like in mature platforms. Add as L4 of `rel.slo` or as a new capacity under `rel`.

### Service-ownership freshness depends on the wrong signal

`reg.svc-owner.03` auto-detects gaps; `reg.svc-owner.04` triggers on reorg events. Both are reactive. Production reality: ownership drifts continuously due to attrition, internal moves, transfers — none of which generate "reorg events." Mature implementations auto-sync from HR system signals (departures, role changes) and code-commit signals (who's actually merging to this repo). Add as an L4 criterion.

### Secrets management isn't wired into config management

`chg.config` covers config-as-code and drift detection. `sec.scan.05` does secrets pre-commit detection. But there's no capacity or skill connecting them: secrets in config (KMS-managed, rotated, audited as a first-class concern) isn't measured. This is a routine real-world incident driver and a routine compliance finding.

---

## Industry alignment

The catalog is doing something different from the major published frameworks, which is fine — but it should be honest about the comparison:

- **Google SRE Book / Workbook.** A few dozen practices, not 392. Opinionated and narrative.
- **DORA Four Keys.** Four metrics, calibrated against ten years of data. Catalog goes past DORA Elite with no baseline shown.
- **AWS Well-Architected Framework.** Qualitative best-practice questions across six pillars. This catalog is the inverse.
- **ITIL / ISO 20000.** Process-centric; this catalog is platform-and-automation-centric.
- **CALMS / DevOps Topologies.** No engagement with team-topology questions.
- **Large internal platforms (Alibaba Aone / Cloud Effect, Tencent Blueking / TencentOS / 云雀, ByteDance).** These have converged on patterns the catalog reproduces well (unified portal, registry-as-SoT, IaC-driven provisioning) and patterns it under-indexes on (visual orchestration, runtime EBP enforcement, business-health spine, HR-driven ownership sync, drag-and-drop SOP authoring).

The catalog has 2–5× more capacities than any published industry framework. The burden of proof is on the catalog to show why this granularity yields decisions the lighter frameworks miss.

---

## Gaps & blind spots

Capacities I'd expect to find and don't:

- **Business value spine** — covered above as a strategic problem.
- **AIOps as a cross-cutting concern.** AI shows up scattered across L4 gates of unrelated capacities. The discipline that makes those gates actually work — prompt engineering management, model evaluation pipelines, model drift monitoring, fallback strategies — has no home. The *substrate* AI reads from is addressed by the proposed `kb.rag` capacity (see Proposed Domain 13 below); AIOps is the *application* layer above it. Without both, the framework collects AI metrics without the engineering practice that produces good AI.
- **Knowledge management / documentation health** — promoted to a dedicated Domain 13 proposal (`kb`), below.
- **Telemetry pipeline reliability** (meta-observability). What happens when the metrics collector itself goes down?
- **Vendor / SaaS toolchain risk.**
- **Data privacy / residency** beyond compliance.
- **Service mesh / east-west network observability.**
- **On-call equity** across timezones and seniority.
- **Team capability, training, hiring.** The framework rates the system, not the humans running it.
- **Customer-facing reliability commitments** beyond status pages (credit policy execution, customer postmortem delivery, SLA-vs-SLO drift).
- **Game days for non-reliability scenarios** (cost, security, capacity).
- **Policy-as-Code shift-left to developer-local.** `chg.config.08` and `sec.compliance.06` enforce policy-as-code in CI/CD and IaC, but enforcement at pipeline-time means developers find out about a policy violation only after waiting for a build. Mature implementations push the policy bundle to developer-local (pre-commit hooks, IDE extensions, local IaC validation) so policy violations surface in seconds, not minutes. Add as L4 criterion or new skill.

If any of the above are intentional scope exclusions, the scope statement should call them out.

---

## Smaller-but-real issues

- **`obs.topo.06` runtime-vs-declared drift will produce false positives during deploys.** Either suppress reconciliation during active changes or specify a tolerance window.
- **`chg.risk` lacks a real-time environment-health gate.** L4 has `risk_prediction_recall >= 0.85`, which is a *predictive* gate based on historical labels. Mature change platforms also implement a *reactive* gate: if production metrics are already anomalous at change-execute time, block the change regardless of predicted risk. The predictive and reactive gates catch different failure modes; today only the predictive one is required.
- **L1 criteria are often "we tried it once."** Consider relabeling:
  - L0 absent
  - L1 exists and used by at least one production service with a named owner
  - L2 standardized
  - L3 enforced / integrated
  - L4 optimized / predictive / self-correcting
- **`evt` ratings are derivative of base ratings.** Either compute automatically from base ratings + activation evidence, or be explicit that `evt` ratings are *minimum-bounded* — not graded independently.
- **`obs.log-qual` may be over-rigid by 2026.** Strict schema enforcement is good for queryability but punishes the increasingly common pattern of unstructured-log + LLM-parse pipelines for exploratory diagnosis. Reserve schema enforcement for security/compliance-relevant logs; allow unstructured + parsed for high-cardinality diagnostic logs.
- **`inc.comms` L4 weights toward comms-completeness, not incident-resolution-without-human.** A perfectly-communicated 30-minute customer outage is still a 30-minute customer outage. Add a paired metric: auto-stop-loss rate or self-healing rate for matched failure patterns, so the comms capacity is measured alongside (not instead of) the *avoidance* of incident escalation.
- **No worked example.** One end-to-end fictional service onboarded, rated, decayed, re-evidenced across a quarter would do more for adoption than additional capacities.
- **One-page executive summary up front.** What changed in v1.3; what to migrate; what to build via PM Track; what SRE can progress; what needs re-evidence.

---

## Proposed Domain 13 — Knowledge & Documentation (`kb`)

The catalog has no first-class knowledge management domain. Knowledge artifacts exist scattered across `emg.sop-lib` (SOPs), `inc.oncall.03/07` and `rel.dr.02` (runbooks), `inc.rca.04`, `inc.postmortem.04` (postmortems). Cross-corpus search, knowledge graph, doc health monitoring, and a RAG-ready substrate for LLM consumption are absent. The proposal: add `kb` as Domain 13 — 3 layers, 6 capacities, ~36 skills — designed to wire cleanly into existing domains without overlap.

### Why this needs its own domain

- **Stale docs are a leading indicator of operational decay**, and the catalog has no instrument for it.
- **Every AI-acceptance gate in the catalog implicitly depends on a high-quality knowledge base.** `inc.postmortem.06` auto-generates SOPs from recurring patterns; `obs.alert-sop` surfaces SOPs on alert fire; `emg.sop-auto.07` auto-suggests new SOPs when none matched. All read from a substrate nobody is rating. Without `kb.rag` measuring retrieval accuracy and hallucination rate, "AI acceptance ≥ 0.50" is attestation that the team can be persuaded by an LLM trained on rotten input.
- **Knowledge artifacts are scattered with no graph.** During a service incident the on-call navigates alert → runbook → postmortem → design doc → recent change — manually. `obs.topo` covers runtime topology and `reg.asset-relations` covers declared relationships; neither covers the *documentation* graph.

### Layer 13.1: Authoring & Lifecycle

#### kb.authoring — Authoring Standards & Templates

> Templates per doc type (SOP, runbook, postmortem, ADR, design doc, onboarding guide) with required-field schemas, peer-review workflow, ownership assignment at authoring time. The base layer all other KM capacities depend on.

| Level | Criteria |
|---|---|
| L1 | Doc type catalog exists; templates documented for at least 2 doc types. |
| L2 | Standardized templates for all major doc types; required-field schema per type; peer-review workflow enforced; ownership assigned at authoring time; coverage ≥ 0.60 of new docs. |
| L3 | CI gate: missing required fields blocks publish; templates versioned and change-managed; AI-assisted drafting available with mandatory human review; coverage ≥ 0.90. |
| L4 | AI-draft acceptance rate ≥ 0.50 paired with blind-sample reviewer agreement ≥ 0.80; template-drift detection active; coverage ≥ 0.99. |

**Coverage Denominator**: All newly-authored operational docs (`reg.svc-catalog` × doc type catalog).
**Decay Window**: 180 days.

| Skill | ID | Requires |
|---|---|---|
| Define doc type catalog (SOP / runbook / postmortem / ADR / design doc / onboarding) with required-field schema per type | kb.authoring.01 | — |
| Standardize templates per doc type; version-control them | kb.authoring.02 | kb.authoring.01 |
| Enforce peer review before publish; record review trail | kb.authoring.03 | kb.authoring.02 |
| Assign ownership (service × team) at authoring time; tie to `reg.svc-owner` | kb.authoring.04 | kb.authoring.02, reg.svc-owner.01 |
| CI gate: missing required-field schema blocks publish | kb.authoring.05 | kb.authoring.02 |
| Provide AI-assisted drafting with mandatory human review and citation | kb.authoring.06 | kb.authoring.02, kb.rag.03 |

#### kb.lifecycle — Doc Lifecycle & Ownership Reconciliation

> Lifecycle states (Draft / Published / Decaying / Deprecated / Archived) with per-doc-type review cadences, deprecation workflows, and ownership reconciliation against `reg.svc-owner`. Treats docs as decaying assets, mirroring how the framework treats capability ratings.

| Level | Criteria |
|---|---|
| L1 | Per-doc-type review cadence documented; ownership recorded per doc. |
| L2 | Doc lifecycle states defined; review cadence enforced; coverage ≥ 0.60 of docs. |
| L3 | Auto-transition to `Decaying` after review window; deprecation workflow with replacement-doc linkage; ownership reconciled against `reg.svc-owner` with drift alerts; coverage ≥ 0.90. |
| L4 | Doc-freshness max age ≤ (review cadence × 1.1) over rolling 90 days; ownership-gap recall ≥ 0.95; coverage ≥ 0.99. |

**Coverage Denominator**: All published operational docs.
**Decay Window**: 90 days.

| Skill | ID | Requires |
|---|---|---|
| Define per-doc-type review cadence (e.g., runbook 90 d, ADR 365 d) | kb.lifecycle.01 | kb.authoring.01 |
| Define doc lifecycle states: Draft / Published / Decaying / Deprecated / Archived | kb.lifecycle.02 | kb.lifecycle.01 |
| Auto-transition docs to `Decaying` after review window | kb.lifecycle.03 | kb.lifecycle.02 |
| Operate deprecation workflow with required replacement-doc linkage | kb.lifecycle.04 | kb.lifecycle.02 |
| Reconcile doc ownership against `reg.svc-owner`; flag gaps | kb.lifecycle.05 | kb.lifecycle.02, reg.svc-owner.03 |
| Archive obsolete docs without dropping URLs (HTTP redirect to replacement) | kb.lifecycle.06 | kb.lifecycle.04 |

### Layer 13.2: Discoverability

#### kb.search — Cross-Corpus Search

> Unified search across all operational knowledge corpora (SOPs, runbooks, postmortems, ADRs, wikis, design docs) with measured quality. Without good search, knowledge investment evaporates: docs exist, but nobody finds them when it matters.

| Level | Criteria |
|---|---|
| L1 | Per-corpus search exists separately (runbook search, postmortem search, wiki search). |
| L2 | Cross-corpus search with unified relevance ranking; per-corpus attribution in results; coverage ≥ 0.60 of operational doc corpora. |
| L3 | Search embedded in operational surfaces (alert page, incident timeline, service dashboard, on-call UI); top-k click-through tracked; coverage ≥ 0.90. |
| L4 | Search p95 latency < 500 ms; top-3 accept rate ≥ 0.70 on labeled query set audited quarterly; coverage ≥ 0.99 of indexed corpora. |

**Coverage Denominator**: All operational knowledge corpora.
**Decay Window**: 90 days.

| Skill | ID | Requires |
|---|---|---|
| Aggregate all operational knowledge corpora under cross-corpus search | kb.search.01 | kb.authoring.02 |
| Implement unified relevance ranking with per-corpus attribution | kb.search.02 | kb.search.01 |
| Embed search into alert page (search by alert id, service, symptom) | kb.search.03 | kb.search.01, obs.alert-def.05 |
| Embed search into incident timeline and service dashboard | kb.search.04 | kb.search.01, obs.dash.03 |
| Maintain labeled query set; audit top-k accept rate quarterly | kb.search.05 | kb.search.02 |
| Track p95 search latency as a KM SLO | kb.search.06 | kb.search.01 |

#### kb.graph — Knowledge Graph

> Knowledge graph linking doc ↔ service ↔ alert ↔ incident ↔ component, so navigating any node surfaces all relevant material. The structural counterpart to `obs.topo` (runtime topology) and `reg.asset-relations` (declared relationships) — covering the *documentation* graph that those two don't.

| Level | Criteria |
|---|---|
| L1 | Manual mapping of services to docs (spreadsheet / wiki). |
| L2 | Doc-to-service mapping auto-derived from doc metadata + `reg.svc-catalog`; alert-to-runbook linkage already provided via `obs.alert-sop`; coverage ≥ 0.70 of docs. |
| L3 | Auto-linking across doc ↔ service ↔ alert ↔ incident ↔ recent change; navigation from any service surfaces all linked docs; orphan-doc detection active; coverage ≥ 0.90. |
| L4 | Graph completeness ≥ 0.95 against ground-truth audit; orphan-doc detection recall ≥ 0.90; coverage ≥ 0.99. |

**Coverage Denominator**: All operational docs × related services / alerts / incidents.
**Decay Window**: 180 days.

| Skill | ID | Requires |
|---|---|---|
| Define knowledge-graph schema (doc ↔ service ↔ alert ↔ incident edges) | kb.graph.01 | kb.authoring.02, reg.svc-catalog.01 |
| Auto-derive doc-to-service mapping from doc metadata | kb.graph.02 | kb.graph.01, kb.authoring.04 |
| Auto-link runbooks to alert types via `obs.alert-sop` | kb.graph.03 | kb.graph.02, obs.alert-sop.01 |
| Auto-link postmortems to incidents and affected services | kb.graph.04 | kb.graph.02, inc.postmortem.04 |
| Surface graph-aware navigation from any service to all related docs | kb.graph.05 | kb.graph.03, kb.graph.04 |
| Detect orphaned docs (no service / alert / incident link); flag for review | kb.graph.06 | kb.graph.05 |

### Layer 13.3: Quality & RAG-Readiness

#### kb.health — Documentation Health

> Continuous health monitoring of the knowledge base — staleness, link rot, contradiction detection, ownership gaps. Stale docs are a leading indicator of operational decay; this capacity makes that decay visible before it surfaces as an incident MTTR regression.

| Level | Criteria |
|---|---|
| L1 | Manual doc-health review on periodic cadence. |
| L2 | Auto-staleness detection against per-doc-type review cadence; link-rot scanning (internal + external); coverage ≥ 0.60 of corpora. |
| L3 | Contradiction detection across docs (same procedure described differently; deprecated procedures still referenced); doc-health score per service in service dashboard; auto-ticket on degradation; coverage ≥ 0.90. |
| L4 | Contradiction-detection recall ≥ 0.80 on labeled set; staleness-to-remediation p95 ≤ 30 days; doc-health-to-incident-MTTR correlation tracked; coverage ≥ 0.99. |

**Coverage Denominator**: All published operational docs.
**Decay Window**: 90 days.

| Skill | ID | Requires |
|---|---|---|
| Scan for stale docs (last-modified beyond review-cadence threshold) | kb.health.01 | kb.lifecycle.03 |
| Detect link rot: broken internal and external links | kb.health.02 | kb.search.01 |
| Detect contradictions across docs (same procedure described differently) | kb.health.03 | kb.search.01, kb.rag.02 |
| Surface doc-health score per service in service dashboard | kb.health.04 | kb.health.01, kb.health.02, obs.dash.04 |
| Auto-create ticket for remediation when health score degrades | kb.health.05 | kb.health.04, plt.req.02 |
| Track doc-health-to-incident-MTTR correlation as an outcome metric | kb.health.06 | kb.health.04, inc.lifecycle.07 |

#### kb.rag — RAG-Ready Knowledge Base

> The knowledge base curated for LLM / RAG consumption: structured chunks, embedding pipeline, retrieval evaluation against a labeled QA set, source-citation enforcement, hallucination-rate auditing. The substrate every AI-acceptance gate in the catalog implicitly depends on — and the missing connective tissue between `kb` and the AIOps cross-cutting concern.

| Level | Criteria |
|---|---|
| L1 | Knowledge corpora exportable to LLM-readable format (markdown / structured chunks). |
| L2 | Embedding pipeline operational; chunks generated per doc; embedding freshness tracked; coverage ≥ 0.60 of operational corpora. |
| L3 | Retrieval evaluated on labeled QA set; embedding freshness max age ≤ 7 days; RAG outputs cite source documents with traceable URIs; coverage ≥ 0.90. |
| L4 | Retrieval top-3 accuracy ≥ 0.85 on labeled QA set audited quarterly; hallucination rate (cited claims not in source) ≤ 0.05; coverage ≥ 0.99. |

**Coverage Denominator**: All operational knowledge corpora intended for AI consumption.
**Decay Window**: 60 days (tighter because embeddings drift fast).

| Skill | ID | Requires |
|---|---|---|
| Export all operational corpora to LLM-readable structured format | kb.rag.01 | kb.authoring.02 |
| Run embedding pipeline with versioned models and reproducible chunking | kb.rag.02 | kb.rag.01 |
| Track embedding freshness max age as a RAG SLO | kb.rag.03 | kb.rag.02 |
| Maintain labeled QA evaluation set; audit retrieval accuracy quarterly | kb.rag.04 | kb.rag.02 |
| Enforce source citation in all RAG outputs; require traceable URIs | kb.rag.05 | kb.rag.04 |
| Audit hallucination rate (cited claims not in source) on rolling sample | kb.rag.06 | kb.rag.05 |

### Wiring into existing domains (minimal, surgical)

The `kb` domain is additive — no existing capacity needs restructuring. Recommended cross-reference updates:

- `obs.alert-sop.02` (auto-surface SOP on alert fire) — add `kb.graph.03` as a soft prerequisite.
- `inc.postmortem.06` (auto-generate SOP from recurring patterns) — require `kb.rag.04` at L3+. Without RAG retrieval quality measured, the auto-generation is unverified.
- `emg.sop-lib.05` (review SOPs after every novel incident) — require `kb.lifecycle.03`. SOP review cadence is a special case of doc lifecycle, not a parallel mechanism.
- Every L4 gate referencing AI acceptance (`auto_postmortem_draft_rate`, `ai_draft_acceptance_rate`, `sop_top1_accept_rate`, `auto_correction_pr_rate`) — add `kb.rag` at L3+ as a soft prerequisite. Pairs naturally with the AI-quality gate requirement (Measurement validity).

### Totals impact

Adding `kb`: +1 domain, +3 layers, +6 capacities, +36 skills. Brings the catalog to 13 domains / 41 layers / 65 capacities / 428 skills. Proportionate to peer domains (`reg` is 8 capacities / 35 skills, `prv` is 4 capacities / 27 skills, `emg` is 3 capacities / 21 skills).

---

## Recommended next steps

A three-tier punch list.

### Ship before v1.4 (mechanical, low-judgment)

1. **Resolve the severity taxonomy bug.** Pick `service_tier = T*` and `incident_severity = SEV*` (or commit to P1–P4). Update every reference.
2. **Reconcile migration counts.** Pick a canonical v1.0 baseline; audit totals across Totals row, migration tables, changelog.
3. **Expand all shorthand IDs** in `Requires` columns and migration tables.
4. **Resolve the `svc.bootstrap.04` migration TBD.**
5. **Resolve coverage=1.0 rule violations.**
6. **Add an authority matrix** (`reg` declared / `plt.cmdb` observed / `reg.asset-relations` derived).
7. **Add a glossary** (RZ, AZ, TTFD, SOT, Hexagon, PM Track, decay window, evidence predicate, Intent, Decaying).
8. **Add a one-page executive summary.**

### Address before v1.4 (architectural)

9. **Freeze the framework.** Public 12-month major-version commitment.
10. **Ship `evidence_predicates.yaml`** with full evaluation contracts.
11. **Add structured denominator metadata** (`denominator_source`, `numerator_formula`, `coverage_formula`).
12. **Add denominator confidence states** (Provisional / Verified / Certified); block dependent L3/L4 on Verified+.
13. **Add the generalized rating-dependency rule.**
14. **Decouple L4 from "AI-enabled."** Add an `automation_level` axis.
15. **Pair every AI-acceptance gate with an AI-quality gate** (blind-sample agreement, retroactive error rate, or outcome correlation).
16. **Resolve the catalog naming** (rename to *Capability & Evidence Catalog* or split capability vs skill/persona).
17. **Per-capacity ownership model** (Capability owner / Platform owner / Evidence owner / Implementation track / Rating authority); push `Implementation track` to per-skill granularity.
18. **Add a `biz` (Business Health) horizontal layer** mapping technical SLOs to business outcomes; incident impact quantification in business units; business-cycle-aware change windows.
19. **Distinguish Major Incident Management** as a separate workflow (sub-capacity or separate gates) within `inc.lifecycle` and `inc.comms`.
20. **Add automated runtime Error Budget Policy enforcement** to `rel.slo` (auto-throttle / degrade / load-shed when SLO burning), not only change-time freezes.
21. **Replace `cap.cost` L4 savings metric** with sustained resource-utilization and idle-resource auto-reclaim metrics.
22. **Reframe `rel.chaos` L4** from findings-to-backlog rate to emergency-plan coverage validated by chaos.
23. **Extend `prv.permissions` enforcement beyond the portal.** Cover CLI, CI/CD pipelines, cloud consoles, break-glass, direct API.
24. **Define per-platform workspace aggregation.**
25. **Add per-capacity evidence examples.**
26. **Add Domain 13 (`kb`) — Knowledge & Documentation** as proposed in the section above. 3 layers, 6 capacities, ~36 skills covering authoring, lifecycle, search, knowledge graph, doc health, and RAG-readiness. Apply the listed cross-reference updates to `obs.alert-sop`, `inc.postmortem`, `emg.sop-lib`, and every AI-acceptance L4 gate.
27. **Re-sequence the catalog presentation into architectural tiers** (Foundations → Telemetry → Operational → Reliability → Special) without renumbering domain IDs. Pair with the v1.4 freeze (item 9): presentation-only, additive, non-breaking. See "Domain sequence reflects history, not architecture" above.

### Long-term roadmap (post-v1.4)

28. **Run one workspace end-to-end as a pilot** for a quarter. Publish steady-state assessment cost.
29. **Ship a `requires.dot` artifact** and identify the bootstrap-30 starter set.
30. **Tighten or eliminate the Layer abstraction.**
31. **Add a Goodhart-defense mechanism** (periodic blind sample audits, outcome correlation checks, exclusion registers).
32. **Add an AIOps cross-cutting concern domain** — prompt engineering, model evaluation, model drift, fallback strategies. (The substrate is provided by Domain 13 `kb.rag`; AIOps is the application layer above it.)
33. **Add remaining missing capacity domains** — telemetry pipeline reliability, vendor risk, team capability, data privacy, mesh observability, customer commitments, on-call equity, secrets management as a first-class concern.
34. **Reframe the L1–L4 maturity ladder** as L0 absent → L1 exists+owner → L2 standardized → L3 enforced → L4 optimized.
35. **Upgrade `prv.portal` toward visual orchestration / no-code SOP authoring** as L4 criterion with adoption metric.
36. **Auto-sync `reg.svc-owner`** from HR system signals and code-commit signals, not only reorg events.
37. **Add policy-as-code shift-left** to developer-local (pre-commit, IDE, local IaC validation).
38. **Wire secrets management into `chg.config`** as a first-class concern (KMS-managed, rotated, audited).

The bones are good. The framework deserves the discipline these changes require.
