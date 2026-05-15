# SRE Capability Catalog — v1.4

> Date: 2026-05-15 (active design phase)
> Authoritative language: **English**. Localizations (zh-CN, etc.) maintained in separate translation bundles, version-tagged to this catalog.
> Source cross-checks: `Cloud_Infra_Capability_Framework.md` × `sre_kb_all_platforms.json` × `Ops_en.md`
> Governance: RFC-style (see `workflows/rfc-governance/`)
> Companion: `evidence_predicates.yaml` — machine-checkable predicate definitions for every Evidence Gate

---

## What's new in v1.4 (vs v1.3, 2026-05-14)

1. **Four new domains added (Tier 1 Foundations):**
   - Domain 13 `kb` — Knowledge & Documentation. 3 layers, 6 capabilities, 36 skills.
   - Domain 14 `biz` — Business Health Mapping. 3 layers, 5 capabilities, 25 skills.
   - Domain 15 `aio` — AIOps. 3 layers, 5 capabilities, 25 skills.
   - Domain 16 `tm` — Team Capability & Operating Model. 3 layers, 7 capabilities, 35 skills.

2. **New capabilities in existing domains:**
   - `sec.secrets` (Layer 9.2) — Secrets management. KMS-managed, rotated, audited.
   - `obs.pipeline` (Layer 1.1 meta) — Telemetry pipeline reliability. SLO of the collectors / aggregators themselves.
   - `obs.mesh` (Layer 1.2 extension) — Service mesh observability. mTLS, mesh retries, mesh RBAC.
   - `inc.customer` (Layer 2.2) — Customer reliability commitments. Credit policy, customer postmortems, SLA-vs-SLO drift.
   - `rel.vendor` (Layer 6.3) — Vendor / SaaS toolchain risk. Multi-vendor fallback, dependency posture.

3. **Terminology rename — "capacity" → "capability"** for rated units. The `cap.*` domain retains "Capacity" because it refers to operational resource (CPU/memory/headroom), not the framework's rated unit. Alias map written for tooling compatibility.

4. **Severity taxonomy split (pending RFC-2026-002):** `service_tier` will use **T0–T3**; `incident_severity` will use **SEV0–SEV3**. Until the RFC lands, existing P-prefix strings (P0/P1/P2/P3 for both tiers and severities) remain in carried-over content with the understanding that they're aliased.

5. **Three new framework-wide schema fields per capability:**
   - `applicability` — `all` / `selected` / `org-only` / `opt`. Distinguishes map mode from workspace mode.
   - `target_level` + `target_date` + `progression_plan` — turns the catalog from snapshot into roadmap.
   - `criticality` (P0/P1/P2) + `dependency_role` + `business_outcome_link` — prioritization surface.

6. **Per-capability ownership model:** Capability owner / Platform owner / Evidence owner / Implementation track / Rating authority. Populated catalog-wide over Q2.

7. **Authority matrix:** `reg` owns *declared* identity and taxonomy. `plt.cmdb` owns *observed* instance state. `reg.asset-relations` owns the *derived* graph joining them.

8. **Generalized rating-dependency rule:** a capability cannot be rated above the lowest maturity required by any hard upstream dependency. Distinguishes hard vs soft dependencies.

9. **Denominator confidence states:** Provisional / Verified / Certified per capability denominator. L3/L4 ratings gated on `Verified` or higher.

10. **L4 acceptance ↔ quality pairing:** every AI-acceptance L4 gate paired with an AI-quality gate (blind-sample agreement, retroactive error rate, or outcome correlation). Acceptance without quality is attestation that the team can be persuaded by an LLM.

11. **Catalog presentation re-ordered into tiers** (Foundations → Telemetry → Operational → Reliability → Special). Domain IDs unchanged; only presentation order.

12. **L4 metric reframes** in `cap.cost` (sustained resource utilization replaces quarterly savings %), `rel.chaos` (emergency-plan coverage replaces findings-quota), `inc.comms` (self-healing rate paired with comms completeness).

13. **Automated runtime EBP enforcement** added to `rel.slo` as an L4 criterion (auto-throttle / degrade / load-shed when SLO burning), not only change-time freezes.

14. **L1–L4 ladder reframed** (forward-only application; existing ratings carry forward):
    - L0 absent
    - L1 exists and used by at least one production service with a named owner
    - L2 standardized
    - L3 enforced / integrated
    - L4 optimized / predictive / self-correcting

15. **`prv.lifecycle` adds one skill** for B3 decision: detect resource-waste within 24 h (replaces v1.2 `svc.bootstrap.04` migration TBD).

> **Migration impact.** 4 new domains, 5 new capabilities in existing domains, terminology rename, schema additions, presentation re-order. v1.3 ratings carry forward with aliases. Full migration semantics in Appendix B.

---

## Document Description

**Scope.** The operational capabilities of the Cloud Infrastructure SRE team — specifically the capability maturity required when operating the container platform, traffic platform, network platform, storage platform, and shared-sre. v1.4 also adds **how the team itself works** as Domain 16 (`tm`).

**Out of scope.** Functional capabilities provided externally by platform products. When SRE operational capability depends on platform features, that dependency is driven through PM Track and does not change capability ownership.

**Purpose.** The single measurement baseline for SRE capability building, supporting quarterly Reviews, Hexagon system onboarding, OKR alignment, and PM Track risk quantification. v1.4 introduces *target levels* and *progression plans* so the catalog operates as a roadmap, not only a snapshot.

**Key constraints.**
- Evidence-driven ratings; self-assessment without evidence is not accepted.
- The same skill is rated independently per workspace (per-platform); ratings are not merged at catalog level.
- Framework definitions iterate within a 12-month freeze; v1.4 is the design exercise establishing v1.x.
- PM Track dependencies do not change capability ownership.
- A maturity rating is valid for the capability's `decay_days` window; older ratings auto-transition to `Decaying` and require re-evidence.
- Catalog-side changes go through RFCs (see `workflows/rfc-governance/`).

---

## Totals

| Domain | ID | Layers | Capabilities | Skills | Δ vs v1.3 |
|---|---|---|---|---|---|
| Observability & Monitoring | `obs` | 5 | 11 | 70 | +`obs.pipeline` (6), +`obs.mesh` (6) |
| Incident Management | `inc` | 4 | 7 | 50 | +`inc.customer` (6) |
| Change & Release Management | `chg` | 3 | 5 | 38 | — |
| Service Onboarding | `svc` | 3 | 5 | 31 | — |
| Capacity & Resource Management | `cap` | 4 | 5 | 33 | — |
| Reliability Engineering | `rel` | 3 | 6 | 49 | +`rel.vendor` (6) |
| Emergency Operations & SOP | `emg` | 2 | 3 | 21 | — |
| Platform Engineering & Self-Service | `plt` | 3 | 3 | 24 | — |
| Security & Compliance | `sec` | 2 | 4 | 28 | +`sec.secrets` (6) |
| Event Operations & Big Sale Mgmt | `evt` | 3 | 3 | 16 | — |
| Service & Asset Registry | `reg` | 3 | 8 | 37 | +2 skills (`reg.svc-owner.05`, `.06` HR/commit signals) |
| Provisioning & Operations Platform | `prv` | 3 | 4 | 30 | +1 skill (`prv.lifecycle.07`), +2 (`prv.permissions.07`, `.08`) |
| **Knowledge & Documentation** | **`kb`** | **3** | **6** | **36** | **NEW** |
| **Business Health Mapping** | **`biz`** | **3** | **5** | **25** | **NEW** |
| **AIOps** | **`aio`** | **3** | **5** | **25** | **NEW** |
| **Team Capability & Operating Model** | **`tm`** | **3** | **7** | **35** | **NEW** |
| **Total** | | **50** | **87** | **548** | **+12 layers, +28 capabilities, +156 skills** |

---

## Source Cross-Mapping

| Framework Domain | KB Chapter | Ops_en Mapping | Platform Status |
|---|---|---|---|
| obs | Ch3 monitoring/log platform | Quality Control → Quality Observation | Monitoring platform + Grafana (partial) |
| inc | Ch5 incident management | Quality Control → Incident Management | Incident platform (partial) |
| chg | Ch6 change management | Change Management | Release platform (exists; SLO gate missing) |
| svc | — | Delivery (all "Platform: None") | No platform; to build |
| cap | Ch7 capacity management | Capacity Management | Budget platform (exists; forecasting missing) |
| rel | Ch5.6 DR/SLO | Quality Control → Version/DR | No complete SLO platform |
| emg | Ch4 alert operations | Emergency Operations (SOP) | No SOP engine; to build |
| plt | Ch2 team mgmt (excluded) | Requirement Management | Jira (requirements); CMDB (partial) |
| sec | Ch10 security & compliance | — | Security Work Order Platform (SMP) |
| evt | Ch5.8 big-sale readiness | — (entirely absent) | No platform; all to build |
| reg | Implicit across all chapters | No explicit chapter; gap surfaced in v1.2 review | No platform; SOT layer to build |
| prv | Implicit across Ch6 (release), Ch3 (resource provisioning) | Delivery / Operations Portal (partial) | Fragmented; portal exists for some layers but no unified provisioning platform |
| **kb** | **Implicit across SOP / runbook / postmortem chapters** | **Documentation (no explicit chapter)** | **No KM platform; to build (RAG substrate critical for AI gates)** |
| **biz** | **—** | **— (entirely absent)** | **NOC exists at org level (aligns technical ↔ business SLO); platform binding TBD** |
| **aio** | **—** | **— (entirely absent)** | **No AIOps platform; to build (gated on kb.rag operational)** |
| **tm** | **Ch2 team mgmt (newly in-scope for v1.4)** | **— (excluded from v1.3)** | **No platform; HR-adjacent. Each platform team rates its own.** |

---

## Reading Guide

Each capability carries:

- **Purpose statement**: 1–2 sentence intro framing what the capability solves and where it sits relative to its peers.
- **Maturity Levels** (L1–L4): qualitative criteria. (v1.4 introduces an optional L0 = absent; not all capabilities will use it.)
- **Coverage Denominator**: the universe over which coverage is measured. Many denominators (T0/T1 services, alert types, component types) are themselves authoritative registries maintained in Domain 11 (`reg`).
- **Decay Window**: `decay_days` — re-verification cadence. After this window, Hexagon transitions the skill to `Decaying`.
- **Evidence Gates** (per level): boolean expressions over named predicates. Predicate definitions, evidence types, and automated checks live in `evidence_predicates.yaml`.
- **Skills table**: ID, description, prerequisite skill IDs (`Requires`).

Three new framework-wide concepts apply to every capability in v1.4:

| Concept | Field(s) | Default |
|---|---|---|
| Applicability | `applicability` | `all` |
| Target / roadmap | `target_level`, `target_date`, `progression_plan` | (per-workspace) |
| Prioritization | `criticality`, `dependency_role`, `business_outcome_link` | `criticality: P1` |

These fields are declared at the workspace level (per-platform-rating) and at the catalog level (defaults).

---

## Architectural tiers (presentation order)

| Tier | Domains |
|---|---|
| **Tier 1 — Foundations / substrates** | `reg`, `plt`, `prv`, `kb`, `biz`, `aio`, `sec`, `tm` |
| **Tier 2 — Telemetry** | `obs` |
| **Tier 3 — Operational workflow** | `svc`, `chg`, `cap`, `inc`, `emg` |
| **Tier 4 — Reliability engineering** | `rel` |
| **Tier 5 — Special modes** | `evt` |

Tier order is presentational only. Domain IDs and numbers (1–16) are stable.

---

# TIER 1 — Foundations / substrates

What every other tier reads from or is gated by. Maturity here caps maturity everywhere else (per the generalized rating-dependency rule).

---

## Domain 11: Service & Asset Registry (`reg`)

> **Why this domain exists.** Many capabilities reference "all T0/T1 services," "all alert types," or "all components" as coverage denominators. Without an authoritative registry of these classifications, those denominators are unverifiable — coverage gates are then attestation-based. Domain `reg` provides the canonical source-of-truth that other domains' gates depend on.

### Layer 11.1: Service Inventory & Tiering

#### reg.svc-catalog — Master Service Catalog

> Canonical machine-readable inventory of every production service. The denominator behind "all T0/T1 services" coverage gates throughout the catalog, and the identity anchor for tiering, ownership, and deployment mapping.

| Level | Criteria |
|---|---|
| L1 | Canonical service identity schema documented; manual catalog (spreadsheet/wiki); coverage > 0%. |
| L2 | Machine-readable catalog with API access; service-creation registration workflow; coverage ≥ 0.80 production services. |
| L3 | Production deployment gated on catalog registration; CI/CD auto-detects service additions/removals; catalog publishes as platform service with SLO; coverage ≥ 0.95. |
| L4 | Catalog freshness max age ≤ 24 h; orphan-service detection precision ≥ 0.90; consumer-domain coverage gate failure rate < 0.01; coverage ≥ 0.99. |

**Coverage Denominator**: All running production services (ground truth: deployments observed in CI/CD logs).
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `service_identity_schema_doc_exists AND manual_catalog_exists` | `machine_readable_catalog_with_api AND registration_workflow_exists AND coverage >= 0.80` | `deployment_gated_on_registration AND cicd_auto_detect AND catalog_slo_published AND coverage >= 0.95` | `freshness_max_age_hours <= 24 AND orphan_detection_precision >= 0.90 AND consumer_gate_failure_rate < 0.01 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Define canonical service identity schema (id, name, version, owner, dependencies, lifecycle state) | reg.svc-catalog.01 | — |
| Maintain a machine-readable service catalog with API access | reg.svc-catalog.02 | reg.svc-catalog.01 |
| Enforce service registration as gate for production deployment | reg.svc-catalog.03 | reg.svc-catalog.02, chg.cicd.05 |
| Auto-detect service additions/removals from CI/CD pipeline; reconcile with catalog | reg.svc-catalog.04 | reg.svc-catalog.03 |
| Publish service catalog as SLO-tracked platform service with freshness target | reg.svc-catalog.05 | reg.svc-catalog.04 |

---

#### reg.svc-tier — Service Tier Classification

> Authoritative tier classification (T0/T1/T2/T3 — formerly P0/P1/P2/P3, pending RFC-2026-002) per service, with quantitative thresholds and accuracy validation against post-incident impact reality. Wrong tiers produce wrong coverage gates everywhere downstream.

| Level | Criteria |
|---|---|
| L1 | Tier criteria document (T0/T1/T2/T3) with qualitative thresholds; manual assignment per service. |
| L2 | Quantitative thresholds defined (revenue impact / user reach / SLA commitment); assignment workflow with SRE Lead sign-off; coverage ≥ 0.80 of cataloged services. |
| L3 | Annual tier review with business stakeholders; tier change audit log with approval evidence; coverage = 1.0 of T0/T1 services. |
| L4 | Tier classification accuracy ≥ 0.95 against post-incident impact reality (validated against `inc.postmortem` impact data); coverage ≥ 0.99. |

**Coverage Denominator**: All services in `reg.svc-catalog`.
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `tier_criteria_doc_exists AND manual_tier_assignment_exists` | `quantitative_thresholds_defined AND assignment_workflow_with_signoff AND coverage >= 0.80` | `annual_tier_review_executed AND tier_change_audit_log_exists AND t0t1_coverage = 1.0` | `tier_classification_accuracy >= 0.95 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Define tier criteria with quantitative thresholds (revenue impact, user reach, SLA commitment) | reg.svc-tier.01 | reg.svc-catalog.01 |
| Operate tier assignment workflow with SRE Lead sign-off; record evidence | reg.svc-tier.02 | reg.svc-tier.01 |
| Conduct annual tier review with business stakeholders | reg.svc-tier.03 | reg.svc-tier.02 |
| Audit tier classification accuracy against post-incident impact data; trigger reclassification on > 1-tier deviation | reg.svc-tier.04 | reg.svc-tier.03, inc.postmortem.02 |

---

#### reg.svc-owner — Service Ownership Mapping

> Canonical service-to-team and service-to-on-call mapping, with auto-detection of ownership gaps after reorgs. Without this, alert routing and responsible-team attribution become guesswork. v1.4 adds HR-signal and code-commit-signal sourcing for proactive ownership drift detection.

| Level | Criteria |
|---|---|
| L1 | Service-to-team mapping documented (manual); contact list maintained. |
| L2 | Canonical ownership API; on-call rotation mapping; coverage ≥ 0.80. |
| L3 | Ownership-gap auto-detection; reorganization-trigger workflow; HR-signal sync (departures, role changes) active; coverage ≥ 0.95. |
| L4 | Ownership freshness max age ≤ 30 days; ownership-gap auto-detection recall ≥ 0.95; code-commit-signal sync ratifies declared ownership; coverage ≥ 0.99. |

**Coverage Denominator**: All services in `reg.svc-catalog`.
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `manual_ownership_doc_exists AND contact_list_exists` | `ownership_api_exists AND oncall_mapping_exists AND coverage >= 0.80` | `ownership_gap_detection_active AND reorg_trigger_workflow_exists AND hr_signal_sync_active AND coverage >= 0.95` | `ownership_freshness_max_age_days <= 30 AND gap_detection_recall >= 0.95 AND commit_signal_ratification_active AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Maintain canonical service-to-owning-team mapping with API access | reg.svc-owner.01 | reg.svc-catalog.01 |
| Maintain service-to-on-call-rotation mapping | reg.svc-owner.02 | reg.svc-owner.01, inc.oncall.01 |
| Auto-detect ownership gaps (services without active owner or with offboarded owner) | reg.svc-owner.03 | reg.svc-owner.01 |
| Trigger ownership review on team reorganization events | reg.svc-owner.04 | reg.svc-owner.03 |
| Sync HR signals (departures, role changes) into ownership-gap detection (NEW v1.4) | reg.svc-owner.05 | reg.svc-owner.03 |
| Ratify declared ownership against code-commit signals (who's actually merging) (NEW v1.4) | reg.svc-owner.06 | reg.svc-owner.05 |

---

#### reg.deployment-map — Service Deployment Mapping

> Canonical map of where each service is actually deployed: environments, clusters, instances, regions, versions. Links service identity (`reg.svc-catalog`) to runtime placement; the runtime topology (`obs.topo`) must reconcile against it.

| Level | Criteria |
|---|---|
| L1 | Per-service deployment record (environment × cluster × version) exists; manually maintained. |
| L2 | Deployment record auto-synced from CI/CD (`chg.cicd`); environment-version table queryable via API; coverage ≥ 0.80 production services. |
| L3 | Real-time deployment record per environment; instance-to-host mapping derivable; runtime-topology reconciliation gate active in `obs.topo`; coverage ≥ 0.95. |
| L4 | Deployment-record freshness max age ≤ 15 minutes; runtime-vs-declared topology drift detection recall ≥ 0.95; coverage ≥ 0.99. |

**Coverage Denominator**: All running production services (cross-checked against `reg.svc-catalog`).
**Decay Window**: 60 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `per_service_deployment_record_exists AND manual_maintenance` | `auto_sync_from_cicd AND env_version_api AND coverage >= 0.80` | `real_time_deployment_record AND instance_to_host_mapping AND topology_reconciliation_gate_active AND coverage >= 0.95` | `deployment_record_freshness_max_age_minutes <= 15 AND topology_drift_detection_recall >= 0.95 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Maintain per-service deployment record: environment × cluster × version × region | reg.deployment-map.01 | reg.svc-catalog.01 |
| Auto-sync deployment record from CI/CD on every deploy | reg.deployment-map.02 | reg.deployment-map.01, chg.cicd.08 |
| Derive instance-to-host mapping per environment | reg.deployment-map.03 | reg.deployment-map.02, plt.cmdb.02 |
| Reconcile trace-derived runtime topology against the declared deployment record; flag drift | reg.deployment-map.04 | reg.deployment-map.03, obs.topo.01 |
| Track deployment-record freshness as a registry SLO | reg.deployment-map.05 | reg.deployment-map.02 |

---

### Layer 11.2: Cross-Domain Controlled Vocabularies

> The taxonomies here — alert types and operational events — are consumed by multiple domains (`inc`, `chg`, `emg`, `obs`). They must be version-aligned across all consumers; a SEV1 in `inc.lifecycle` has to mean exactly the same thing as a SEV1 in `chg.risk`.

#### reg.alert-tax — Alert Type Catalog

> Canonical catalog of alert types — id, severity, owning team, SOP link, SLI mapping — consumed by `obs.alert-def` and `obs.alert-sop`.

| Level | Criteria |
|---|---|
| L1 | Alert type schema documented; manual list. |
| L2 | Searchable alert type registry with API; consumed by `obs.alert-def` and `obs.alert-sop`; coverage ≥ 0.80 active alert rules. |
| L3 | Alert registration enforced as gate for new alert rules; annual taxonomy review; deprecated types tracked; coverage ≥ 0.95. |
| L4 | Alert-type drift detection (rules deployed without registry entry) recall ≥ 0.95; coverage ≥ 0.99. |

**Coverage Denominator**: All deployed alert rules across all observability platforms.
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `alert_type_schema_doc_exists AND manual_alert_list_exists` | `searchable_registry_with_api AND consumed_by_alert_platforms AND coverage >= 0.80` | `alert_registration_gate_active AND annual_taxonomy_review_executed AND coverage >= 0.95` | `alert_drift_detection_recall >= 0.95 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Define canonical alert type schema (id, severity, owning team, SOP link, SLI mapping) | reg.alert-tax.01 | — |
| Maintain searchable alert type registry consumed by `obs.alert-def` and `obs.alert-sop` | reg.alert-tax.02 | reg.alert-tax.01 |
| Annual alert taxonomy review; deprecate stale types | reg.alert-tax.03 | reg.alert-tax.02 |
| Enforce alert registration as gate for new alert rule deployment | reg.alert-tax.04 | reg.alert-tax.02 |

---

#### reg.event-tax — Operational Event Taxonomy

> Cross-domain controlled vocabularies for severity (SEV0–SEV3, pending RFC-2026-002), change types, SOP categories, and maintenance windows. Centralized so consumer domains reference the same versioned definitions.

| Level | Criteria |
|---|---|
| L1 | Each operational taxonomy documented in its consumer domain; not yet centralized. |
| L2 | Centralized taxonomy registry with API; consumer domains reference registry version; coverage ≥ 0.80 of cataloged taxonomies. |
| L3 | Cross-domain consistency check enforced; annual taxonomy review; coverage ≥ 0.95. |
| L4 | Taxonomy version-mismatch detection recall ≥ 0.95; consumer-domain compliance ≥ 0.99; coverage = 1.0. |

**Coverage Denominator**: All operational taxonomies referenced by consumer domains.
**Decay Window**: 365 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `taxonomies_documented_in_consumer_domains` | `centralized_registry_with_api AND consumer_references_registry AND coverage >= 0.80` | `cross_domain_consistency_check_enforced AND annual_taxonomy_review AND coverage >= 0.95` | `version_mismatch_detection_recall >= 0.95 AND consumer_compliance >= 0.99 AND coverage = 1.0` |

| Skill | ID | Requires |
|---|---|---|
| Define and version-manage incident severity taxonomy (SEV0–SEV3, pending RFC-2026-002) consumed by `inc.lifecycle` | reg.event-tax.01 | — |
| Define and version-manage change type taxonomy consumed by `chg.risk` | reg.event-tax.02 | — |
| Define and version-manage SOP category taxonomy consumed by `emg.sop-lib` | reg.event-tax.03 | — |
| Define and version-manage maintenance window policy taxonomy consumed by `chg.risk` | reg.event-tax.04 | — |
| Cross-domain consistency check: ensure `inc`, `chg`, `emg`, `obs` reference the same taxonomy version | reg.event-tax.05 | reg.event-tax.01–04 |

---

### Layer 11.3: Asset & Component Registry

#### reg.component-tax — Component Type Registry

> Canonical schema of infrastructure component types with capacity-metric pointers. Consumed by `cap.registry`, `svc.requirements`, and `prv.pipeline`.

| Level | Criteria |
|---|---|
| L1 | Component type schema documented; manual list. |
| L2 | Machine-readable component-type definitions with capacity-metric pointers; consumed by capacity / delivery; coverage ≥ 0.80. |
| L3 | New component-type registration enforced as gate; annual taxonomy review with capacity team; coverage ≥ 0.95. |
| L4 | Component-type drift detection (instances deployed of unregistered types) recall ≥ 0.95; coverage ≥ 0.99. |

**Coverage Denominator**: All component instances in production (cross-checked against `plt.cmdb`).
**Decay Window**: 365 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `component_type_schema_doc_exists AND manual_component_list_exists` | `machine_readable_definitions AND consumed_by_capacity_and_delivery AND coverage >= 0.80` | `component_registration_gate_active AND annual_review_with_capacity_team AND coverage >= 0.95` | `component_drift_detection_recall >= 0.95 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Define component type schema (ECP/Cache/MQ/Server/DB/ES/USS/Business) with capacity-metric pointer | reg.component-tax.01 | — |
| Maintain machine-readable component-type definitions consumed by `cap.registry`, `svc.requirements`, and `prv.pipeline` | reg.component-tax.02 | reg.component-tax.01 |
| Enforce new component-type registration as gate for capacity onboarding | reg.component-tax.03 | reg.component-tax.02 |
| Annual component taxonomy review coordinated with capacity team | reg.component-tax.04 | reg.component-tax.02 |

---

#### reg.asset-relations — Asset Relationship Schema

