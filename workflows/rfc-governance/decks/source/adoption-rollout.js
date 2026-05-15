// RFC-Style Governance — Adoption Rollout Deck
const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.author = "SRE Capability Working Group";
pres.title = "RFC-Style Governance — Adoption Guide";

// --- Ocean Blueprint palette (consistent with v1.4 deck) ---
const C = {
  INK:        "0F1E3D",
  DEEP:       "1B3A6B",
  TEAL:       "2E7B8C",
  TEAL_SOFT:  "5A9DAB",
  MIST:       "D8E3E7",
  PAPER:      "F7F9FB",
  AMBER:      "E89B3C",
  AMBER_SOFT: "F5C481",
  INK_TEXT:   "1A2540",
  BODY:       "4A5568",
  MUTED:      "9CA3AF",
  WHITE:      "FFFFFF",
  ROSE:       "C53D3D",
  GREEN:      "3F8E5F",
};

const FONT_H = "Georgia";
const FONT_B = "Calibri";
const FONT_MONO = "Courier New";

// --- Helpers ---
const dark = (s) => { s.background = { color: C.INK }; };
const light = (s) => { s.background = { color: C.PAPER }; };

function pageTitle(s, title, opts = {}) {
  if (opts.kicker) {
    s.addText(opts.kicker, {
      x: 0.5, y: 0.22, w: 9, h: 0.22,
      fontFace: FONT_B, fontSize: 10, bold: true, charSpacing: 4,
      color: opts.kickerColor || C.TEAL, align: "left", valign: "top", margin: 0,
    });
  }
  s.addText(title, {
    x: 0.5, y: opts.kicker ? 0.50 : 0.35, w: 9.3, h: 0.55,
    fontFace: FONT_H, fontSize: 24, bold: true,
    color: opts.color || C.INK, align: "left", valign: "top", margin: 0,
  });
}
function footer(s, label) {
  s.addText(label, {
    x: 0.5, y: 5.25, w: 9, h: 0.25,
    fontFace: FONT_B, fontSize: 9, color: C.MUTED, align: "left", margin: 0,
  });
}
function cardWithAccent(s, x, y, w, h, accent = C.TEAL, fill = C.WHITE) {
  s.addShape(pres.shapes.RECTANGLE, {
    x, y, w, h, fill: { color: fill },
    line: { color: C.MIST, width: 0.75 },
    shadow: { type: "outer", color: "000000", blur: 8, offset: 2, angle: 90, opacity: 0.08 },
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x, y, w: 0.06, h,
    fill: { color: accent }, line: { color: accent, width: 0 },
  });
}
function numberedCircle(s, n, x, y, size, color = C.TEAL) {
  s.addShape(pres.shapes.OVAL, {
    x, y, w: size, h: size, fill: { color }, line: { color, width: 0 },
  });
  s.addText(String(n), {
    x, y, w: size, h: size,
    fontFace: FONT_H, fontSize: size * 32, bold: true,
    color: C.WHITE, align: "center", valign: "middle", margin: 0,
  });
}

// =====================================================
// SLIDE 1 — Title
// =====================================================
{
  const s = pres.addSlide();
  dark(s);
  // Motif: stacked thin rectangles like an RFC stack — confined to upper-right
  for (let i = 0; i < 5; i++) {
    s.addShape(pres.shapes.RECTANGLE, {
      x: 6.6, y: 0.35 + i * 0.28, w: 3.0 - i * 0.08, h: 0.10,
      fill: { color: i === 0 ? C.AMBER : C.TEAL, transparency: 30 + i * 10 },
      line: { color: C.WHITE, width: 0 },
    });
  }
  s.addText("RFC-STYLE GOVERNANCE", {
    x: 0.6, y: 1.5, w: 9, h: 0.45,
    fontFace: FONT_B, fontSize: 13, bold: true, charSpacing: 8,
    color: C.AMBER, align: "left", margin: 0,
  });
  s.addText("How we'll govern the catalog.", {
    x: 0.6, y: 2.0, w: 9, h: 1.1,
    fontFace: FONT_H, fontSize: 48, bold: true,
    color: C.WHITE, align: "left", margin: 0,
  });
  s.addText("A practical adoption guide for the SRE Capability Working Group.", {
    x: 0.6, y: 3.2, w: 9, h: 0.5,
    fontFace: FONT_H, fontSize: 18, italic: true,
    color: C.MIST, align: "left", margin: 0,
  });
  s.addText([
    { text: "Written proposals. Named approvers. Public decision trail. ", options: { color: C.MIST } },
    { text: "Evidence, not attestation — applied to the framework itself.", options: { color: C.AMBER, bold: true } },
  ], {
    x: 0.6, y: 3.85, w: 9, h: 0.6,
    fontFace: FONT_B, fontSize: 14, margin: 0,
  });
  s.addText("SRE Capability Working Group  ·  v1.4 design phase  ·  May 2026", {
    x: 0.6, y: 5.0, w: 9, h: 0.3,
    fontFace: FONT_B, fontSize: 10, charSpacing: 3,
    color: C.TEAL_SOFT, align: "left", margin: 0,
  });
}

