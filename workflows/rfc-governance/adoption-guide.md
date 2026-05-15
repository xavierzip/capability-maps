# RFC-Style Governance — Adoption Guide for the SRE Capability Working Group

> **Audience:** capability owners, reviewers, and anyone proposing changes to the SRE Capability Catalog.
> **Purpose:** get the working group productive with RFCs in 30 days.
> **Status:** Draft. Will become RFC-2026-001 (the meta-RFC) once approved.

---

## 1. Why we're doing this

The SRE Capability Catalog tells teams to measure themselves with evidence rather than attestation. The framework itself should be governed the same way. RFCs are how we do that.

Three concrete benefits we're after:

- **Auditability.** Six months from now, when someone asks "why does `sec.compliance` have a 365-day decay?" or "why was `evt` restructured?", the answer is "RFC-2026-014, signed off by X and Y, with these alternatives considered." That's a permanent record, not tribal memory.
- **Pace.** Twelve months × ~25 catalog-changing proposals from many capability owners. Without a written cadence the work either jams up in meetings or quietly drifts. RFCs create natural beats.
- **Quality.** Writing a thing down surfaces what's actually known vs assumed. The third round of "we should do X" becomes "we should do X because Y, here's the alternative Z we rejected, and here's how we'll know it worked."

Three things RFCs are *not*:

- Not bureaucracy. The minimum is a one-page document.
- Not a substitute for conversation. Comments inline + verbal sync when needed.
- Not for everything. Workspace-side rating decisions, evidence collection, day-to-day execution — none of that needs an RFC. Only catalog-side changes do.

---

## 2. What an RFC is, in one page

An RFC is a **written proposal** for a change to the catalog, **reviewed by named approvers**, with a **public decision trail.**

Every RFC is one markdown file. It has a number (`RFC-2026-NNN`), a title, a status (`Draft` / `In Review` / `Accepted` / `Rejected` / `Withdrawn` / `Superseded`), and a standard set of sections (Section 4 below).

The author owns the RFC. They drive comments to resolution. When the approver group signs off, the RFC is `Accepted` and the change ships.

---

## 3. The lifecycle

Four phases, four kinds of work.

### 3.1 Propose

Author drafts the RFC and opens it for review. Lives somewhere visible (git PR, Confluence, internal wiki). Status: `Draft`.

- Use the template (Section 4).
- Aim for under 5 pages for normal RFCs, under 10 for new-domain RFCs. Length is usually a smell of unresolved disagreement, not depth.
- Tag relevant stakeholders explicitly in `Approvers` and `Notified`.

### 3.2 Review

Approvers and tagged stakeholders read and comment. Status: `In Review`.

- Reviewers respond within the SLA (5 business days for first pass; 10 for full sign-off).
- Comments are inline. Author resolves each one — either by changing the RFC or by writing a "won't change, here's why."
- If an alternative wins, the RFC is updated and re-circulated.

### 3.3 Decide

Approver group reaches quorum (all named approvers sign off, or 3-of-5 if one is unresponsive past 10 business days). Status: `Accepted`, `Rejected`, or `Withdrawn`.

- `Accepted`: change goes in. The RFC is closed but retained as the permanent decision record.
- `Rejected`: the author can revise and re-submit, or accept the outcome.
- `Withdrawn`: author closes voluntarily.

### 3.4 Ship

Author makes the catalog change (PR to the catalog repo, schema update, alias-map entry). RFC number is referenced in the commit message.

If the RFC describes a multi-step change, the RFC stays the canonical reference until the change is fully applied.

---

## 4. The RFC template

Every RFC uses this shape. Sections are required unless marked optional.