> Service-to-component and component-to-infrastructure relationship schema, auto-derived from CMDB and IaC. Per the v1.4 authority matrix, `reg.asset-relations` owns the *derived* graph joining `reg`'s declared identity with `plt.cmdb`'s observed instance state.

| Level | Criteria |
|---|---|
| L1 | Service-to-component and component-to-infrastructure relationship schema documented. |
| L2 | Relationships derivable from CMDB and IaC; freshness defined; coverage ≥ 0.70 of registered services. |
| L3 | Auto-derivation continuous; relationship freshness max age ≤ 24 h; drift alerts active; coverage ≥ 0.95. |
| L4 | Relationship completeness ≥ 0.99 against ground-truth audit; drift-to-correction p95 ≤ 1 h; coverage ≥ 0.99. |

**Coverage Denominator**: All services × component types (cross-product of `reg.svc-catalog` × `reg.component-tax`).
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `relationship_schema_doc_exists` | `derivable_from_cmdb_iac AND freshness_defined AND coverage >= 0.70` | `auto_derivation_continuous AND freshness_max_age_hours <= 24 AND drift_alerts_active AND coverage >= 0.95` | `completeness >= 0.99 AND drift_correction_p95_hours <= 1 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Define service-to-component relationship schema | reg.asset-relations.01 | reg.svc-catalog.01, reg.component-tax.01 |
| Define component-to-infrastructure relationship schema | reg.asset-relations.02 | reg.component-tax.01 |
| Auto-derive relationships from CMDB and IaC; reconcile continuously | reg.asset-relations.03 | reg.asset-relations.01, reg.asset-relations.02, plt.cmdb.02 |
| Validate relationship freshness (max age) and trigger drift alerts | reg.asset-relations.04 | reg.asset-relations.03 |

---

## Domain 8: Platform Engineering & Self-Service (`plt`)

### Layer 8.1: Self-Service Infrastructure Portal

#### plt.idp — Internal Developer Platform (IDP)

> Self-service platform for common infrastructure requests: standard request forms, automated routing, fully automated provisioning post-approval, golden-path templates. SRE leverage rather than SRE ticket queue. Delegates execution to `prv.pipeline` and `prv.portal`.

| Level | Criteria |
|---|---|
| L1 | Standardized resource request forms exist (DB/MQ/ECP/ALB/domain). |
| L2 | Auto-routing to approver; status visible in real time; SLA defined; coverage ≥ 60% standard resource types. |
| L3 | Post-approval end-to-end fully automated provisioning (no manual SRE steps); Golden Path templates; IDP integrated with CMDB/monitoring/cost tooling; toil measured; coverage ≥ 90%. |
| L4 | Toil pct ≤ 0.50; zero-touch provisioning rate ≥ 0.95; recommendation accept rate ≥ 0.70; coverage ≥ 0.99. |

**Coverage Denominator**: All standard resource request types (`reg.component-tax`).
**Decay Window**: 180 days.
**Applicability**: `selected`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `resource_request_forms_exist` | `auto_approver_routing AND real_time_status_visible AND sla_defined AND coverage >= 0.60` | `fully_automated_provisioning AND golden_path_templates_exist AND cmdb_monitoring_cost_integrated AND coverage >= 0.90` | `toil_pct <= 0.50 AND zero_touch_rate >= 0.95 AND recommendation_accept_rate >= 0.70 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Provide self-service request forms for common infra resources | plt.idp.01 | — |
| Automate request routing to approver based on resource type and cost tier | plt.idp.02 | plt.idp.01 |
| Automate end-to-end provisioning after approval: no manual SRE steps | plt.idp.03 | plt.idp.02, prv.pipeline.06 |
| Show request status to requester in real time | plt.idp.04 | plt.idp.01 |
| Define and track SLA for request fulfillment per resource type | plt.idp.05 | plt.idp.04 |
| Provide golden path templates: standard architectures deployable in one action | plt.idp.06 | plt.idp.03, prv.pipeline.06 |
| Integrate IDP with CMDB: auto-register every provisioned resource | plt.idp.07 | plt.idp.03, plt.cmdb.01 |
| Integrate IDP with monitoring: auto-enroll every provisioned resource | plt.idp.08 | plt.idp.03, svc.cluster.06 |
| Integrate IDP with cost tooling: tag and attribute every resource on creation | plt.idp.09 | plt.idp.03, cap.cost.01 |
| Measure SRE toil; target: ≤ 50% of SRE time on operational requests | plt.idp.10 | plt.idp.03 |

---

### Layer 8.2: CMDB & Service Catalog

#### plt.cmdb — Configuration Management Database

> CMDB as the operational source of truth for *observed* instance state in production. Per the v1.4 authority matrix, `plt.cmdb` owns observed state; `reg.*` owns declared identity/taxonomy; `reg.asset-relations` owns the derived graph.

| Level | Criteria |
|---|---|
| L1 | All production services registered with owner/tier/dependencies. |
| L2 | CMDB auto-synced via CI/CD and IaC; stale records auto-detected; coverage ≥ 70% production resources. |
| L3 | CMDB as single source of truth for monitoring/capacity/DR; new records trigger auto-enrollment + alert config + capacity baseline; CMDB coverage as platform SLO; coverage ≥ 95%. |
| L4 | Auto drift-remediation rate ≥ 0.90; CMDB record accuracy ≥ 0.99 against ground-truth audit; coverage = 1.0. |

**Coverage Denominator**: All production resources — compute/network/storage (`reg.asset-relations`).
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `all_prod_services_registered AND ownership_tier_deps_recorded` | `auto_sync_via_cicd_iac AND stale_record_detection_enabled AND coverage >= 0.70` | `cmdb_is_source_of_truth AND new_record_triggers_auto_enrollment AND cmdb_coverage_as_slo AND coverage >= 0.95` | `auto_drift_remediation_rate >= 0.90 AND cmdb_accuracy >= 0.99 AND coverage = 1.0` |

| Skill | ID | Requires |
|---|---|---|
| Register all production services in CMDB with ownership, tier, and dependencies | plt.cmdb.01 | reg.svc-catalog.01, reg.svc-tier.01, reg.svc-owner.01 |
| Keep CMDB in sync via deployment pipelines and IaC: no manual updates | plt.cmdb.02 | plt.cmdb.01, chg.cicd.03 |
| Establish CMDB as source of truth for monitoring, capacity, and DR planning | plt.cmdb.03 | plt.cmdb.02 |
| Auto-detect and flag stale CMDB records | plt.cmdb.04 | plt.cmdb.02 |
| Trigger auto-monitoring, auto-alert config, auto-capacity baseline on new CMDB record | plt.cmdb.05 | plt.cmdb.02, obs.infra.09, obs.alert-def.05 |
| Track CMDB coverage and record accuracy as a platform SLO | plt.cmdb.06 | plt.cmdb.04 |

---

### Layer 8.3: Requirements & Backlog Management

#### plt.req — Requirements Lifecycle

> SRE operational and product requirements pipelined through the same backlog, with consistent priority scoring, RCA-derived auto-generation, and OKR alignment.

| Level | Criteria |
|---|---|
| L1 | Requirement classification exists; centralized backlog. |
| L2 | Priority scoring model consistently applied; ops requirements auto-generated from RCA findings. |
| L3 | SRE operational requirements integrated with product requirements in sprint planning; version management linked; security requirements integrated with compliance audit cycle; OKR alignment tracked. |
| L4 | Priority recommendation accept rate ≥ 0.70; cross-domain pattern recall ≥ 0.80; coverage ≥ 0.99. |

**Coverage Denominator**: All SRE operational and product requirements.
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `requirement_classification_exists AND centralized_backlog_in_jira` | `priority_scoring_model_exists AND ops_requirements_auto_generated_from_rca` | `sre_requirements_in_sprint_planning AND version_requirement_linked AND security_req_compliance_aligned AND okr_tracking_exists` | `priority_recommendation_accept_rate >= 0.70 AND pattern_recall >= 0.80 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Classify requirements: user / ops / security | plt.req.01 | — |
| Maintain centralized backlog in Jira; all requirements tracked as tickets | plt.req.02 | plt.req.01 |
| Apply priority scoring model consistently across requirement types | plt.req.03 | plt.req.02 |
| Auto-generate ops requirements from RCA findings | plt.req.04 | plt.req.02, inc.rca.07 |
| Integrate SRE operational requirements alongside product requirements in sprint planning | plt.req.05 | plt.req.03 |
| Link version management to requirement delivery | plt.req.06 | plt.req.02, chg.cicd.08 |
| Integrate security requirements with compliance audit cycle | plt.req.07 | plt.req.02 |
| Track OKR alignment: requirements map to team-level objectives | plt.req.08 | plt.req.03 |

---

## Domain 12: Provisioning & Operations Platform (`prv`)

> Provisioning is a continuous, multi-layer technical pipeline that serves both new-service onboarding (driven from `svc.requirements`) and ongoing operations. v1.3 separated these from `svc.bootstrap` (deprecated) and `plt.idp` (which now delegates execution here).

### Layer 12.1: Resource Provisioning Pipeline

#### prv.pipeline — Multi-Layer Resource Provisioning

> Technical pipeline that executes resource provisioning per layer (compute, network, storage, middleware, data) from a declarative resource bill, idempotently and with reproducible IaC.

| Level | Criteria |
|---|---|
| L1 | IaC templates exist for at least 2 of 5 resource layers; manual orchestration across layers. |
| L2 | IaC templates cover all 5 layers; pipeline orchestrates across layers from a single resource bill; provisioning recorded in CMDB; coverage ≥ 0.60 of requested resources. |
| L3 | Cross-layer pipeline transactional (all-succeed or full rollback); provisioning idempotent; per-layer status visible in operations portal; coverage ≥ 0.90. |
| L4 | TTFD (time-to-first-provision) p95 ≤ 24 h; zero-touch provisioning rate ≥ 0.95; provisioning-error auto-remediation rate ≥ 0.80; coverage ≥ 0.99. |

**Coverage Denominator**: All provisioning requests across all 5 resource layers (`reg.component-tax`).
**Decay Window**: 180 days.
**Applicability**: `selected`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `iac_templates_for_at_least_two_layers AND manual_cross_layer_orchestration` | `iac_templates_for_all_five_layers AND single_bill_orchestration AND cmdb_audit_trail AND coverage >= 0.60` | `cross_layer_transactional AND idempotent_provisioning AND portal_status_visible AND coverage >= 0.90` | `ttfd_p95_hours <= 24 AND zero_touch_rate >= 0.95 AND auto_remediation_rate >= 0.80 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Provide IaC templates for compute layer (VMs, containers, hosts) | prv.pipeline.01 | reg.component-tax.01 |
| Provide IaC templates for network layer (VPC, subnets, ALB/NLB, domain names) | prv.pipeline.02 | reg.component-tax.01 |
| Provide IaC templates for storage layer (block, object, file) | prv.pipeline.03 | reg.component-tax.01 |
| Provide IaC templates for middleware layer (MQ, cache, search) | prv.pipeline.04 | reg.component-tax.01 |
| Provide IaC templates for data layer (DB, schema, replicas) | prv.pipeline.05 | reg.component-tax.01 |
| Orchestrate cross-layer provisioning from a single resource bill | prv.pipeline.06 | prv.pipeline.01–05 |
| Make cross-layer provisioning transactional: all-succeed or full rollback | prv.pipeline.07 | prv.pipeline.06 |
| Record every provisioned resource in CMDB with full audit trail | prv.pipeline.08 | prv.pipeline.06, plt.cmdb.01 |
| Make provisioning idempotent: re-execution converges to declared state | prv.pipeline.09 | prv.pipeline.06 |

---

#### prv.lifecycle — Resource Lifecycle Operations

> Standardized lifecycle operations on existing resources — expand, modify, replace, decommission — exposed as system workflows. v1.4 adds resource-waste detection within 24 h (B3 decision: replaces v1.2 `svc.bootstrap.04` TBD).

| Level | Criteria |
|---|---|
| L1 | Decommission procedure documented per resource type; manual execution. |
| L2 | Expand / modify / decommission exposed as system workflows for at least 2 of 5 resource layers; coverage ≥ 0.50. |
| L3 | Lifecycle workflows cover all 5 layers; auto-reconciliation with CMDB and `reg.svc-catalog`; orphan detection active; resource-waste detection within 24 h; coverage ≥ 0.90. |
| L4 | Lifecycle-event p95 ≤ 2 h; orphan-resource detection precision ≥ 0.95; coverage ≥ 0.99. |

**Coverage Denominator**: All resources eligible for lifecycle operations.
**Decay Window**: 180 days.
**Applicability**: `selected`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `decommission_procedure_documented_per_type AND manual_execution` | `lifecycle_workflows_for_at_least_two_layers AND coverage >= 0.50` | `lifecycle_workflows_all_five_layers AND auto_reconcile_after_event AND orphan_detection_active AND resource_waste_detection_active AND coverage >= 0.90` | `lifecycle_event_p95_hours <= 2 AND orphan_detection_precision >= 0.95 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Expose resource-expansion as a self-service workflow for each resource layer | prv.lifecycle.01 | prv.pipeline.06 |
| Expose resource-modification as a workflow with diff preview | prv.lifecycle.02 | prv.lifecycle.01 |
| Expose resource-replacement as a workflow with cutover plan | prv.lifecycle.03 | prv.lifecycle.01 |
| Expose resource-decommissioning as a workflow with explicit confirmation gates | prv.lifecycle.04 | prv.lifecycle.01 |
| Auto-reconcile every lifecycle event back to CMDB and service catalog | prv.lifecycle.05 | prv.lifecycle.01–04, plt.cmdb.02 |
| Detect orphaned resources from incomplete decommissions; surface for cleanup | prv.lifecycle.06 | prv.lifecycle.04, reg.asset-relations.03 |
| Detect resource waste within 24 h (replaces v1.2 `svc.bootstrap.04`) (NEW v1.4) | prv.lifecycle.07 | prv.lifecycle.06, cap.inspect.03 |

---

### Layer 12.2: Operations Platform Surface

#### prv.portal — Operations Portal

> Single operator-facing surface through which all resource-level actions are issued. Every action goes through the portal so authorization (`prv.permissions`), audit, and workflow apply uniformly. Replaces ad-hoc SSH/CLI access.

| Level | Criteria |
|---|---|
| L1 | Centralized operations portal exists for at least one resource layer; SSH / direct CLI tolerated for the rest. |
| L2 | Portal covers all 5 resource layers; ad-hoc CLI access deprecated for routine operations; every action audited; coverage ≥ 0.60. |
| L3 | Manual approvals modeled as portal workflow steps (not out-of-band IM messages); status traceable end-to-end; CLI/SSH escape hatch logged and reviewed monthly; coverage ≥ 0.90. |
| L4 | Portal action availability ≥ 0.999; CLI/SSH bypass rate < 0.05; visual workflow composition operational; coverage ≥ 0.99. |

**Coverage Denominator**: All resource-level operational actions across all 5 resource layers.
**Decay Window**: 90 days.
**Applicability**: `selected`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `portal_exists_for_at_least_one_layer AND cli_ssh_tolerated_elsewhere` | `portal_covers_all_five_layers AND cli_deprecated_for_routine AND every_action_audited AND coverage >= 0.60` | `manual_approvals_modeled_as_workflow_steps AND end_to_end_status_traceable AND cli_bypass_logged_and_reviewed AND coverage >= 0.90` | `portal_availability >= 0.999 AND cli_ssh_bypass_rate < 0.05 AND visual_workflow_composition_active AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Provide a single operations portal (UI + API) for all resource-level actions | prv.portal.01 | — |
| Surface all 5 resource layers through the portal | prv.portal.02 | prv.portal.01, prv.pipeline.06 |
| Model manual approvals as portal workflow steps with state and audit | prv.portal.03 | prv.portal.01 |
| Record every portal action with actor, timestamp, before/after state, in an audit log | prv.portal.04 | prv.portal.01 |
| Deprecate ad-hoc CLI/SSH for routine operations; log and review residual bypasses monthly | prv.portal.05 | prv.portal.04 |
| Expose portal API for automation, skill-driven SOPs, and integration with self-service flows | prv.portal.06 | prv.portal.01 |

---

### Layer 12.3: Operational Authorization

#### prv.permissions — Operational Permissions on Resources

> Authorization model for *who can do what on which resources* at the operational layer. Distinct from `sec.iam` (identity / login). v1.4 extends enforcement beyond the portal entry point and adds break-glass workflow.

| Level | Criteria |
|---|---|
| L1 | Role-based permission matrix documented; applied by convention. |
| L2 | Permission model enforced by the operations portal; role assignments tied to service ownership (`reg.svc-owner`); coverage ≥ 0.60 of action types. |
| L3 | Permission model versioned; permission grant on privileged actions requires approval; periodic permission audit; downstream enforcement at resource layer (not only portal); coverage ≥ 0.90. |
| L4 | Privileged-action coverage = 1.0; permission-drift detection (declared vs effective) recall ≥ 0.95; permission-grant freshness ≤ 90 days for privileged actions; break-glass workflow with expiry + after-action review operational; coverage ≥ 0.99. |

**Coverage Denominator**: All operational action types × resource types.
**Decay Window**: 90 days.
**Applicability**: `selected`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `role_permission_matrix_doc_exists AND convention_based_enforcement` | `portal_enforces_permissions AND ownership_drives_role_assignment AND coverage >= 0.60` | `permission_model_versioned AND privileged_grant_requires_approval AND periodic_audit_executed AND downstream_resource_enforcement AND coverage >= 0.90` | `privileged_action_coverage = 1.0 AND permission_drift_recall >= 0.95 AND grant_freshness_max_days <= 90 AND breakglass_workflow_active AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Define role-based permission matrix: action × resource type × role | prv.permissions.01 | reg.component-tax.01 |
| Enforce permission checks at the operations portal entry point | prv.permissions.02 | prv.permissions.01, prv.portal.01 |
| Tie role assignments to service ownership records | prv.permissions.03 | prv.permissions.02, reg.svc-owner.01 |
| Require approval workflow for permission grant on privileged resource actions | prv.permissions.04 | prv.permissions.02 |
| Audit permission grants periodically; flag stale or orphaned grants | prv.permissions.05 | prv.permissions.04 |
| Detect drift between declared permissions and effective access | prv.permissions.06 | prv.permissions.02 |
| Downstream enforcement at resource layer for CLI/CI-CD/API/cloud-console paths (NEW v1.4) | prv.permissions.07 | prv.permissions.02 |
| Operate break-glass workflow with expiry + mandatory after-action review (NEW v1.4) | prv.permissions.08 | prv.permissions.07 |

---

## Domain 13: Knowledge & Documentation (`kb`)  *(NEW v1.4)*

> **Why this domain exists.** Knowledge artifacts existed scattered across `emg.sop-lib` (SOPs), `inc.oncall.03/07` and `rel.dr.02` (runbooks), `inc.rca.04` and `inc.postmortem.04` (postmortems). Cross-corpus search, knowledge graph, doc-health monitoring, and a RAG-ready substrate for LLM consumption were all absent. Stale docs are a leading indicator of operational decay; and every AI-acceptance gate elsewhere in the catalog implicitly depends on a high-quality knowledge base. `kb` makes both first-class.

### Layer 13.1: Authoring & Lifecycle

#### kb.authoring — Authoring Standards & Templates

> Templates per doc type (SOP, runbook, postmortem, ADR, design doc, onboarding guide) with required-field schemas, peer-review workflow, ownership assignment at authoring time.

| Level | Criteria |
|---|---|
| L1 | Doc type catalog exists; templates documented for at least 2 doc types. |
| L2 | Standardized templates for all major doc types; required-field schema per type; peer-review workflow enforced; ownership assigned at authoring time; coverage ≥ 0.60 of new docs. |
| L3 | CI gate: missing required fields blocks publish; templates versioned and change-managed; AI-assisted drafting available with mandatory human review; coverage ≥ 0.90. |
| L4 | AI-draft acceptance rate ≥ 0.50 paired with blind-sample reviewer agreement ≥ 0.80; template-drift detection active; coverage ≥ 0.99. |

**Coverage Denominator**: All newly-authored operational docs.
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `doc_type_catalog_exists AND templates_for_at_least_two_types` | `standardized_templates_all_major_types AND required_field_schema AND peer_review_workflow AND ownership_at_authoring AND coverage >= 0.60` | `ci_gate_missing_fields_blocks_publish AND templates_versioned AND ai_assisted_drafting_with_review AND coverage >= 0.90` | `ai_draft_acceptance >= 0.50 AND blind_sample_reviewer_agreement >= 0.80 AND template_drift_detection_active AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Define doc type catalog (SOP / runbook / postmortem / ADR / design doc / onboarding) with required-field schema per type | kb.authoring.01 | — |
| Standardize templates per doc type; version-control them | kb.authoring.02 | kb.authoring.01 |
| Enforce peer review before publish; record review trail | kb.authoring.03 | kb.authoring.02 |
| Assign ownership (service × team) at authoring time; tie to `reg.svc-owner` | kb.authoring.04 | kb.authoring.02, reg.svc-owner.01 |
| CI gate: missing required-field schema blocks publish | kb.authoring.05 | kb.authoring.02 |
| Provide AI-assisted drafting with mandatory human review and citation | kb.authoring.06 | kb.authoring.02, kb.rag.03 |

---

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
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `review_cadence_documented AND ownership_recorded` | `lifecycle_states_defined AND review_cadence_enforced AND coverage >= 0.60` | `auto_transition_to_decaying AND deprecation_workflow_with_replacement AND ownership_reconciled AND coverage >= 0.90` | `freshness_within_review_cadence_plus_10pct AND ownership_gap_recall >= 0.95 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Define per-doc-type review cadence (e.g., runbook 90d, ADR 365d) | kb.lifecycle.01 | kb.authoring.01 |
| Define doc lifecycle states: Draft / Published / Decaying / Deprecated / Archived | kb.lifecycle.02 | kb.lifecycle.01 |
| Auto-transition docs to `Decaying` after review window | kb.lifecycle.03 | kb.lifecycle.02 |
| Operate deprecation workflow with required replacement-doc linkage | kb.lifecycle.04 | kb.lifecycle.02 |
| Reconcile doc ownership against `reg.svc-owner`; flag gaps | kb.lifecycle.05 | kb.lifecycle.02, reg.svc-owner.03 |
| Archive obsolete docs without dropping URLs (HTTP redirect to replacement) | kb.lifecycle.06 | kb.lifecycle.04 |

---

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
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `per_corpus_search_exists` | `cross_corpus_search_unified AND per_corpus_attribution AND coverage >= 0.60` | `search_embedded_in_operational_surfaces AND top_k_click_through_tracked AND coverage >= 0.90` | `search_p95_latency_ms < 500 AND top3_accept_rate >= 0.70 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Aggregate all operational knowledge corpora under cross-corpus search | kb.search.01 | kb.authoring.02 |
| Implement unified relevance ranking with per-corpus attribution | kb.search.02 | kb.search.01 |
| Embed search into alert page (search by alert id, service, symptom) | kb.search.03 | kb.search.01, obs.alert-def.05 |
| Embed search into incident timeline and service dashboard | kb.search.04 | kb.search.01, obs.dash.03 |
| Maintain labeled query set; audit top-k accept rate quarterly | kb.search.05 | kb.search.02 |
| Track p95 search latency as a KM SLO | kb.search.06 | kb.search.01 |

---

#### kb.graph — Knowledge Graph

> Knowledge graph linking doc ↔ service ↔ alert ↔ incident ↔ component. The structural counterpart to `obs.topo` (runtime topology) and `reg.asset-relations` (declared relationships) — covering the *documentation* graph those two don't.

| Level | Criteria |
|---|---|
| L1 | Manual mapping of services to docs. |
| L2 | Doc-to-service mapping auto-derived from doc metadata + `reg.svc-catalog`; alert-to-runbook linkage already provided via `obs.alert-sop`; coverage ≥ 0.70 of docs. |
| L3 | Auto-linking across doc ↔ service ↔ alert ↔ incident ↔ recent change; navigation from any service surfaces all linked docs; orphan-doc detection active; coverage ≥ 0.90. |
| L4 | Graph completeness ≥ 0.95 against ground-truth audit; orphan-doc detection recall ≥ 0.90; coverage ≥ 0.99. |