// =====================================================
// SLIDE 2 — Why
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Why we're doing this.", { kicker: "THREE REASONS" });

  const reasons = [
    { n: 1, t: "Auditability", b: "Six months from now, every catalog decision has a written 'why', with named approvers, alternatives considered, and a permanent record. Not tribal memory.", color: C.TEAL },
    { n: 2, t: "Pace", b: "Twelve months · ~25 catalog-changing proposals · many authors. RFCs create natural cadence so work doesn't jam in meetings or quietly drift.", color: C.AMBER },
    { n: 3, t: "Quality", b: "Writing surfaces what's known vs assumed. The third round of 'we should do X' becomes 'X because Y, alternative Z rejected, success means W'.", color: C.DEEP },
  ];
  let y = 1.3;
  reasons.forEach((r) => {
    cardWithAccent(s, 0.5, y, 9, 1.15, r.color, C.WHITE);
    numberedCircle(s, r.n, 0.7, y + 0.27, 0.6, r.color);
    s.addText(r.t, {
      x: 1.5, y: y + 0.2, w: 7.5, h: 0.4,
      fontFace: FONT_H, fontSize: 18, bold: true, color: C.INK, margin: 0,
    });
    s.addText(r.b, {
      x: 1.5, y: y + 0.62, w: 7.5, h: 0.5,
      fontFace: FONT_B, fontSize: 11, color: C.BODY, margin: 0,
    });
    y += 1.25;
  });
  s.addText("Three things RFCs are NOT: bureaucracy · substitute for conversation · for everything.", {
    x: 0.5, y: 5.0, w: 9, h: 0.3,
    fontFace: FONT_B, fontSize: 10, italic: true, color: C.MUTED, margin: 0,
  });
  footer(s, "Slide 2 / 16");
}

// =====================================================
// SLIDE 3 — What is an RFC
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "What an RFC is.", { kicker: "IN ONE PAGE" });

  cardWithAccent(s, 0.5, 1.3, 9, 1.4, C.TEAL, C.WHITE);
  s.addText("DEFINITION", {
    x: 0.7, y: 1.45, w: 8.5, h: 0.3,
    fontFace: FONT_B, fontSize: 9, bold: true, charSpacing: 3, color: C.TEAL, margin: 0,
  });
  s.addText([
    { text: "A ", options: { color: C.INK_TEXT } },
    { text: "written proposal ", options: { bold: true, color: C.INK } },
    { text: "for a catalog change, ", options: { color: C.INK_TEXT } },
    { text: "reviewed by named approvers", options: { bold: true, color: C.INK } },
    { text: ", with a ", options: { color: C.INK_TEXT } },
    { text: "public decision trail", options: { bold: true, color: C.INK } },
    { text: ".", options: { color: C.INK_TEXT } },
  ], {
    x: 0.7, y: 1.8, w: 8.5, h: 0.8,
    fontFace: FONT_H, fontSize: 20, margin: 0,
  });

  // Three quick visuals
  const facts = [
    { label: "ONE MARKDOWN FILE", body: "Lives in catalog repo as `rfcs/RFC-2026-NNN-short-title.md`", icon: "📄" },
    { label: "STANDARD SECTIONS", body: "Problem · Proposal · Alternatives · Migration · Evidence · Open Qs · Decision", icon: "📋" },
    { label: "STATUS LIFECYCLE", body: "Draft → In Review → Accepted / Rejected / Withdrawn / Superseded", icon: "🔄" },
  ];
  let fx = 0.5;
  const fw = 2.85, fh = 1.7, fgap = 0.075;
  facts.forEach((f) => {
    cardWithAccent(s, fx, 2.95, fw, fh, C.AMBER, C.WHITE);
    s.addText(f.label, {
      x: fx + 0.2, y: 3.1, w: fw - 0.4, h: 0.3,
      fontFace: FONT_B, fontSize: 9, bold: true, charSpacing: 3, color: C.AMBER, margin: 0,
    });
    s.addText(f.body, {
      x: fx + 0.2, y: 3.45, w: fw - 0.4, h: 1.15,
      fontFace: FONT_B, fontSize: 11, color: C.BODY, margin: 0,
    });
    fx += fw + fgap;
  });
  footer(s, "Slide 3 / 16");
}