```
# RFC-2026-NNN: <Short title>

Status: Draft | In Review | Accepted | Rejected | Withdrawn | Superseded
Author: <name>
Approvers: <name 1>, <name 2>, <name 3>
Notified: <stakeholders not voting>
Opened: YYYY-MM-DD
Decided: YYYY-MM-DD
Supersedes: <RFC-#>  # optional

## 1. Problem
1–2 paragraphs. What is broken or missing today. Concrete enough that a reader
can independently verify the problem exists.

## 2. Proposal
The change. Be specific — what fields, what files, what skill IDs.

## 3. Alternatives considered
2–4 alternatives with a one-paragraph reason each was not chosen. If none were
considered, write "none considered" honestly and expect pushback.

## 4. Migration impact
Who is affected. What breaks. Rollout sequence. Existing ratings — do they
carry forward, get re-evidenced, or get reset?

## 5. Evidence plan  # optional, for capability / gate changes
How we will know it worked. Pilot scope. Success criterion. Decay implications.

## 6. Open questions
Things the author wants reviewers to weigh in on. Mark each as
"decision needed" vs "want feedback."

## 7. Decision
Filled in by approvers at close. One paragraph + signoffs.
```

A few section-by-section notes.

**Problem.** Aim for falsifiable. "This is unclear" is not a problem statement; "the severity field has three different values across `inc.lifecycle`, `inc.lifecycle.01`, and `reg.event-tax.01`, and the 'P0/P1 incidents' denominator is therefore undefined" is.

**Alternatives.** The hardest discipline. The temptation is to write the proposal as if it were the only option. Reviewers learn most from why other options lost. If you have only one option, it's usually because you haven't looked.

**Migration impact.** Catalog changes ripple — a renamed capability ID breaks prerequisite chains, alias maps, workspace ratings, evidence predicates. Spell out the chain.

**Evidence plan.** For most schema RFCs this is short. For gate-level or new-capability RFCs, this is where "rated against what" gets answered.

**Open questions.** Be explicit about what you're delegating to reviewers vs what you've already decided. A vague "feedback welcome" wastes everyone's time.

---

## 5. Roles & the approver group

**Catalog Owner.** Single accountable owner of the framework as a whole. Always one of the approvers. Sets the RFC numbering scheme, runs the weekly pipeline review.

**Approver Group.** 3–5 named reviewers. Includes the Catalog Owner plus 2–4 rotating capability owners (rotate quarterly to spread load and avoid bottlenecking on one person).

**RFC Author.** Capability owner proposing the change. Owns the RFC end to end.

**Notified.** Stakeholders affected by the change who don't approve but should know. Examples: SRE Lead, Engineering PM, Security Lead, Compliance Lead.

**Adjacent capability owners.** If your RFC changes a capability another domain depends on, the adjacent capability owner should be a *reviewer*, not just notified.

---

## 6. SLA & cadence

- **First-pass review:** 5 business days from RFC opened.
- **Full sign-off:** within 10 business days of opening.
- **Quorum rule:** all named approvers sign off. If one approver is unresponsive past 10 business days, the remaining 3-of-5 can quorum and proceed; the unresponsive approver is recorded in the Decision section.
- **Major RFCs** (new domains, breaking changes): SLA extends to 15 business days. Rare.
- **Pipeline review:** Catalog Owner reviews the open RFC list weekly. Quarterly retro for the working group.

---

## 7. Worked example — RFC-2026-002: Severity Taxonomy Rename

The first real RFC the working group will run. Use this as the format for your own.