**Coverage Denominator**: All operational docs × related services / alerts / incidents.
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `manual_doc_service_mapping_exists` | `doc_to_service_mapping_auto_derived AND alert_runbook_linkage_via_alert_sop AND coverage >= 0.70` | `auto_linking_across_doc_service_alert_incident AND navigation_surfaces_linked_docs AND orphan_doc_detection_active AND coverage >= 0.90` | `graph_completeness >= 0.95 AND orphan_doc_recall >= 0.90 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Define knowledge-graph schema (doc ↔ service ↔ alert ↔ incident edges) | kb.graph.01 | kb.authoring.02, reg.svc-catalog.01 |
| Auto-derive doc-to-service mapping from doc metadata | kb.graph.02 | kb.graph.01, kb.authoring.04 |
| Auto-link runbooks to alert types via `obs.alert-sop` | kb.graph.03 | kb.graph.02, obs.alert-sop.01 |
| Auto-link postmortems to incidents and affected services | kb.graph.04 | kb.graph.02, inc.postmortem.04 |
| Surface graph-aware navigation from any service to all related docs | kb.graph.05 | kb.graph.03, kb.graph.04 |
| Detect orphaned docs (no service / alert / incident link); flag for review | kb.graph.06 | kb.graph.05 |

---

### Layer 13.3: Quality & RAG-Readiness

#### kb.health — Documentation Health

> Continuous health monitoring of the knowledge base — staleness, link rot, contradiction detection, ownership gaps. Stale docs are a leading indicator of operational decay; this capability makes that decay visible before it surfaces as an incident MTTR regression.

| Level | Criteria |
|---|---|
| L1 | Manual doc-health review on periodic cadence. |
| L2 | Auto-staleness detection against per-doc-type review cadence; link-rot scanning (internal + external); coverage ≥ 0.60 of corpora. |
| L3 | Contradiction detection across docs (same procedure described differently; deprecated procedures still referenced); doc-health score per service in service dashboard; auto-ticket on degradation; coverage ≥ 0.90. |
| L4 | Contradiction-detection recall ≥ 0.80 on labeled set; staleness-to-remediation p95 ≤ 30 days; doc-health-to-incident-MTTR correlation tracked; coverage ≥ 0.99. |

**Coverage Denominator**: All published operational docs.
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `manual_doc_health_review_cadence_exists` | `auto_staleness_detection AND link_rot_scanning AND coverage >= 0.60` | `contradiction_detection_active AND doc_health_score_per_service AND auto_ticket_on_degradation AND coverage >= 0.90` | `contradiction_detection_recall >= 0.80 AND staleness_to_remediation_p95_days <= 30 AND doc_health_mttr_correlation_tracked AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Scan for stale docs (last-modified beyond review-cadence threshold) | kb.health.01 | kb.lifecycle.03 |
| Detect link rot: broken internal and external links | kb.health.02 | kb.search.01 |
| Detect contradictions across docs (same procedure described differently) | kb.health.03 | kb.search.01, kb.rag.02 |
| Surface doc-health score per service in service dashboard | kb.health.04 | kb.health.01, kb.health.02, obs.dash.04 |
| Auto-create ticket for remediation when health score degrades | kb.health.05 | kb.health.04, plt.req.02 |
| Track doc-health-to-incident-MTTR correlation as an outcome metric | kb.health.06 | kb.health.04, inc.lifecycle.07 |

---

#### kb.rag — RAG-Ready Knowledge Base

> The knowledge base curated for LLM / RAG consumption: structured chunks, embedding pipeline, retrieval evaluation against a labeled QA set, source-citation enforcement, hallucination-rate auditing. The substrate every AI-acceptance gate in the catalog implicitly depends on.

| Level | Criteria |
|---|---|
| L1 | Knowledge corpora exportable to LLM-readable format (markdown / structured chunks). |
| L2 | Embedding pipeline operational; chunks generated per doc; embedding freshness tracked; coverage ≥ 0.60 of operational corpora. |
| L3 | Retrieval evaluated on labeled QA set; embedding freshness max age ≤ 7 days; RAG outputs cite source documents with traceable URIs; coverage ≥ 0.90. |
| L4 | Retrieval top-3 accuracy ≥ 0.85 on labeled QA set audited quarterly; hallucination rate (cited claims not in source) ≤ 0.05; coverage ≥ 0.99. |

**Coverage Denominator**: All operational knowledge corpora intended for AI consumption.
**Decay Window**: 60 days (tighter because embeddings drift fast).
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `corpora_exportable_to_llm_readable_format` | `embedding_pipeline_operational AND chunks_generated AND embedding_freshness_tracked AND coverage >= 0.60` | `retrieval_evaluated_on_labeled_qa_set AND embedding_freshness_max_age_days <= 7 AND rag_outputs_cite_sources AND coverage >= 0.90` | `retrieval_top3_accuracy >= 0.85 AND hallucination_rate <= 0.05 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Export all operational corpora to LLM-readable structured format | kb.rag.01 | kb.authoring.02 |
| Run embedding pipeline with versioned models and reproducible chunking | kb.rag.02 | kb.rag.01 |
| Track embedding freshness max age as a RAG SLO | kb.rag.03 | kb.rag.02 |
| Maintain labeled QA evaluation set; audit retrieval accuracy quarterly | kb.rag.04 | kb.rag.02 |
| Enforce source citation in all RAG outputs; require traceable URIs | kb.rag.05 | kb.rag.04 |
| Audit hallucination rate (cited claims not in source) on rolling sample | kb.rag.06 | kb.rag.05 |

---

## Domain 14: Business Health Mapping (`biz`)  *(NEW v1.4)*

> **Why this domain exists.** The catalog rated infra, services, and reliability but had no horizontal layer connecting technical SLO movement to business outcomes. `rel.slo.09` ("Tie SLOs to business outcomes") was buried at skill granularity. Without a business-value spine, SRE work that doesn't show up on a business dashboard gets cut first during budget pressure, and "we lost $X in 30 min" lands differently than "MTTR was 30 min." The org-level NOC (Network Operations Center) already aligns technical ↔ business SLO at the company level; `biz` codifies and rates that alignment per workspace.

### Layer 14.1: Service-Outcome Mapping

#### biz.metric-map — Service-to-Business-Metric Mapping

> Every T0/T1 service mapped to a named business metric (GMV, transactions, retention, etc.). The mapping that lets technical SLO movement translate into business impact and vice versa.

| Level | Criteria |
|---|---|
| L1 | Manual mapping document; at least one T0 service has a named business metric. |
| L2 | Mapping owned by NOC; coverage ≥ 0.60 T0/T1 services; mappings versioned. |
| L3 | Mapping auto-derived where possible from product taxonomy; quarterly review with product + finance; coverage ≥ 0.90 T0/T1. |
| L4 | Mapping accuracy validated against post-incident business-impact reality; freshness ≤ 30 days; coverage = 1.0 T0/T1, ≥ 0.80 T2. |

**Coverage Denominator**: All T0/T1 services in `reg.svc-tier`.
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `manual_mapping_document_exists AND at_least_one_t0_mapped` | `mapping_owned_by_noc AND versioned AND coverage_t0t1 >= 0.60` | `mapping_auto_derived_where_possible AND quarterly_review_with_product_finance AND coverage_t0t1 >= 0.90` | `mapping_accuracy_validated_post_incident AND freshness_max_age_days <= 30 AND t0t1_coverage = 1.0 AND t2_coverage >= 0.80` |

| Skill | ID | Requires |
|---|---|---|
| Define business-metric taxonomy in partnership with NOC | biz.metric-map.01 | — |
| Map T0 services to business metrics; document attribution method | biz.metric-map.02 | biz.metric-map.01, reg.svc-tier.01 |
| Map T1 services to business metrics | biz.metric-map.03 | biz.metric-map.02 |
| Version-manage mappings; require approval for mapping changes | biz.metric-map.04 | biz.metric-map.03 |
| Validate mapping accuracy against post-incident business-impact data | biz.metric-map.05 | biz.metric-map.04, inc.postmortem.02 |

---

#### biz.health-dash — Real-Time Business Health Dashboard

> Real-time business-metric ingestion and dashboard alongside technical SLO dashboards. The view that lets leadership and on-call answer "is the business healthy right now?" — not "is the system healthy right now?"

| Level | Criteria |
|---|---|
| L1 | Manual business-health dashboard exists; refreshed daily/weekly. |
| L2 | Real-time business-metric ingestion; per-T0-service dashboard; coverage ≥ 0.70 T0. |
| L3 | Joint technical-SLO + business-metric view; auto-correlation visible during incidents; coverage ≥ 0.90 T0/T1. |
| L4 | Refresh latency ≤ 5 minutes; correlation Spearman ≥ 0.70 between SLO movements and business metrics; coverage ≥ 0.99 T0/T1. |

**Coverage Denominator**: All T0/T1 services with mapped business metrics.
**Decay Window**: 90 days.
**Applicability**: `org-only` (one dashboard, not per-platform).
**Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `manual_business_health_dashboard_exists` | `realtime_business_metric_ingestion AND per_t0_dashboard AND t0_coverage >= 0.70` | `joint_slo_business_view AND auto_correlation_visible AND t0t1_coverage >= 0.90` | `refresh_latency_minutes <= 5 AND slo_business_correlation_spearman >= 0.70 AND t0t1_coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Build real-time business-metric ingestion pipeline | biz.health-dash.01 | biz.metric-map.02 |
| Publish per-service business-health dashboard | biz.health-dash.02 | biz.health-dash.01 |
| Joint-view technical SLO + business metrics on single dashboard | biz.health-dash.03 | biz.health-dash.02, rel.slo.04 |
| Surface SLO-business correlation in incident timeline | biz.health-dash.04 | biz.health-dash.03, inc.lifecycle.07 |
| Track refresh latency as a `biz` SLO | biz.health-dash.05 | biz.health-dash.02 |

---

### Layer 14.2: Impact Quantification

#### biz.incident-impact — Business Impact Quantification

> Quantify incident impact in business units (revenue, users affected, transactions lost) — not only error budget consumed. The metric leadership reads when MTTR alone doesn't communicate severity.

| Level | Criteria |
|---|---|
| L1 | P1/P2 (SEV0/SEV1) postmortems include qualitative business-impact statement. |
| L2 | Quantitative business-impact field required for SEV0/SEV1; auto-computed where possible from `biz.metric-map`. |
| L3 | Impact correlated with error-budget consumption; cross-incident impact patterns surfaced quarterly; coverage ≥ 0.90 SEV0/SEV1. |
| L4 | Auto-quantification precision ≥ 0.80 vs ground truth (finance-validated post-incident); coverage = 1.0 SEV0/SEV1. |

**Coverage Denominator**: All SEV0/SEV1 incidents.
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `qualitative_impact_statement_required_for_sev0sev1` | `quantitative_impact_required AND auto_compute_where_possible` | `impact_correlated_with_error_budget AND quarterly_pattern_review AND sev0sev1_coverage >= 0.90` | `auto_quantification_precision >= 0.80 AND sev0sev1_coverage = 1.0` |

| Skill | ID | Requires |
|---|---|---|
| Require qualitative business-impact statement in every SEV0/SEV1 postmortem | biz.incident-impact.01 | inc.postmortem.01 |
| Require quantitative business-impact field on SEV0/SEV1 incidents | biz.incident-impact.02 | biz.incident-impact.01, biz.metric-map.02 |
| Auto-compute impact from business-metric pipeline during incident | biz.incident-impact.03 | biz.incident-impact.02, biz.health-dash.01 |
| Correlate impact with error-budget consumption per incident | biz.incident-impact.04 | biz.incident-impact.02, rel.slo.05 |
| Surface cross-incident impact patterns quarterly | biz.incident-impact.05 | biz.incident-impact.04, inc.postmortem.05 |

---

### Layer 14.3: Business-Aware Operations

#### biz.change-calendar — Business-Cycle-Aware Change Windows

> Block deploys and risky changes around business-critical events (payroll, peak commerce hours, regulatory cycles). The catalog already had change windows (`chg.risk`); `biz.change-calendar` adds business-cycle awareness.

| Level | Criteria |
|---|---|
| L1 | Manual list of business-critical dates maintained. |
| L2 | Change-window policy references business calendar; coverage ≥ 0.70 high-risk changes. |
| L3 | Auto-block of high-risk changes during business-critical windows; pre-window notification cadence; coverage ≥ 0.95. |
| L4 | Auto-suggest alternative windows; window-skip rate (changes pushed despite calendar) < 0.05 with business sign-off; coverage ≥ 0.99. |

**Coverage Denominator**: All high-risk changes (per `chg.risk`).
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `manual_business_critical_date_list_exists` | `change_window_policy_references_business_calendar AND coverage >= 0.70` | `auto_block_high_risk_during_business_windows AND pre_window_notification AND coverage >= 0.95` | `auto_suggest_alternative_windows AND window_skip_rate < 0.05 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Maintain list of business-critical dates (payroll, peak commerce, regulatory) | biz.change-calendar.01 | — |
| Integrate business calendar into `chg.risk` change-window policy | biz.change-calendar.02 | biz.change-calendar.01, chg.risk.02 |
| Auto-block high-risk changes during business-critical windows | biz.change-calendar.03 | biz.change-calendar.02 |
| Send pre-window notification to affected teams | biz.change-calendar.04 | biz.change-calendar.03 |
| Auto-suggest alternative deployment windows when calendar blocks | biz.change-calendar.05 | biz.change-calendar.04 |

---

#### biz.outcome-trace — Technical SLO ↔ Business KPI Correlation

> Measured correlation between SLO movement and business outcome movement. The signal that tells reliability work whether it's actually moving the business.

| Level | Criteria |
|---|---|
| L1 | Periodic manual analysis of SLO-vs-business correlation. |
| L2 | Automated correlation analysis monthly; per-T0-service correlation tracked. |
| L3 | SLO updates informed by business correlation; quarterly review with product; coverage ≥ 0.90 T0/T1. |
| L4 | Real-time correlation tracking; correlation-based SLO target recommendations issued; recommendation accept rate ≥ 0.50; coverage ≥ 0.99 T0/T1. |

**Coverage Denominator**: All T0/T1 services with mapped business metrics.
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `periodic_manual_correlation_analysis_exists` | `automated_correlation_monthly AND per_t0_correlation_tracked` | `slo_updates_informed_by_correlation AND quarterly_review_with_product AND t0t1_coverage >= 0.90` | `realtime_correlation_tracking AND recommendation_accept_rate >= 0.50 AND t0t1_coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Run periodic SLO-vs-business correlation analysis | biz.outcome-trace.01 | biz.health-dash.03, rel.slo.05 |
| Automate monthly correlation runs per T0 service | biz.outcome-trace.02 | biz.outcome-trace.01 |
| Inform SLO target adjustments with correlation evidence | biz.outcome-trace.03 | biz.outcome-trace.02, rel.slo.08 |
| Issue real-time correlation alerts on degradation | biz.outcome-trace.04 | biz.outcome-trace.02 |
| Track correlation-recommendation accept rate as outcome metric | biz.outcome-trace.05 | biz.outcome-trace.03 |

---

## Domain 15: AIOps (`aio`)  *(NEW v1.4)*