// =====================================================
// SLIDE 4 — The 4-phase lifecycle
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "The lifecycle — four phases.", { kicker: "HOW AN RFC MOVES" });

  const phases = [
    { n: 1, t: "Propose", b: "Author drafts using template. Posts to repo. Tags approvers + notified stakeholders. Status: Draft.", color: C.DEEP },
    { n: 2, t: "Review", b: "Approvers comment inline. Author resolves each. Iterate. SLA: 5 business days first pass, 10 for full sign-off.", color: C.TEAL },
    { n: 3, t: "Decide", b: "Quorum reached. Decision recorded. Status: Accepted / Rejected / Withdrawn. Permanent record.", color: C.AMBER },
    { n: 4, t: "Ship", b: "Catalog updated. Commit references RFC number. Alias maps written. Workspaces notified.", color: C.GREEN },
  ];
  let px = 0.5;
  const pw = 2.05, ph = 2.2, pgap = 0.3;
  phases.forEach((p, i) => {
    cardWithAccent(s, px, 1.4, pw, ph, p.color, C.WHITE);
    numberedCircle(s, p.n, px + 0.2, 1.6, 0.45, p.color);
    s.addText(p.t, {
      x: px + 0.75, y: 1.62, w: pw - 0.8, h: 0.4,
      fontFace: FONT_H, fontSize: 15, bold: true, color: C.INK, margin: 0,
    });
    s.addText(p.b, {
      x: px + 0.2, y: 2.25, w: pw - 0.4, h: 1.3,
      fontFace: FONT_B, fontSize: 10, color: C.BODY, margin: 0,
    });
    if (i < phases.length - 1) {
      s.addText("→", {
        x: px + pw, y: 2.0, w: pgap, h: 0.6,
        fontFace: FONT_H, fontSize: 26, bold: true, color: C.AMBER,
        align: "center", valign: "middle", margin: 0,
      });
    }
    px += pw + pgap;
  });

  cardWithAccent(s, 0.5, 3.85, 9, 1.05, C.AMBER, C.WHITE);
  s.addText("AUTHOR DRIVES THE WHOLE THING", {
    x: 0.7, y: 3.95, w: 8.5, h: 0.25,
    fontFace: FONT_B, fontSize: 9, bold: true, charSpacing: 3, color: C.AMBER, margin: 0,
  });
  s.addText("Open the RFC, push it through review, resolve every comment, make the catalog change once Accepted. The approver group reviews; the author ships.", {
    x: 0.7, y: 4.25, w: 8.5, h: 0.65,
    fontFace: FONT_B, fontSize: 11, color: C.BODY, margin: 0,
  });
  footer(s, "Slide 4 / 16");
}

// =====================================================
// SLIDE 5 — The template
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "The RFC template.", { kicker: "STANDARD SHAPE" });

  // Left: template structure (code-like)
  cardWithAccent(s, 0.5, 1.3, 4.4, 3.7, C.INK, C.WHITE);
  s.addText("TEMPLATE STRUCTURE", {
    x: 0.7, y: 1.45, w: 4.0, h: 0.3,
    fontFace: FONT_B, fontSize: 9, bold: true, charSpacing: 3, color: C.INK, margin: 0,
  });
  s.addText([
    { text: "Header — # / status / author / approvers / dates", options: { breakLine: true } },
    { text: "1. Problem", options: { bold: true, breakLine: true } },
    { text: "2. Proposal", options: { bold: true, breakLine: true } },
    { text: "3. Alternatives considered", options: { bold: true, breakLine: true } },
    { text: "4. Migration impact", options: { bold: true, breakLine: true } },
    { text: "5. Evidence plan ", options: { bold: true } },
    { text: "(optional)", options: { italic: true, color: C.MUTED, breakLine: true } },
    { text: "6. Open questions", options: { bold: true, breakLine: true } },
    { text: "7. Decision ", options: { bold: true } },
    { text: "(filled by approvers)", options: { italic: true, color: C.MUTED } },
  ], {
    x: 0.7, y: 1.85, w: 4.0, h: 3.0,
    fontFace: FONT_MONO, fontSize: 12, color: C.INK_TEXT, paraSpaceAfter: 4, margin: 0,
  });

  // Right: section notes
  cardWithAccent(s, 5.1, 1.3, 4.4, 3.7, C.AMBER, C.WHITE);
  s.addText("SECTION DISCIPLINE", {
    x: 5.3, y: 1.45, w: 4.0, h: 0.3,
    fontFace: FONT_B, fontSize: 9, bold: true, charSpacing: 3, color: C.AMBER, margin: 0,
  });
  s.addText([
    { text: "Problem ", options: { bold: true } },
    { text: "→ falsifiable, not 'this is unclear'", options: { color: C.BODY, breakLine: true } },
    { text: "Proposal ", options: { bold: true } },
    { text: "→ specific fields / files / IDs", options: { color: C.BODY, breakLine: true } },
    { text: "Alternatives ", options: { bold: true } },
    { text: "→ 2-4 rejected with one-line why", options: { color: C.BODY, breakLine: true } },
    { text: "Migration ", options: { bold: true } },
    { text: "→ what breaks, who's affected, rollout order", options: { color: C.BODY, breakLine: true } },
    { text: "Evidence ", options: { bold: true } },
    { text: "→ how we know it worked", options: { color: C.BODY, breakLine: true } },
    { text: "Open Qs ", options: { bold: true } },
    { text: "→ 'decision needed' vs 'want feedback'", options: { color: C.BODY } },
  ], {
    x: 5.3, y: 1.85, w: 4.0, h: 3.0,
    fontFace: FONT_B, fontSize: 11, paraSpaceAfter: 4, margin: 0,
  });
  footer(s, "Slide 5 / 16");
}