```markdown
# RFC-2026-002: Severity Taxonomy Rename — service_tier=T*, incident_severity=SEV*

Status: Draft
Author: <SRE Lead>
Approvers: <Catalog Owner>, <inc owner>, <reg owner>, <obs owner>
Notified: SRE Engineering Lead, IM Process Owner
Opened: 2026-06-02

## 1. Problem
Three different severity schemes exist within the v1.3 catalog:
- `inc.lifecycle` L1 criterion says "P0–P3"
- `inc.lifecycle.01` skill description says "P1–P4"
- `reg.event-tax.01` defines incident severity as "P1–P4"
- `reg.svc-tier` uses "P0/P1/P2/P3" — for services, not incidents

Result: every "P0/P1 incidents" denominator (used in inc.detect, inc.lifecycle,
inc.comms, inc.rca, inc.postmortem) is literally undefined. Is "P0" an incident
severity at all, or a service tier confused for one?

## 2. Proposal
Adopt distinct vocabularies:
- Service tier: T0 (top critical) / T1 / T2 / T3 — used in `reg.svc-tier`
  and downstream consumers.
- Incident severity: SEV0 (existential) / SEV1 (major prod) / SEV2 (degraded) /
  SEV3 (minor) — used in `reg.event-tax`, `inc.*`, `obs.alert-*`.

Replace every reference in the catalog. Alias map preserves historical
queries (P0-services → T0; P1-incidents → SEV1; etc.).

## 3. Alternatives considered
(a) Unified P1–P4 everywhere. Rejected — losing the service-vs-incident
    distinction collapses meaningful difference. A T0 service may have a SEV3
    incident; the tier is permanent, the severity is per-event.

(b) Keep P0-P3 services + P1-P4 incidents, document the asymmetry.
    Rejected — documentation that two vocabularies look similar but mean
    different things is exactly the bug we have today; reviewers and consumers
    will continue conflating them.

(c) Numeric-only (1–4 for each). Rejected — loses the visual cue that tells
    a reader "this is a service tier" vs "this is an incident severity" at
    a glance.

## 4. Migration impact
Catalog files: ~14 capabilities have severity references; all need rename.
Skill IDs: none change (severity values are in skill descriptions, not IDs).
Existing ratings: carry forward. Alias map written:
  P0-services → T0; P1-services → T1; P0/P1-incidents (ambiguous) → SEV0/SEV1
  per case-by-case audit (16 historical ratings affected — see appendix).
Workspace impact: workspaces using "P0/P1 services" denominator queries get
  aliased. Workspace dashboards may need label refresh; non-breaking.
Hexagon import: alias entries written to system_info.aliases JSONB.
Evidence predicates: predicates referencing severity strings updated.
Translation bundle (zh-CN): updated synchronously with English.

Rollout sequence:
1. Land alias map (additive, day 0).
2. Update catalog body, capability descriptions, skill text.
3. Update consumer references in obs.*, chg.*, rel.* per capability-owner
   sign-off (4 separate small PRs).
4. Deprecate P0–P3 strings as severity values after 60 days; reserve P-prefix
   for legacy compatibility only.

## 5. Evidence plan
Validation by grep: zero remaining references to "P0/P1/P2/P3" as incident
severity after step 2. Workspace dashboards verified at one platform (Traffic)
before broader rollout.

## 6. Open questions
- decision needed: T-prefix for service tier, or "Tier 0" preferred
  (longer but more obvious)? Lean: T0 for parity with SEV0.
- want feedback: Should we use SEV0–SEV4 (matches PagerDuty convention)
  instead of SEV0–SEV3? Lean against; we have 4 severities today.

## 7. Decision
[To be filled by approvers]
```

**What to notice in this example.**

- The Problem is concrete and falsifiable — anyone can grep the catalog and verify the three schemes exist.
- Three alternatives, each rejected with a one-line reason.
- The Migration section enumerates every place that breaks, not just the catalog body.
- Open questions distinguish `decision needed` from `want feedback`.
- The whole RFC is under 2 pages. A reviewer can read and decide in under 15 minutes.

---

## 8. Worked example — RFC-2026-005: Domain 13 `kb` (Knowledge & Documentation)

A bigger RFC because it introduces a new domain.

