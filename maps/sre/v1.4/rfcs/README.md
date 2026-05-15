# RFCs — SRE Catalog v1.4

This folder holds RFC (Request for Comments) documents that propose or record changes to the SRE Capability Catalog.

## Naming convention

`RFC-YYYY-NNN-short-title.md` — e.g., `RFC-2026-002-severity-rename.md`.

NNN is a zero-padded counter. The first RFC of any year is `001`, the second is `002`, etc.

## How to author an RFC

1. Copy [`../../../../workflows/rfc-governance/templates/RFC-TEMPLATE.md`](../../../../workflows/rfc-governance/templates/RFC-TEMPLATE.md) into this folder with the next available number.
2. Fill in the sections per the [adoption guide](../../../../workflows/rfc-governance/adoption-guide.md).
3. Tag approvers and notified stakeholders in the header.
4. Open it for review per the SLA (5 business days for first pass, 10 for full sign-off).

## Queue (planned, not yet authored)

| # | Title | Status |
|---|---|---|
| RFC-2026-001 | Adoption of RFC-style governance (meta-RFC) | To be opened |
| RFC-2026-002 | Severity taxonomy rename (T*, SEV*) | To be opened |
| RFC-2026-003 | Pre-import bug bundle (B3, B4, shorthand IDs, TBD migration) | To be opened |
| RFC-2026-004 | Ownership model schema | To be opened |
| RFC-2026-005 | Domain 13 `kb` — Knowledge & Documentation | To be opened |
| RFC-2026-006 | Authority matrix (`reg` / `plt.cmdb` / `reg.asset-relations`) | To be opened |
| RFC-2026-007 | Generalized rating-dependency rule + denominator confidence states | To be opened |
| RFC-2026-008 | `evidence_predicates.yaml` schema | To be opened |

(Full worked examples of RFC-002, RFC-005, and RFC-008 are in the adoption guide — sections 7, 8, 9.)