// =====================================================
// SLIDE 6 — Roles & approver group
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Roles — who does what.", { kicker: "FIVE ROLES" });

  const roles = [
    { t: "Catalog Owner", color: C.INK, body: "Single accountable owner of the framework. Always one of the approvers. Runs the weekly pipeline review and the quarterly retro." },
    { t: "Approver Group (3–5)", color: C.AMBER, body: "Catalog Owner + 2–4 rotating capability owners. Rotate quarterly to spread load. Sign-off authority on RFCs." },
    { t: "RFC Author", color: C.TEAL, body: "Capability owner proposing the change. Drives the RFC end to end. Cannot be a signing approver on their own RFC." },
    { t: "Notified", color: C.DEEP, body: "Stakeholders affected but not voting. SRE Lead, Eng PM, Security Lead, Compliance Lead — depending on the RFC." },
    { t: "Adjacent capability owners", color: C.GREEN, body: "If your RFC changes a capability that another domain depends on, that owner is a Reviewer, not just Notified." },
  ];
  let y = 1.25;
  const rh = 0.72;
  roles.forEach((r) => {
    cardWithAccent(s, 0.5, y, 9, rh, r.color, C.WHITE);
    s.addText(r.t, {
      x: 0.7, y: y + 0.1, w: 3.5, h: 0.52,
      fontFace: FONT_B, fontSize: 13, bold: true, color: r.color, valign: "middle", margin: 0,
    });
    s.addText(r.body, {
      x: 4.3, y: y + 0.1, w: 5.1, h: 0.52,
      fontFace: FONT_B, fontSize: 11, color: C.BODY, valign: "middle", margin: 0,
    });
    y += rh + 0.06;
  });
  footer(s, "Slide 6 / 16");
}

// =====================================================
// SLIDE 7 — SLA & cadence
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "SLA — keep the work moving.", { kicker: "PACING" });

  // Big SLA numbers
  const slas = [
    { value: "5", unit: "business days", label: "First-pass review", color: C.TEAL },
    { value: "10", unit: "business days", label: "Full sign-off (normal)", color: C.AMBER },
    { value: "15", unit: "business days", label: "Major RFCs (new domains)", color: C.DEEP },
  ];
  let sx = 0.5;
  const sw = 3.0, sgap = 0.0;
  slas.forEach((sl) => {
    s.addText(sl.value, {
      x: sx + 0.2, y: 1.4, w: sw - 0.4, h: 1.1,
      fontFace: FONT_H, fontSize: 72, bold: true,
      color: sl.color, align: "left", valign: "middle", margin: 0,
    });
    s.addText(sl.unit, {
      x: sx + 0.2, y: 2.4, w: sw - 0.4, h: 0.3,
      fontFace: FONT_B, fontSize: 11, italic: true, color: C.MUTED, margin: 0,
    });
    s.addText(sl.label, {
      x: sx + 0.2, y: 2.7, w: sw - 0.4, h: 0.4,
      fontFace: FONT_B, fontSize: 12, bold: true, color: C.INK, margin: 0,
    });
    sx += sw + sgap;
  });

  // Bottom rules
  cardWithAccent(s, 0.5, 3.4, 9, 1.55, C.TEAL, C.WHITE);
  s.addText("QUORUM & ESCALATION", {
    x: 0.7, y: 3.55, w: 8.5, h: 0.25,
    fontFace: FONT_B, fontSize: 9, bold: true, charSpacing: 3, color: C.TEAL, margin: 0,
  });
  s.addText([
    { text: "All named approvers sign off. ", options: { bold: true, breakLine: true } },
    { text: "If one approver is unresponsive past 10 business days, the remaining 3-of-5 can quorum; the unresponsive approver is recorded in the Decision section.", options: { color: C.BODY, breakLine: true } },
    { text: "Pipeline review: Catalog Owner reviews open RFC list weekly.   ·   Quarterly retro for the working group.", options: { color: C.BODY, italic: true } },
  ], {
    x: 0.7, y: 3.85, w: 8.5, h: 1.05,
    fontFace: FONT_B, fontSize: 11, paraSpaceAfter: 2, margin: 0,
  });
  footer(s, "Slide 7 / 16");
}