```markdown
# RFC-2026-005: Domain 13 kb — Knowledge & Documentation

Status: Draft
Author: <Catalog Owner>
Approvers: <SRE Lead>, <emg owner>, <inc owner>, <obs owner>, <aio owner>
Notified: Engineering PM, Documentation Platform Lead
Opened: 2026-07-01

## 1. Problem
The catalog has no first-class knowledge management domain. Knowledge artifacts
exist scattered across emg.sop-lib (SOPs), inc.oncall.03/07 (runbooks),
inc.rca.04 and inc.postmortem.04 (postmortems), rel.dr.02 (DR runbooks).
Cross-corpus search, knowledge graph, doc-health monitoring, and a RAG-ready
substrate for LLM consumption are all absent.

Two specific failure modes follow:
(a) Stale docs are a leading indicator of operational decay; the catalog has
    no instrument for it.
(b) Every AI-acceptance gate in the catalog (inc.postmortem.06,
    obs.alert-sop.02-05, emg.sop-auto.07) implicitly depends on a
    high-quality knowledge base nobody is rating. "AI acceptance ≥ 0.50"
    without a rated substrate is attestation that the team can be
    persuaded by an LLM.

## 2. Proposal
Add `kb` as Domain 13 — Foundations tier — with 3 layers, 6 capabilities,
~36 skills:

Layer 13.1 — Authoring & Lifecycle
- kb.authoring (templates, peer review, ownership at-authoring) — 6 skills
- kb.lifecycle (states, review cadence, deprecation, owner sync) — 6 skills

Layer 13.2 — Discoverability
- kb.search (cross-corpus unified search, top-k SLO) — 6 skills
- kb.graph (doc ↔ service ↔ alert ↔ incident graph, orphan detection) — 6 skills

Layer 13.3 — Quality & RAG-Readiness
- kb.health (staleness, link rot, contradiction detection) — 6 skills
- kb.rag (chunks, embeddings, retrieval audit, hallucination rate) — 6 skills

Full L1–L4 ladders, decay windows, prerequisites, and evidence gates:
see attached file `kb_domain_proposal.md`.

## 3. Alternatives considered
(a) Extend emg.sop-lib into a full KM capability. Rejected — SOPs are one of
    many corpora; cross-corpus concerns (search, graph, RAG) don't fit inside
    a SOP-scoped capability.

(b) Cross-cutting concern distributed across consumer domains. Rejected —
    without a single accountable owner, KM concerns die in maturity frameworks
    (the AIOps RFC will face this question; same answer).

(c) Defer to v1.5. Rejected — every AI-acceptance gate in v1.4 implicitly
    depends on kb.rag; deferring means the framework collects AI ratings
    against a rotten substrate for 12 months.

## 4. Migration impact
Additive — no existing capability restructured. Cross-reference updates to
four existing capabilities:
- obs.alert-sop.02 — adds kb.graph.03 as soft prerequisite
- inc.postmortem.06 — adds kb.rag.04 as L3+ prerequisite
- emg.sop-lib.05 — adds kb.lifecycle.03 as prerequisite
- All AI-acceptance L4 gates — add kb.rag at L3+ as soft prerequisite
  (bundled with AI-quality pairing RFC)

Workspace impact: kb.* applicability = "all", criticality = mixed P0/P1.
Workspaces start at L1 (existence) and progress through the freeze window.

Hexagon import: new domain; new lifecycle state Intent. Track = PM
initially (platform to build). Decay windows per the proposal file.

Aliases / superseded RFCs: none.

## 5. Evidence plan
Pilot workspace (Traffic) rates kb.authoring, kb.lifecycle, kb.search at L1
within 60 days of domain ratification. L2 readiness gate: predicates defined
for all kb capabilities (Q3 deliverable).

## 6. Open questions
- decision needed: Is kb.rag's 60-day decay too aggressive? Embedding
  freshness drifts fast (lean: keep 60).
- decision needed: Should kb.authoring.06 (AI-assisted drafting) be a
  separate Layer-13.2 capability? Lean: no, keep as a skill in authoring.
- want feedback: kb.graph schema — proposed edges
  (doc ↔ service ↔ alert ↔ incident). Missing edges?
- want feedback: ADRs as a sub-capability (kb.adr) vs as a doc type within
  kb.authoring? Lean: doc type, not sub-capability.

## 7. Decision
[To be filled by approvers]
```

**What to notice.**

- Bigger RFC because it introduces a domain, but still under 4 pages.
- Consumer-domain impact enumerated by capability, not "this might affect things."
- Open questions are real — `lean` notation tells reviewers the author's current thinking but the question is genuinely open.
- Evidence plan ties the new domain to a pilot workspace, not abstract success criteria.

---

## 9. Worked example — RFC-2026-008: `evidence_predicates.yaml` Schema

Schema-only RFC. Short.