> **Why this domain exists.** AI shows up scattered across L4 gates of unrelated capabilities (postmortem AI-draft, alert-SOP recommendation, log-quality auto-correction). The discipline that makes those gates actually work — prompt engineering management, model evaluation, drift monitoring, fallback strategies — had no home. Without `aio`, the framework collects AI metrics without the engineering practice that produces good AI. `kb.rag` provides the *substrate*; `aio` provides the *application layer*.
>
> **Dependency gate.** `aio.*` L1 rating requires `kb.rag` ≥ L2 (without labeled corpus, there's nothing to evaluate against).

### Layer 15.1: Model Engineering

#### aio.prompt — Prompt Engineering Management

> Prompt versioning, testing, change management. Prompts are code; treat them like code.

| Level | Criteria |
|---|---|
| L1 | Prompts inline in code; manual review at code-review time. |
| L2 | Prompts versioned in a registry; prompt registry queryable; coverage ≥ 0.60 AI-driven gates. |
| L3 | Prompt changes go through CI eval gate (against labeled set); A/B testing supported; coverage ≥ 0.90. |
| L4 | Prompt-regression auto-detection; eval-against-baseline gate enforced before promotion; coverage ≥ 0.99. |

**Coverage Denominator**: All prompts driving AI-acceptance gates across the catalog.
**Decay Window**: 90 days.
**Applicability**: `selected`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `prompts_inline_in_code AND code_review_at_change` | `prompts_versioned_in_registry AND queryable AND coverage >= 0.60` | `ci_eval_gate_on_prompt_changes AND ab_testing_supported AND coverage >= 0.90` | `prompt_regression_auto_detection AND eval_baseline_gate_enforced AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Define prompt registry schema (version, owner, target capability, eval set) | aio.prompt.01 | — |
| Version-manage all production prompts | aio.prompt.02 | aio.prompt.01 |
| Run prompt-change CI eval gate against labeled set | aio.prompt.03 | aio.prompt.02, aio.eval.02 |
| Support A/B testing of prompt variants in production | aio.prompt.04 | aio.prompt.03 |
| Auto-detect prompt regressions post-deployment | aio.prompt.05 | aio.prompt.04 |

---

#### aio.eval — Model Evaluation Pipelines

> Labeled eval sets per AI-driven capability, eval runs on every model/prompt change, CI gates on regressions. The discipline that makes "L4 AI-acceptance ≥ 0.50" trustworthy.

| Level | Criteria |
|---|---|
| L1 | Ad-hoc model evaluation. |
| L2 | Labeled eval set per AI-driven capability; runs on every model/prompt change. |
| L3 | CI gate blocks regressions; eval set freshness < 90 days; coverage ≥ 0.90 AI-driven gates. |
| L4 | Auto eval-set augmentation; eval coverage ≥ 0.99; eval-vs-production-outcome correlation ≥ 0.80. |

**Coverage Denominator**: All AI-driven gates in the catalog.
**Decay Window**: 90 days.
**Applicability**: `selected`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `ad_hoc_evaluation` | `labeled_eval_set_per_capability AND runs_on_change` | `ci_gate_blocks_regression AND eval_set_freshness_days < 90 AND coverage >= 0.90` | `auto_eval_set_augmentation AND coverage >= 0.99 AND eval_vs_prod_correlation >= 0.80` |

| Skill | ID | Requires |
|---|---|---|
| Maintain labeled eval set per AI-driven capability | aio.eval.01 | kb.rag.04 |
| Run eval on every model or prompt change | aio.eval.02 | aio.eval.01 |
| Gate CI pipeline on eval regression | aio.eval.03 | aio.eval.02 |
| Refresh eval set on rolling 90-day cadence | aio.eval.04 | aio.eval.01 |
| Augment eval set from production samples (with reviewer validation) | aio.eval.05 | aio.eval.04 |

---

#### aio.drift — Model Drift Monitoring

> Performance-drift detection on production traffic. Models silently degrade as input distributions shift; this capability catches it before it shows up as a bad recommendation accepted by a stressed on-call.

| Level | Criteria |
|---|---|
| L1 | Manual periodic spot-checks of model outputs. |
| L2 | Production output sampling; metric drift detection per AI-driven capability. |
| L3 | Drift alerts fire on > 5% degradation; auto-revert to last-known-good model; coverage ≥ 0.90. |
| L4 | Drift prediction horizon ≥ 7 days; auto-retrain trigger precision ≥ 0.85; coverage ≥ 0.99. |

**Coverage Denominator**: All AI-driven gates in production.
**Decay Window**: 90 days.
**Applicability**: `selected`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `manual_periodic_spot_checks` | `production_output_sampling AND metric_drift_detection_per_capability` | `drift_alerts_on_5pct_degradation AND auto_revert_to_lkg AND coverage >= 0.90` | `drift_prediction_horizon_days >= 7 AND auto_retrain_trigger_precision >= 0.85 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Sample production model outputs continuously | aio.drift.01 | aio.eval.02 |
| Detect drift per AI-driven capability (accuracy, FPR, distribution shift) | aio.drift.02 | aio.drift.01 |
| Fire drift alert on > 5% degradation | aio.drift.03 | aio.drift.02 |
| Auto-revert to last-known-good model on alert | aio.drift.04 | aio.drift.03 |
| Predict drift horizon from input-distribution trends | aio.drift.05 | aio.drift.02 |

---

### Layer 15.2: Resilience

#### aio.fallback — Fallback Strategies When Model Wrong

> Graceful degradation when AI confidence is low or output is rejected. The "what happens if the model is wrong" capability — distinct from drift (which assumes the model was right but isn't anymore).

| Level | Criteria |
|---|---|
| L1 | Manual override paths documented per AI-driven capability. |
| L2 | Auto-fallback when confidence below threshold; coverage ≥ 0.60 AI-driven gates. |
| L3 | Graceful degradation paths tested; fallback-trigger metric tracked; coverage ≥ 0.90. |
| L4 | Fallback success rate ≥ 0.95; user-perceived-degradation rate < 0.02; coverage ≥ 0.99. |

**Coverage Denominator**: All AI-driven gates.
**Decay Window**: 180 days.
**Applicability**: `selected`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `manual_override_paths_documented` | `auto_fallback_on_low_confidence AND coverage >= 0.60` | `degradation_paths_tested AND fallback_trigger_metric_tracked AND coverage >= 0.90` | `fallback_success_rate >= 0.95 AND user_perceived_degradation < 0.02 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Document manual override path per AI-driven capability | aio.fallback.01 | — |
| Implement auto-fallback when model confidence below threshold | aio.fallback.02 | aio.fallback.01 |
| Test graceful-degradation paths regularly | aio.fallback.03 | aio.fallback.02 |
| Track fallback-trigger rate as a quality signal | aio.fallback.04 | aio.fallback.02 |
| Measure user-perceived-degradation during fallback | aio.fallback.05 | aio.fallback.03 |

---

### Layer 15.3: Quality Auditing

#### aio.quality — AI Output Quality Auditing

> Blind-sample reviewer agreement, retroactive error rate, outcome correlation. Home for the C2 AI-quality gates that pair with every AI-acceptance gate elsewhere in the catalog.

| Level | Criteria |
|---|---|
| L1 | Periodic spot-check by domain expert. |
| L2 | Labeled blind-sample audit quarterly; per AI-acceptance gate paired with quality metric. |
| L3 | Audit cadence ≥ monthly; reviewer-agreement metric tracked; retroactive-error rate measured; coverage ≥ 0.90 AI-acceptance gates. |
| L4 | Reviewer agreement ≥ 0.80; outcome correlation Spearman ≥ 0.70; hallucination rate ≤ 0.05; coverage ≥ 0.99. |

**Coverage Denominator**: All AI-acceptance gates across the catalog.
**Decay Window**: 90 days.
**Applicability**: `selected`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `periodic_spot_check_by_expert` | `blind_sample_audit_quarterly AND paired_with_acceptance_gates` | `audit_cadence_monthly AND reviewer_agreement_tracked AND retroactive_error_rate_measured AND coverage >= 0.90` | `reviewer_agreement >= 0.80 AND outcome_correlation >= 0.70 AND hallucination_rate <= 0.05 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Stand up domain-expert review pool | aio.quality.01 | — |
| Build labeled blind-sample audit pipeline | aio.quality.02 | aio.quality.01, kb.rag.04 |
| Pair every AI-acceptance gate with a quality predicate | aio.quality.03 | aio.quality.02 |
| Track retroactive-error rate (drafts later flagged wrong / drafts accepted) | aio.quality.04 | aio.quality.03 |
| Measure outcome correlation between accepted AI output and downstream success | aio.quality.05 | aio.quality.04 |

---

## Domain 9: Security & Compliance (`sec`)

### Layer 9.1: Identity & Access Management

#### sec.iam — Access Control

> Identity and access management — least-privilege, time-bound elevation, periodic review, MFA. Establishes *who you are* and *which systems you can log into*; the operational-action authorization (`prv.permissions`) sits on top of this.

| Level | Criteria |
|---|---|
| L1 | Individual accounts (no shared credentials); RBAC defined; MFA on privileged accounts. |
| L2 | Least-privilege defaults; quarterly access review; all access events auditable; coverage ≥ 80% production accounts. |
| L3 | JIT access for production operations; anomalous access alerting; access revoked within 24 hours of offboarding; privileged coverage = 100%. |
| L4 | IAM anomaly-detection precision ≥ 0.85; access lifecycle zero-touch rate ≥ 0.80; privileged coverage = 1.0. |

**Coverage Denominator**: All production accounts.
**Decay Window**: 90 days (aligned with quarterly access review).
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `no_shared_credentials AND rbac_defined AND mfa_on_privileged_accounts` | `least_privilege_defaults AND quarterly_access_review_executed AND audit_log_searchable AND coverage >= 0.80` | `jit_access_configured AND anomaly_alert_active AND offboarding_revocation_24h AND privileged_coverage = 1.0` | `iam_anomaly_precision >= 0.85 AND lifecycle_zero_touch_rate >= 0.80 AND privileged_coverage = 1.0` |

| Skill | ID | Requires |
|---|---|---|
| Enforce individual accounts for all users; eliminate shared credentials | sec.iam.01 | — |
| Define RBAC for all major systems with least-privilege defaults | sec.iam.02 | sec.iam.01 |
| Enforce MFA for all privileged accounts | sec.iam.03 | sec.iam.01 |
| Implement just-in-time (JIT) access for production operations | sec.iam.04 | sec.iam.02 |
| Review access quarterly; auto-revoke unused access | sec.iam.05 | sec.iam.02 |
| Audit and make searchable all access grant and revoke events | sec.iam.06 | sec.iam.01 |
| Alert on anomalous access patterns | sec.iam.07 | sec.iam.06 |
| Automate access revocation within 24 hours as part of offboarding checklist | sec.iam.08 | sec.iam.05 |

---

### Layer 9.2: Vulnerability, Compliance & Secrets

#### sec.scan — Security Scanning

> Continuous security scanning across code, dependencies, containers, and runtime. The vulnerability-surface management capability with a 30-day decay window: stale scan results are worse than no scan.

| Level | Criteria |
|---|---|
| L1 | Container image scanning in CI; dependency scanning exists; coverage > 0% images. |
| L2 | Critical CVEs block deployment; secrets pre-commit detection; IaC misconfig scanning; coverage ≥ 80% production images. |
| L3 | Patch SLA enforced (Critical < 7 days / High < 30 / Medium < 90); production runtime security monitoring active; coverage ≥ 99% production images. |
| L4 | Vulnerability priority top-1 accuracy ≥ 0.80; auto-patch success rate ≥ 0.85; coverage = 1.0. |

**Coverage Denominator**: All production environment images.
**Decay Window**: 30 days (CVE patch cadence).
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `container_scan_in_ci AND dependency_scan_enabled AND coverage > 0` | `critical_cve_blocks_deployment AND secrets_detection_pre_commit AND iac_misconfig_scan AND coverage >= 0.80` | `patch_sla_enforced AND runtime_security_monitoring_active AND coverage >= 0.99` | `vuln_priority_top1_accuracy >= 0.80 AND auto_patch_success_rate >= 0.85 AND coverage = 1.0` |

| Skill | ID | Requires |
|---|---|---|
| Run container image scanning in CI pipeline on every build | sec.scan.01 | chg.cicd.02 |
| Enable dependency vulnerability scanning for all repos | sec.scan.02 | chg.cicd.02 |
| Block deployment on unpatched critical CVE | sec.scan.03 | sec.scan.01, sec.scan.02 |
| Scan infrastructure-as-code for misconfigurations before apply | sec.scan.04 | chg.config.04 |
| Run secrets detection pre-commit; prevent plaintext secrets from reaching VCS | sec.scan.05 | — |
| Enforce patch SLA: Critical < 7 days, High < 30 days, Medium < 90 days | sec.scan.06 | sec.scan.03 |
| Activate continuous runtime security monitoring in production | sec.scan.07 | sec.scan.01 |

---

#### sec.compliance — Compliance Management

> Compliance posture and audit-cycle management. Maps controls to evidence, automates evidence collection, and closes the loop on audit findings.

| Level | Criteria |
|---|---|
| L1 | Compliance requirements documented; audit findings have owners and tracking. |
| L2 | Automated evidence collection from infra state; real-time compliance posture dashboard; coverage ≥ 60% audit items. |
| L3 | Policy-as-code enforces compliance controls in CI/CD and IaC; audit prep < 1 week (automated evidence packages); coverage = 100% audit items. |
| L4 | Compliance-drift prediction horizon ≥ 30 days; auto-remediation rate ≥ 0.50 of detected drift; coverage = 1.0. |

**Coverage Denominator**: All audit compliance items.
**Decay Window**: 365 days (annual audit cycle; drift checks daily).
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `compliance_requirements_doc_exists AND audit_findings_tracked_with_owners` | `automated_evidence_collection AND compliance_dashboard_exists AND coverage >= 0.60` | `policy_as_code_in_cicd AND automated_evidence_packages AND audit_prep_under_1_week AND coverage = 1.0` | `compliance_drift_prediction_horizon_days >= 30 AND auto_remediation_rate >= 0.50 AND coverage = 1.0` |

| Skill | ID | Requires |
|---|---|---|
| Document compliance requirements per applicable standard (SOC2, ISO27001, PCI, etc.) | sec.compliance.01 | — |
| Automate evidence collection from infrastructure state | sec.compliance.02 | sec.compliance.01 |
| Track compliance posture in a real-time dashboard | sec.compliance.03 | sec.compliance.02 |
| Track audit findings to closure with owner and due date | sec.compliance.04 | sec.compliance.01 |
| Manage security requirements alongside engineering requirements in shared backlog | sec.compliance.05 | sec.compliance.01, plt.req.01 |
| Enforce compliance controls in CI/CD and IaC pipelines with policy-as-code | sec.compliance.06 | sec.compliance.02, chg.config.08 |
| Achieve < 1-week audit preparation with automated evidence packages | sec.compliance.07 | sec.compliance.02, sec.compliance.06 |

---

#### sec.secrets — Secrets Management  *(NEW v1.4)*

> Machine credential lifecycle: KMS-managed storage, rotation, audit, and integration with `chg.config`. Distinct from `sec.scan.05` (detection of secrets *leaked*) and `sec.iam` (human identity). Secrets management is the *machine identity* side.

| Level | Criteria |
|---|---|
| L1 | Centralized secret storage exists (vault); manual provisioning. |
| L2 | KMS-managed; rotation automated for at least 2 secret types; coverage ≥ 0.60 production secrets. |
| L3 | Rotation cadence enforced (≤ 90d for high-value, ≤ 30d for service accounts); audit log searchable; CI/CD integration prevents plaintext secrets in config; coverage ≥ 0.95. |
| L4 | Auto-detection of secrets-in-code/logs (zero leaks); rotation success rate ≥ 0.99; emergency rotation p95 ≤ 1h; coverage = 1.0 production secrets. |

**Coverage Denominator**: All production secrets (machine credentials, API keys, certificates).
**Decay Window**: 90 days (aligned with rotation cadence).
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `centralized_secret_storage_exists AND manual_provisioning` | `kms_managed AND rotation_automated_for_two_plus_types AND coverage >= 0.60` | `rotation_cadence_enforced AND audit_log_searchable AND cicd_integration_no_plaintext AND coverage >= 0.95` | `auto_secrets_in_code_detection AND rotation_success_rate >= 0.99 AND emergency_rotation_p95_hours <= 1 AND coverage = 1.0` |

| Skill | ID | Requires |
|---|---|---|
| Operate centralized secrets store (HashiCorp Vault / cloud KMS) | sec.secrets.01 | — |
| Enforce KMS-managed storage for all production secrets | sec.secrets.02 | sec.secrets.01 |
| Automate secret rotation per type-specific cadence | sec.secrets.03 | sec.secrets.02 |
| Integrate secrets fetch with `chg.config` (config-as-code references vault paths, not plaintext) | sec.secrets.04 | sec.secrets.02, chg.config.01 |
| Auto-detect plaintext secrets in code/logs/configs; auto-rotate on leak | sec.secrets.05 | sec.secrets.03, sec.scan.05 |
| Operate emergency-rotation workflow with sub-1-hour p95 | sec.secrets.06 | sec.secrets.03 |

---

## Domain 16: Team Capability & Operating Model (`tm`)  *(NEW v1.4)*

> **Why this domain exists.** The catalog rated infra, services, reliability, security — but not the team itself. v1.4 adds `tm` as a horizontal foundation: how humans on the SRE team work, both **together** (composition, cadence, project management, collaboration) and **individually** (training, wellbeing). Different *kind* of capability — outputs are practices and rituals, not platform features. Each platform's SRE sub-team rates its own `tm.*` (applicability = `all` by default).

### Layer 16.1: Composition & Coverage

#### tm.staffing — Staffing & Coverage Equity

> Headcount vs. scope, on-call rotation fairness across timezones, seniority, and parental leave. Coverage gaps and rotation inequity are leading indicators of attrition and burnout.

| Level | Criteria |
|---|---|
| L1 | Roster of SRE staff per platform; on-call rotation defined. |
| L2 | Headcount-vs-scope tracked; rotation fairness measured (hours per engineer per quarter, distributed by timezone/seniority). |
| L3 | Coverage equity ≤ 1.5× variance across rotation members; parental-leave / sick-day distribution policies enforced; quarterly review. |
| L4 | Coverage equity ≤ 1.2× variance over rolling 12 months; attrition rate ≤ 0.10 annual; staffing-gap auto-flag against scope baseline. |

**Coverage Denominator**: All on-call rotations the team operates.
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `roster_exists AND rotation_defined` | `headcount_vs_scope_tracked AND rotation_fairness_measured` | `coverage_equity_variance <= 1.5 AND leave_distribution_policy_enforced AND quarterly_review_executed` | `coverage_equity_variance <= 1.2 AND annual_attrition <= 0.10 AND staffing_gap_auto_flag` |

| Skill | ID | Requires |
|---|---|---|
| Maintain roster of SRE staff per platform with role and seniority | tm.staffing.01 | — |
| Define and operate on-call rotation per platform | tm.staffing.02 | tm.staffing.01 |
| Track headcount vs scope quarterly; flag gaps | tm.staffing.03 | tm.staffing.01 |
| Measure rotation fairness (hours/engineer/quarter, distributed by timezone) | tm.staffing.04 | tm.staffing.02 |
| Enforce parental-leave / sick-day distribution policies | tm.staffing.05 | tm.staffing.04 |
| Auto-flag staffing gaps against scope baseline | tm.staffing.06 | tm.staffing.03 |

---

#### tm.competency — Role-Based Competency Map

> Required competencies per SRE role with per-individual gap assessment. Without this, hiring, promotion, and training are guesswork.

| Level | Criteria |
|---|---|
| L1 | Role definitions exist (SRE I/II/III, Sr SRE, Staff SRE). |
| L2 | Required competencies per role documented; gap assessment per individual; semi-annual review. |
| L3 | Gap-driven training plan per individual; manager check-ins quarterly; succession planning for senior roles. |
| L4 | Competency coverage per team ≥ 0.90 of required matrix; succession depth ≥ 2 per senior role. |

**Coverage Denominator**: All SRE team members × required competencies.
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `role_definitions_exist` | `required_competencies_documented AND per_individual_gap_assessment AND semi_annual_review` | `gap_driven_training_plan AND quarterly_manager_checkins AND succession_planning_senior_roles` | `competency_coverage >= 0.90 AND succession_depth_senior_roles >= 2` |

| Skill | ID | Requires |
|---|---|---|
| Define SRE role ladder with explicit responsibilities per level | tm.competency.01 | — |
| Document required competencies per role | tm.competency.02 | tm.competency.01 |
| Conduct per-individual gap assessment semi-annually | tm.competency.03 | tm.competency.02 |
| Build gap-driven training plan per individual | tm.competency.04 | tm.competency.03 |
| Identify succession candidates for senior roles | tm.competency.05 | tm.competency.04 |

---

### Layer 16.2: Operating Model

#### tm.cadence — Meetings, Rituals & Cadence

> Recurring meetings (standups, retros, postmortem reviews, planning syncs), meeting-load discipline, sync vs async balance. Meeting overload is the silent productivity killer; this capability rates discipline.

| Level | Criteria |
|---|---|
| L1 | Recurring meetings exist (standup, retro, planning). |
| L2 | Meeting agenda templates per meeting type; explicit purpose per meeting; async-alternative documented for each. |
| L3 | Meeting-load measured per engineer; sync-vs-async balance tracked; retros action items closed-loop ≥ 0.70. |
| L4 | Meeting-load p95 ≤ 8h/week per engineer; retro action close rate ≥ 0.80; meeting-NPS ≥ 4/5 sustained. |

**Coverage Denominator**: All recurring meetings the team operates.
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `recurring_meetings_exist` | `agenda_templates AND explicit_purpose AND async_alternative_documented` | `meeting_load_measured AND sync_async_balance_tracked AND retro_action_close_rate >= 0.70` | `meeting_load_p95_hours_per_week <= 8 AND retro_action_close_rate >= 0.80 AND meeting_nps >= 4` |

| Skill | ID | Requires |
|---|---|---|
| Run standup, retro, planning sync at agreed cadence | tm.cadence.01 | — |
| Document agenda template + explicit purpose for each recurring meeting | tm.cadence.02 | tm.cadence.01 |
| Document async alternative for each sync meeting | tm.cadence.03 | tm.cadence.02 |
| Measure meeting load per engineer per week | tm.cadence.04 | tm.cadence.01 |
| Track retro action-item close rate | tm.cadence.05 | tm.cadence.01 |

---

#### tm.project-mgmt — Project & Initiative Management

> Roadmap planning, work tracking, delivery practices, OKR alignment. How the team plans and ships beyond the on-call queue.

| Level | Criteria |
|---|---|
| L1 | Initiatives tracked somewhere (Jira / Notion / etc). |
| L2 | Roadmap published per quarter; per-initiative owner + milestone dates. |
| L3 | OKR alignment per initiative; weekly status updates; risk register maintained per initiative. |
| L4 | On-time delivery rate ≥ 0.75; OKR achievement ≥ 0.70; cross-team handoff p95 ≤ 5 business days. |

**Coverage Denominator**: All SRE initiatives in the current planning horizon.
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `initiatives_tracked` | `quarterly_roadmap_published AND owner_per_initiative AND milestone_dates` | `okr_alignment_per_initiative AND weekly_status_updates AND risk_register_maintained` | `on_time_delivery_rate >= 0.75 AND okr_achievement >= 0.70 AND cross_team_handoff_p95_days <= 5` |

| Skill | ID | Requires |
|---|---|---|
| Track all SRE initiatives in centralized tracker | tm.project-mgmt.01 | plt.req.02 |
| Publish team roadmap each quarter with owner + milestone dates | tm.project-mgmt.02 | tm.project-mgmt.01 |
| Align every initiative with a team OKR | tm.project-mgmt.03 | tm.project-mgmt.02, plt.req.08 |
| Maintain per-initiative risk register; surface at weekly sync | tm.project-mgmt.04 | tm.project-mgmt.02 |
| Measure on-time delivery rate per quarter | tm.project-mgmt.05 | tm.project-mgmt.02 |

---

#### tm.collab — Collaboration Practices

> Code review culture, pairing, decision-making norms (RFCs, ADRs), cross-team knowledge sharing. How the team makes decisions and learns from each other.

| Level | Criteria |
|---|---|
| L1 | Code review required for merges; design docs encouraged. |
| L2 | Code review SLA (24–48h); ADR / RFC template adopted; pairing slots optionally scheduled. |
| L3 | Code-review participation tracked; ADRs ratify major technical decisions; cross-team knowledge-share cadence (monthly brown-bag or similar). |
| L4 | Code-review p95 ≤ 24h; ADR coverage ≥ 0.90 of major technical decisions; cross-team-contribution rate ≥ 0.30 (engineers contributing to neighboring teams' repos). |

**Coverage Denominator**: All major technical decisions × all team contributors.
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `code_review_required AND design_docs_encouraged` | `code_review_sla AND adr_rfc_template_adopted AND pairing_slots_available` | `code_review_participation_tracked AND adrs_ratify_decisions AND cross_team_knowledge_share_cadence` | `code_review_p95_hours <= 24 AND adr_coverage >= 0.90 AND cross_team_contribution_rate >= 0.30` |

| Skill | ID | Requires |
|---|---|---|
| Enforce code review on all merges; track participation per engineer | tm.collab.01 | — |
| Adopt ADR / RFC template for major technical decisions | tm.collab.02 | tm.collab.01 |
| Schedule pairing slots optionally on each engineer's calendar | tm.collab.03 | — |
| Run cross-team knowledge-share session monthly | tm.collab.04 | tm.collab.02 |
| Track code-review p95 latency as a team quality metric | tm.collab.05 | tm.collab.01 |

---

### Layer 16.3: Individual Effectiveness

#### tm.training — Onboarding & Career Development

> New-hire ramp, ongoing technical training, certification, career-path progression. The pipeline that turns hires into senior contributors.

| Level | Criteria |
|---|---|
| L1 | New-hire onboarding checklist; basic training materials. |
| L2 | Onboarding ramp-time tracked (target: < 90 days to first on-call); ongoing technical training calendar. |
| L3 | Career-path definitions per role; certification budget per engineer; mentorship program. |
| L4 | Time-to-productivity p95 ≤ 90 days; promotion-readiness depth ≥ 1 per role per quarter; training spend ≥ baseline per engineer. |

**Coverage Denominator**: All SRE team members × required training program.
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `new_hire_onboarding_checklist AND basic_training_materials` | `ramp_time_tracked AND ongoing_training_calendar` | `career_path_definitions AND certification_budget AND mentorship_program` | `time_to_productivity_p95_days <= 90 AND promotion_readiness_depth >= 1 AND training_spend_at_baseline` |

| Skill | ID | Requires |
|---|---|---|
| Operate new-hire onboarding checklist with ramp milestones | tm.training.01 | — |
| Track onboarding ramp-time per hire | tm.training.02 | tm.training.01 |
| Publish ongoing technical training calendar | tm.training.03 | — |
| Define career-path progression per role with measurable criteria | tm.training.04 | tm.competency.01 |
| Operate mentorship program with named mentor-mentee pairs | tm.training.05 | tm.training.04 |

---

#### tm.wellbeing — Individual Productivity & Wellbeing

> Focus time, deep-work norms, sync/async balance, burnout signals, individual workload monitoring. The capability that monitors humans the way `obs.*` monitors systems.

| Level | Criteria |
|---|---|
| L1 | PTO policy enforced; burnout discussed in 1:1s. |
| L2 | Burnout signals tracked per individual (working hours, on-call load, response cadence); workload-monitoring dashboard. |
| L3 | Focus-time blocks enforced (≥ 2h/day uninterrupted on average); on-call load-balance policies; wellbeing pulse survey quarterly. |
| L4 | Burnout-score < 0.20 sustained over rolling 90 days; PTO utilization ≥ 0.80; sub-clinical-burnout indicator recall ≥ 0.85 before manager-flagged incidents. |

**Coverage Denominator**: All SRE team members.
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `pto_policy_enforced AND burnout_discussed_in_1on1` | `burnout_signals_tracked AND workload_monitoring_dashboard` | `focus_time_blocks_enforced AND oncall_load_balance_policy AND wellbeing_pulse_survey_quarterly` | `burnout_score < 0.20 AND pto_utilization >= 0.80 AND subclinical_burnout_recall >= 0.85` |

| Skill | ID | Requires |
|---|---|---|
| Enforce PTO policy; track utilization | tm.wellbeing.01 | — |
| Track burnout signals per individual (hours, on-call load, response cadence) | tm.wellbeing.02 | tm.staffing.04 |
| Operate workload-monitoring dashboard visible to managers | tm.wellbeing.03 | tm.wellbeing.02 |
| Enforce focus-time blocks (≥ 2h/day uninterrupted) | tm.wellbeing.04 | tm.cadence.04 |
| Run quarterly wellbeing pulse survey | tm.wellbeing.05 | — |
| Detect sub-clinical-burnout indicators ahead of manager-flagged incidents | tm.wellbeing.06 | tm.wellbeing.03 |

---

# TIER 2 — Telemetry

The detection substrate. Substrate-ish for `inc`/`chg`; operational-ish in its own right.

---

## Domain 1: Observability & Monitoring (`obs`)

### Layer 1.1: Metrics Collection

#### obs.golden — Golden Signal Instrumentation

> Foundational metrics instrumentation across services (RED) and infrastructure (USE), plus business KPI metrics. The base layer the rest of observability depends on.

| Level | Criteria |
|---|---|
| L1 | Manual setup, with onboarding docs; at least 1 service has RED/USE instrumented; coverage > 0%. |
| L2 | Standardized collection tooling; RED/USE spec exists; coverage ≥ 60% production services; coverage metric tracked. |
| L3 | CI gate (insufficient instrumentation blocks release); OpenTelemetry as org standard; coverage ≥ 90%; new services auto-enrolled. |
| L4 | Unit-economics metrics instrumented; metric-config drift detection active with auto-remediation; coverage ≥ 0.99; cost-per-request panel published. |

**Coverage Denominator**: All production services (sourced from `reg.svc-catalog`).
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `doc_url_exists AND instrumented_services >= 1` | `coverage_metric_exists AND coverage >= 0.60` | `ci_gate_enabled AND coverage >= 0.90 AND otel_sdk_standard` | `unit_economics_dashboards_active AND metric_config_drift_alerts_active AND drift_remediation_p95_hours <= 24 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Deploy centralized metrics platform collecting data from all services | obs.golden.01 | — |
| Instrument RED metrics per service (Rate, Errors, Duration) | obs.golden.02 | obs.golden.01 |
| Instrument USE metrics per infra node (Utilization, Saturation, Errors) | obs.golden.03 | obs.golden.01 |
| Instrument business KPI metrics alongside infra metrics | obs.golden.04 | obs.golden.02 |
| Adopt OpenTelemetry SDK as org-wide instrumentation standard | obs.golden.05 | obs.golden.01 |
| Add metrics coverage CI gate: build fails if required metrics missing | obs.golden.06 | obs.golden.05 |
| Track cost-per-request / unit economics as a metric | obs.golden.07 | obs.golden.04 |

---

#### obs.infra — Infrastructure Layer Coverage

> End-to-end metrics coverage across all infrastructure layers — host, container, gateway, middleware, data, cloud — so any abnormality is visible at the layer where it originates.

| Level | Criteria |
|---|---|
| L1 | Manual setup; host layer (CPU/MEM/Disk/Network) metrics collectible; basic dashboard exists. |
| L2 | Full-layer coverage: container / gateway / middleware / data; per-RZ drill-down dashboard; coverage ≥ 60%. |
| L3 | New clusters auto-enrolled; full-layer coverage ≥ 90%; cloud metrics ingested; CDN/DNS metrics ingested. |
| L4 | Anomaly baseline operational with precision ≥ 0.85 on labeled drift set; full-layer coverage ≥ 0.99; auto drill-down by cluster/node; baseline retraining cadence ≤ 30 days. |

**Coverage Denominator**: All infrastructure layers across all production services.
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `host_metrics_collected AND basic_dashboard_exists` | `multi_layer_coverage_exists AND rz_drilldown_exists AND coverage >= 0.60` | `new_cluster_auto_enroll_enabled AND coverage >= 0.90 AND dns_cdn_metrics_ingested` | `anomaly_baseline_precision >= 0.85 AND baseline_retrain_interval_days <= 30 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Collect host layer metrics: CPU, MEM, Disk, Network per VM and physical machine | obs.infra.01 | obs.golden.01 |
| Collect container layer metrics: CPU throttling, MEM limits, OOM events | obs.infra.02 | obs.infra.01 |
| Collect gateway layer metrics: ALB/NLB/SPEX request rate, latency, error rate | obs.infra.03 | obs.infra.01 |
| Collect middleware layer metrics: Kafka TPS/Disk, Cache Proxy CPU, Redis CPU/MEM | obs.infra.04 | obs.infra.01 |
| Collect data layer metrics: DB storage/connections, ES storage/indexing, MMDB | obs.infra.05 | obs.infra.01 |
| Collect DNS and CDN metrics | obs.infra.06 | obs.infra.03 |
| Ingest cloud provider metrics (GCP, etc.) | obs.infra.07 | obs.golden.01 |
| Build per-RZ and per-cluster drill-down dashboards | obs.infra.08 | obs.infra.01, obs.infra.02, obs.infra.03, obs.infra.04, obs.infra.05 |
| Auto-enroll new clusters in metrics collection on first deploy | obs.infra.09 | obs.infra.08 |

---

#### obs.pipeline — Telemetry Pipeline Reliability  *(NEW v1.4 from G)*

> Meta-observability: the SLO of the telemetry collectors, aggregators, and ingest pipelines themselves. When the metrics collector goes down, the rest of observability silently lies. This capability makes that visible.

| Level | Criteria |
|---|---|
| L1 | Telemetry pipeline components inventoried (collectors, aggregators, ingest endpoints); manual health checks. |
| L2 | Synthetic probes against each pipeline component; ingest-lag and drop-rate metrics published; coverage ≥ 0.60 of pipelines. |
| L3 | Pipeline SLO defined and tracked (ingest-lag p95, drop rate, query availability); pipeline alerts at SEV1 priority; coverage ≥ 0.90. |
| L4 | Pipeline availability ≥ 0.999; data-loss rate < 0.001; auto-failover to redundant ingest paths; coverage ≥ 0.99. |

**Coverage Denominator**: All telemetry pipeline components (metrics, logs, traces ingest and storage).
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `pipeline_components_inventoried AND manual_health_checks` | `synthetic_probes_per_component AND ingest_lag_and_drop_metrics AND coverage >= 0.60` | `pipeline_slo_defined_and_tracked AND sev1_alerts_on_pipeline AND coverage >= 0.90` | `pipeline_availability >= 0.999 AND data_loss_rate < 0.001 AND auto_failover_to_redundant_paths AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Inventory all telemetry pipeline components (collectors, aggregators, ingest, storage) | obs.pipeline.01 | — |
| Run synthetic probes against each pipeline component | obs.pipeline.02 | obs.pipeline.01 |
| Publish ingest-lag and drop-rate metrics for the pipeline itself | obs.pipeline.03 | obs.pipeline.02 |
| Define and track pipeline SLO (availability, lag, drop) | obs.pipeline.04 | obs.pipeline.03 |
| Alert at SEV1 priority when pipeline SLO breaches | obs.pipeline.05 | obs.pipeline.04 |
| Operate redundant ingest paths with auto-failover | obs.pipeline.06 | obs.pipeline.04 |

---

### Layer 1.2: Logging

#### obs.log-mgmt — Centralized Log Management

> Aggregation, retention, and searchability of logs from every service into a single backend. Without centralized logs, the RCA workflow can't operate end-to-end.

| Level | Criteria |
|---|---|
| L1 | Centralized log backend exists; basic querying supported; retention policy documented; coverage > 0%. |
| L2 | Multi-dimension search (service/cluster/AZ/time); crash/panic alerting active; retention policy enforced; coverage ≥ 60%. |
| L3 | Stack trace deduplication; anomaly detection patterns active; coverage ≥ 90%. |
| L4 | Log anomaly detection with precision ≥ 0.80 and recall ≥ 0.70 on labeled set; coverage ≥ 0.99; p95 search latency < 500 ms. |

**Coverage Denominator**: All production services (`reg.svc-catalog`).
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `log_backend_exists AND basic_search_functional AND retention_doc_exists` | `multi_dim_search_enabled AND crash_alert_active AND coverage >= 0.60` | `dedup_enabled AND anomaly_detection_enabled AND coverage >= 0.90` | `log_anomaly_precision >= 0.80 AND log_anomaly_recall >= 0.70 AND p95_search_latency_ms < 500 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Aggregate all service logs into a single searchable backend | obs.log-mgmt.01 | — |
| Enable multi-dimension log search: service, cluster, AZ, RZ, time range | obs.log-mgmt.02 | obs.log-mgmt.01 |
| Define and enforce log retention policy per data classification | obs.log-mgmt.03 | obs.log-mgmt.01 |
| Activate crash/panic keyword alerting across all services | obs.log-mgmt.04 | obs.log-mgmt.02 |
| Implement stack trace deduplication to suppress repeated error noise | obs.log-mgmt.05 | obs.log-mgmt.04 |
| Enable log-based anomaly detection for known error patterns | obs.log-mgmt.06 | obs.log-mgmt.05 |

---

#### obs.log-qual — Log Quality Standards

> Structured, schema-enforced logging so logs are machine-parseable and correlatable with metrics and traces — not just human-readable text.

| Level | Criteria |
|---|---|
| L1 | Structured logging standard documented; at least 1 service using JSON logging. |
| L2 | Canonical schema defined (timestamp/level/service/cluster/trace_id); severity standardized; coverage ≥ 60%; TraceID injection in place. |
| L3 | CI gate (missing schema fields block deployment); sampling configurable without dropping ERRORs; coverage ≥ 90%. |
| L4 | Schema-drift detection active; auto-correction PR rate ≥ 0.50 paired with blind-sample reviewer agreement ≥ 0.80 (aio.quality); coverage ≥ 0.99; ERROR-line drop rate < 0.001. |

**Coverage Denominator**: All production services.
**Decay Window**: 90 days (tightened from v1.3's 180 — log quality drifts faster than that).
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `log_schema_doc_exists AND at_least_one_service_json_logging` | `canonical_schema_published AND trace_id_injection_exists AND coverage >= 0.60` | `ci_log_quality_gate_enabled AND coverage >= 0.90` | `schema_drift_detection_active AND auto_correction_pr_rate >= 0.50 AND blind_sample_reviewer_agreement >= 0.80 AND error_line_drop_rate < 0.001 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Enforce structured JSON logging org-wide | obs.log-qual.01 | obs.log-mgmt.01 |
| Define canonical log schema: timestamp, level, service, cluster, AZ, trace_id, span_id | obs.log-qual.02 | obs.log-qual.01 |
| Standardize severity levels: DEBUG / INFO / WARN / ERROR / FATAL | obs.log-qual.03 | obs.log-qual.01 |
| Enrich logs with trace ID and span ID for cross-signal correlation | obs.log-qual.04 | obs.log-qual.02 |
| Make log sampling configurable without losing ERROR lines | obs.log-qual.05 | obs.log-qual.03 |
| Add log quality CI gate: missing required schema fields block deployment | obs.log-qual.06 | obs.log-qual.02 |

---

### Layer 1.3: Distributed Tracing

#### obs.trace — Trace Propagation

> End-to-end request-trace propagation across services, HTTP, and async messaging. Prerequisite for `obs.topo` and for trace-driven RCA.

| Level | Criteria |
|---|---|
| L1 | Distributed tracing backend operational; at least 1 service instrumented. |
| L2 | Trace context propagated across HTTP + MQ; span per call; coverage ≥ 60% services. |
| L3 | Traces linked from alert and incident pages; SLO breaches linked to traces; coverage ≥ 90% cross-service calls. |
| L4 | Cross-service trace coverage ≥ 0.99; RCA-via-trace first-attempt success rate ≥ 0.70 (from inc.rca telemetry). |

**Coverage Denominator**: All cross-service call paths.
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `tracing_backend_operational AND at_least_one_service_instrumented` | `http_mq_propagation_enabled AND span_per_call AND coverage >= 0.60` | `alert_trace_link_exists AND slo_trace_link_exists AND coverage >= 0.90` | `cross_service_coverage >= 0.99 AND rca_trace_first_attempt_success_rate >= 0.70` |

| Skill | ID | Requires |
|---|---|---|
| Operate a distributed tracing backend (Jaeger / Zipkin / OTLP-compatible) | obs.trace.01 | obs.golden.01 |
| Propagate trace context across all services via HTTP and MQ headers | obs.trace.02 | obs.trace.01 |
| Create a span with timing and status for every inbound and outbound call | obs.trace.03 | obs.trace.02 |
| Make traces linkable from alert and incident pages directly | obs.trace.04 | obs.trace.03 |
| Link SLO breach events to representative traces from the breach window | obs.trace.05 | obs.trace.04 |

---

#### obs.topo — Service Topology & Dependency Map

> Real-time service dependency graph derived from traces, reconciled against the declared deployment record (`reg.deployment-map`). The runtime map that RCA workflows navigate.

| Level | Criteria |
|---|---|
| L1 | Manually maintained service topology document exists. |
| L2 | Dependency graph automatically derived from trace data; upstream/downstream browsable per service. |
| L3 | Topology integrated with alerting; anomalous edges highlighted; used in RCA workflow; trace-derived topology reconciled against `reg.deployment-map` with drift flagged. |
| L4 | Topology change-impact-prediction precision ≥ 0.75; service-dependency freshness max age ≤ 24 h; auto-flag of orphaned services within 1 h of detection; runtime-vs-declared topology drift detection recall ≥ 0.95 against `reg.deployment-map`. |

**Coverage Denominator**: All production service dependencies.
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `service_topo_doc_exists` | `auto_topo_generation_from_traces AND upstream_downstream_browse_enabled` | `alert_to_topo_integration_exists AND anomaly_highlight_enabled AND rca_workflow_uses_topo AND deployment_map_reconciliation_active` | `change_impact_prediction_precision >= 0.75 AND dependency_freshness_max_age_hours <= 24 AND orphan_detection_p99_hours <= 1 AND deployment_map_drift_recall >= 0.95` |

| Skill | ID | Requires |
|---|---|---|
| Derive a real-time service dependency graph from trace data | obs.topo.01 | obs.trace.02 |
| Highlight critical path and flag anomalous or slow edges visually | obs.topo.02 | obs.topo.01 |
| Enable upstream and downstream dependency browsing per service | obs.topo.03 | obs.topo.01 |
| Integrate topo map into incident tooling: alert click opens affected node | obs.topo.04 | obs.topo.01 |
| Use dependency map as input to RCA workflow: topo → drill-down → trace → logs | obs.topo.05 | obs.topo.04, obs.trace.05 |
| Reconcile trace-derived topology against declared deployment record; flag drift | obs.topo.06 | obs.topo.01, reg.deployment-map.04 |

---

#### obs.mesh — Service Mesh Observability  *(NEW v1.4 from G)*

> East-west visibility: mTLS handshakes, mesh-layer retries, mesh RBAC enforcement, sidecar health. The mesh is a substrate the rest of the stack runs on; without mesh-aware observability, gateway and service-level signals miss intra-mesh failure modes.

| Level | Criteria |
|---|---|
| L1 | Mesh deployment inventoried (sidecars, control plane); basic mesh metrics collectible. |
| L2 | Mesh metrics ingested (mTLS handshakes, retries, latency, error rate per mesh route); coverage ≥ 0.60 of mesh-enabled services. |
| L3 | Mesh-layer alerting integrated with `obs.alert-def`; mesh RBAC denials surfaced; sidecar restart anomaly detection; coverage ≥ 0.90. |
| L4 | Mesh-layer drift detection (sidecar config vs declared) recall ≥ 0.90; coverage ≥ 0.99 mesh-enabled services. |

**Coverage Denominator**: All mesh-enabled services (subset of `reg.svc-catalog` with mesh sidecar).
**Decay Window**: 90 days.
**Applicability**: `selected` (only platforms with service mesh).
**Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `mesh_inventoried AND basic_mesh_metrics_collectible` | `mesh_metrics_ingested AND coverage >= 0.60` | `mesh_alerting_integrated AND mesh_rbac_denials_surfaced AND sidecar_restart_anomaly_detection AND coverage >= 0.90` | `mesh_drift_detection_recall >= 0.90 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Inventory mesh deployment (sidecars, control plane components) | obs.mesh.01 | — |
| Collect mTLS handshake / retry / latency / error metrics per mesh route | obs.mesh.02 | obs.mesh.01, obs.golden.01 |
| Integrate mesh-layer alerts with `obs.alert-def` | obs.mesh.03 | obs.mesh.02, obs.alert-def.01 |
| Surface mesh RBAC denials in incident timeline | obs.mesh.04 | obs.mesh.02 |
| Detect mesh-config drift (sidecar config vs declared) | obs.mesh.05 | obs.mesh.02 |

---

### Layer 1.4: Alerting

#### obs.alert-def — Alert Definition & Quality

> Alert definition discipline: SLO-burn-rate alerting, severity assignment, alert-to-team routing, noise budget enforcement. Bad alerts cause more harm than missing ones.

| Level | Criteria |
|---|---|
| L1 | Alert severity defined; every alert has a runbook link. |
| L2 | SLO burn-rate alerting replaces static thresholds (core services); anomaly detection active; alert-to-team routing configured; coverage ≥ 60% T0/T1 services. |
| L3 | Quarterly alert-noise review executed; noise budget ≤ 3 actionable pages/shift; auto-remediation for known patterns; coverage ≥ 90% T0/T1 services. |
| L4 | Actionable pages/shift p95 ≤ 3 sustained over 90 days; auto-remediation success rate ≥ 0.80; auto-suppression false-positive rate ≤ 0.02; coverage ≥ 0.99. |

**Coverage Denominator**: Critical alert checklist for all T0/T1 services (`reg.svc-tier` × `reg.alert-tax`).
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `severity_levels_defined AND each_alert_has_runbook` | `slo_burn_rate_alerts_active AND team_routing_configured AND coverage >= 0.60` | `quarterly_noise_review_executed AND noise_budget_met AND auto_remediation_exists AND coverage >= 0.90` | `actionable_pages_p95_per_shift <= 3 AND auto_remediation_success_rate >= 0.80 AND suppression_false_positive_rate <= 0.02 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Define alert severity levels: Info / Warn / Error / Critical | obs.alert-def.01 | reg.event-tax.01 |
| Link every alert to a runbook or SOP | obs.alert-def.02 | obs.alert-def.01 |
| Adopt SLO burn-rate alerting to replace static thresholds for user-facing services | obs.alert-def.03 | obs.alert-def.01 |
| Enable anomaly detection (dynamic baseline or ML-based) for key metrics | obs.alert-def.04 | obs.alert-def.01 |
| Configure alert-to-team routing: every alert has a defined owning team | obs.alert-def.05 | obs.alert-def.01, reg.svc-owner.01 |
| Run quarterly alert noise review; prune low-value alerts | obs.alert-def.06 | obs.alert-def.05 |
| Trigger auto-remediation from alerts for known, safe-to-automate failure patterns | obs.alert-def.07 | obs.alert-def.02, obs.alert-def.05 |

---

#### obs.alert-sop — Alert-to-SOP Linkage

> Every alert links to an executable SOP. Enables the progressive automation path from runbook → one-click → auto-remediation. v1.4 adds AI-quality pairing for the SOP-recommendation L4 metric.

| Level | Criteria |
|---|---|
| L1 | Manually maintained Alert ID ↔ SOP ID mapping; SOP link in alert notification. |
| L2 | Systematic mapping; SOP link auto-surfaced on alert fire; execution results recorded; coverage ≥ 70% alert types. |
| L3 | SOP auto-surfaced on alert fire (rate ≥ 95%); SOP effectiveness analysis (MTTR comparison); coverage ≥ 90%. |
| L4 | Auto-trigger rate ≥ 0.50 of safe-to-automate alerts; auto-trigger safe-rollback rate ≥ 0.95; coverage ≥ 0.99; SOP-recommendation top-1 accept rate ≥ 0.70 paired with `aio.quality` blind-sample agreement ≥ 0.80. |

**Coverage Denominator**: All defined alert types (`reg.alert-tax`).
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `mapping_table_exists AND sop_url_in_alert_notification` | `system_mapping_exists AND execution_result_recorded AND coverage >= 0.70` | `auto_surface_rate >= 0.95 AND mttr_analysis_exists AND coverage >= 0.90` | `auto_trigger_rate >= 0.50 AND auto_trigger_safe_rollback_rate >= 0.95 AND sop_top1_accept_rate >= 0.70 AND ai_quality_blind_sample_agreement >= 0.80 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Maintain an Alert ID ↔ SOP ID mapping table in the platform | obs.alert-sop.01 | obs.alert-def.02 |
| Auto-surface the relevant SOP in the alert notification when the alert fires | obs.alert-sop.02 | obs.alert-sop.01, kb.graph.03 |
| Record SOP execution outcome per alert event | obs.alert-sop.03 | obs.alert-sop.02 |
| Auto-trigger SOP without human intervention for classified failure patterns | obs.alert-sop.04 | obs.alert-sop.03 |
| Track SOP effectiveness: MTTR before and after SOP automation | obs.alert-sop.05 | obs.alert-sop.04 |

---

### Layer 1.5: Dashboards

#### obs.dash — Dashboard Standards & Coverage

> Standardized dashboards covering every production service, organized for incident-time use: drill-down hierarchy (Global → AZ → RZ → Cluster → Node), alert-runbook linkage, executive SLO view.

| Level | Criteria |
|---|---|
| L1 | Standard dashboard template exists; critical services have dashboards. |
| L2 | Drill-down hierarchy Global→AZ→RZ→Cluster→Node; dashboards linked from alert runbooks; coverage ≥ 60%. |
| L3 | New service deployment auto-generates dashboard; cluster acceptance auto-checks dashboard; coverage ≥ 90%. |
| L4 | New-service dashboard provisioning p95 ≤ 60 minutes; executive SLO dashboard published; coverage ≥ 0.99. |

**Coverage Denominator**: All production services (`reg.svc-catalog`).
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `template_exists AND critical_services_have_dashboards` | `drilldown_hierarchy_functional AND alert_runbook_linked AND coverage >= 0.60` | `auto_dashboard_generation_enabled AND acceptance_check_automated AND coverage >= 0.90` | `dashboard_provision_p95_minutes <= 60 AND executive_slo_dashboard_exists AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Create standard dashboard template per service type | obs.dash.01 | obs.golden.02, obs.golden.03 |
| Implement drill-down hierarchy: Global → AZ → RZ → Cluster → Node | obs.dash.02 | obs.infra.08 |
| Link dashboards from alert runbooks and incident pages | obs.dash.03 | obs.dash.01, obs.alert-def.02 |
| Organize dashboards around user journeys and business outcomes | obs.dash.04 | obs.dash.01 |
| Provide executive-level SLO dashboard for business stakeholders | obs.dash.05 | obs.dash.04 |
| Auto-generate dashboards for new services at deployment time | obs.dash.06 | obs.dash.01 |
| Verify dashboard coverage as part of cluster acceptance checklist | obs.dash.07 | obs.dash.06 |

---

# TIER 3 — Operational workflow

Day-to-day SRE work. Reads from Telemetry and Foundations.

---

## Domain 4: Service Onboarding (`svc`)

> `svc` covers the *administrative* lifecycle of bringing a new service into production: intake, classification, requirements definition, initial stack registration, and acceptance. The *technical* execution side (IaC, multi-layer resource provisioning, operations portal, operational authorization) is in Domain 12 (`prv`).

### Layer 4.1: Service Onboarding Workflow

#### svc.intake — Service Intake & Classification

> Administrative onboarding pipeline: receives a new service request, classifies its tier and profile, routes through approval, and registers identity/tier/ownership records in `reg`. Delegates technical execution to `prv.pipeline` via `svc.requirements`.

| Level | Criteria |
|---|---|
| L1 | Service intake form (ticket or wiki) exists; ad-hoc classification by SRE on duty. |
| L2 | Structured intake form with required fields (proposed service id, owner, tier, expected traffic, dependencies, deployment mode); routed to defined approver(s); intake record persisted. |
| L3 | Intake workflow integrated with `reg.svc-catalog`, `reg.svc-tier`, and `reg.svc-owner`; auto-derived initial resource-requirements draft handed off to `svc.requirements`; coverage ≥ 90% new services. |
| L4 | First-attempt approval rate ≥ 0.85; intake-to-approved p95 ≤ 24 h; coverage ≥ 0.99 of new service onboarding requests. |

**Coverage Denominator**: All new service onboarding requests.
**Decay Window**: 365 days.
**Applicability**: `selected`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `intake_form_exists AND ad_hoc_classification_in_use` | `structured_intake_form_exists AND approver_routing_defined AND intake_record_persisted` | `intake_integrated_with_registry AND requirements_draft_auto_derived AND coverage >= 0.90` | `first_attempt_approval_rate >= 0.85 AND intake_to_approved_p95_hours <= 24 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Provide a structured service intake form with required fields | svc.intake.01 | reg.svc-catalog.01 |
| Route intake submissions to defined approver(s) based on tier and resource scope | svc.intake.02 | svc.intake.01, reg.svc-tier.01 |
| Persist every intake submission as an immutable onboarding record | svc.intake.03 | svc.intake.01 |
| Integrate intake workflow with `reg.svc-catalog`, `reg.svc-tier`, `reg.svc-owner` to provision identity / tier / ownership records | svc.intake.04 | svc.intake.03, reg.svc-catalog.02, reg.svc-tier.02, reg.svc-owner.01 |
| Auto-derive an initial resource-requirements draft from intake and hand off to `svc.requirements` | svc.intake.05 | svc.intake.01 |
| Track intake-to-approved cycle time as a delivery SLO | svc.intake.06 | svc.intake.03 |

---

#### svc.requirements — Resource Requirements Catalog

> Canonical catalog of what a service can request — deployment modes, sizing rules, resource bundles per service profile — plus the calculator that turns intake answers into a machine-readable resource bill that `prv.pipeline` executes.

| Level | Criteria |
|---|---|
| L1 | Deployment mode catalog documented (minimal / standard / VM / special); per-mode sizing rules documented. |
| L2 | Capacity calculator functional (business KPIs → mode + quotas); resource bill auto-generated from intake form. |
| L3 | Resource bill items reference `reg.component-tax` canonical types and route to `prv.pipeline` per resource layer; coverage ≥ 90% of new services. |
| L4 | Recommendation acceptance rate ≥ 0.70; time-to-bill p95 ≤ 5 minutes; coverage ≥ 0.99 of new service onboarding. |

**Coverage Denominator**: All new service onboarding requests requiring resources.
**Decay Window**: 365 days.
**Applicability**: `selected`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `deployment_mode_catalogue_exists AND per_mode_sizing_rules_exist` | `capacity_calculator_functional AND resource_bill_auto_generated` | `bill_references_component_tax AND bill_routes_to_pipeline AND coverage >= 0.90` | `recommendation_accept_rate >= 0.70 AND time_to_bill_p95_minutes <= 5 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Catalogue deployment modes (minimal / standard / VM / special) with the contract per mode | svc.requirements.01 | reg.component-tax.01 |
| Define per-mode sizing rules per service type | svc.requirements.02 | svc.requirements.01 |
| Provide a capacity calculator: business KPIs in → recommended mode and quotas out | svc.requirements.03 | svc.requirements.01, svc.requirements.02 |
| Generate a machine-readable resource bill from the intake form and calculator | svc.requirements.04 | svc.requirements.03, svc.intake.05 |
| Reference `reg.component-tax` canonical types in every bill item | svc.requirements.05 | svc.requirements.04, reg.component-tax.02 |
| Route resource-bill items to `prv.pipeline` per resource layer | svc.requirements.06 | svc.requirements.05, prv.pipeline.06 |
| Track recommendation acceptance rate as a calculator quality metric | svc.requirements.07 | svc.requirements.04 |

---

### Layer 4.2: Initial Service Stack Setup

#### svc.cluster — Automated Initial Cluster Setup

> One-time initial setup of administrative artifacts and registrations that accompany every new service joining production: CMDB record, config center entry, codebase wiring, domain registration, monitoring enrollment.

| Level | Criteria |
|---|---|
| L1 | Cluster bootstrap has standardized step document (manual execution). |
| L2 | 4 items auto-created: CMDB / config center / code repo / domain name; coverage ≥ 60%. |
| L3 | Bootstrap atomic (all-succeed or all-rollback); new clusters auto-registered for monitoring/alerting/capacity; bootstrap status real-time dashboard; coverage ≥ 90%. |
| L4 | Coverage ≥ 0.99; zero-human-touch rate ≥ 0.95; bootstrap p95 duration ≤ 30 minutes; rollback success rate ≥ 0.99 on failure. |

**Coverage Denominator**: Bootstrap of all new clusters.
**Decay Window**: 180 days.
**Applicability**: `selected`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `cluster_bootstrap_checklist_exists` | `cmdb_config_code_domain_auto_created AND coverage >= 0.60` | `atomic_bootstrap_with_rollback AND auto_monitoring_enrollment AND status_dashboard_exists AND coverage >= 0.90` | `coverage >= 0.99 AND zero_touch_rate >= 0.95 AND bootstrap_p95_minutes <= 30 AND rollback_success_rate >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Auto-create CMDB deployment records for all modules | svc.cluster.01 | prv.pipeline.06, plt.cmdb.01 |
| Auto-create config center entries per module | svc.cluster.02 | svc.cluster.01 |
| Auto-update codebase configuration per module | svc.cluster.03 | svc.cluster.01 |
| Auto-register domain names for new clusters | svc.cluster.04 | svc.cluster.01 |
| Make cluster bootstrap atomic: all-or-nothing with rollback | svc.cluster.05 | svc.cluster.01, svc.cluster.02, svc.cluster.03, svc.cluster.04 |
| Auto-enroll new cluster in monitoring, alerting, capacity on creation | svc.cluster.06 | svc.cluster.01 |
| Show bootstrap status in delivery dashboard throughout the process | svc.cluster.07 | svc.cluster.05 |

---

### Layer 4.3: Automated Acceptance Testing

#### svc.accept-func — Functional Acceptance

> Automated post-deployment functional acceptance — health probes, core-flow smoke tests, frontend tests — gated as a delivery requirement.

| Level | Criteria |
|---|---|
| L1 | Acceptance test checklist per service type exists. |
| L2 | Automated health probe post-deployment; core user flow QA smoke automated. |
| L3 | Frontend functional tests automated; acceptance report auto-generated and linked to delivery record; failed acceptance blocks cluster delivery; coverage ≥ 90%. |
| L4 | Test-generation pass rate ≥ 0.80 on labeled scenarios; flake rate < 0.02; coverage ≥ 0.99. |

**Coverage Denominator**: Delivery acceptance for all new clusters.
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `acceptance_checklist_per_service_type_exists` | `health_probe_automated AND core_qa_smoke_automated` | `fe_functional_test_automated AND acceptance_report_auto_generated AND delivery_blocked_on_failure AND coverage >= 0.90` | `test_generation_pass_rate >= 0.80 AND flake_rate < 0.02 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Define acceptance test checklist per service type | svc.accept-func.01 | svc.cluster.05 |
| Run automated health probe after each deployment | svc.accept-func.02 | svc.accept-func.01 |
| Automate QA smoke tests (functional + API) for core user flows | svc.accept-func.03 | svc.accept-func.02 |
| Automate frontend functional tests for operations portal | svc.accept-func.04 | svc.accept-func.03 |
| Auto-generate acceptance report and attach to delivery record | svc.accept-func.05 | svc.accept-func.03 |
| Block cluster delivery on failed acceptance | svc.accept-func.06 | svc.accept-func.05 |

---

#### svc.accept-mon — Monitoring & Alert Coverage Acceptance

> Verifies monitoring and alerting are in place before a new service is declared delivered: dashboards exist, alert rules are active, synthetic alert routing works end-to-end. Closes the "we shipped it but nobody is watching" gap.

| Level | Criteria |
|---|---|
| L1 | Monitoring/alerting acceptance checklist exists. |
| L2 | Dashboard existence automatically checked; alert rule presence automatically checked. |
| L3 | Synthetic alert trigger validation; monitoring coverage report in delivery checklist; missing coverage blocks delivery. |
| L4 | First-attempt acceptance pass rate ≥ 0.95; recommendation adoption rate ≥ 0.50; coverage ≥ 0.99. |

**Coverage Denominator**: Monitoring acceptance items for all new clusters.
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `monitoring_acceptance_checklist_exists` | `dashboard_existence_check_automated AND alert_rule_check_automated` | `synthetic_alert_trigger_test_enabled AND monitoring_coverage_report_in_checklist AND delivery_blocked_on_missing` | `first_attempt_pass_rate >= 0.95 AND recommendation_adopt_rate >= 0.50 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Automated check: all required dashboards exist for new cluster | svc.accept-mon.01 | svc.cluster.06, obs.dash.06 |
| Automated check: all required alert rules are active and correctly routed | svc.accept-mon.02 | svc.cluster.06, obs.alert-def.05 |
| Fire test for alert rules: synthetic trigger confirms alert reaches on-call | svc.accept-mon.03 | svc.accept-mon.02 |
| Generate monitoring coverage report and include in delivery checklist | svc.accept-mon.04 | svc.accept-mon.01, svc.accept-mon.02 |
| Block delivery if any required dashboard or critical alert is missing | svc.accept-mon.05 | svc.accept-mon.04 |

---

## Domain 3: Change & Release Management (`chg`)

### Layer 3.1: Deployment Pipeline

#### chg.cicd — CI/CD Automation

> Foundational CI/CD: version control of all artifacts, multi-environment promotion, automated test gates, DORA metric tracking.

| Level | Criteria |
|---|---|
| L1 | All changes in version control; CI pipeline runs (build/lint/test); multiple environments exist (dev→staging→prod). |
| L2 | Test coverage ≥ 60%; failures block promotion; DORA 4 metrics auto-calculated. |
| L3 | Deployment scripts idempotent; change failure rate < 15% (DORA Elite); deployment frequency at daily cadence. |
| L4 | Change failure rate < 0.10; lead time for changes p50 ≤ 24 h; pre-deploy risk assessment precision ≥ 0.80. |

**Coverage Denominator**: All code changes to production services.
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `version_control_all_artifacts AND ci_pipeline_exists AND multi_env_exists` | `test_coverage >= 0.60 AND pipeline_gate_on_failure AND dora_metrics_calculated` | `deployment_scripts_idempotent AND change_failure_rate < 0.15` | `change_failure_rate < 0.10 AND lead_time_p50_hours <= 24 AND risk_prediction_precision >= 0.80` |

| Skill | ID | Requires |
|---|---|---|
| Store all deployment artifacts in version control | chg.cicd.01 | — |
| Run CI pipeline on every commit: build, lint, test | chg.cicd.02 | chg.cicd.01 |
| Promote through multiple environments: dev → staging → production | chg.cicd.03 | chg.cicd.02 |
| Gate pipeline on automated test suite with ≥ 60% code coverage | chg.cicd.04 | chg.cicd.02 |
| Block promotion to next environment on failed builds | chg.cicd.05 | chg.cicd.03, chg.cicd.04 |
| Make deployment scripts idempotent and documented | chg.cicd.06 | chg.cicd.01 |
| Track change failure rate as a DORA metric | chg.cicd.07 | chg.cicd.03 |
| Track deployment frequency as a DORA metric | chg.cicd.08 | chg.cicd.03 |
| Track lead time for changes as a DORA metric | chg.cicd.09 | chg.cicd.03 |

---

#### chg.deploy — Deployment Strategy

> Progressive deployment strategies (rolling / blue-green / canary) with metric gates and auto-rollback. Decouples deploy from release via feature flags.

| Level | Criteria |
|---|---|
| L1 | Rolling deployments (no all-at-once replacement). |
| L2 | Blue-green and canary supported; coverage ≥ 60%. |
| L3 | Canary auto-gates on metrics; SLO breach triggers auto-rollback; feature flags decouple deploy from release; coverage ≥ 90%. |
| L4 | Auto-rollback p50 ≤ 120 s; coverage ≥ 0.99; strategy-recommendation acceptance rate ≥ 0.75 with no regression in change failure rate. |

**Coverage Denominator**: All deployments to production services.
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `rolling_deployment_configured` | `blue_green_supported AND canary_supported AND coverage >= 0.60` | `canary_metric_gate_enabled AND auto_rollback_on_slo_breach AND feature_flag_exists AND coverage >= 0.90` | `auto_rollback_p50_seconds <= 120 AND strategy_recommendation_accept_rate >= 0.75 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Perform rolling deployments: no all-at-once replacement | chg.deploy.01 | chg.cicd.03 |
| Support blue-green deployments for zero-downtime releases | chg.deploy.02 | chg.deploy.01 |
| Support canary deployments: traffic shifted incrementally | chg.deploy.03 | chg.deploy.01 |
| Gate canary promotion on automated metric thresholds | chg.deploy.04 | chg.deploy.03 |
| Trigger automatic rollback when SLO threshold is breached during deploy | chg.deploy.05 | chg.deploy.04 |
| Decouple deployment from feature activation with feature flags | chg.deploy.06 | chg.cicd.03 |
| Provide A/B testing infrastructure for product feature validation | chg.deploy.07 | chg.deploy.06 |

---

### Layer 3.2: Change Risk Management

#### chg.risk — Pre-change Risk Assessment

> Risk scoring, change-window policy, SLO-budget gate, and approval workflow applied before high-risk changes execute. v1.4 adds real-time environment-health gate (review item) and business-cycle awareness via `biz.change-calendar`.

| Level | Criteria |
|---|---|
| L1 | Change type classification exists; change window policy defined. |
| L2 | Risk score calculated; pre-change checklist; auto-notification; coverage ≥ 60% high-risk services. |
| L3 | SLO gate (error budget exhaustion blocks release); multi-level approval; real-time environment-health gate (block if production already anomalous); coverage ≥ 90% services with SLOs. |
| L4 | Risk-prediction recall ≥ 0.85 against labeled high-risk change set; window-recommendation acceptance rate ≥ 0.70; business-calendar integration active (via `biz.change-calendar`); coverage ≥ 0.99. |

**Coverage Denominator**: All changes to T0/T1 services (`reg.svc-tier`).
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `change_type_classification_exists AND change_window_policy_exists` | `risk_score_calculated AND precheck_checklist_exists AND auto_announcement_configured AND coverage >= 0.60` | `slo_gated_deployment_enabled AND approval_workflow_exists AND realtime_env_health_gate_active AND coverage >= 0.90` | `risk_prediction_recall >= 0.85 AND window_recommendation_accept_rate >= 0.70 AND business_calendar_integration_active AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Classify change types: version / config / cluster decommission | chg.risk.01 | reg.event-tax.02 |
| Enforce change window policy: restrict high-risk changes to maintenance windows | chg.risk.02 | chg.risk.01 |
| Calculate a risk score per change based on type, blast radius, service tier | chg.risk.03 | chg.risk.01, reg.svc-tier.01 |
| Require pre-check checklist for high-risk changes | chg.risk.04 | chg.risk.02, chg.risk.03 |
| Auto-send release announcement to stakeholders before change executes | chg.risk.05 | chg.risk.01 |
| Block release via SLO-gated deployment when error budget is exhausted | chg.risk.06 | chg.risk.03, rel.slo.06 |
| Enforce change approval workflow with defined approver roles | chg.risk.07 | chg.risk.03 |
| Real-time environment-health gate: block change if production already anomalous (NEW v1.4) | chg.risk.08 | chg.risk.06, obs.alert-def.04 |
| Integrate business-cycle calendar to block during business-critical windows (NEW v1.4) | chg.risk.09 | chg.risk.02, biz.change-calendar.02 |

---

#### chg.verify — Change Verification & Rollback

> Post-deploy verification (smoke tests, baseline comparison) and rollback discipline.

| Level | Criteria |
|---|---|
| L1 | Manual verification step exists post-deployment; manual rollback capability exists. |
| L2 | Automated smoke tests; 15-minute baseline comparison; one-click rollback; change records correlated with observability timeline. |
| L3 | Auto-rollback trigger conditions defined; rollback tested monthly; availability dashboard linked from every change record. |
| L4 | Auto-rollback decision p95 ≤ 60 s; metric-prediction MAE < 50% of baseline MAE; coverage ≥ 0.99. |

**Coverage Denominator**: All deployment changes to production services.
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `manual_verification_step_exists AND manual_rollback_capability_exists` | `smoke_test_automated AND baseline_comparison_enabled AND one_click_rollback_exists AND coverage >= 0.60` | `auto_rollback_trigger_defined AND rollback_tested_monthly AND change_events_in_obs_timeline AND coverage >= 0.90` | `auto_rollback_decision_p95_seconds <= 60 AND metric_prediction_mae_ratio < 0.5 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Run automated smoke tests immediately after each deploy | chg.verify.01 | chg.cicd.03 |
| Compare post-deploy metrics against pre-deploy baseline for 15 minutes | chg.verify.02 | chg.verify.01 |
| Define rollback triggers: auto-rollback on error rate spike or latency breach | chg.verify.03 | chg.verify.02 |
| Provide one-click manual rollback from the deployment dashboard | chg.verify.04 | chg.verify.01 |
| Test rollback procedure in staging at least monthly | chg.verify.05 | chg.verify.04 |
| Link availability dashboard from every active change record | chg.verify.06 | obs.dash.01 |
| Correlate change events in observability timeline alongside metric anomalies | chg.verify.07 | obs.dash.01, chg.verify.02 |

---

### Layer 3.3: Configuration Management

#### chg.config — Config Versioning & Drift Prevention

> Config-as-code with continuous drift detection. v1.4 strengthens via integration with `sec.secrets` so plaintext secrets cannot land in config.

| Level | Criteria |
|---|---|
| L1 | All configuration in version control; review/approval process. |
| L2 | CMDB records expected configuration state; schema validation before apply; coverage ≥ 60%. |
| L3 | Continuous drift detection; drift alerts; drift correlated with incident timeline; CI policy gate; secrets fetched from vault (not plaintext); developer-local policy-as-code (pre-commit) active; coverage ≥ 90%. |
| L4 | Drift-to-remediation p95 ≤ 30 minutes; baseline-drift recall ≥ 0.80; zero plaintext secrets in committed config; coverage ≥ 0.99. |

**Coverage Denominator**: All configuration items for production services.
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `config_in_vcs AND review_approval_required` | `cmdb_config_state_recorded AND schema_validation_before_apply AND coverage >= 0.60` | `drift_detection_continuous AND drift_alert_active AND drift_in_incident_timeline AND policy_as_code_in_ci AND secrets_via_vault AND developer_local_policy_active AND coverage >= 0.90` | `drift_to_remediation_p95_minutes <= 30 AND baseline_drift_recall >= 0.80 AND zero_plaintext_secrets AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Store all configuration in version control (config-as-code) | chg.config.01 | — |
| Require review and approval before applying config changes | chg.config.02 | chg.config.01 |
| Record expected configuration state for all services in CMDB | chg.config.03 | chg.config.01, plt.cmdb.01 |
| Run automated config validation before every apply | chg.config.04 | chg.config.01 |
| Continuously compare real state against declared state for config drift | chg.config.05 | chg.config.03, chg.config.04 |
| Fire a config drift alert when actual config deviates from declared state | chg.config.06 | chg.config.05 |
| Correlate config changes in incident timeline to support RCA | chg.config.07 | chg.config.05 |
| Gate config changes in CI/CD pipeline with policy-as-code | chg.config.08 | chg.config.04 |
| Integrate with `sec.secrets`: configs reference vault paths, never plaintext (NEW v1.4) | chg.config.09 | chg.config.04, sec.secrets.04 |
| Shift policy-as-code left to developer-local (pre-commit hooks / IDE) (NEW v1.4) | chg.config.10 | chg.config.08 |

---

## Domain 5: Capacity & Resource Management (`cap`)

> Note: "Capacity" in this domain name refers to operational *resource capacity* (CPU / memory / headroom), distinct from the framework's rated unit "capability." The `cap.*` capability names retain "Capacity" for that reason.

### Layer 5.1: Capacity Definition

#### cap.registry — Capacity Metric Registry

> Canonical registry of capacity metrics per component type: what to measure, where to read it, what red lines look like.

| Level | Criteria |
|---|---|
| L1 | Key capacity metric definitions documented per component type. |
| L2 | Alert threshold defined per metric per severity; time dimension distinguished (peak vs. average). |
| L3 | Definitions consumed by both monitoring platform and budget tooling; capacity definition workflow triggered before new component go-live. |
| L4 | Dynamic threshold false-positive rate ≤ 0.05; threshold-recommendation acceptance rate ≥ 0.70; coverage ≥ 0.99 of registered component types. |

**Coverage Denominator**: Key capacity metrics for all component types (`reg.component-tax`).
**Decay Window**: 365 days.
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `capacity_metric_registry_doc_exists` | `alert_thresholds_defined_per_metric AND time_dimension_captured` | `registry_consumed_by_monitoring_and_budget AND new_service_trigger_process_exists` | `dynamic_threshold_false_positive_rate <= 0.05 AND threshold_recommendation_accept_rate >= 0.70 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Define key capacity metrics per component type | cap.registry.01 | obs.golden.02, obs.golden.03, reg.component-tax.01 |
| Define alert threshold per metric at each severity level | cap.registry.02 | cap.registry.01, obs.alert-def.01 |
| Capture time dimension: peak threshold vs. average threshold | cap.registry.03 | cap.registry.02 |
| Consume capacity metric definitions in both monitoring platform and budget tooling | cap.registry.04 | cap.registry.01 |
| Trigger capacity definition workflow before go-live for new service types | cap.registry.05 | cap.registry.01 |

---

### Layer 5.2: Capacity Inspection

#### cap.inspect — Continuous Capacity Health Monitoring

> Continuous capacity-health monitoring against the registered metrics. The "do we have room?" capability at present-tense.

| Level | Criteria |
|---|---|
| L1 | Manual capacity health check report exists. |
| L2 | Capacity inspection report auto-generated (daily/weekly); 30/60/90-day utilization trends; coverage ≥ 60%. |
| L3 | Pre-threshold anomaly detection; Capacity Health Score dashboard; anomaly auto-creates ticket; coverage ≥ 90%. |
| L4 | Exhaustion-prediction horizon ≥ 30 days; prediction MAE ≤ 15%; coverage ≥ 0.99. |

**Coverage Denominator**: All-layer capacity metrics for all production services.
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `manual_capacity_report_exists` | `auto_report_generated AND utilization_trend_90days AND coverage >= 0.60` | `pre_threshold_anomaly_detection_active AND health_score_dashboard AND auto_ticket_on_anomaly AND coverage >= 0.90` | `exhaustion_prediction_horizon_days >= 30 AND prediction_mae_pct <= 15 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Auto-generate capacity inspection report daily and weekly | cap.inspect.01 | cap.registry.01 |
| Trend per-service and per-component utilization over 30 / 60 / 90 days | cap.inspect.02 | cap.inspect.01 |
| Detect and alert on capacity anomalies before threshold breach | cap.inspect.03 | cap.inspect.02, cap.registry.02 |
| Show capacity health score per service in dashboard | cap.inspect.04 | cap.inspect.02 |
| Auto-create ticket for capacity anomalies requiring human action | cap.inspect.05 | cap.inspect.03 |
| Ensure inspection covers all layers: business QPS + all infra components | cap.inspect.06 | cap.inspect.01 |

---

### Layer 5.3: Capacity Forecasting

#### cap.forecast — Demand Prediction

> Forecasting of demand against capacity baselines.

| Level | Criteria |
|---|---|
| L1 | Manual historical growth trend review process exists. |
| L2 | Capacity estimates for planned peaks; horizontal/vertical auto-scaling configured; coverage ≥ 60% T0/T1 services. |
| L3 | Statistical forecast model; load testing pre-launch; SLO-driven headroom target. |
| L4 | Forecast MAPE ≤ 15%; auto-scaling action precision ≥ 0.85; coverage ≥ 0.99 T0/T1. |

**Coverage Denominator**: Capacity planning for all T0/T1 services.
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `historical_growth_review_process_exists` | `event_capacity_estimate_doc_exists AND auto_scaling_configured AND coverage >= 0.60` | `statistical_forecast_model_exists AND load_test_pre_launch_executed AND slo_driven_headroom_target` | `forecast_mape_pct <= 15 AND auto_scaling_action_precision >= 0.85 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Review historical growth trends on a regular cadence | cap.forecast.01 | cap.inspect.02 |
| Produce manual capacity estimates for planned peak events | cap.forecast.02 | cap.forecast.01 |
| Configure horizontal and vertical auto-scaling for all critical services | cap.forecast.03 | cap.inspect.03 |
| Build a statistical demand forecasting model (peak-event vs. organic growth) | cap.forecast.04 | cap.forecast.01 |
| Conduct load testing before major launches with capacity headroom validated | cap.forecast.05 | cap.forecast.02 |
| Set SLO-driven headroom target: capacity buffer protects error budget | cap.forecast.06 | cap.forecast.03, rel.slo.05 |
| Integrate capacity forecast into release and project planning | cap.forecast.07 | cap.forecast.04 |
| Implement leading indicator-based auto-scaling | cap.forecast.08 | cap.forecast.04, cap.forecast.03 |

---

### Layer 5.4: FinOps & Cost Management

#### cap.cost — Cloud Cost Visibility

> Cloud cost attribution and visibility per service, team, and environment. v1.4 reframes L4: sustained resource utilization replaces quarterly savings % (review item — savings is exhaustible; utilization is steady-state).

| Level | Criteria |
|---|---|
| L1 | Resource tagging standard exists; basic cost report accessible. |
| L2 | Chargeback/showback model; monthly cost reports distributed; ≥ 85% of spend attributed. |
| L3 | Quarterly rightsizing recommendations; cost anomaly spike alerting; unit economics calculable; RI/Savings Plan quarterly review. |
| L4 | Cluster CPU p99 utilization ≥ 0.50 sustained; idle-resource auto-reclaim rate ≥ 0.80; recommendation acceptance rate ≥ 0.60; cost-attribution coverage ≥ 0.99. |

**Coverage Denominator**: All production resource spend.
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `resource_tagging_standard_exists AND basic_cost_report_accessible` | `chargeback_or_showback_model_exists AND monthly_reports_distributed AND cost_attribution >= 0.85` | `rightsizing_quarterly_exists AND anomaly_alert_active AND unit_economics_calculable AND commitment_review_executed` | `cluster_cpu_p99_utilization >= 0.50 AND idle_resource_auto_reclaim_rate >= 0.80 AND recommendation_accept_rate >= 0.60 AND cost_attribution >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Allocate costs by team and service via resource tagging | cap.cost.01 | reg.svc-owner.01 |
| Attribute ≥ 85% of total cloud spend to an owner | cap.cost.02 | cap.cost.01 |
| Distribute monthly cost reports to service owners | cap.cost.03 | cap.cost.01 |
| Activate chargeback or showback model | cap.cost.04 | cap.cost.03 |
| Surface rightsizing recommendations quarterly | cap.cost.05 | cap.cost.02 |
| Review commitment-based discount coverage quarterly | cap.cost.06 | cap.cost.02 |
| Detect cost anomalies: alert on unexpected spend spikes | cap.cost.07 | cap.cost.01 |
| Track cost per unit: per request, per user, per transaction | cap.cost.08 | cap.cost.04 |

---

#### cap.budget — Budget Management

> Budget setting, tracking, and enforcement against attributed cost.

| Level | Criteria |
|---|---|
| L1 | Annual budget at team and service level. |
| L2 | Monthly budget vs. actuals comparison; alert at 80% consumption; quota management exists. |
| L3 | Budget forecast variance < 10%; budget breach triggers capacity/rightsizing review. |
| L4 | Budget forecast variance < 0.05; cost-optimization work on roadmap as first-class; coverage ≥ 0.99. |

**Coverage Denominator**: Budget execution for all teams/services.
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `annual_budget_set_per_team` | `monthly_budget_vs_actual_review AND 80pct_alert_active AND quota_management_exists` | `budget_forecast_variance < 0.10 AND budget_breach_triggers_review` | `budget_forecast_variance < 0.05 AND cost_optimization_on_roadmap AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Set annual budget per team and per service | cap.budget.01 | cap.cost.03 |
| Review budget vs. actuals monthly; alert when 80% consumed | cap.budget.02 | cap.budget.01 |
| Enforce quota management per service in platform | cap.budget.03 | cap.budget.01 |
| Forecast budget with target variance < 10% | cap.budget.04 | cap.budget.02 |
| Trigger capacity and rightsizing review on budget breach | cap.budget.05 | cap.budget.02 |
| Track cost optimization work on engineering roadmap as first-class work | cap.budget.06 | cap.budget.05, cap.cost.05 |

---

## Domain 2: Incident Management (`inc`)

### Layer 2.1: Incident Detection

#### inc.detect — Proactive Detection

> Internal detection capability — alerting plus continuous synthetic probing. MTTD is the headline metric; internal-detection rate vs customer-reported rate is the quality signal.

| Level | Criteria |
|---|---|
| L1 | Alerting configured; MTTD manually tracked; internal detection capability exists. |
| L2 | Synthetic probes running continuously; MTTD auto-calculated with trend dashboard; customer-reported rate tracked. |
| L3 | Leading-indicator anomaly detection; MTTD trend continuously improving; internal detection rate > customer-reported rate. |
| L4 | Internal detection rate ≥ 0.95 of T0/T1; MTTD p50 ≤ 60 s; prediction lead time ≥ 5 minutes against labeled incident set with precision ≥ 0.70. |

**Coverage Denominator**: All T0/T1 incidents — internal detection vs. customer-reported rate.
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `alerting_configured AND mttd_tracked_manually` | `synthetic_probes_running AND mttd_auto_calculated AND customer_report_rate_tracked` | `leading_indicator_detection_enabled AND mttd_trend_improving AND internal_detection_rate > customer_report_rate` | `internal_detection_rate >= 0.95 AND mttd_p50_seconds <= 60 AND prediction_precision >= 0.70 AND prediction_lead_time_minutes >= 5` |

| Skill | ID | Requires |
|---|---|---|
| Detect incidents internally before customers report them | inc.detect.01 | obs.alert-def.01 |
| Run synthetic probes / dial tests continuously for all user-facing endpoints | inc.detect.02 | inc.detect.01 |
| Track and trend MTTD per incident | inc.detect.03 | inc.detect.01 |
| Flag leading indicators with anomaly detection before SLO breach | inc.detect.04 | obs.alert-def.04 |
| Track customer-reported incident rate as a quality metric | inc.detect.05 | inc.detect.03 |

---

### Layer 2.2: Incident Response

#### inc.lifecycle — Incident Lifecycle Management

> Standardized severity, on-call rotation, Incident Commander role, escalation paths, and MTTR tracking. v1.4 distinguishes Major Incident Management (SEV0/SEV1) from ordinary incidents with separate command chain and decision support.

| Level | Criteria |
|---|---|
| L1 | Severity levels defined (SEV0–SEV3); manual on-call rotation; incident records exist. |
| L2 | Escalation paths defined; IC role defined; SEV0/SEV1 auto-notifies stakeholders; MTTR auto-calculated with monthly trend. |
| L3 | War Room process practiced regularly; auto-remediation playbooks cover top 5 incident types; SEV0/SEV1 follows distinct command chain with decision-support kit; MTTR continuously improving. |
| L4 | Mean SEV1 MTTR ≤ 30 minutes; auto-remediation playbook count ≥ 10 across top patterns; auto postmortem-draft generation rate ≥ 0.90 within 24 h paired with `aio.quality` agreement ≥ 0.80. |

**Coverage Denominator**: All SEV0/SEV1 incidents.
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `severity_levels_doc_exists AND oncall_roster_exists AND incident_records_exist` | `escalation_path_exists AND auto_notification_configured AND mttr_auto_calculated` | `war_room_process_practiced AND auto_remediation_playbooks_count >= 5 AND major_incident_distinct_command_chain` | `mean_sev1_mttr_minutes <= 30 AND auto_remediation_playbooks_count >= 10 AND auto_postmortem_draft_rate >= 0.90 AND aio_quality_agreement >= 0.80` |

| Skill | ID | Requires |
|---|---|---|
| Define incident severity classification: SEV0 / SEV1 / SEV2 / SEV3 | inc.lifecycle.01 | reg.event-tax.01 |
| Establish on-call rotation with primary and secondary contacts | inc.lifecycle.02 | inc.lifecycle.01 |
| Document escalation paths: L1 → L2 → EM | inc.lifecycle.03 | inc.lifecycle.02 |
| Define Incident Commander role | inc.lifecycle.04 | inc.lifecycle.01 |
| Trigger automated stakeholder notification on SEV0/SEV1 declaration | inc.lifecycle.05 | inc.lifecycle.01 |
| Document and practice war room / bridge call process | inc.lifecycle.06 | inc.lifecycle.04 |
| Track and trend MTTR per incident and per service monthly | inc.lifecycle.07 | inc.lifecycle.01 |
| Build auto-remediation playbooks for top recurring incident patterns | inc.lifecycle.08 | inc.lifecycle.07 |
| Operate Major Incident Management distinct command chain for SEV0/SEV1 (NEW v1.4) | inc.lifecycle.09 | inc.lifecycle.04, inc.lifecycle.06 |

---

#### inc.comms — Incident Communications

> The information backbone of an active incident. v1.4 pairs comms-completeness with self-healing rate so the metric measures incident *avoidance*, not only well-communicated incidents.

| Level | Criteria |
|---|---|
| L1 | Stakeholder notification list per severity defined; public status page exists. |
| L2 | Auto-notification to stakeholders on SEV0/SEV1 declaration; status page updated within 15 minutes of declaration; dedicated comms channel per severity. |
| L3 | Customer comms templates per scenario; multi-channel broadcast; comms cadence policy documented and enforced; comms-of-record archived; coverage ≥ 0.95 SEV0/SEV1. |
| L4 | Notification-to-stakeholder p95 ≤ 5 minutes; status-page first-update p95 ≤ 15 minutes; comms-completeness audit ≥ 0.95; **paired metric: self-healing rate ≥ 0.30 for matched failure patterns** (NEW v1.4); coverage ≥ 0.99. |

**Coverage Denominator**: All SEV0/SEV1 incidents.
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `stakeholder_notification_list_per_severity_exists AND status_page_exists` | `auto_notification_on_sev0sev1 AND status_page_updated_within_15min AND dedicated_comms_channel_per_severity` | `customer_comms_templates_exist AND multi_channel_broadcast AND cadence_policy_enforced AND comms_of_record_archived AND coverage >= 0.95` | `notify_stakeholder_p95_minutes <= 5 AND status_page_first_update_p95_minutes <= 15 AND comms_completeness_audit >= 0.95 AND self_healing_rate >= 0.30 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Define stakeholder notification list per severity with channels and roles | inc.comms.01 | inc.lifecycle.01 |
| Auto-notify stakeholders within 5 minutes of SEV0/SEV1 declaration | inc.comms.02 | inc.comms.01, inc.lifecycle.05 |
| Operate a customer-facing status page with documented update cadence | inc.comms.03 | inc.lifecycle.01 |
| Auto-update status page within 15 minutes of SEV0/SEV1 declaration | inc.comms.04 | inc.comms.03 |
| Define a dedicated comms channel per severity | inc.comms.05 | inc.lifecycle.06 |
| Document and enforce in-incident update cadence | inc.comms.06 | inc.comms.05 |
| Maintain customer comms templates per scenario | inc.comms.07 | inc.comms.03 |
| Archive all comms-of-record alongside the incident timeline | inc.comms.08 | inc.comms.06 |

---

#### inc.oncall — On-Call Management

> Sustainable on-call: rotation hygiene, noise budget enforcement, runbook maintenance, burnout monitoring. v1.4 adds explicit on-call equity (review G item — fairness across timezones/seniority/leave).

| Level | Criteria |
|---|---|
| L1 | Formal on-call rotation; primary/secondary contacts; top 10 runbooks maintained. |
| L2 | On-call load tracked (pages/shift); noise budget target set; runbooks updated after every novel incident. |
| L3 | Noise budget enforced (≤ 3 actionable pages/shift); follow-the-sun rotation; on-call retrospective normalized; burnout signals monitored; coverage equity ≤ 1.5× variance. |
| L4 | Actionable pages/shift p95 ≤ 3 sustained over 90 days; burnout-score < 0.20; on-call load forecast MAE ≤ 1.5 pages/shift; coverage equity ≤ 1.2× variance over rolling 12 months. |

**Coverage Denominator**: 7×24 on-call coverage for all production services.
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `oncall_roster_exists AND primary_secondary_configured AND top10_runbooks_exist` | `oncall_load_metrics_tracked AND noise_budget_target_set` | `noise_budget_met_3_pages_per_shift AND global_rotation_exists AND retro_cadence_exists AND burnout_monitoring_active AND coverage_equity_variance <= 1.5` | `actionable_pages_p95_per_shift <= 3 AND burnout_score < 0.20 AND oncall_load_forecast_mae <= 1.5 AND coverage_equity_variance <= 1.2` |

| Skill | ID | Requires |
|---|---|---|
| Operate formal on-call rotation with primary and secondary coverage | inc.oncall.01 | inc.lifecycle.02 |
| Document on-call policy: response time SLAs, compensation, escalation | inc.oncall.02 | inc.oncall.01 |
| Maintain runbooks for top 10 incident types per service | inc.oncall.03 | inc.oncall.01 |
| Track on-call load per engineer: pages per shift, total hours | inc.oncall.04 | inc.oncall.01 |
| Enforce alert noise budget: target ≤ 3 actionable pages per shift | inc.oncall.05 | obs.alert-def.06, inc.oncall.04 |
| Provide follow-the-sun rotation for globally distributed teams | inc.oncall.06 | inc.oncall.01 |
| Update runbooks after every novel incident | inc.oncall.07 | inc.oncall.03 |
| Hold on-call retrospective after each rotation cycle | inc.oncall.08 | inc.oncall.04 |
| Monitor burnout signals: attrition, escalation rate, page-to-resolve ratio | inc.oncall.09 | inc.oncall.04, inc.oncall.08 |
| Measure coverage equity across timezones, seniority, leave (NEW v1.4 G) | inc.oncall.10 | inc.oncall.04, tm.staffing.04 |

---

### Layer 2.3: Fault Diagnosis (RCA)

#### inc.rca — Root Cause Analysis Tooling

> Structured RCA workflow (alert → topo → trace → logs) with statistical correlation, pattern mining, and architectural-debt tracking.

| Level | Criteria |
|---|---|
| L1 | Standard RCA template exists; used for SEV0/SEV1; postmortem DB exists. |
| L2 | Structured RCA workflow; statistical correlation available; postmortem DB searchable. |
| L3 | SEV0/SEV1 RCA published within 24 hours; quarterly cross-incident pattern analysis; architectural debt backlog tracked. |
| L4 | RCA top-1 root-cause accuracy ≥ 0.65 against labeled set paired with `aio.quality` reviewer agreement ≥ 0.80; auto-draft publish p50 ≤ 60 minutes; quarterly debt-burn rate tracked. |

**Coverage Denominator**: All SEV0/SEV1 incidents.
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `rca_template_exists AND sev0sev1_rca_completion_rate > 0` | `structured_rca_workflow_exists AND statistical_correlation_available AND postmortem_db_searchable` | `rca_24h_completion_rate >= 1.0 AND quarterly_pattern_review_executed AND debt_backlog_tracked` | `rca_top1_accuracy >= 0.65 AND aio_quality_agreement >= 0.80 AND auto_draft_publish_p50_minutes <= 60 AND debt_burn_rate_tracked` |

| Skill | ID | Requires |
|---|---|---|
| Use a standard RCA template for all SEV0/SEV1 incidents | inc.rca.01 | inc.lifecycle.01 |
| Implement structured RCA workflow: alert → topo → node → trace → logs | inc.rca.02 | obs.topo.05, inc.rca.01 |
| Make statistical correlation available to rank root causes | inc.rca.03 | inc.rca.02 |
| Store RCA findings in a searchable postmortem database | inc.rca.04 | inc.rca.01 |
| Complete and publish RCA within 24 hours of incident resolution | inc.rca.05 | inc.rca.04 |
| Surface recurring root cause patterns across incidents quarterly | inc.rca.06 | inc.rca.04 |
| Track architectural debt items raised from RCA on engineering backlog | inc.rca.07 | inc.rca.06 |

---

### Layer 2.4: Post-mortem & Learning

#### inc.postmortem — Post-mortem Process

> Blameless postmortems with SLO-impact quantification, action-item tracking, and quarterly cross-incident pattern review. v1.4 pairs AI-draft acceptance with quality.

| Level | Criteria |
|---|---|
| L1 | Blameless postmortem template; used for SEV0/SEV1; completion rate > 0%. |
| L2 | SLO impact quantified (error budget consumed); action items tracked to completion; postmortems publicly searchable. |
| L3 | Quarterly cross-incident pattern review; SOPs or requirements auto-generated; SEV0/SEV1 completion rate = 100%; MTBF tracked over rolling 90 days. |
| L4 | SEV0/SEV1 within-24h completion rate ≥ 0.95; cross-incident pattern recall ≥ 0.80 vs. retro audit; AI-draft acceptance rate ≥ 0.60 paired with `aio.quality` reviewer agreement ≥ 0.80. |

**Coverage Denominator**: All SEV0/SEV1 incidents.
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `postmortem_template_exists AND sev0sev1_completion_rate > 0` | `error_budget_impact_quantified AND action_items_tracked AND postmortem_db_public` | `quarterly_pattern_review_executed AND auto_requirement_generation_exists AND sev0sev1_completion_rate = 1.0` | `sev0sev1_within_24h_completion_rate >= 0.95 AND pattern_recall >= 0.80 AND draft_acceptance_rate >= 0.60 AND aio_quality_agreement >= 0.80` |

| Skill | ID | Requires |
|---|---|---|
| Use blameless postmortem template for all SEV0/SEV1 incidents | inc.postmortem.01 | inc.rca.01 |
| Quantify SLO impact (error budget consumed) in every postmortem | inc.postmortem.02 | inc.postmortem.01 |
| Assign action items with owners and due dates; track to completion | inc.postmortem.03 | inc.postmortem.01 |
| Share postmortems org-wide in a searchable repository | inc.postmortem.04 | inc.postmortem.01 |
| Hold cross-incident pattern review quarterly | inc.postmortem.05 | inc.postmortem.04 |
| Auto-generate new SOP entries or engineering requirements from recurring patterns | inc.postmortem.06 | inc.postmortem.05, kb.rag.04 |
| Track MTBF per service over a rolling 90-day window | inc.postmortem.07 | inc.postmortem.02 |

---

### Layer 2.5: Customer Reliability  *(NEW v1.4 from G)*

#### inc.customer — Customer Reliability Commitments

> Customer-facing reliability commitments: service credit policy execution, customer postmortem delivery, SLA-vs-SLO drift tracking. The "what we owe the customer" layer that incident response makes good on.

| Level | Criteria |
|---|---|
| L1 | Service credit policy documented; manual customer postmortem delivery on request. |
| L2 | Auto-trigger credit-eligibility analysis on SEV0/SEV1; customer postmortem template; coverage ≥ 0.60 affected-customer incidents. |
| L3 | SLA-vs-SLO drift tracked monthly; auto-customer-postmortem within 5 business days; credit application within 30 days of incident; coverage ≥ 0.90. |
| L4 | SLA-vs-SLO drift < 0.02 sustained; customer-postmortem p95 delivery ≤ 5 business days; credit dispute rate < 0.05; coverage ≥ 0.99 affected customers. |

**Coverage Denominator**: All SEV0/SEV1 incidents with customer SLA exposure.
**Decay Window**: 180 days.
**Applicability**: `selected` (customer-facing platforms only).
**Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `service_credit_policy_documented AND manual_customer_postmortem_on_request` | `auto_credit_eligibility_analysis AND customer_postmortem_template AND coverage >= 0.60` | `sla_vs_slo_drift_monthly_tracked AND auto_customer_postmortem_5bd AND credit_application_30d AND coverage >= 0.90` | `sla_vs_slo_drift < 0.02 AND customer_postmortem_p95_bd <= 5 AND credit_dispute_rate < 0.05 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Document service credit policy per SLA tier | inc.customer.01 | rel.slo.02 |
| Auto-trigger credit-eligibility analysis on SEV0/SEV1 with customer impact | inc.customer.02 | inc.customer.01, biz.incident-impact.02 |
| Operate customer-postmortem template and delivery workflow | inc.customer.03 | inc.postmortem.01 |
| Track SLA-vs-SLO drift monthly; flag risk of SLA breach | inc.customer.04 | inc.customer.01, rel.slo.05 |
| Apply credits within 30 days of incident resolution | inc.customer.05 | inc.customer.02 |
| Track credit dispute rate as a quality signal | inc.customer.06 | inc.customer.05 |

---

## Domain 7: Emergency Operations & SOP Management (`emg`)

### Layer 7.1: SOP Library

#### emg.sop-lib — SOP Authoring & Lifecycle

> Authoring standards, lifecycle, and ownership for the SOP library. v1.4 pairs AI-draft acceptance with quality.

| Level | Criteria |
|---|---|
| L1 | Standardized SOP template; SOP DB full-text searchable. |
| L2 | SOPs version-controlled; approval workflow; coverage ≥ 70% alert types. |
| L3 | SOPs reviewed and updated after every novel incident (via `kb.lifecycle.03`); SOP coverage report; coverage ≥ 90%. |
| L4 | AI-draft acceptance rate ≥ 0.50 paired with `aio.quality` reviewer agreement ≥ 0.80; SOP quality score p50 ≥ 0.80; coverage ≥ 0.99 of cataloged alert types. |

**Coverage Denominator**: All defined alert types (`reg.alert-tax`).
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `sop_template_standardized AND sop_db_searchable` | `sop_version_control_exists AND approval_workflow_exists AND coverage >= 0.70` | `post_incident_sop_review_via_kb_lifecycle AND sop_coverage_report_generated AND coverage >= 0.90` | `ai_draft_acceptance_rate >= 0.50 AND aio_quality_agreement >= 0.80 AND sop_quality_score_p50 >= 0.80 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Standardize SOP template: SOP ID, alert IDs, pre-condition, action steps, escalation, rollback | emg.sop-lib.01 | inc.lifecycle.01, reg.event-tax.03 |
| Define concurrency policy per SOP: max parallel executions, circuit-break threshold | emg.sop-lib.02 | emg.sop-lib.01 |
| Version-control SOPs with auditable change history | emg.sop-lib.03 | emg.sop-lib.01 |
| Enforce SOP approval workflow: author → peer review → SRE lead sign-off | emg.sop-lib.04 | emg.sop-lib.03 |
| Review and validate SOPs after every novel incident | emg.sop-lib.05 | emg.sop-lib.04, inc.postmortem.01, kb.lifecycle.03 |
| Generate SOP coverage report per service | emg.sop-lib.06 | emg.sop-lib.01 |
| Make SOP database full-text searchable by symptom, component, and alert ID | emg.sop-lib.07 | emg.sop-lib.03 |

---

#### emg.sop-auto — SOP Automation

> Progressive automation of SOPs from documented procedures → one-click execution → fully autonomous remediation.

| Level | Criteria |
|---|---|
| L1 | SOPs classified: auto-trigger / human-confirm / manual-only. |
| L2 | Human-confirm SOPs in on-call UI with one-click execute/abort; execution results recorded; coverage ≥ 60% T0/T1 alerts. |
| L3 | Auto-trigger SOPs execute without human intervention on matched alert; failure auto-rolls back; SOP performance analytics; coverage ≥ 90%. |
| L4 | SOP-gap detection precision ≥ 0.75 paired with `aio.quality` reviewer agreement ≥ 0.80; AI-execution-optimization MTTR reduction ≥ 20% vs L3 baseline; coverage ≥ 0.99. |

**Coverage Denominator**: All T0/T1 alert types.
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `sop_classification_exists` | `human_confirm_sop_ui_exists AND execution_result_recorded AND coverage >= 0.60` | `auto_trigger_sop_operational AND auto_rollback_on_degradation AND performance_analytics_exists AND coverage >= 0.90` | `gap_detection_precision >= 0.75 AND aio_quality_agreement >= 0.80 AND mttr_reduction_pct_vs_l3 >= 20 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Classify SOPs: auto-trigger vs. human-confirm vs. manual-only | emg.sop-auto.01 | emg.sop-lib.01 |
| Execute auto-trigger SOPs in response to matched alert without human action | emg.sop-auto.02 | emg.sop-auto.01, obs.alert-sop.04 |
| Surface human-confirm SOPs in on-call UI with one-click proceed or abort | emg.sop-auto.03 | emg.sop-auto.01 |
| Log execution result per SOP run | emg.sop-auto.04 | emg.sop-auto.02, emg.sop-auto.03 |
| Execute auto-rollback if SOP action causes further degradation | emg.sop-auto.05 | emg.sop-auto.04 |
| Track SOP performance analytics: success rate, median execution time, escalation rate | emg.sop-auto.06 | emg.sop-auto.04 |
| Detect SOP gaps: postmortem auto-suggests new SOP when no existing SOP matched | emg.sop-auto.07 | emg.sop-auto.04, inc.postmortem.05, kb.rag.04 |

---

### Layer 7.2: SOP Execution

#### emg.sop-exec — Execution Tracking & Coordination

> Tracking and coordinating live SOP execution.

| Level | Criteria |
|---|---|
| L1 | Basic SOP execution records (timestamp/actor/outcome). |
| L2 | Real-time execution status visible to all on-call responders; execution audit log immutable; coverage ≥ 60%. |
| L3 | Concurrent SOP conflict detection; execution timeout/failure auto-escalates; SOP execution events in incident timeline; coverage ≥ 90%. |
| L4 | Auto-postmortem integration rate = 1.0; quarterly execution-efficiency analytics published; coverage ≥ 0.99. |

**Coverage Denominator**: All SOP execution instances.
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `sop_execution_basic_records_exist` | `realtime_execution_status_visible AND audit_trail_immutable AND coverage >= 0.60` | `concurrent_conflict_detection AND auto_escalation_on_timeout AND sop_events_in_incident_timeline AND coverage >= 0.90` | `auto_postmortem_integration_rate = 1.0 AND quarterly_efficiency_analytics_published AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Show SOP execution status in real-time to all on-call responders | emg.sop-exec.01 | emg.sop-auto.02 |
| Detect concurrent SOP conflicts: prevent two conflicting SOPs running simultaneously | emg.sop-exec.02 | emg.sop-exec.01, emg.sop-lib.02 |
| Enforce concurrency limits per SOP type | emg.sop-exec.03 | emg.sop-exec.02 |
| Retain execution audit trail with timestamps, actor, and outcome | emg.sop-exec.04 | emg.sop-auto.04 |
| Auto-trigger escalation when SOP execution times out or fails | emg.sop-exec.05 | emg.sop-exec.01 |
| Publish SOP execution events into the incident timeline | emg.sop-exec.06 | emg.sop-exec.01 |
| Feed SOP outcome automatically into the postmortem workflow | emg.sop-exec.07 | emg.sop-exec.04, inc.postmortem.03 |

---

# TIER 4 — Reliability engineering

Derived from operations. SLOs are defined operationally after observing real traffic.

---

## Domain 6: Reliability Engineering (`rel`)

### Layer 6.1: SLO / SLI / SLA Management

#### rel.slo — SLO Definition & Tracking

> Service-level objectives defined per user-facing service, with error-budget tracking, burn-rate alerting, and SLO-gated deploys. v1.4 adds **automated runtime EBP enforcement** — when SLO is actively burning, auto-throttle / degrade / load-shed (not only change-time freezes).

| Level | Criteria |
|---|---|
| L1 | SLIs identified for critical user journeys; SLO targets documented; coverage > 0% T0 services. |
| L2 | Error budget queryable; real-time SLO dashboard; SLO breach auto-triggers postmortem; coverage ≥ 60% services with SLAs. |
| L3 | Multi-window burn-rate alerting; error budget policy enforced (exhaustion blocks release); quarterly SLO review; SLOs tied to business outcomes; coverage ≥ 90%. |
| L4 | Error-budget exhaustion prediction horizon ≥ 24 h; SLO-recommendation business-alignment score ≥ 0.80 (validated via `biz.outcome-trace`); **automated runtime EBP active**: auto-throttle/degrade/load-shed when SLO burning; coverage ≥ 0.99. |

**Coverage Denominator**: All services with SLA commitments (`reg.svc-tier`).
**Decay Window**: 90 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `sli_identified AND slo_targets_documented AND coverage > 0` | `error_budget_queryable AND slo_dashboard_exists AND postmortem_auto_triggered AND coverage >= 0.60` | `multiwindow_burn_rate_alerts AND error_budget_policy_enforced AND quarterly_slo_review_executed AND coverage >= 0.90` | `eb_exhaustion_prediction_horizon_hours >= 24 AND slo_business_alignment_score >= 0.80 AND runtime_ebp_enforcement_active AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Identify SLIs for all critical user journeys | rel.slo.01 | — |
| Agree SLO targets with product and engineering stakeholders | rel.slo.02 | rel.slo.01 |
| Store SLO documentation in a shared, versioned repository | rel.slo.03 | rel.slo.02 |
| Build a real-time SLO status dashboard visible to engineering and business | rel.slo.04 | rel.slo.02 |
| Calculate and track error budget per SLO | rel.slo.05 | rel.slo.02 |
| Document and enforce error budget policy: feature freeze when exhausted | rel.slo.06 | rel.slo.05 |
| Trigger postmortem automatically on SLO breach | rel.slo.07 | rel.slo.05, inc.postmortem.01 |
| Hold quarterly SLO reviews with product leadership | rel.slo.08 | rel.slo.04 |
| Tie SLOs to business outcomes, not only technical metrics | rel.slo.09 | rel.slo.02, biz.metric-map.02 |
| Enable multi-window burn-rate alerting for early error budget depletion warning | rel.slo.10 | rel.slo.05, obs.alert-def.03 |
| Gate CI/CD deployment on SLO status: block when SLO is at risk | rel.slo.11 | rel.slo.06, chg.cicd.05 |
| Operate automated runtime EBP: auto-throttle / degrade / load-shed when SLO burning (NEW v1.4) | rel.slo.12 | rel.slo.10, rel.resilience.07 |

---

#### rel.sli-def — Quality Indicator Definitions

> Canonical SLI definitions per service type — what's measured, how, and what counts as "good."

| Level | Criteria |
|---|---|
| L1 | Core indicator definition document (with business meaning). |
| L2 | Data source identified and validated; calculation rules formalized; alert rules defined. |
| L3 | Quality observation at system dimension (not just component); version-controlled; SLI coverage gaps auto-detected. |
| L4 | Auto SLI gap-detection recall ≥ 0.90; SLI-quality score correlation to incident rate ≥ 0.70 (Spearman); coverage ≥ 0.99. |

**Coverage Denominator**: Quality indicators for all services with SLA commitments.
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `sli_definition_doc_with_business_meaning_exists` | `data_source_validated AND calculation_rules_formalized AND alert_rules_defined` | `system_dimension_sli_exists AND versioned_definitions AND auto_gap_detection_enabled` | `auto_gap_detection_recall >= 0.90 AND quality_score_incident_correlation >= 0.70 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Define core indicator names with business meaning documented | rel.sli-def.01 | rel.slo.01 |
| Identify and validate the data source for each indicator | rel.sli-def.02 | rel.sli-def.01 |
| Formalize and review calculation rules per indicator | rel.sli-def.03 | rel.sli-def.02 |
| Define anomaly and alert rules per indicator | rel.sli-def.04 | rel.sli-def.03 |
| Observe quality at system dimension, not only per component | rel.sli-def.05 | rel.sli-def.03 |
| Version quality definitions and change-manage them like code | rel.sli-def.06 | rel.sli-def.03 |
| Auto-detect SLI coverage gaps when new services lack defined indicators | rel.sli-def.07 | rel.sli-def.06 |

---

### Layer 6.2: Chaos Engineering & Resilience Testing

#### rel.chaos — Controlled Failure Experiments

> Controlled chaos experiments to validate resilience claims. v1.4 reframes L4 from findings-quota to **emergency-plan coverage validated by chaos** — chaos exercises the response, not just surfaces new failure modes.

| Level | Criteria |
|---|---|
| L1 | Chaos experiment plan and catalog exist. |
| L2 | Experiments integrated with incident response; experiments cover 5 failure modes. |
| L3 | Production chaos with blast-radius controls; quarterly T0/T1 coverage; findings inform SLO/architecture decisions. |
| L4 | Emergency-plan coverage validated by chaos ≥ 0.90; quarterly T0/T1 coverage = 1.0; experiment-induced incident rate < 0.02; findings-to-backlog conversion rate ≥ 0.80. |

**Coverage Denominator**: All T0/T1 services, quarterly cadence.
**Decay Window**: 90 days.
**Applicability**: `selected`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `chaos_experiment_plan_exists AND experiment_catalogue_exists` | `experiment_types_cover_5_failure_modes AND auto_halt_on_slo_breach` | `production_chaos_executed AND blast_radius_controls_active AND quarterly_t0t1_coverage AND chaos_informs_slo_decisions` | `emergency_plan_chaos_validated_coverage >= 0.90 AND quarterly_t0t1_coverage = 1.0 AND chaos_induced_incident_rate < 0.02 AND findings_to_backlog_rate >= 0.80` |

| Skill | ID | Requires |
|---|---|---|
| Establish a sanctioned chaos experiment program | rel.chaos.01 | — |
| Build experiment catalogue: CPU, memory, network, disk, dependency kill | rel.chaos.02 | rel.chaos.01 |
| Run experiments in production with defined blast radius controls | rel.chaos.03 | rel.chaos.02 |
| Integrate experiment execution with incident response: auto-halt on SLO breach | rel.chaos.04 | rel.chaos.03, inc.lifecycle.01 |
| Use chaos experiments as regression tests for previously fixed failure modes | rel.chaos.05 | rel.chaos.04 |
| Run chaos experiments for critical services at least quarterly | rel.chaos.06 | rel.chaos.03 |
| Validate emergency plan coverage by chaos (NEW v1.4 — reframe of L4) | rel.chaos.07 | rel.chaos.04, emg.sop-lib.01 |
| Track chaos findings as engineering backlog items | rel.chaos.08 | rel.chaos.07 |

---

#### rel.dr — Disaster Recovery

> Disaster-recovery posture: RTO/RPO targets, tested failover, cross-region capability, BCP drills.

| Level | Criteria |
|---|---|
| L1 | RTO/RPO defined per service; DR runbook documented; coverage > 0% T0 services. |
| L2 | Backup procedures established and periodically validated; DR controller platform manages switchover; coverage ≥ 60% T0/T1. |
| L3 | Cross-AZ/RZ failover tested; annual DR test for T0/T1; results compared against RTO/RPO; DR state in SLO dashboard; coverage = 100% T0/T1. |
| L4 | DR-test RTO/RPO meet rate = 1.0 over rolling 12 months; auto DR-decision precision ≥ 0.95 against tabletop set; T0/T1 coverage = 1.0. |

**Coverage Denominator**: All T0/T1 services.
**Decay Window**: 365 days.
**Applicability**: `all`. **Default criticality**: P0 (T0/T1), P1 (T2/T3).

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `rto_rpo_defined_per_service AND dr_runbook_exists AND coverage > 0` | `backup_restore_tested AND dr_controller_platform_operational AND coverage >= 0.60` | `cross_az_rz_failover_test_record_exists AND annual_dr_test_executed AND dr_test_meets_rto_rpo AND coverage = 1.0` | `dr_test_rto_rpo_meet_rate = 1.0 AND auto_dr_decision_precision >= 0.95 AND coverage = 1.0` |

| Skill | ID | Requires |
|---|---|---|
| Define RTO and RPO targets per service tier | rel.dr.01 | rel.slo.02, reg.svc-tier.01 |
| Document and version-control DR runbooks | rel.dr.02 | rel.dr.01 |
| Establish backup procedures and verify with restore tests | rel.dr.03 | rel.dr.01 |
| Manage DR switchover via a DR controller platform | rel.dr.04 | rel.dr.02 |
| Validate cross-AZ and cross-RZ failover by test | rel.dr.05 | rel.dr.04 |
| Test DR for all T0/T1 services at least annually | rel.dr.06 | rel.dr.05 |
| Measure DR test results against RTO/RPO targets | rel.dr.07 | rel.dr.06 |
| Show DR state in SLO dashboards | rel.dr.08 | rel.dr.05, rel.slo.04 |

---

### Layer 6.3: Resilience Patterns

#### rel.resilience — Service Resilience

> Defensive patterns at the service level: retries with backoff, circuit breakers, bulkheads, graceful degradation, dependency isolation.

| Level | Criteria |
|---|---|
| L1 | Resilience pattern design document exists. |
| L2 | All outbound calls have timeout; retry with backoff+jitter; circuit breakers deployed; coverage ≥ 60%. |
| L3 | Bulkhead isolation; graceful degradation tested; load shedding configured; dependency health in dashboard; acceptance includes resilience check; coverage ≥ 90%. |
| L4 | Self-healing pattern success rate ≥ 0.80; resilience-pattern coverage ≥ 0.99; degradation-path test pass rate ≥ 0.95. |

**Coverage Denominator**: All production services with cross-service dependencies.
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P0.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `resilience_pattern_design_doc_exists` | `timeout_configured AND retry_with_backoff AND circuit_breaker_deployed AND coverage >= 0.60` | `bulkhead_isolation AND graceful_degradation_tested AND load_shedding_configured AND dependency_health_in_dashboard AND coverage >= 0.90` | `self_healing_success_rate >= 0.80 AND resilience_coverage >= 0.99 AND degradation_path_test_pass_rate >= 0.95` |

| Skill | ID | Requires |
|---|---|---|
| Configure timeouts for all outbound calls; eliminate unbounded waits | rel.resilience.01 | — |
| Implement retries with exponential backoff and jitter | rel.resilience.02 | rel.resilience.01 |
| Deploy circuit breakers for all critical downstream dependencies | rel.resilience.03 | rel.resilience.02 |
| Apply rate limiting at ingress to prevent overload | rel.resilience.04 | — |
| Implement bulkhead isolation: protect critical workloads from non-critical load | rel.resilience.05 | rel.resilience.03 |
| Define, document, and test graceful degradation paths | rel.resilience.06 | rel.resilience.05 |
| Configure load shedding for overload scenarios | rel.resilience.07 | rel.resilience.04, rel.resilience.06 |
| Show dependency health in service dashboards | rel.resilience.08 | obs.topo.01, rel.resilience.03 |
| Verify resilience coverage during acceptance testing for every new service | rel.resilience.09 | rel.resilience.06, svc.accept-func.01 |

---

#### rel.vendor — Vendor / SaaS Toolchain Risk  *(NEW v1.4 from G)*

> Resilience against external dependency failure: SaaS reliability, multi-vendor fallback strategy, third-party dependency posture. Distinct from `sec.iam` (vendor security) — `rel.vendor` is about vendor *reliability* and operational fallback when an external dependency degrades.

| Level | Criteria |
|---|---|
| L1 | Critical vendors inventoried (APM, CDN, DNS, auth, secrets, cloud); per-vendor outage runbook. |
| L2 | Vendor SLA tracked and compared to actual availability; per-vendor blast-radius assessment; coverage ≥ 0.60 critical vendors. |
| L3 | Multi-vendor fallback for at least 2 critical functions; vendor-degradation auto-detection; coverage ≥ 0.90. |
| L4 | Vendor-incident MTTR p95 ≤ 30 min for matched fallback paths; vendor-SLA-vs-actual variance < 0.02; multi-vendor coverage = 1.0 of T0-dependency vendors. |

**Coverage Denominator**: All critical SaaS / vendor dependencies in production.
**Decay Window**: 180 days.
**Applicability**: `all`. **Default criticality**: P1.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `critical_vendors_inventoried AND per_vendor_outage_runbook` | `vendor_sla_tracked AND blast_radius_assessment AND coverage >= 0.60` | `multi_vendor_fallback_for_2_critical AND vendor_degradation_auto_detection AND coverage >= 0.90` | `vendor_incident_mttr_p95_min <= 30 AND vendor_sla_actual_variance < 0.02 AND multi_vendor_coverage_t0 = 1.0` |

| Skill | ID | Requires |
|---|---|---|
| Inventory critical SaaS / vendor dependencies (APM, CDN, DNS, auth, secrets, cloud) | rel.vendor.01 | — |
| Document per-vendor outage runbook | rel.vendor.02 | rel.vendor.01 |
| Track vendor SLA and compare against actual availability | rel.vendor.03 | rel.vendor.01 |
| Assess per-vendor blast radius (which services degrade if vendor down) | rel.vendor.04 | rel.vendor.01, reg.asset-relations.03 |
| Implement multi-vendor fallback for at least 2 critical functions | rel.vendor.05 | rel.vendor.04 |
| Auto-detect vendor degradation and route to fallback | rel.vendor.06 | rel.vendor.05, obs.pipeline.04 |

---

# TIER 5 — Special modes

Configuration of base capabilities for specific operational windows.

---

## Domain 10: Event Operations & Big Sale Management (`evt`)

> Domain `evt` measures only the *event-time configuration and activation* of base-domain capabilities — not the base capabilities themselves. Each `evt.*` skill carries an explicit base-capability prerequisite. An `evt` rating is bounded by its base prerequisites.

### Layer 10.1: Event Preparation

#### evt.readiness — Pre-Event Readiness Validation

> Event-time readiness checks applied to base-domain capabilities: capacity headroom, alert routing, DR posture, SOP coverage.

| Level | Criteria |
|---|---|
| L1 | Readiness checklist template exists; manual review process; contact list maintained. |
| L2 | Systematic tracking of checklist completion rate; coverage ≥ 0.60 of in-scope services; freshness windows defined per check. |
| L3 | Automated readiness check pulls live state from base-domain platforms; incomplete items auto-alert; readiness gate blocks event start when threshold unmet; coverage ≥ 0.90. |
| L4 | Readiness-score predictive accuracy ≥ 0.85 against post-event incident outcomes; auto-remediation ticket close-rate within freeze window ≥ 0.70; coverage ≥ 0.99. |

**Coverage Denominator**: All T0/T1 services in event scope.
**Decay Window**: 90 days.
**Applicability**: `selected`. **Default criticality**: P1.
**Base prerequisites (must be ≥ L2 for evt.readiness L2; ≥ L3 for evt.readiness L3+):** `cap.forecast`, `rel.dr`, `rel.resilience`, `inc.oncall`.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `readiness_checklist_template_exists AND contact_list_exists AND manual_review_process_exists` | `systematic_tracking_exists AND completion_rate_metric_exists AND check_freshness_windows_defined AND coverage >= 0.60` | `auto_validation_integrated_with_base_platforms AND incomplete_item_alert_active AND event_start_gate_active AND coverage >= 0.90` | `readiness_score_outcome_accuracy >= 0.85 AND auto_ticket_close_rate >= 0.70 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Define event-readiness checklist template covering capacity / DR / on-call / dependencies | evt.readiness.01 | reg.svc-tier.01 |
| Pre-event capacity validation gate: check `cap.forecast` outputs against projected event peak | evt.readiness.02 | evt.readiness.01, cap.forecast.05 |
| Pre-event DR validation gate: check `rel.dr` cross-AZ test results within freshness window | evt.readiness.03 | evt.readiness.01, rel.dr.05 |
| Pre-event resilience validation gate: confirm `rel.resilience` patterns active for in-scope services | evt.readiness.04 | evt.readiness.01, rel.resilience.06 |
| Automate readiness scoring with auto-remediation ticket creation | evt.readiness.05 | evt.readiness.02, evt.readiness.03, evt.readiness.04 |

---

### Layer 10.2: Event Execution

#### evt.execution — Event-Time Mode Activation

> Event-time mode activation: switching configuration, escalation thresholds, and on-call posture into elevated state for the event window, then unwinding cleanly afterward.

| Level | Criteria |
|---|---|
| L1 | Event-mode configurations documented; manual activation runbook exists. |
| L2 | Event-mode profiles stored in respective base platforms; coordinated activation runbook tested in tabletop. |
| L3 | One-click event-mode activation across all base platforms; activation logged and auditable; coverage ≥ 0.90 of in-scope services. |
| L4 | Activation p95 ≤ 5 minutes across all base platforms; rollback (event-end) p95 ≤ 5 minutes; configuration drift between profiles and live state < 0.01; coverage ≥ 0.99. |

**Coverage Denominator**: All T0/T1 services in event scope.
**Decay Window**: 180 days.
**Applicability**: `selected`. **Default criticality**: P1.
**Base prerequisites (must be ≥ L2 for evt.execution L2; ≥ L3 for evt.execution L3+):** `chg.risk`, `obs.alert-def`, `obs.dash`, `inc.detect`, `rel.resilience`, `inc.lifecycle`, `inc.oncall`, `emg.sop-auto`.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `event_mode_config_docs_exist AND manual_activation_runbook_exists` | `event_mode_profiles_in_base_platforms AND coordinated_activation_runbook_tested` | `one_click_activation_exists AND activation_audit_log AND coverage >= 0.90` | `activation_p95_minutes <= 5 AND rollback_p95_minutes <= 5 AND profile_drift < 0.01 AND coverage >= 0.99` |

| Skill | ID | Requires |
|---|---|---|
| Activate event-mode change-freeze profile via change platform | evt.execution.01 | chg.risk.02 |
| Activate emergency-change green-channel profile for the event window | evt.execution.02 | evt.execution.01, chg.risk.07 |
| Push event-mode monitoring profile to observability platform | evt.execution.03 | obs.alert-def.01 |
| Push event-mode synthetic probe density to detection platform | evt.execution.04 | inc.detect.02 |
| Switch service dashboards to event view | evt.execution.05 | obs.dash.01 |
| Arm one-click degradation playbook chains | evt.execution.06 | rel.resilience.06, emg.sop-auto.02 |
| Activate event-mode incident response profile | evt.execution.07 | inc.lifecycle.06, inc.oncall.01 |

---

### Layer 10.3: Event Learning

#### evt.retro — Event Retrospective & Capability Feedback

> Event retrospective with structured feedback into base-domain capabilities.

| Level | Criteria |
|---|---|
| L1 | Post-event retrospective template; retrospective executed after every event. |
| L2 | Retrospective covers 4 dimensions; action items tracked to completion. |
| L3 | Retrospective conclusions auto-update SOP library; capability gaps auto-propagated to Hexagon Intent state; cross-event year-over-year pattern review executed. |
| L4 | Cross-event pattern recall ≥ 0.80 vs. retro audit; capability-gap-to-Intent propagation rate = 1.0; gap-to-resolution lead time p50 ≤ 1 quarter. |

**Coverage Denominator**: All event activities (count).
**Decay Window**: 180 days.
**Applicability**: `selected`. **Default criticality**: P1.
**Base prerequisites (must be ≥ L2):** `inc.postmortem`, `emg.sop-lib`.

| L1 Gate | L2 Gate | L3 Gate | L4 Gate |
|---|---|---|---|
| `post_event_retro_template_exists AND retro_executed_after_event` | `four_dimension_retro_conducted AND action_items_tracked` | `sop_library_auto_updated_from_retro AND capability_gap_auto_propagated_to_hexagon AND cross_event_review_executed` | `cross_event_pattern_recall >= 0.80 AND gap_to_intent_propagation_rate = 1.0 AND gap_to_resolution_p50_quarters <= 1` |

| Skill | ID | Requires |
|---|---|---|
| Execute multi-dimension event retrospective | evt.retro.01 | inc.postmortem.01 |
| Auto-update SOP library with event-specific runbooks | evt.retro.02 | evt.retro.01, emg.sop-lib.05 |
| Propagate capability gaps to Hexagon Intent state with owner + ETA | evt.retro.03 | evt.retro.01 |
| Execute cross-event year-over-year pattern review | evt.retro.04 | evt.retro.03, inc.postmortem.05 |

---

## Appendix A: Per-Capability Ownership Model

Every capability carries a v1.4 ownership record with these fields:

| Field | Purpose | Populator |
|---|---|---|
| `capability_owner` | Single accountable person for the capability's L-rating | SRE Lead (pre-populated) |
| `platform_owner` | PM / platform team responsible for the underlying platform | Engineering PM |
| `evidence_owner` | Who builds and maintains evidence predicates | Capability owner (self-fill) |
| `implementation_track` | `SRE` / `PM` / `Hybrid` (per-skill, not per-capability) | Capability owner (self-fill) |
| `rating_authority` | Who signs off rating changes | Hexagon reviewer / SRE Lead |

Population over Q2 of the v1.4 timeline. Capabilities marked NEW v1.4 default to `implementation_track: PM` for platform-needing skills, `SRE` for process skills.

---

## Appendix B: v1.3 → v1.4 Migration Notes (Hexagon import)

### Additive (pure additions)

- **Domains 13–16 (`kb`, `biz`, `aio`, `tm`)** — all new. Skills marked `lifecycle_state=Intent`, `track=PM` for platform-needing, `track=SRE` for process. Decay windows per Appendix C.
- **`sec.secrets` capability** — 6 new skills under Layer 9.2. `track=Hybrid` (vault platform may exist, rotation discipline is SRE).
- **`obs.pipeline` capability** — 6 new skills under Layer 1.1. `track=SRE` (telemetry stack already exists).
- **`obs.mesh` capability** — 5 new skills, `applicability=selected` to mesh-enabled platforms. `track=SRE`.
- **`inc.customer` capability** — 6 new skills under Layer 2.5. `applicability=selected` to customer-facing platforms. `track=Hybrid`.
- **`rel.vendor` capability** — 6 new skills under Layer 6.3. `track=SRE`.
- **`prv.lifecycle.07`** — 1 new skill (resource waste detection; B3 decision; replaces v1.2 `svc.bootstrap.04` migration TBD).
- **`prv.permissions.07–.08`** — 2 new skills (downstream resource-layer enforcement, break-glass workflow).
- **`reg.svc-owner.05–.06`** — 2 new skills (HR signals, commit signals).
- **Six framework-wide concept fields** — `applicability`, `target_level`, `target_date`, `progression_plan`, `criticality`, `dependency_role`, `business_outcome_link`, plus five ownership fields (Appendix A). Schema additions only.

### Aliases / renames (non-breaking)

- **Severity vocabulary (pending RFC-2026-002):** alias map `P0-services → T0`, `P1-services → T1`, `P0/P1-incidents → SEV0/SEV1`, etc. Until RFC-2026-002 lands, both vocabularies are valid query targets.
- **"Capacity" → "Capability"** terminology for rated units. Alias map written to `system_info.aliases` JSONB. `cap.*` domain retains "Capacity" (operational resource concept).
- **chg.risk.08, chg.risk.09, chg.config.09, chg.config.10** — new skills added; no existing skills displaced.
- **inc.lifecycle.09** — new Major Incident Management skill.
- **inc.oncall.10** — new coverage-equity skill.
- **rel.slo.12** — new automated-runtime-EBP skill.
- **rel.chaos.07** — L4 reframe; old skill text superseded; alias kept for historical ratings.
- **cap.cost L4 gate change** — sustained utilization replaces quarterly savings. Existing L4 ratings flagged `needs_reverification_under_v1.4_l4_gates=true`. Cron worker should not auto-demote.

### L4 gate updates (in-place, non-destructive to ratings)

- Every L4 gate referencing AI acceptance now pairs with a quality predicate from `aio.quality`. Existing L4 ratings carry forward with `needs_quality_pairing=true` flag until the next re-evidence cycle.
- New rating-dependency rule applied: a capability cannot be rated above the lowest maturity required by any hard upstream dependency (e.g., `obs.topo` L4 requires `reg.deployment-map` ≥ L3).

### Suggested import sequence

1. Run `framework.diff(v1.3, v1.4)` and review the report.
2. Apply terminology rename (`capacity` → `capability`); land alias map.
3. Apply additive changes for `kb` and `aio` (substrate for AI gates) before applying AI-quality pairing.
4. Apply `biz`, `tm`, and the new capabilities (`sec.secrets`, `obs.pipeline`, `obs.mesh`, `inc.customer`, `rel.vendor`).
5. Apply skill additions (`prv.*`, `reg.svc-owner.*`, etc.).
6. Apply L4 gate updates with `needs_reverification` flags.
7. Apply schema additions (applicability, target, criticality, ownership).
8. Apply severity rename (RFC-2026-002) — gated on RFC approval.
9. Run cron worker to re-verify Evidence Gates against new predicate definitions.

---

## Appendix C: Decay Windows Summary

| Capability | `decay_days` | Cycle anchor |
|---|---|---|
| **Tier 1 — Foundations** | | |
| reg.svc-catalog | 90 | service churn |
| reg.svc-tier | 180 | half-yearly |
| reg.svc-owner | 90 | team churn |
| reg.deployment-map | 60 | continuous |
| reg.alert-tax | 180 | half-yearly |
| reg.event-tax | 365 | annual |
| reg.component-tax | 365 | annual |
| reg.asset-relations | 180 | half-yearly |
| plt.idp | 180 | half-yearly |
| plt.cmdb | 90 | drift |
| plt.req | 180 | half-yearly |
| prv.pipeline | 180 | template refresh |
| prv.lifecycle | 180 | workflow review |
| prv.portal | 90 | continuous |
| prv.permissions | 90 | quarterly permission audit |
| kb.authoring | 180 | half-yearly |
| kb.lifecycle | 90 | continuous |
| kb.search | 90 | continuous |
| kb.graph | 180 | half-yearly |
| kb.health | 90 | continuous |
| kb.rag | 60 | embeddings drift |
| biz.metric-map | 180 | half-yearly |
| biz.health-dash | 90 | continuous |
| biz.incident-impact | 180 | half-yearly |
| biz.change-calendar | 180 | half-yearly |
| biz.outcome-trace | 90 | quarterly |
| aio.prompt | 90 | model/prompt cadence |
| aio.eval | 90 | model/prompt cadence |
| aio.drift | 90 | model drift cadence |
| aio.fallback | 180 | half-yearly |
| aio.quality | 90 | audit cadence |
| sec.iam | 90 | quarterly access review |
| sec.scan | 30 | CVE patch SLA |
| sec.compliance | 365 | annual audit |
| sec.secrets | 90 | rotation cadence |
| tm.staffing | 90 | quarterly |
| tm.competency | 180 | half-yearly |
| tm.cadence | 90 | quarterly |
| tm.project-mgmt | 180 | half-yearly |
| tm.collab | 180 | half-yearly |
| tm.training | 180 | half-yearly |
| tm.wellbeing | 90 | quarterly |
| **Tier 2 — Telemetry** | | |
| obs.golden | 90 | service drift |
| obs.infra | 90 | infra drift |
| obs.pipeline | 90 | continuous |
| obs.log-mgmt | 180 | platform-stable |
| obs.log-qual | 90 | (tightened from v1.3's 180) |
| obs.trace | 90 | service drift |
| obs.topo | 90 | dependency drift |
| obs.mesh | 90 | service drift |
| obs.alert-def | 90 | quarterly noise review |
| obs.alert-sop | 180 | SOP refresh |
| obs.dash | 180 | dashboard cycle |
| **Tier 3 — Operational** | | |
| svc.intake | 365 | annual review |
| svc.requirements | 365 | annual review |
| svc.cluster | 180 | template refresh |
| svc.accept-func | 180 | acceptance refresh |
| svc.accept-mon | 180 | acceptance refresh |
| chg.cicd | 180 | release cycle |
| chg.deploy | 180 | release cycle |
| chg.risk | 180 | release cycle |
| chg.verify | 90 | rollback drill cadence |
| chg.config | 90 | drift detection |
| cap.registry | 365 | annual review |
| cap.inspect | 90 | continuous |
| cap.forecast | 90 | peak-shift |
| cap.cost | 90 | quarterly |
| cap.budget | 90 | quarterly |
| inc.detect | 90 | continuous |
| inc.lifecycle | 180 | process review |
| inc.comms | 90 | continuous |
| inc.oncall | 90 | rotation churn |
| inc.rca | 180 | tooling cycle |
| inc.postmortem | 90 | quarterly review |
| inc.customer | 180 | half-yearly |
| emg.sop-lib | 90 | post-incident review |
| emg.sop-auto | 90 | post-incident review |
| emg.sop-exec | 180 | half-yearly |
| **Tier 4 — Reliability** | | |
| rel.slo | 90 | quarterly review |
| rel.sli-def | 180 | half-yearly |
| rel.chaos | 90 | quarterly |
| rel.dr | 365 | annual DR test |
| rel.resilience | 180 | half-yearly |
| rel.vendor | 180 | half-yearly |
| **Tier 5 — Special** | | |
| evt.readiness | 90 | per major event |
| evt.execution | 180 | config artifacts |
| evt.retro | 180 | per event cycle |

---

## Appendix D: Workspace Stratification Guide

Per the new `applicability` field, not every workspace rates every capability. Default stratification for the five SRE platforms:

| Capability category | Container | Traffic | Network | Storage | Shared-SRE |
|---|---|---|---|---|---|
| reg.* (registry) | ✓ all | ✓ all | ✓ all | ✓ all | ✓ all |
| plt.idp | ✓ | ✓ | — | — | ✓ |
| plt.cmdb | ✓ | ✓ | ✓ | ✓ | ✓ |
| plt.req | ✓ | ✓ | ✓ | ✓ | ✓ |
| prv.* | ✓ | ✓ | ✓ | ✓ | — |
| kb.* | ✓ | ✓ | ✓ | ✓ | ✓ |
| biz.metric-map / incident-impact / change-calendar / outcome-trace | ✓ | ✓ | ✓ | ✓ | ✓ |
| biz.health-dash | — (org-only) | — | — | — | ✓ (org-owner) |
| aio.* | ✓ if AIOps-platform | ✓ if AIOps-platform | — | — | ✓ |
| sec.* (incl. secrets) | ✓ | ✓ | ✓ | ✓ | ✓ |
| tm.* | ✓ | ✓ | ✓ | ✓ | ✓ |
| obs.* (incl. pipeline) | ✓ | ✓ | ✓ | ✓ | ✓ |
| obs.mesh | ✓ if mesh-enabled | ✓ if mesh-enabled | — | — | ✓ |
| svc.* (intake / requirements / cluster) | ✓ | ✓ | ✓ | ✓ | — |
| svc.accept-* | ✓ | ✓ | ✓ | ✓ | ✓ |
| chg.* | ✓ | ✓ | ✓ | ✓ | ✓ |
| cap.* | ✓ | ✓ | ✓ | ✓ | ✓ |
| inc.* (excl. customer) | ✓ | ✓ | ✓ | ✓ | ✓ |
| inc.customer | — (B2B-internal) | ✓ (customer-facing) | — | ✓ (storage SLA-bearing) | — |
| emg.* | ✓ | ✓ | ✓ | ✓ | ✓ |
| rel.slo / rel.sli-def / rel.resilience / rel.dr / rel.vendor | ✓ | ✓ | ✓ | ✓ | ✓ |
| rel.chaos | ✓ if chaos-enabled | ✓ if chaos-enabled | — | ✓ if chaos-enabled | ✓ |
| evt.* | — | ✓ (commerce events) | — | — | ✓ |

Approximate count per workspace:
- **Container**: ~78 of 87 capabilities
- **Traffic**: ~83 of 87
- **Network**: ~72 of 87
- **Storage**: ~76 of 87
- **Shared-SRE**: ~80 of 87 (no service-onboarding workflows)

Workspaces fill in `applicability` per capability at rating-setup time; this table is the catalog default. Workspace owners override with documented rationale.

---

## Changelog

- **v1.4 (2026-05-15)** — Active design phase. See "What's new in v1.4" at the top. Highlights: 4 new domains (`kb`, `biz`, `aio`, `tm`), 5 new capabilities in existing domains, terminology rename, severity vocabulary split (pending RFC-2026-002), three new framework-wide schema fields (applicability, target, criticality), per-capability ownership model, authority matrix, generalized rating-dependency rule, denominator confidence states, AI acceptance ↔ quality pairing, tier-based presentation re-order, L4 metric reframes, automated runtime EBP, L1–L4 ladder reframed forward-only. **+12 layers, +28 capabilities, +156 skills.**
- **v1.3 (2026-05-14)** — Domain 12 `prv` added (provisioning + operations portal + permissions), Domain 4 `svc` restructured, `inc.comms` + `reg.deployment-map` added, Layer 11.2 renamed, capability purpose statements, `obs.topo` L4 strengthened. **+1 net domain, +5 capacities, +41 net skills.**
- **v1.2 (2026-05-06)** — Domain 11 `reg` added, Domain 10 `evt` restructured (6 → 3 capacities), Layer headings restored across D1–D9, L4 gates measurable, L4 coverage relaxed to 0.99 except compliance-adjacent, decay windows added, English authoritative, evidence predicates externalized.
- **v1.0 Confirmed (2026-04-23)** — Initial confirmed catalog: 10 domains, 49 capacities, 321 skills.