// =====================================================
// SLIDE 8 — RFC vs not-RFC
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "What needs an RFC — and what doesn't.", { kicker: "SCOPE" });

  // Two columns
  cardWithAccent(s, 0.5, 1.3, 4.4, 3.5, C.TEAL, C.WHITE);
  s.addText("NEEDS AN RFC", {
    x: 0.7, y: 1.45, w: 4.0, h: 0.3,
    fontFace: FONT_B, fontSize: 10, bold: true, charSpacing: 4, color: C.TEAL, margin: 0,
  });
  s.addText("Catalog-side", {
    x: 0.7, y: 1.78, w: 4.0, h: 0.4,
    fontFace: FONT_H, fontSize: 18, bold: true, color: C.INK, margin: 0,
  });
  s.addText([
    { text: "New or removed domains", options: { bullet: true, breakLine: true } },
    { text: "New, removed, or renamed capabilities", options: { bullet: true, breakLine: true } },
    { text: "Skill ladder changes", options: { bullet: true, breakLine: true } },
    { text: "L4 gate threshold changes", options: { bullet: true, breakLine: true } },
    { text: "Decay-window changes", options: { bullet: true, breakLine: true } },
    { text: "Schema additions (denominator, ownership)", options: { bullet: true, breakLine: true } },
    { text: "Migration semantics", options: { bullet: true } },
  ], {
    x: 0.8, y: 2.3, w: 3.9, h: 2.5,
    fontFace: FONT_B, fontSize: 11, color: C.BODY, paraSpaceAfter: 3, margin: 0,
  });

  cardWithAccent(s, 5.1, 1.3, 4.4, 3.5, C.MUTED, C.WHITE);
  s.addText("DOESN'T NEED ONE", {
    x: 5.3, y: 1.45, w: 4.0, h: 0.3,
    fontFace: FONT_B, fontSize: 10, bold: true, charSpacing: 4, color: C.MUTED, margin: 0,
  });
  s.addText("Workspace-side", {
    x: 5.3, y: 1.78, w: 4.0, h: 0.4,
    fontFace: FONT_H, fontSize: 18, bold: true, color: C.INK, margin: 0,
  });
  s.addText([
    { text: "Rating decisions inside a workspace", options: { bullet: true, breakLine: true } },
    { text: "Evidence collection / re-evidence runs", options: { bullet: true, breakLine: true } },
    { text: "Applicability marking per workspace", options: { bullet: true, breakLine: true } },
    { text: "Target setting and roadmap planning", options: { bullet: true, breakLine: true } },
    { text: "Everyday execution", options: { bullet: true, breakLine: true } },
    { text: "Typo fixes to RFC text", options: { bullet: true, breakLine: true } },
    { text: "Translation of approved RFCs", options: { bullet: true } },
  ], {
    x: 5.4, y: 2.3, w: 3.9, h: 2.5,
    fontFace: FONT_B, fontSize: 11, color: C.BODY, paraSpaceAfter: 3, margin: 0,
  });
  footer(s, "Slide 8 / 16");
}

// =====================================================
// SLIDE 9 — Worked example overview
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Worked example — Severity Taxonomy Rename.", { kicker: "RFC-2026-002" });

  cardWithAccent(s, 0.5, 1.3, 9, 0.8, C.AMBER, C.WHITE);
  s.addText("THE FIRST REAL RFC THE WORKING GROUP WILL RUN", {
    x: 0.7, y: 1.42, w: 8.5, h: 0.25,
    fontFace: FONT_B, fontSize: 9, bold: true, charSpacing: 3, color: C.AMBER, margin: 0,
  });
  s.addText("Bug: severity taxonomy is internally inconsistent — three different schemes across inc.lifecycle, reg.event-tax, reg.svc-tier. Every 'P0/P1 incidents' denominator is undefined.", {
    x: 0.7, y: 1.7, w: 8.5, h: 0.4,
    fontFace: FONT_B, fontSize: 11, color: C.BODY, margin: 0,
  });

  // Header metadata as a table
  const headerOpts = { fill: { color: C.INK }, color: C.WHITE, bold: true, fontFace: FONT_B, fontSize: 10, valign: "middle" };
  const data = [
    [
      { text: "Field", options: headerOpts },
      { text: "Value", options: headerOpts },
    ],
    ["Status", "Draft"],
    ["Author", "SRE Lead"],
    ["Approvers", "Catalog Owner · inc owner · reg owner · obs owner"],
    ["Notified", "SRE Engineering Lead · IM Process Owner"],
    ["Opened", "2026-06-02"],
    ["Length", "~2 pages — reviewer can decide in 15 minutes"],
  ];
  s.addTable(data, {
    x: 0.5, y: 2.4, w: 9, colW: [2.0, 7.0],
    fontFace: FONT_B, fontSize: 11, color: C.INK_TEXT,
    border: { pt: 0.5, color: C.MIST },
    rowH: 0.32, valign: "middle",
  });
  s.addText("Next three slides walk through Problem, Proposal, Alternatives, and Migration.", {
    x: 0.5, y: 4.85, w: 9, h: 0.3,
    fontFace: FONT_B, fontSize: 10, italic: true, color: C.MUTED, margin: 0,
  });
  footer(s, "Slide 9 / 16");
}