```markdown
# RFC-2026-008: evidence_predicates.yaml Schema

Status: Draft
Author: <Catalog Owner>
Approvers: <SRE Lead>, <Ops Excellence engineer>, <Hexagon engineering lead>
Notified: All capability owners
Opened: 2026-08-05

## 1. Problem
The catalog references evidence_predicates.yaml extensively but doesn't
ship it. Every gate today is attestation in disguise. Capability owners cannot
contribute predicates because there's no schema defining what a predicate
looks like.

## 2. Proposal
Define the schema in three parts.

(a) Core predicate definition (required for all predicates):

  - name: <predicate_name>
    type: boolean | numeric | percentage | duration | count
    evidence_source: <system_name>   # e.g., grafana, jenkins, hexagon, jira
    automated_check: <command_or_query_path>   # null if manual
    decay_window_days: <integer>
    owner: <capability_id>

(b) For ML / statistical metrics (additional fields):

    population: <named_denominator>
    time_window: <rolling | cumulative> + <duration>
    sample_size_min: <integer>
    label_source: <where_labels_come_from>
    reviewer: <named_role_or_team>
    calculation_method: macro | tier_weighted | micro
    exclusion_policy: <markdown>
    confidence_threshold: <fraction>
    baseline: <named_reference>

(c) For acceptance gates that should pair with quality (new — drives the
    AI-quality pairing RFC):

    paired_with: <quality_predicate_name>

## 3. Alternatives considered
(a) JSON schema instead of YAML. Rejected — YAML is the de-facto config
    language in the catalog repo; consistency.

(b) Embed predicates directly in capability definitions in the catalog body.
    Rejected — predicates change faster than capability definitions; separating
    them lets the evidence regime evolve without RFC churn on every gate.

(c) Distributed predicate files, one per capability. Rejected — central file
    simplifies the Hexagon import job; the cost of monolithic file is
    acceptable at ~500 predicates.

## 4. Migration impact
- Initial commit: schema file + predicates for the v1.3.1 patch set
  (severity gates after rename).
- Capability owners contribute predicates for their domain over Q2–Q3
  (tracked in the v1.4 roadmap).
- Hexagon import job (separate engineering work) reads the file at
  evaluation time.

## 5. Evidence plan
End of Q2: ≥ 60% of v1.3 gates have predicates with automated_check defined.
End of Q3: ≥ 90%. By v1.4 ship: 100%.

## 6. Open questions
- decision needed: Should evidence_source be a closed enum or free-form?
  Lean: enumerated initially with a process to add new sources.
- want feedback: Versioning — schema_version field at top of file vs
  git tags? Lean: git tags + a CHANGELOG.

## 7. Decision
[To be filled by approvers]
```

---

## 10. Getting started — first 30 days

A concrete onboarding plan for the working group.

### Week 1 — Set up

- Catalog Owner is named and announced.
- Approver group is named (3–5 people).
- RFC SLA is committed publicly.
- The RFC template (Section 4 of this doc) is committed to the catalog repo as `rfcs/RFC-TEMPLATE.md`.
- This adoption guide becomes **RFC-2026-001** (the meta-RFC). Approver group reviews and ratifies it under the new process — eating our own dog food day one.

### Week 2 — First real RFC

- Open **RFC-2026-002** (severity rename — Section 7 above).
- Author opens; approver group reviews under the new SLA.
- The goal of week 2 is to land *one* RFC through the full lifecycle so the working group has lived experience with the process.

### Weeks 3–4 — Pipeline

- Land two more: **RFC-2026-003** (pre-import bugs bundle) and **RFC-2026-004** (ownership model schema).
- Catalog Owner runs a 30-minute working-group retro. What worked, what didn't, what to tune in the SLA or template.
- Adjust as needed. RFC-2026-001 may get its first revision based on what the working group learned.

**By end of month 1:** 4 RFCs through the lifecycle, working-group rhythm established, SLA empirically validated.

---

## 11. Common pitfalls