// =====================================================
// SLIDE 10 — Problem + Proposal sections
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Problem and Proposal.", { kicker: "RFC-2026-002 · SECTIONS 1 + 2" });

  cardWithAccent(s, 0.5, 1.3, 9, 1.65, C.ROSE, C.WHITE);
  s.addText("1.  PROBLEM", {
    x: 0.7, y: 1.42, w: 8.5, h: 0.3,
    fontFace: FONT_B, fontSize: 10, bold: true, charSpacing: 3, color: C.ROSE, margin: 0,
  });
  s.addText([
    { text: "inc.lifecycle ", options: { fontFace: FONT_MONO, bold: true } },
    { text: "L1 says 'P0–P3' · ", options: {} },
    { text: "inc.lifecycle.01 ", options: { fontFace: FONT_MONO, bold: true } },
    { text: "says 'P1–P4' · ", options: {} },
    { text: "reg.event-tax.01 ", options: { fontFace: FONT_MONO, bold: true } },
    { text: "says 'P1–P4' · ", options: {} },
    { text: "reg.svc-tier ", options: { fontFace: FONT_MONO, bold: true } },
    { text: "uses 'P0–P3' for ", options: {} },
    { text: "services", options: { italic: true, bold: true } },
    { text: ", not incidents.", options: { breakLine: true } },
    { text: "Result: every 'P0/P1 incidents' denominator in inc.detect, inc.lifecycle, inc.comms, inc.rca, inc.postmortem is literally undefined.", options: { bold: true, color: C.ROSE } },
  ], {
    x: 0.7, y: 1.75, w: 8.5, h: 1.15,
    fontFace: FONT_B, fontSize: 11, color: C.INK_TEXT, paraSpaceAfter: 4, margin: 0,
  });

  cardWithAccent(s, 0.5, 3.1, 9, 1.85, C.GREEN, C.WHITE);
  s.addText("2.  PROPOSAL", {
    x: 0.7, y: 3.22, w: 8.5, h: 0.3,
    fontFace: FONT_B, fontSize: 10, bold: true, charSpacing: 3, color: C.GREEN, margin: 0,
  });
  s.addText([
    { text: "Adopt distinct vocabularies:", options: { bold: true, breakLine: true } },
    { text: "Service tier:  ", options: { breakLine: false } },
    { text: "T0 ", options: { fontFace: FONT_MONO, bold: true, color: C.GREEN } },
    { text: "(top critical) / ", options: {} },
    { text: "T1 / T2 / T3", options: { fontFace: FONT_MONO, bold: true, color: C.GREEN, breakLine: true } },
    { text: "Incident severity:  ", options: {} },
    { text: "SEV0 ", options: { fontFace: FONT_MONO, bold: true, color: C.GREEN } },
    { text: "(existential) / ", options: {} },
    { text: "SEV1 ", options: { fontFace: FONT_MONO, bold: true, color: C.GREEN } },
    { text: "(major prod) / ", options: {} },
    { text: "SEV2 ", options: { fontFace: FONT_MONO, bold: true, color: C.GREEN } },
    { text: "(degraded) / ", options: {} },
    { text: "SEV3 ", options: { fontFace: FONT_MONO, bold: true, color: C.GREEN } },
    { text: "(minor)", options: { breakLine: true } },
    { text: "Alias map preserves historical queries: P0-services → T0; P1-incidents → SEV1; etc.", options: { italic: true, color: C.BODY } },
  ], {
    x: 0.7, y: 3.55, w: 8.5, h: 1.35,
    fontFace: FONT_B, fontSize: 11, color: C.INK_TEXT, paraSpaceAfter: 3, margin: 0,
  });
  footer(s, "Slide 10 / 16");
}

// =====================================================
// SLIDE 11 — Alternatives + Migration sections
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Alternatives and Migration.", { kicker: "RFC-2026-002 · SECTIONS 3 + 4" });

  cardWithAccent(s, 0.5, 1.3, 4.4, 3.6, C.AMBER, C.WHITE);
  s.addText("3.  ALTERNATIVES CONSIDERED", {
    x: 0.7, y: 1.42, w: 4.0, h: 0.3,
    fontFace: FONT_B, fontSize: 10, bold: true, charSpacing: 3, color: C.AMBER, margin: 0,
  });
  s.addText([
    { text: "(a) Unified P1–P4 everywhere.", options: { bold: true, breakLine: true } },
    { text: "Rejected — loses service-vs-incident distinction. T0 service may have a SEV3 incident.", options: { color: C.BODY, breakLine: true } },
    { text: " ", options: { fontSize: 4, breakLine: true } },
    { text: "(b) P0–P3 services + P1–P4 incidents, document asymmetry.", options: { bold: true, breakLine: true } },
    { text: "Rejected — exactly the bug we have today; reviewers will keep conflating.", options: { color: C.BODY, breakLine: true } },
    { text: " ", options: { fontSize: 4, breakLine: true } },
    { text: "(c) Numeric-only (1–4 for each).", options: { bold: true, breakLine: true } },
    { text: "Rejected — loses the visual cue.", options: { color: C.BODY } },
  ], {
    x: 0.7, y: 1.75, w: 4.0, h: 3.0,
    fontFace: FONT_B, fontSize: 10, paraSpaceAfter: 1, margin: 0,
  });

  cardWithAccent(s, 5.1, 1.3, 4.4, 3.6, C.TEAL, C.WHITE);
  s.addText("4.  MIGRATION IMPACT", {
    x: 5.3, y: 1.42, w: 4.0, h: 0.3,
    fontFace: FONT_B, fontSize: 10, bold: true, charSpacing: 3, color: C.TEAL, margin: 0,
  });
  s.addText([
    { text: "Catalog files: ", options: { bold: true } },
    { text: "14 capabilities have references; all rename.", options: { breakLine: true } },
    { text: "Skill IDs: ", options: { bold: true } },
    { text: "no change (values in descriptions only).", options: { breakLine: true } },
    { text: "Ratings: ", options: { bold: true } },
    { text: "carry forward via alias map.", options: { breakLine: true } },
    { text: "Workspaces: ", options: { bold: true } },
    { text: "dashboards refresh labels; non-breaking.", options: { breakLine: true } },
    { text: "Hexagon: ", options: { bold: true } },
    { text: "aliases in system_info.aliases JSONB.", options: { breakLine: true } },
    { text: "Predicates: ", options: { bold: true } },
    { text: "updated synchronously.", options: { breakLine: true } },
    { text: "Translation (zh-CN): ", options: { bold: true } },
    { text: "synchronous.", options: { breakLine: true } },
    { text: " ", options: { fontSize: 4, breakLine: true } },
    { text: "Rollout: alias map → catalog body → consumers → deprecate P-strings after 60 days.", options: { italic: true, color: C.BODY } },
  ], {
    x: 5.3, y: 1.75, w: 4.0, h: 3.0,
    fontFace: FONT_B, fontSize: 10, paraSpaceAfter: 1, margin: 0,
  });
  footer(s, "Slide 11 / 16");
}

// =====================================================
// SLIDE 12 — Three RFCs in the queue
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "First three RFCs to land.", { kicker: "STARTING PIPELINE" });

  const queued = [
    { num: "RFC-2026-002", title: "Severity Taxonomy Rename", body: "T0–T3 service tier · SEV0–SEV3 incident severity. Alias map preserves history. Catalog Owner + inc/reg/obs owners.", color: C.AMBER },
    { num: "RFC-2026-005", title: "Domain 13 kb — Knowledge & Documentation", body: "New foundation-tier domain. 3 layers, 6 capabilities, ~36 skills. Substrate for AI-acceptance gates. Cross-references emg/inc/obs/aio.", color: C.TEAL },
    { num: "RFC-2026-008", title: "evidence_predicates.yaml Schema", body: "Define what a predicate looks like: name, type, source, automated check, decay. ML/statistical fields. Pairing fields for AI gates.", color: C.DEEP },
  ];
  let y = 1.3;
  const rh = 1.2;
  queued.forEach((r) => {
    cardWithAccent(s, 0.5, y, 9, rh, r.color, C.WHITE);
    s.addText(r.num, {
      x: 0.7, y: y + 0.15, w: 2.5, h: 0.3,
      fontFace: FONT_MONO, fontSize: 12, bold: true, color: r.color, margin: 0,
    });
    s.addText(r.title, {
      x: 0.7, y: y + 0.45, w: 8.5, h: 0.4,
      fontFace: FONT_H, fontSize: 16, bold: true, color: C.INK, margin: 0,
    });
    s.addText(r.body, {
      x: 0.7, y: y + 0.85, w: 8.5, h: 0.3,
      fontFace: FONT_B, fontSize: 11, color: C.BODY, margin: 0,
    });
    y += rh + 0.08;
  });
  footer(s, "Slide 12 / 16");
}

// =====================================================
// SLIDE 13 — First 30 days
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "First 30 days — get a rhythm going.", { kicker: "ONBOARDING PLAN" });

  const weeks = [
    { w: "WEEK 1", t: "Set up", body: "Name Catalog Owner + approver group. Commit RFC template. Open RFC-2026-001 (this guide as a meta-RFC).", color: C.DEEP },
    { w: "WEEK 2", t: "First real RFC", body: "Open RFC-2026-002 (severity rename). Drive it through Review and Decide. Land lived experience with the SLA.", color: C.TEAL },
    { w: "WEEK 3", t: "Pipeline", body: "RFC-2026-003 (pre-import bugs) + RFC-2026-004 (ownership model schema) opened. Approver group operating cadence.", color: C.AMBER },
    { w: "WEEK 4", t: "Retro & tune", body: "30-minute working-group retro. What worked, what didn't, what to tune in SLA or template. Revise RFC-2026-001 if needed.", color: C.GREEN },
  ];
  let wx = 0.5;
  const ww = 2.2, wh = 3.3, wgap = 0.075;
  weeks.forEach((wk) => {
    cardWithAccent(s, wx, 1.3, ww, wh, wk.color, C.WHITE);
    s.addText(wk.w, {
      x: wx + 0.15, y: 1.45, w: ww - 0.3, h: 0.3,
      fontFace: FONT_B, fontSize: 11, bold: true, charSpacing: 3, color: wk.color, align: "center", margin: 0,
    });
    s.addText(wk.t, {
      x: wx + 0.15, y: 1.78, w: ww - 0.3, h: 0.45,
      fontFace: FONT_H, fontSize: 16, bold: true, color: C.INK, align: "center", margin: 0,
    });
    s.addText(wk.body, {
      x: wx + 0.2, y: 2.4, w: ww - 0.4, h: 2.1,
      fontFace: FONT_B, fontSize: 11, color: C.BODY, margin: 0,
    });
    wx += ww + wgap;
  });
  s.addText("By end of month 1: 4 RFCs through the lifecycle, working-group rhythm established, SLA empirically validated.", {
    x: 0.5, y: 4.85, w: 9, h: 0.3,
    fontFace: FONT_B, fontSize: 11, italic: true, color: C.AMBER, align: "left", margin: 0,
  });
  footer(s, "Slide 13 / 16");
}