- **RFC bloat.** A 12-page RFC usually means the author hasn't decided what they're proposing. Cap at 5 pages for normal RFCs, 10 for new domains.
- **Approver pool too large.** Above 5 named approvers, quorum gets hard. Stick to 3–5.
- **Approver pool too narrow.** If the same 3 people approve everything, they become the bottleneck and burn out. Rotate quarterly.
- **No alternatives.** Reviewers learn most from rejected alternatives. "None considered" is a red flag.
- **No migration section.** A change without a migration plan is incomplete; reviewers should refuse to accept.
- **Verbal sign-off in Slack.** Sign-offs go in the RFC, not in chat. The chat will be gone in six months; the RFC will not.
- **Open questions never resolved.** Open questions at Decision time mean the RFC isn't ready. Either resolve in place or split into a follow-up RFC.
- **No tracking.** A list of open RFCs with owners and SLA clocks lives in the catalog repo or a tracker. Catalog Owner reviews weekly.

---

## 12. FAQ

**Q. What needs an RFC?**
Catalog-side changes: new or removed domains, capabilities, skills; gate threshold changes; decay-window changes; schema changes (denominator metadata, ownership fields, etc.); migration semantics.

**Q. What doesn't need an RFC?**
Workspace-side: rating decisions, evidence collection, applicability marking, target setting. Everyday execution. Typo fixes to RFC text. Translations of approved RFCs.

**Q. Can one person be both Author and Approver?**
The Author cannot be one of the *approving* reviewers on their own RFC. The Catalog Owner can be an approver if the Catalog Owner didn't write it.

**Q. What if approvers can't agree?**
Author drives to compromise. If irreconcilable, the Catalog Owner has tie-breaking authority but is expected to use it rarely; recurring tie-breaks are a signal the approver group composition needs to change.

**Q. Can an Accepted RFC be reversed?**
Yes — through a *superseding* RFC. The original RFC stays in the record marked `Superseded by RFC-2026-NNN`. We don't rewrite history.

**Q. How do we measure if RFC governance is working?**
Three signals: (a) RFC throughput (~2 per month sustained for v1.4); (b) re-litigation rate (how often is a settled decision re-opened? — should be rare); (c) author satisfaction (quarterly survey).

**Q. Is this a permanent process or just for v1.4?**
Permanent. v1.4 is the inflection point because we're standing the framework up. After v1.4 ships, RFC volume drops to ~3–6 per year for catalog evolution. The process scales down naturally.

**Q. Where do RFCs live?**
The catalog repo `rfcs/` folder. Filename pattern: `RFC-2026-NNN-short-title.md`.

**Q. What's the smallest possible RFC?**
About one page. A change to a single decay window or a single L4 threshold can be a one-page RFC if the alternatives are genuinely few and the migration is trivial. Don't pad.

---

## Appendix: Three RFCs in the queue for the first 90 days

| # | Title | Author target | Approvers | Status |
|---|---|---|---|---|
| RFC-2026-001 | This adoption guide | Catalog Owner | Full approver group | Draft |
| RFC-2026-002 | Severity Taxonomy Rename | SRE Lead | Catalog Owner + inc + reg + obs owners | Draft (Section 7) |
| RFC-2026-003 | Pre-import bug bundle (B3, B4, shorthand IDs, TBD migration) | Catalog Owner | SRE Lead + adjacent capability owners | Draft |
| RFC-2026-004 | Ownership model schema (C6) | Catalog Owner | Full approver group + Hexagon eng | Draft |
| RFC-2026-005 | Domain 13 `kb` | Catalog Owner | SRE Lead + emg + inc + obs + aio owners | Draft (Section 8) |
| RFC-2026-006 | Authority matrix (`reg` / `plt.cmdb` / `reg.asset-relations`) | Catalog Owner | reg + plt + SRE Lead | Draft |
| RFC-2026-007 | Generalized rating-dependency rule + denominator confidence states | Catalog Owner | Full approver group | Draft |
| RFC-2026-008 | `evidence_predicates.yaml` schema | Catalog Owner | SRE Lead + Ops Excellence + Hexagon eng | Draft (Section 9) |

This is the v1.4 starting queue. Subsequent RFCs (biz domain, aio domain, G-item capabilities, AI-quality pairings, presentation re-order, etc.) follow on the quarterly roadmap.