// =====================================================
// SLIDE 14 — Common pitfalls
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Common pitfalls — and how to avoid them.", { kicker: "WATCH OUT FOR" });

  const pitfalls = [
    { x: 0.5,  y: 1.3, t: "RFC bloat", body: "12-page RFCs usually mean unresolved disagreement. Cap at 5 pages (10 for new domains)." },
    { x: 5.1,  y: 1.3, t: "Approver pool too large", body: "Above 5 named approvers, quorum gets hard. Stick to 3–5." },
    { x: 0.5,  y: 2.55, t: "No alternatives section", body: "'None considered' is a red flag. Reviewers learn most from rejected options." },
    { x: 5.1,  y: 2.55, t: "Verbal sign-off in Slack", body: "Sign-offs go in the RFC. Slack will be gone in six months; the RFC won't." },
    { x: 0.5,  y: 3.8, t: "Open questions unresolved at Decision", body: "RFC isn't ready. Resolve in place or split into a follow-up RFC." },
    { x: 5.1,  y: 3.8, t: "No pipeline tracking", body: "Open RFCs with owners and SLA clocks live in the catalog repo or a tracker. Owner reviews weekly." },
  ];
  pitfalls.forEach((p) => {
    cardWithAccent(s, p.x, p.y, 4.4, 1.15, C.ROSE, C.WHITE);
    s.addText(p.t, {
      x: p.x + 0.2, y: p.y + 0.12, w: 4.0, h: 0.32,
      fontFace: FONT_H, fontSize: 14, bold: true, color: C.INK, margin: 0,
    });
    s.addText(p.body, {
      x: p.x + 0.2, y: p.y + 0.45, w: 4.0, h: 0.65,
      fontFace: FONT_B, fontSize: 10, color: C.BODY, margin: 0,
    });
  });
  footer(s, "Slide 14 / 16");
}

// =====================================================
// SLIDE 15 — Call to action
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "What we need from you.", { kicker: "TO START NEXT WEEK" });

  const asks = [
    { role: "Working group members", color: C.AMBER, body: "Read the adoption guide. Comment on RFC-2026-001 by end of week. Be ready to author or review RFCs as your domains come up." },
    { role: "Capability owners", color: C.TEAL, body: "Identify your first RFC. Draft 1–2 pages using the template. Ask for a 30-minute pairing session with the Catalog Owner if you're stuck." },
    { role: "Approver group nominees", color: C.DEEP, body: "Confirm participation. Commit to the 5-business-day first-pass SLA. Expect ~2 RFCs per month at v1.4 peak." },
    { role: "Leadership / sponsors", color: C.INK, body: "Endorse the SLA publicly. Hold the working group to the cadence. Adjudicate when an RFC is genuinely stuck." },
  ];
  let ay = 1.25;
  const ah = 0.88;
  asks.forEach((a) => {
    cardWithAccent(s, 0.5, ay, 9, ah, a.color, C.WHITE);
    s.addText(a.role, {
      x: 0.7, y: ay + 0.15, w: 3.0, h: 0.6,
      fontFace: FONT_B, fontSize: 13, bold: true, color: a.color, valign: "middle", margin: 0,
    });
    s.addText(a.body, {
      x: 3.8, y: ay + 0.15, w: 5.5, h: 0.6,
      fontFace: FONT_B, fontSize: 11, color: C.BODY, valign: "middle", margin: 0,
    });
    ay += ah + 0.08;
  });
  footer(s, "Slide 15 / 16");
}

// =====================================================
// SLIDE 16 — Q&A / Discussion
// =====================================================
{
  const s = pres.addSlide();
  dark(s);
  s.addText("DISCUSSION", {
    x: 0.5, y: 0.6, w: 9, h: 0.4,
    fontFace: FONT_B, fontSize: 12, bold: true, charSpacing: 6, color: C.AMBER, align: "left", margin: 0,
  });
  s.addText("Three questions to sharpen this.", {
    x: 0.5, y: 1.0, w: 9, h: 0.6,
    fontFace: FONT_H, fontSize: 30, bold: true, color: C.WHITE, align: "left", margin: 0,
  });

  const questions = [
    { n: 1, q: "Who's the Catalog Owner — and who are the first three approvers?" },
    { n: 2, q: "What's the smallest catalog change you'd write an RFC for today?" },
    { n: 3, q: "When does the SLA need to bend — and who calls it?" },
  ];
  let qy = 2.0;
  questions.forEach((qq) => {
    s.addShape(pres.shapes.OVAL, {
      x: 0.5, y: qy, w: 0.7, h: 0.7,
      fill: { color: C.AMBER }, line: { color: C.AMBER, width: 0 },
    });
    s.addText(String(qq.n), {
      x: 0.5, y: qy, w: 0.7, h: 0.7,
      fontFace: FONT_H, fontSize: 24, bold: true, color: C.WHITE,
      align: "center", valign: "middle", margin: 0,
    });
    s.addText(qq.q, {
      x: 1.4, y: qy, w: 8.1, h: 0.7,
      fontFace: FONT_H, fontSize: 17, italic: true, color: C.WHITE,
      valign: "middle", margin: 0,
    });
    qy += 0.88;
  });

  s.addText("Adoption guide · RFC template · First-30-days plan — all in the working-group repo", {
    x: 0.5, y: 5.0, w: 9, h: 0.3,
    fontFace: FONT_B, fontSize: 10, color: C.MIST, charSpacing: 2, align: "left", margin: 0,
  });
}

// --- Save ---
pres.writeFile({ fileName: "/sessions/charming-adoring-ptolemy/mnt/outputs/RFC_Governance_Adoption_Deck.pptx" })
  .then((f) => console.log("Saved:", f))
  .catch((e) => { console.error(e); process.exit(1); });
