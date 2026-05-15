// SRE Capability Catalog v1.4 — Marketing & How-to Deck
const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9"; // 10" x 5.625"
pres.author = "SRE Capability Working Group";
pres.title = "SRE Capability Catalog v1.4";

// --- Color palette: Ocean Blueprint ---
const C = {
  INK:        "0F1E3D",  // deep navy (dominant)
  DEEP:       "1B3A6B",  // deep blue secondary
  TEAL:       "2E7B8C",  // mid teal accent
  TEAL_SOFT:  "5A9DAB",  // softer teal
  MIST:       "D8E3E7",  // pale teal-gray
  PAPER:      "F7F9FB",  // off-white background
  AMBER:      "E89B3C",  // sharp warm accent
  AMBER_SOFT: "F5C481",  // soft amber
  INK_TEXT:   "1A2540",  // near-black body
  BODY:       "4A5568",  // gray body text
  MUTED:      "9CA3AF",  // muted gray captions
  WHITE:      "FFFFFF",
  ROSE:       "C53D3D",  // alert/critical
  GREEN:      "3F8E5F",  // positive/success
};

const FONT_H = "Georgia";
const FONT_B = "Calibri";
const FONT_MONO = "Courier New";

// --- Helper functions ---
function dark(s) {
  s.background = { color: C.INK };
}
function light(s) {
  s.background = { color: C.PAPER };
}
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
function tierBadge(s, label, x, y, color) {
  s.addShape(pres.shapes.RECTANGLE, {
    x, y, w: 1.3, h: 0.28,
    fill: { color }, line: { color, width: 0 },
  });
  s.addText(label, {
    x, y, w: 1.3, h: 0.28,
    fontFace: FONT_B, fontSize: 10, bold: true, charSpacing: 2,
    color: C.WHITE, align: "center", valign: "middle", margin: 0,
  });
}
function statCallout(s, value, label, x, y, w = 2.2, color = C.AMBER) {
  s.addText(value, {
    x, y, w, h: 0.9,
    fontFace: FONT_H, fontSize: 42, bold: true,
    color, align: "left", valign: "bottom", margin: 0,
  });
  s.addText(label, {
    x, y: y + 0.95, w, h: 0.7,
    fontFace: FONT_B, fontSize: 11,
    color: C.BODY, align: "left", valign: "top", margin: 0,
  });
}
function cardWithAccent(s, x, y, w, h, accentColor = C.TEAL, fillColor = C.WHITE) {
  s.addShape(pres.shapes.RECTANGLE, {
    x, y, w, h, fill: { color: fillColor },
    line: { color: C.MIST, width: 0.75 },
    shadow: { type: "outer", color: "000000", blur: 8, offset: 2, angle: 90, opacity: 0.08 },
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x, y, w: 0.06, h,
    fill: { color: accentColor }, line: { color: accentColor, width: 0 },
  });
}

// =====================================================
// SLIDE 1 — Title
// =====================================================
{
  const s = pres.addSlide();
  dark(s);
  // subtle large abstract motif: stacked thin rectangles representing tiers
  for (let i = 0; i < 5; i++) {
    s.addShape(pres.shapes.RECTANGLE, {
      x: 6.5 + i * 0.18, y: 0.5 + i * 0.4, w: 3.0 - i * 0.3, h: 0.1,
      fill: { color: i === 0 ? C.AMBER : C.TEAL, transparency: 30 + i * 8 },
      line: { color: C.WHITE, width: 0 },
    });
  }
  s.addText("SRE CAPABILITY CATALOG", {
    x: 0.6, y: 1.5, w: 9, h: 0.45,
    fontFace: FONT_B, fontSize: 14, bold: true, charSpacing: 8,
    color: C.AMBER, align: "left", margin: 0,
  });
  s.addText("v1.4", {
    x: 0.6, y: 1.95, w: 9, h: 1.1,
    fontFace: FONT_H, fontSize: 96, bold: true,
    color: C.WHITE, align: "left", margin: 0,
  });
  s.addText("From capabilities to a measured roadmap.", {
    x: 0.6, y: 3.15, w: 9, h: 0.5,
    fontFace: FONT_H, fontSize: 24, italic: true,
    color: C.MIST, align: "left", margin: 0,
  });
  s.addText([
    { text: "A 12-month design exercise to turn what we already do into ", options: { color: C.MIST } },
    { text: "a complete, measured, decay-aware map", options: { color: C.AMBER, bold: true } },
    { text: " of every SRE capability.", options: { color: C.MIST } },
  ], {
    x: 0.6, y: 3.75, w: 9, h: 0.7,
    fontFace: FONT_B, fontSize: 14, margin: 0,
  });
  s.addText("SRE Capability Working Group  ·  v1.4 design phase  ·  May 2026", {
    x: 0.6, y: 5.0, w: 9, h: 0.3,
    fontFace: FONT_B, fontSize: 10, charSpacing: 3,
    color: C.TEAL_SOFT, align: "left", margin: 0,
  });
}

// =====================================================
// SLIDE 2 — The problem
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Capability isn't the problem.", { kicker: "WHERE WE ARE" });
  s.addText([
    { text: "We have capabilities.", options: { bold: true, color: C.INK, breakLine: true } },
    { text: "We don't have structure or roadmap.", options: { bold: true, color: C.AMBER } },
  ], {
    x: 0.5, y: 1.5, w: 9, h: 1.4,
    fontFace: FONT_H, fontSize: 44, margin: 0, paraSpaceAfter: 8,
  });
  s.addText("Observability runs. Incident response runs. Change management runs. But the connective tissue — what's rated, what's targeted, what's decaying, what depends on what — lives in tribal knowledge and quarterly slide updates. We can't answer where we are, where we're going, or what to fix next with one consistent voice.", {
    x: 0.5, y: 3.3, w: 9, h: 1.5,
    fontFace: FONT_B, fontSize: 14, color: C.BODY, align: "left", margin: 0,
  });
  footer(s, "Slide 2 / 32");
}

// =====================================================
// SLIDE 3 — Today vs Needed (two-column comparison)
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Tool inventory vs. capability map", { kicker: "THE SHIFT" });

  // Left column: today
  cardWithAccent(s, 0.5, 1.3, 4.4, 3.6, C.MUTED, C.WHITE);
  s.addText("TODAY", {
    x: 0.7, y: 1.45, w: 4.0, h: 0.3,
    fontFace: FONT_B, fontSize: 10, bold: true, charSpacing: 4,
    color: C.MUTED, margin: 0,
  });
  s.addText("Tool inventory", {
    x: 0.7, y: 1.75, w: 4.0, h: 0.5,
    fontFace: FONT_H, fontSize: 24, bold: true, color: C.INK, margin: 0,
  });
  s.addText([
    { text: "Capabilities exist but aren't enumerated", options: { bullet: true, breakLine: true } },
    { text: "No shared maturity vocabulary across teams", options: { bullet: true, breakLine: true } },
    { text: "Tribal knowledge of who runs what", options: { bullet: true, breakLine: true } },
    { text: "No roadmap — quarterly slide updates only", options: { bullet: true, breakLine: true } },
    { text: "No signal when a capability decays", options: { bullet: true, breakLine: true } },
    { text: "Cross-team prioritization is guesswork", options: { bullet: true } },
  ], {
    x: 0.8, y: 2.35, w: 3.9, h: 2.4,
    fontFace: FONT_B, fontSize: 12, color: C.BODY, paraSpaceAfter: 4, margin: 0,
  });

  // Right column: needed
  cardWithAccent(s, 5.1, 1.3, 4.4, 3.6, C.TEAL, C.WHITE);
  s.addText("v1.4", {
    x: 5.3, y: 1.45, w: 4.0, h: 0.3,
    fontFace: FONT_B, fontSize: 10, bold: true, charSpacing: 4,
    color: C.TEAL, margin: 0,
  });
  s.addText("Capability map", {
    x: 5.3, y: 1.75, w: 4.0, h: 0.5,
    fontFace: FONT_H, fontSize: 24, bold: true, color: C.INK, margin: 0,
  });
  s.addText([
    { text: "Every capability named and rated", options: { bullet: true, breakLine: true } },
    { text: "Shared L1–L4 maturity ladder", options: { bullet: true, breakLine: true } },
    { text: "Explicit ownership at capability and platform", options: { bullet: true, breakLine: true } },
    { text: "Target levels per workspace, dated", options: { bullet: true, breakLine: true } },
    { text: "Decay windows force re-verification", options: { bullet: true, breakLine: true } },
    { text: "Criticality and dependency rules order the work", options: { bullet: true } },
  ], {
    x: 5.4, y: 2.35, w: 3.9, h: 2.4,
    fontFace: FONT_B, fontSize: 12, color: C.BODY, paraSpaceAfter: 4, margin: 0,
  });
  footer(s, "Slide 3 / 32");
}

// =====================================================
// SLIDE 4 — The vision (one bold statement)
// =====================================================
{
  const s = pres.addSlide();
  dark(s);
  s.addText("THE VISION", {
    x: 0.5, y: 0.8, w: 9, h: 0.4,
    fontFace: FONT_B, fontSize: 12, bold: true, charSpacing: 6,
    color: C.AMBER, align: "center", margin: 0,
  });
  s.addText([
    { text: "A complete, measured, decay-aware map of every SRE capability — so we always know ", options: { color: C.WHITE } },
    { text: "where we are", options: { color: C.AMBER, bold: true } },
    { text: ", ", options: { color: C.WHITE } },
    { text: "where we're going", options: { color: C.AMBER, bold: true } },
    { text: ", and ", options: { color: C.WHITE } },
    { text: "what to fix next", options: { color: C.AMBER, bold: true } },
    { text: ".", options: { color: C.WHITE } },
  ], {
    x: 1.0, y: 1.5, w: 8, h: 2.8,
    fontFace: FONT_H, fontSize: 32, italic: false, align: "center", valign: "middle",
    margin: 0,
  });
  s.addText("v1.4 is not a release. It's the design exercise that turns scattered practice into a roadmap.", {
    x: 1.0, y: 4.5, w: 8, h: 0.5,
    fontFace: FONT_B, fontSize: 14, italic: true, color: C.MIST,
    align: "center", margin: 0,
  });
}

// =====================================================
// SLIDE 5 — The map metaphor (4 quadrants)
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Map, territory, route, compass.", { kicker: "FOUR THINGS, ONE FRAMEWORK" });

  const quads = [
    { x: 0.5, y: 1.3, color: C.TEAL,
      title: "MAP", h: "The catalog itself",
      body: "Every domain, capability, and skill enumerated. Tiered, versioned, governed by RFC. The complete shape of what could be measured." },
    { x: 5.1, y: 1.3, color: C.DEEP,
      title: "TERRITORY", h: "Per-platform workspaces",
      body: "Container, Traffic, Network, Storage, Shared-SRE each rate the subset that applies to them. Same map, different territories." },
    { x: 0.5, y: 3.4, color: C.AMBER,
      title: "COMPASS", h: "Target levels",
      body: "Each workspace sets target L-level and date per capability. The gap between current and target is the roadmap." },
    { x: 5.1, y: 3.4, color: C.ROSE,
      title: "ROUTE", h: "RFC pipeline",
      body: "Sequenced design proposals to close the gap. Dependencies before consumers; criticality before optionality." },
  ];
  for (const q of quads) {
    cardWithAccent(s, q.x, q.y, 4.4, 1.85, q.color, C.WHITE);
    s.addText(q.title, {
      x: q.x + 0.2, y: q.y + 0.18, w: 4.0, h: 0.3,
      fontFace: FONT_B, fontSize: 10, bold: true, charSpacing: 4,
      color: q.color, margin: 0,
    });
    s.addText(q.h, {
      x: q.x + 0.2, y: q.y + 0.5, w: 4.0, h: 0.4,
      fontFace: FONT_H, fontSize: 18, bold: true, color: C.INK, margin: 0,
    });
    s.addText(q.body, {
      x: q.x + 0.2, y: q.y + 1.0, w: 4.0, h: 0.85,
      fontFace: FONT_B, fontSize: 11, color: C.BODY, margin: 0,
    });
  }
  footer(s, "Slide 5 / 32");
}

// =====================================================
// SLIDE 6 — Five-tier architecture
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Five tiers. Foundations first.", { kicker: "ARCHITECTURE" });

  // Tier stack (stacked rectangles, widest at bottom)
  const tiers = [
    { y: 1.3, w: 3.4, color: C.TEAL_SOFT, n: "5", label: "Special modes", domains: "evt", desc: "Event-window configuration of base capabilities" },
    { y: 1.85, w: 4.2, color: C.TEAL, n: "4", label: "Reliability", domains: "rel", desc: "SLO, chaos, DR, resilience — derived from operations" },
    { y: 2.4, w: 5.0, color: C.DEEP, n: "3", label: "Operational workflow", domains: "svc · chg · cap · inc · emg", desc: "Day-to-day SRE work" },
    { y: 2.95, w: 5.6, color: C.INK, n: "2", label: "Telemetry", domains: "obs", desc: "The detection substrate" },
    { y: 3.5, w: 6.4, color: C.AMBER, n: "1", label: "Foundations / substrates", domains: "reg · plt · prv · kb · biz · aio · sec · tm", desc: "What everything else reads from" },
  ];
  for (const t of tiers) {
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0.6, y: t.y, w: t.w, h: 0.5,
      fill: { color: t.color }, line: { color: t.color, width: 0 },
    });
    s.addText(`Tier ${t.n}  ·  ${t.label}`, {
      x: 0.8, y: t.y, w: t.w - 0.2, h: 0.5,
      fontFace: FONT_B, fontSize: 12, bold: true, color: C.WHITE,
      valign: "middle", margin: 0,
    });
  }
  // Right side: detail
  s.addText("Reading direction:", {
    x: 7.4, y: 1.3, w: 2.4, h: 0.3,
    fontFace: FONT_B, fontSize: 10, bold: true, charSpacing: 3,
    color: C.TEAL, margin: 0,
  });
  s.addText([
    { text: "Substrates first", options: { bold: true, breakLine: true } },
    { text: "Operations second", options: { bold: true, breakLine: true } },
    { text: "Quality on top", options: { bold: true } },
  ], {
    x: 7.4, y: 1.65, w: 2.4, h: 1.0,
    fontFace: FONT_B, fontSize: 14, color: C.INK_TEXT, paraSpaceAfter: 4, margin: 0,
  });
  s.addText("A capability cannot be rated above the lowest maturity required by any hard upstream dependency. The tier order makes this rule visible.", {
    x: 7.4, y: 3.0, w: 2.4, h: 1.3,
    fontFace: FONT_B, fontSize: 11, color: C.BODY, italic: true, margin: 0,
  });
  s.addText("14 domains  ·  ~87 capabilities  ·  ~540 skills", {
    x: 0.6, y: 4.3, w: 9, h: 0.4,
    fontFace: FONT_H, fontSize: 16, italic: true, color: C.AMBER,
    align: "left", margin: 0,
  });
  footer(s, "Slide 6 / 32");
}

// =====================================================
// SLIDE 7 — Domain → Capability → Skill anatomy
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Domain → Capability → Skill.", { kicker: "ANATOMY" });

  const levels = [
    { y: 1.3, label: "DOMAIN", count: "14", desc: "Top-level grouping of related capabilities", example: "inc — Incident Management", color: C.INK },
    { y: 2.4, label: "CAPACITY", count: "~85", desc: "Rated unit: has L1–L4 ladder, evidence gates, decay window", example: "inc.lifecycle — Incident Lifecycle Management", color: C.TEAL },
    { y: 3.5, label: "SKILL", count: "~525", desc: "Discrete capability: has prerequisites, contributes to its capability", example: "inc.lifecycle.05 — Trigger automated stakeholder notification on P1/P2", color: C.AMBER },
  ];
  for (const l of levels) {
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0.6, y: l.y, w: 0.06, h: 0.9,
      fill: { color: l.color }, line: { color: l.color, width: 0 },
    });
    s.addText(l.label, {
      x: 0.8, y: l.y, w: 1.5, h: 0.35,
      fontFace: FONT_B, fontSize: 11, bold: true, charSpacing: 3, color: l.color, margin: 0,
    });
    s.addText(l.count, {
      x: 2.4, y: l.y, w: 1.0, h: 0.35,
      fontFace: FONT_H, fontSize: 18, bold: true, color: l.color, margin: 0,
    });
    s.addText(l.desc, {
      x: 0.8, y: l.y + 0.35, w: 4.6, h: 0.55,
      fontFace: FONT_B, fontSize: 12, color: C.BODY, margin: 0,
    });
    s.addText(l.example, {
      x: 5.6, y: l.y + 0.25, w: 4.0, h: 0.4,
      fontFace: FONT_MONO, fontSize: 11, color: C.INK_TEXT, margin: 0,
    });
  }
  // bottom note
  s.addText("Every skill enumerates its prerequisite skills. Ratings happen at the capability level; the DAG of skills is the work plan that gets a capability from L1 toward L4.", {
    x: 0.6, y: 4.6, w: 9, h: 0.6,
    fontFace: FONT_B, fontSize: 11, color: C.BODY, italic: true, margin: 0,
  });
  footer(s, "Slide 7 / 32");
}

// =====================================================
// SLIDE 8 — L1-L4 ladder example
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Maturity is a ladder, not a score.", { kicker: "L1 — L4" });

  s.addText("Example: ", {
    x: 0.5, y: 1.2, w: 1.2, h: 0.35,
    fontFace: FONT_B, fontSize: 12, italic: true, color: C.BODY, margin: 0,
  });
  s.addText("inc.detect — Proactive Detection", {
    x: 1.6, y: 1.2, w: 8, h: 0.35,
    fontFace: FONT_MONO, fontSize: 13, bold: true, color: C.INK, margin: 0,
  });

  const rungs = [
    { lvl: "L1", title: "Existence", body: "Alerting configured. MTTD manually tracked. Internal detection capability exists.", color: C.MUTED },
    { lvl: "L2", title: "Standardized", body: "Synthetic probes running continuously. MTTD auto-calculated with trend dashboard. Customer-reported rate tracked.", color: C.TEAL_SOFT },
    { lvl: "L3", title: "Enforced & integrated", body: "Leading-indicator anomaly detection. MTTD trend continuously improving. Internal detection rate > customer-reported.", color: C.TEAL },
    { lvl: "L4", title: "Optimized / predictive", body: "Internal detection rate ≥ 0.95 of P0/P1. MTTD p50 ≤ 60s. Prediction lead time ≥ 5 min with precision ≥ 0.70.", color: C.AMBER },
  ];
  let yy = 1.75;
  for (const r of rungs) {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: 0.5, y: yy, w: 0.7, h: 0.7,
      fill: { color: r.color }, line: { color: r.color, width: 0 },
      rectRadius: 0.08,
    });
    s.addText(r.lvl, {
      x: 0.5, y: yy, w: 0.7, h: 0.7,
      fontFace: FONT_H, fontSize: 22, bold: true, color: C.WHITE,
      align: "center", valign: "middle", margin: 0,
    });
    s.addText(r.title, {
      x: 1.4, y: yy, w: 3.2, h: 0.3,
      fontFace: FONT_B, fontSize: 13, bold: true, color: C.INK_TEXT, margin: 0,
    });
    s.addText(r.body, {
      x: 1.4, y: yy + 0.32, w: 8.0, h: 0.4,
      fontFace: FONT_B, fontSize: 11, color: C.BODY, margin: 0,
    });
    yy += 0.82;
  }
  footer(s, "Slide 8 / 32");
}

// =====================================================
// SLIDE 9 — Three new mechanics
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Three new mechanics turn a catalog into a roadmap.", { kicker: "WHAT'S NEW STRUCTURALLY" });

  const cards = [
    { x: 0.5, color: C.TEAL, n: "1", title: "Applicability",
      sub: "Map vs. workspace",
      body: "all · selected · org-only · opt. A capability exists on the map; not every workspace rates it. Container rates ~50, Network rates ~40. Same map, different territories." },
    { x: 3.65, color: C.AMBER, n: "2", title: "Target level",
      sub: "Roadmap signal",
      body: "current_level + target_level + target_date + progression_plan. The gap between current and target IS the roadmap. Without targets, the framework is a snapshot." },
    { x: 6.8, color: C.DEEP, n: "3", title: "Criticality",
      sub: "Prioritization surface",
      body: "P0 / P1 / P2 per capability per workspace. Plus dependency_role (what this unblocks) and business_outcome_link. Turns the map from wishlist into ordered backlog." },
  ];
  for (const c of cards) {
    cardWithAccent(s, c.x, 1.4, 2.85, 3.5, c.color, C.WHITE);
    s.addShape(pres.shapes.OVAL, {
      x: c.x + 0.25, y: 1.6, w: 0.45, h: 0.45,
      fill: { color: c.color }, line: { color: c.color, width: 0 },
    });
    s.addText(c.n, {
      x: c.x + 0.25, y: 1.6, w: 0.45, h: 0.45,
      fontFace: FONT_H, fontSize: 18, bold: true, color: C.WHITE,
      align: "center", valign: "middle", margin: 0,
    });
    s.addText(c.title, {
      x: c.x + 0.2, y: 2.15, w: 2.6, h: 0.45,
      fontFace: FONT_H, fontSize: 22, bold: true, color: C.INK, margin: 0,
    });
    s.addText(c.sub, {
      x: c.x + 0.2, y: 2.6, w: 2.6, h: 0.3,
      fontFace: FONT_B, fontSize: 10, bold: true, charSpacing: 3, color: c.color, margin: 0,
    });
    s.addText(c.body, {
      x: c.x + 0.2, y: 2.95, w: 2.6, h: 1.9,
      fontFace: FONT_B, fontSize: 11, color: C.BODY, margin: 0,
    });
  }
  footer(s, "Slide 9 / 32");
}

// =====================================================
// SLIDE 10 — Evidence > attestation
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Evidence, not attestation.", { kicker: "RATING DISCIPLINE" });

  // Left: stricken-through attestation
  cardWithAccent(s, 0.5, 1.4, 4.4, 3.3, C.ROSE, C.WHITE);
  s.addText("ATTESTATION", {
    x: 0.7, y: 1.55, w: 4.0, h: 0.3,
    fontFace: FONT_B, fontSize: 10, bold: true, charSpacing: 4, color: C.ROSE, margin: 0,
  });
  s.addText("Self-rated. Unverifiable.", {
    x: 0.7, y: 1.9, w: 4.0, h: 0.5,
    fontFace: FONT_H, fontSize: 20, bold: true, color: C.INK, margin: 0,
  });
  s.addText([
    { text: "“We're at L3 on alerting.”", options: { italic: true, color: C.BODY, breakLine: true } },
    { text: "(no link, no data, no audit trail)", options: { fontSize: 11, color: C.MUTED } },
  ], {
    x: 0.7, y: 2.6, w: 4.0, h: 0.8,
    fontFace: FONT_B, fontSize: 14, margin: 0,
  });
  s.addText("Optimizes for ratings, not outcomes.", {
    x: 0.7, y: 4.0, w: 4.0, h: 0.6,
    fontFace: FONT_B, fontSize: 12, color: C.BODY, italic: true, margin: 0,
  });

  // Right: evidence-driven
  cardWithAccent(s, 5.1, 1.4, 4.4, 3.3, C.GREEN, C.WHITE);
  s.addText("EVIDENCE", {
    x: 5.3, y: 1.55, w: 4.0, h: 0.3,
    fontFace: FONT_B, fontSize: 10, bold: true, charSpacing: 4, color: C.GREEN, margin: 0,
  });
  s.addText("Predicate-driven. Auditable.", {
    x: 5.3, y: 1.9, w: 4.0, h: 0.5,
    fontFace: FONT_H, fontSize: 20, bold: true, color: C.INK, margin: 0,
  });
  s.addText([
    { text: "Grafana dashboard URL", options: { bullet: true, breakLine: true } },
    { text: "CI gate config path", options: { bullet: true, breakLine: true } },
    { text: "Evidence job ID (last green)", options: { bullet: true, breakLine: true } },
    { text: "Predicate decay window check", options: { bullet: true } },
  ], {
    x: 5.4, y: 2.5, w: 4.0, h: 1.6,
    fontFace: FONT_B, fontSize: 12, color: C.BODY, paraSpaceAfter: 4, margin: 0,
  });
  s.addText("Every gate has predicates. Predicates are automated where possible.", {
    x: 5.3, y: 4.1, w: 4.0, h: 0.5,
    fontFace: FONT_B, fontSize: 11, color: C.BODY, italic: true, margin: 0,
  });

  footer(s, "Slide 10 / 32");
}

// =====================================================
// SLIDE 11 — Decay windows
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Capabilities decay. Ratings expire.", { kicker: "DECAY WINDOWS" });

  s.addText("Every capability has a decay window. After that window, the rating auto-transitions to Decaying and must be re-evidenced. Maturity is not a one-time achievement.", {
    x: 0.5, y: 1.15, w: 9, h: 0.7,
    fontFace: FONT_B, fontSize: 13, color: C.BODY, margin: 0,
  });

  // Decay window examples — chart
  const decayData = [
    { name: "Decay window (days)",
      labels: ["sec.scan", "reg.deployment-map", "obs.alert-def", "rel.slo", "kb.rag", "chg.cicd", "evt.execution", "reg.event-tax", "rel.dr", "sec.compliance"],
      values: [30, 60, 90, 90, 60, 180, 180, 365, 365, 365] },
  ];
  s.addChart(pres.charts.BAR, decayData, {
    x: 0.5, y: 2.0, w: 6.5, h: 3.0, barDir: "bar",
    chartColors: [C.TEAL],
    chartArea: { fill: { color: C.WHITE } },
    catAxisLabelColor: C.BODY, valAxisLabelColor: C.MUTED,
    catAxisLabelFontSize: 10, valAxisLabelFontSize: 9,
    valGridLine: { color: C.MIST, size: 0.5 },
    catGridLine: { style: "none" },
    showValue: true, dataLabelPosition: "outEnd", dataLabelColor: C.INK_TEXT,
    dataLabelFontSize: 9,
    showLegend: false,
  });

  // Right side: principles
  cardWithAccent(s, 7.3, 2.0, 2.25, 3.0, C.AMBER, C.WHITE);
  s.addText("THE PRINCIPLE", {
    x: 7.45, y: 2.15, w: 2.0, h: 0.3,
    fontFace: FONT_B, fontSize: 9, bold: true, charSpacing: 3, color: C.AMBER, margin: 0,
  });
  s.addText([
    { text: "Security scans expire in 30 days.", options: { bold: true, breakLine: true } },
    { text: "DR drills expire in 365.", options: { bold: true, breakLine: true } },
    { text: "Decay matches the real-world drift rate of the underlying capability — not the audit cadence, not the calendar.", options: { italic: true } },
  ], {
    x: 7.45, y: 2.5, w: 2.0, h: 2.4,
    fontFace: FONT_B, fontSize: 11, color: C.BODY, paraSpaceAfter: 6, margin: 0,
  });
  footer(s, "Slide 11 / 32");
}

// =====================================================
// SLIDE 12 — 14 domains at a glance
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Fourteen domains. One map.", { kicker: "THE COMPLETE PICTURE" });

  const domains = [
    // Tier 1 - Foundations
    { code: "reg", name: "Service & Asset Registry", tier: 1, status: "v1.3" },
    { code: "plt", name: "Platform Engineering", tier: 1, status: "v1.3" },
    { code: "prv", name: "Provisioning & Ops", tier: 1, status: "v1.3" },
    { code: "kb",  name: "Knowledge & Documentation", tier: 1, status: "NEW" },
    { code: "biz", name: "Business Health Mapping", tier: 1, status: "NEW" },
    { code: "aio", name: "AIOps", tier: 1, status: "NEW" },
    { code: "sec", name: "Security & Compliance", tier: 1, status: "v1.3" },
    { code: "tm",  name: "Team Capability & Operating Model", tier: 1, status: "NEW" },
    // Tier 2 - Telemetry
    { code: "obs", name: "Observability & Monitoring", tier: 2, status: "v1.3" },
    // Tier 3 - Operational
    { code: "svc", name: "Service Onboarding", tier: 3, status: "v1.3" },
    { code: "chg", name: "Change & Release", tier: 3, status: "v1.3" },
    { code: "cap", name: "Capacity & Resources", tier: 3, status: "v1.3" },
    { code: "inc", name: "Incident Management", tier: 3, status: "v1.3" },
    { code: "emg", name: "Emergency / SOP", tier: 3, status: "v1.3" },
    // Tier 4
    { code: "rel", name: "Reliability Engineering", tier: 4, status: "v1.3" },
    // Tier 5
    { code: "evt", name: "Event Operations", tier: 5, status: "v1.3" },
  ];
  const tierColors = { 1: C.AMBER, 2: C.INK, 3: C.DEEP, 4: C.TEAL, 5: C.TEAL_SOFT };

  // 4-col grid — sized to fit 4 rows + footnote + page footer
  const cols = 4;
  const cardW = 2.2, cardH = 0.82, gapX = 0.07, gapY = 0.07;
  const startX = 0.5, startY = 1.20;
  domains.forEach((d, i) => {
    const r = Math.floor(i / cols), c = i % cols;
    const x = startX + c * (cardW + gapX);
    const y = startY + r * (cardH + gapY);
    cardWithAccent(s, x, y, cardW, cardH, tierColors[d.tier], C.WHITE);
    s.addText(d.code, {
      x: x + 0.15, y: y + 0.05, w: 1.6, h: 0.32,
      fontFace: FONT_MONO, fontSize: 13, bold: true, color: C.INK, margin: 0,
    });
    s.addText(`T${d.tier}`, {
      x: x + cardW - 0.55, y: y + 0.07, w: 0.4, h: 0.22,
      fontFace: FONT_B, fontSize: 9, bold: true, color: tierColors[d.tier],
      align: "right", margin: 0,
    });
    s.addText(d.name, {
      x: x + 0.15, y: y + 0.35, w: cardW - 0.2, h: 0.3,
      fontFace: FONT_B, fontSize: 10, color: C.BODY, margin: 0,
    });
    s.addText(d.status, {
      x: x + 0.15, y: y + 0.62, w: 1.5, h: 0.18,
      fontFace: FONT_B, fontSize: 8, bold: true, charSpacing: 2,
      color: d.status.startsWith("NEW") ? C.AMBER : C.MUTED, margin: 0,
    });
  });
  s.addText("All four new domains confirmed in v1.4 scope. Each platform team rates its own tm.*", {
    x: 0.5, y: 4.92, w: 9, h: 0.25,
    fontFace: FONT_B, fontSize: 9, italic: true, color: C.MUTED, margin: 0,
  });
  footer(s, "Slide 12 / 32");
}

// =====================================================
// SLIDE 13 — Tier 1 Foundations detail
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Tier 1 — Foundations.", { kicker: "WHAT EVERYTHING ELSE READS FROM" });
  tierBadge(s, "FOUNDATIONS", 8.2, 0.45, C.AMBER);

  const rows = [
    ["reg", "Registries of services, tiers, owners, deployments, taxonomies", "8 capabilities", "P0"],
    ["plt", "Self-service platform, CMDB, requirements lifecycle", "3 capabilities", "P0 / P1"],
    ["prv", "IaC provisioning, ops portal, operational permissions", "4 capabilities", "P0 / P1"],
    ["kb*",  "Authoring, lifecycle, search, graph, doc-health, RAG-readiness", "6 capabilities", "P0 / P1"],
    ["biz*", "Service↔business-metric mapping, business-health dash, impact quantification", "5 capabilities", "P0 / P1"],
    ["aio*", "Prompt mgmt, model eval, drift, fallback, AI-output quality auditing", "5 capabilities", "P0 / P1"],
    ["sec",  "IAM, scan, compliance, secrets (NEW)", "4 capabilities", "P0"],
    ["tm",   "Staffing, competency, meetings/cadence, project-mgmt, collab, training, wellbeing", "7 capabilities", "P0 / P1"],
  ];

  const headerOpts = { fill: { color: C.INK }, color: C.WHITE, bold: true, fontFace: FONT_B, fontSize: 10, valign: "middle" };
  const cellBaseOpts = { fontFace: FONT_B, fontSize: 10, valign: "middle", color: C.INK_TEXT };
  const data = [
    [
      { text: "Domain", options: headerOpts },
      { text: "Capabilities span", options: headerOpts },
      { text: "Size", options: headerOpts },
      { text: "Default crit.", options: headerOpts },
    ],
    ...rows.map((r) => r.map((cell, idx) => ({
      text: cell,
      options: idx === 0
        ? { ...cellBaseOpts, fontFace: FONT_MONO, bold: true, color: cell.endsWith("*") ? C.AMBER : C.INK }
        : { ...cellBaseOpts, color: idx === 1 ? C.BODY : C.INK_TEXT },
    }))),
  ];
  s.addTable(data, {
    x: 0.5, y: 1.25, w: 9, colW: [1.0, 5.3, 1.4, 1.3],
    rowH: 0.4, border: { pt: 0.5, color: C.MIST },
    fontSize: 10, valign: "middle",
  });
  s.addText("* New in v1.4 — needs RFC ratification before kick-off.", {
    x: 0.5, y: 4.85, w: 9, h: 0.3,
    fontFace: FONT_B, fontSize: 10, italic: true, color: C.MUTED, margin: 0,
  });
  footer(s, "Slide 13 / 32");
}

// =====================================================
// SLIDE 14 — Tiers 2-3
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Tiers 2 & 3 — Telemetry and Operations.", { kicker: "THE WORK PEOPLE SEE" });

  // Tier 2 row
  tierBadge(s, "TIER 2", 0.5, 1.2, C.INK);
  s.addText("Telemetry", {
    x: 1.95, y: 1.18, w: 2.5, h: 0.32,
    fontFace: FONT_H, fontSize: 18, bold: true, color: C.INK, margin: 0,
  });
  s.addText("obs · Observability & Monitoring", {
    x: 4.5, y: 1.18, w: 5, h: 0.32,
    fontFace: FONT_MONO, fontSize: 12, color: C.BODY, margin: 0,
  });
  s.addText("Golden signals, infra coverage, logs, traces, topology, alerts, dashboards. Plus new: obs.pipeline (meta-observability), obs.mesh.", {
    x: 0.5, y: 1.55, w: 9, h: 0.4,
    fontFace: FONT_B, fontSize: 11, color: C.BODY, margin: 0,
  });

  // separator
  s.addShape(pres.shapes.LINE, {
    x: 0.5, y: 2.05, w: 9, h: 0,
    line: { color: C.MIST, width: 0.5 },
  });

  // Tier 3 row
  tierBadge(s, "TIER 3", 0.5, 2.3, C.DEEP);
  s.addText("Operational workflow", {
    x: 1.95, y: 2.28, w: 4, h: 0.32,
    fontFace: FONT_H, fontSize: 18, bold: true, color: C.INK, margin: 0,
  });
  s.addText("5 domains  ·  ~25 capabilities", {
    x: 6, y: 2.28, w: 4, h: 0.32,
    fontFace: FONT_B, fontSize: 11, italic: true, color: C.MUTED, margin: 0,
  });

  const operationalDomains = [
    { code: "svc", title: "Service Onboarding", body: "intake, requirements, cluster bootstrap, acceptance" },
    { code: "chg", title: "Change & Release", body: "CI/CD, deployment, risk, verification, config" },
    { code: "cap", title: "Capacity & Resources", body: "registry, inspection, forecast, cost, budget" },
    { code: "inc", title: "Incident Management", body: "detection, lifecycle, comms, on-call, RCA, postmortem, + customer (NEW)" },
    { code: "emg", title: "Emergency / SOP", body: "library, automation, execution tracking" },
  ];
  let oy = 2.85;
  operationalDomains.forEach((d) => {
    s.addText(d.code, {
      x: 0.5, y: oy, w: 0.8, h: 0.32,
      fontFace: FONT_MONO, fontSize: 12, bold: true, color: C.DEEP, margin: 0,
    });
    s.addText(d.title, {
      x: 1.4, y: oy, w: 2.7, h: 0.32,
      fontFace: FONT_B, fontSize: 12, bold: true, color: C.INK, margin: 0,
    });
    s.addText(d.body, {
      x: 4.2, y: oy, w: 5.4, h: 0.32,
      fontFace: FONT_B, fontSize: 11, color: C.BODY, margin: 0,
    });
    oy += 0.4;
  });
  footer(s, "Slide 14 / 32");
}

// =====================================================
// SLIDE 15 — Tiers 4-5
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Tiers 4 & 5 — Reliability and Special Modes.", { kicker: "QUALITY AND EVENTS" });

  // Tier 4
  cardWithAccent(s, 0.5, 1.3, 4.4, 3.5, C.TEAL, C.WHITE);
  tierBadge(s, "TIER 4", 0.7, 1.5, C.TEAL);
  s.addText("Reliability engineering", {
    x: 0.7, y: 1.85, w: 4.0, h: 0.4,
    fontFace: FONT_H, fontSize: 18, bold: true, color: C.INK, margin: 0,
  });
  s.addText("rel — SLO, SLI, chaos, DR, resilience, + vendor (NEW)", {
    x: 0.7, y: 2.3, w: 4.0, h: 0.3,
    fontFace: FONT_MONO, fontSize: 11, color: C.BODY, margin: 0,
  });
  s.addText([
    { text: "rel.slo + automated runtime EBP enforcement", options: { bullet: true, breakLine: true } },
    { text: "rel.sli-def — canonical indicator definitions", options: { bullet: true, breakLine: true } },
    { text: "rel.chaos — plan-validation focus, not findings-quota", options: { bullet: true, breakLine: true } },
    { text: "rel.dr — RTO/RPO, tested failover, BCP drills", options: { bullet: true, breakLine: true } },
    { text: "rel.resilience — timeouts, retries, breakers, bulkheads", options: { bullet: true, breakLine: true } },
    { text: "rel.vendor — SaaS/vendor risk (NEW)", options: { bullet: true, color: C.AMBER, bold: true } },
  ], {
    x: 0.7, y: 2.75, w: 4.0, h: 2.0,
    fontFace: FONT_B, fontSize: 11, color: C.BODY, paraSpaceAfter: 3, margin: 0,
  });

  // Tier 5
  cardWithAccent(s, 5.1, 1.3, 4.4, 3.5, C.TEAL_SOFT, C.WHITE);
  tierBadge(s, "TIER 5", 5.3, 1.5, C.TEAL_SOFT);
  s.addText("Special modes", {
    x: 5.3, y: 1.85, w: 4.0, h: 0.4,
    fontFace: FONT_H, fontSize: 18, bold: true, color: C.INK, margin: 0,
  });
  s.addText("evt — Event Operations & Big Sale Management", {
    x: 5.3, y: 2.3, w: 4.0, h: 0.3,
    fontFace: FONT_MONO, fontSize: 11, color: C.BODY, margin: 0,
  });
  s.addText([
    { text: "evt.readiness — pre-event readiness validation", options: { bullet: true, breakLine: true } },
    { text: "evt.execution — event-time mode activation", options: { bullet: true, breakLine: true } },
    { text: "evt.retro — retrospective & capability feedback", options: { bullet: true } },
  ], {
    x: 5.3, y: 2.75, w: 4.0, h: 1.4,
    fontFace: FONT_B, fontSize: 11, color: C.BODY, paraSpaceAfter: 3, margin: 0,
  });
  s.addText("evt measures the configuration of base capabilities for an event window — not the base capabilities themselves. Bounded by base.", {
    x: 5.3, y: 4.0, w: 4.0, h: 0.7,
    fontFace: FONT_B, fontSize: 10, italic: true, color: C.MUTED, margin: 0,
  });
  footer(s, "Slide 15 / 32");
}

// =====================================================
// SLIDE 16 — What's new in v1.4 (stat callouts)
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "What changes in v1.4.", { kicker: "DELTA FROM v1.3" });

  statCallout(s, "+4", "new domains (kb · biz · aio · tm)", 0.5, 1.45, 2.2, C.AMBER);
  statCallout(s, "+28", "new capabilities", 2.85, 1.45, 2.2, C.TEAL);
  statCallout(s, "+148", "new skills", 5.20, 1.45, 2.2, C.DEEP);
  statCallout(s, "12", "months · design timeline", 7.55, 1.45, 2.0, C.INK);

  // Below: bulleted changes
  cardWithAccent(s, 0.5, 3.55, 9, 1.55, C.TEAL, C.WHITE);
  s.addText("Plus framework-wide concept additions:", {
    x: 0.7, y: 3.7, w: 8.5, h: 0.3,
    fontFace: FONT_B, fontSize: 11, bold: true, color: C.INK, margin: 0,
  });
  s.addText([
    { text: "Applicability ", options: { bold: true, color: C.TEAL } },
    { text: "(map vs workspace)   ·   ", options: { color: C.BODY } },
    { text: "Target level + date ", options: { bold: true, color: C.TEAL } },
    { text: "(roadmap signal)   ·   ", options: { color: C.BODY } },
    { text: "Criticality ", options: { bold: true, color: C.TEAL } },
    { text: "(prioritization)", options: { color: C.BODY } },
  ], {
    x: 0.7, y: 4.05, w: 8.5, h: 0.4,
    fontFace: FONT_B, fontSize: 12, margin: 0,
  });
  s.addText([
    { text: "Per-capability ownership model ", options: { bold: true, color: C.TEAL } },
    { text: "(5 fields)   ·   ", options: { color: C.BODY } },
    { text: "Authority matrix ", options: { bold: true, color: C.TEAL } },
    { text: "(reg vs CMDB vs derived)   ·   ", options: { color: C.BODY } },
    { text: "Rating-dependency rule", options: { bold: true, color: C.TEAL } },
  ], {
    x: 0.7, y: 4.5, w: 8.5, h: 0.4,
    fontFace: FONT_B, fontSize: 12, margin: 0,
  });
  footer(s, "Slide 16 / 32");
}

// =====================================================
// SLIDE 17 — 5-step workflow overview
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "How to use it — five steps.", { kicker: "WORKFLOW" });

  const steps = [
    { n: 1, title: "Stratify", body: "Mark which capabilities your workspace rates (applicability)" },
    { n: 2, title: "Rate current", body: "Evidence-driven L-level per capability (no attestation)" },
    { n: 3, title: "Set target", body: "Target level + date per capability for next roadmap cycle" },
    { n: 4, title: "Plan & prioritize", body: "Gap analysis weighted by criticality and dependencies" },
    { n: 5, title: "Review quarterly", body: "Re-evidence Decaying ratings; update targets; close gaps" },
  ];
  let sx = 0.5;
  const w = 1.78, h = 3.3, gap = 0.06;
  steps.forEach((step, i) => {
    cardWithAccent(s, sx, 1.3, w, h, C.TEAL, C.WHITE);
    // Big number
    s.addText(String(step.n), {
      x: sx, y: 1.45, w: w, h: 0.9,
      fontFace: FONT_H, fontSize: 60, bold: true, color: C.AMBER,
      align: "center", margin: 0,
    });
    s.addText(step.title, {
      x: sx + 0.1, y: 2.55, w: w - 0.2, h: 0.4,
      fontFace: FONT_H, fontSize: 16, bold: true, color: C.INK,
      align: "center", margin: 0,
    });
    s.addText(step.body, {
      x: sx + 0.15, y: 3.0, w: w - 0.3, h: 1.55,
      fontFace: FONT_B, fontSize: 11, color: C.BODY,
      align: "center", margin: 0,
    });
    sx += w + gap;
  });
  s.addText("Each step is detailed on the next 5 slides.", {
    x: 0.5, y: 4.8, w: 9, h: 0.3,
    fontFace: FONT_B, fontSize: 11, italic: true, color: C.MUTED,
    align: "center", margin: 0,
  });
  footer(s, "Slide 17 / 32");
}

// =====================================================
// SLIDE 18 — Step 1: Stratify
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Step 1 — Stratify your workspace.", { kicker: "WHAT APPLIES TO YOU" });

  // Left: explanation
  s.addText("Not every workspace rates every capability. Container rates ~50 of 85; Network ~40; Shared-SRE ~35. Same map, different territory.", {
    x: 0.5, y: 1.2, w: 4.6, h: 1.0,
    fontFace: FONT_B, fontSize: 13, color: C.BODY, margin: 0,
  });
  s.addText("The applicability field per capability:", {
    x: 0.5, y: 2.25, w: 4.6, h: 0.35,
    fontFace: FONT_B, fontSize: 11, bold: true, color: C.INK, margin: 0,
  });
  const apps = [
    { label: "all", desc: "Every workspace rates this", color: C.INK },
    { label: "selected", desc: "Only platforms with this concern", color: C.TEAL },
    { label: "org-only", desc: "Rated once at org level, not per-platform", color: C.AMBER },
    { label: "opt", desc: "Workspaces opt-in", color: C.MUTED },
  ];
  let ay = 2.65;
  apps.forEach((a) => {
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0.5, y: ay + 0.04, w: 1.0, h: 0.3,
      fill: { color: a.color }, line: { color: a.color, width: 0 },
    });
    s.addText(a.label, {
      x: 0.5, y: ay + 0.04, w: 1.0, h: 0.3,
      fontFace: FONT_MONO, fontSize: 10, bold: true, color: C.WHITE,
      align: "center", valign: "middle", margin: 0,
    });
    s.addText(a.desc, {
      x: 1.65, y: ay, w: 3.4, h: 0.4,
      fontFace: FONT_B, fontSize: 11, color: C.BODY, valign: "middle", margin: 0,
    });
    ay += 0.45;
  });

  // Right: example pie chart of one workspace
  s.addText("Example — Traffic workspace", {
    x: 5.4, y: 1.2, w: 4.1, h: 0.3,
    fontFace: FONT_B, fontSize: 11, bold: true, charSpacing: 2, color: C.TEAL, margin: 0,
  });
  s.addChart(pres.charts.DOUGHNUT, [{
    name: "Capability distribution",
    labels: ["Rated (selected/all)", "Org-only (skip)", "Not applicable"],
    values: [52, 18, 15],
  }], {
    x: 5.3, y: 1.6, w: 4.3, h: 3.4,
    chartColors: [C.TEAL, C.AMBER, C.MIST],
    showLegend: true, legendPos: "b",
    legendFontSize: 9, legendColor: C.BODY,
    showValue: true, dataLabelColor: C.WHITE, dataLabelFontSize: 11,
  });
  footer(s, "Slide 18 / 32");
}

// =====================================================
// SLIDE 19 — Step 2: Rate current
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Step 2 — Rate current state.", { kicker: "EVIDENCE, NOT ATTESTATION" });

  s.addText("For each applicable capability, identify which L1–L4 criteria are met with verifiable evidence. No evidence = no rating.", {
    x: 0.5, y: 1.15, w: 9, h: 0.5,
    fontFace: FONT_B, fontSize: 13, color: C.BODY, margin: 0,
  });

  // Example walkthrough — a capability rating
  cardWithAccent(s, 0.5, 1.85, 9, 3.1, C.AMBER, C.WHITE);
  s.addText("WORKED EXAMPLE", {
    x: 0.7, y: 2.0, w: 8.5, h: 0.25,
    fontFace: FONT_B, fontSize: 9, bold: true, charSpacing: 3, color: C.AMBER, margin: 0,
  });
  s.addText("obs.alert-def — Alert Definition & Quality   (Traffic workspace)", {
    x: 0.7, y: 2.3, w: 8.5, h: 0.35,
    fontFace: FONT_MONO, fontSize: 13, bold: true, color: C.INK, margin: 0,
  });

  // 4 columns L1-L4 with check marks
  const lvls = [
    { lvl: "L1", state: "✓ MET", color: C.GREEN, evidence: "Runbook URLs in 100% alerts. Severity defined." },
    { lvl: "L2", state: "✓ MET", color: C.GREEN, evidence: "SLO burn-rate alerts active. Team routing configured. Coverage 0.78 ≥ 0.60." },
    { lvl: "L3", state: "PARTIAL", color: C.AMBER, evidence: "Noise budget audited last quarter (3.4 pages/shift); auto-remediation present for 2 patterns; coverage 0.86 < 0.90." },
    { lvl: "L4", state: "NOT YET", color: C.MUTED, evidence: "Auto-suppression FP rate not measured; no precision metric for anomaly detection." },
  ];
  let lx = 0.7;
  const lw = 2.1, gapL = 0.1;
  lvls.forEach((l) => {
    s.addText(l.lvl, {
      x: lx, y: 2.85, w: lw, h: 0.3,
      fontFace: FONT_H, fontSize: 18, bold: true, color: l.color, margin: 0,
    });
    s.addText(l.state, {
      x: lx, y: 3.2, w: lw, h: 0.25,
      fontFace: FONT_B, fontSize: 9, bold: true, charSpacing: 2, color: l.color, margin: 0,
    });
    s.addText(l.evidence, {
      x: lx, y: 3.5, w: lw, h: 1.3,
      fontFace: FONT_B, fontSize: 9, color: C.BODY, margin: 0,
    });
    lx += lw + gapL;
  });
  s.addText("CURRENT RATING:  L2 (pending L3 completion)", {
    x: 0.7, y: 4.85, w: 8.5, h: 0.3,
    fontFace: FONT_B, fontSize: 11, bold: true, color: C.INK, margin: 0,
  });
  footer(s, "Slide 19 / 32");
}

// =====================================================
// SLIDE 20 — Step 3: Set target
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Step 3 — Set target level and date.", { kicker: "ROADMAP SIGNAL" });

  s.addText("Per capability per workspace: target_level + target_date + progression_plan. The gap between current and target IS the roadmap.", {
    x: 0.5, y: 1.15, w: 9, h: 0.5,
    fontFace: FONT_B, fontSize: 13, color: C.BODY, margin: 0,
  });

  // Visual: progression bar
  const rect = (x, y, w, h, fill, line) => s.addShape(pres.shapes.RECTANGLE, {
    x, y, w, h, fill: { color: fill }, line: line || { color: fill, width: 0 }
  });

  // Bar background
  const barX = 0.5, barY = 2.1, barW = 9, barH = 0.5;
  rect(barX, barY, barW, barH, C.MIST);

  // L1-L4 dividers
  for (let i = 1; i < 4; i++) {
    rect(barX + (barW / 4) * i, barY, 0.02, barH, C.WHITE);
  }
  // L-labels
  for (let i = 0; i < 4; i++) {
    s.addText(`L${i + 1}`, {
      x: barX + (barW / 4) * i, y: barY, w: barW / 4, h: barH,
      fontFace: FONT_B, fontSize: 11, bold: true, color: C.WHITE,
      align: "center", valign: "middle", margin: 0,
    });
  }

  // Current marker (L2)
  const currentX = barX + barW * 0.5;
  rect(currentX - 0.04, barY - 0.18, 0.08, barH + 0.36, C.INK);
  s.addText("CURRENT  ·  L2", {
    x: currentX - 1.0, y: barY + barH + 0.25, w: 2.0, h: 0.3,
    fontFace: FONT_B, fontSize: 10, bold: true, charSpacing: 2,
    color: C.INK, align: "center", margin: 0,
  });

  // Target marker (L3)
  const targetX = barX + barW * 0.75;
  rect(targetX - 0.04, barY - 0.18, 0.08, barH + 0.36, C.AMBER);
  s.addText("TARGET  ·  L3 by Q3", {
    x: targetX - 1.2, y: barY - 0.55, w: 2.4, h: 0.3,
    fontFace: FONT_B, fontSize: 10, bold: true, charSpacing: 2,
    color: C.AMBER, align: "center", margin: 0,
  });

  // Below: progression plan
  cardWithAccent(s, 0.5, 3.35, 9, 1.65, C.AMBER, C.WHITE);
  s.addText("PROGRESSION PLAN — obs.alert-def L2 → L3 by Q3", {
    x: 0.7, y: 3.5, w: 8.5, h: 0.3,
    fontFace: FONT_B, fontSize: 10, bold: true, charSpacing: 3, color: C.AMBER, margin: 0,
  });
  s.addText([
    { text: "Q1: Audit current alert noise, prune low-value alerts → noise budget ≤ 3/shift", options: { bullet: true, breakLine: true } },
    { text: "Q2: Build auto-remediation playbooks for top 3 patterns", options: { bullet: true, breakLine: true } },
    { text: "Q3: Lift coverage from 0.86 to ≥ 0.90 across P0/P1 services", options: { bullet: true } },
  ], {
    x: 0.7, y: 3.85, w: 8.5, h: 1.05,
    fontFace: FONT_B, fontSize: 11, color: C.BODY, paraSpaceAfter: 2, margin: 0,
  });
  footer(s, "Slide 20 / 32");
}

// =====================================================
// SLIDE 21 — Step 4: Gap analysis & prioritization
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Step 4 — Gap analysis and prioritization.", { kicker: "WHAT TO WORK ON FIRST" });

  s.addText("Across the workspace, rank gaps by criticality, dependency role, and business outcome link. The result is an ordered work plan, not a wishlist.", {
    x: 0.5, y: 1.15, w: 9, h: 0.55,
    fontFace: FONT_B, fontSize: 13, color: C.BODY, margin: 0,
  });

  // Two-axis chart concept: criticality (Y) vs gap size (X)
  const headerOpts = { fill: { color: C.INK }, color: C.WHITE, bold: true, fontFace: FONT_B, fontSize: 10 };
  const data = [
    [
      { text: "Capability", options: headerOpts },
      { text: "Current", options: headerOpts },
      { text: "Target", options: headerOpts },
      { text: "Gap", options: headerOpts },
      { text: "Crit.", options: headerOpts },
      { text: "Blocks", options: headerOpts },
      { text: "Priority", options: headerOpts },
    ],
    [
      "reg.svc-catalog", "L2", "L3", "1", "P0", "8 downstream", { text: "1", options: { bold: true, color: C.ROSE, align: "center" } },
    ],
    [
      "obs.alert-def", "L2", "L3", "1", "P0", "3 downstream", { text: "2", options: { bold: true, color: C.AMBER, align: "center" } },
    ],
    [
      "rel.slo", "L2", "L3", "1", "P0", "2 downstream", { text: "3", options: { bold: true, color: C.AMBER, align: "center" } },
    ],
    [
      "cap.forecast", "L1", "L3", "2", "P1", "1 downstream", { text: "4", options: { bold: true, color: C.TEAL, align: "center" } },
    ],
    [
      "rel.chaos", "L1", "L2", "1", "P1", "0 downstream", { text: "5", options: { bold: true, color: C.TEAL, align: "center" } },
    ],
    [
      "evt.readiness", "L1", "L2", "1", "P2", "0 downstream", { text: "6", options: { bold: true, color: C.MUTED, align: "center" } },
    ],
  ];
  s.addTable(data, {
    x: 0.5, y: 1.85, w: 9, colW: [2.2, 1, 1, 0.8, 0.9, 1.7, 1.4],
    border: { pt: 0.5, color: C.MIST },
    fontSize: 11, color: C.INK_TEXT, fontFace: FONT_B,
    valign: "middle", rowH: 0.36,
  });
  s.addText("Priority rule: P0 first, then high dependency-unblocking count, then large gap. Workspace decides specifics.", {
    x: 0.5, y: 4.8, w: 9, h: 0.4,
    fontFace: FONT_B, fontSize: 11, italic: true, color: C.MUTED, margin: 0,
  });
  footer(s, "Slide 21 / 32");
}

// =====================================================
// SLIDE 22 — Step 5: Quarterly review
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Step 5 — Quarterly review cycle.", { kicker: "KEEP THE MAP LIVE" });

  // Circular flow (4 quadrants as wheel)
  const steps = [
    { label: "RE-EVIDENCE", body: "Pull predicates for every Decaying capability. Re-rate where evidence holds." },
    { label: "PROGRESS", body: "Update progression for capabilities mid-target. Mark targets achieved or slipped." },
    { label: "RE-TARGET", body: "Set targets for next quarter. Promote / re-prioritize based on new constraints." },
    { label: "REPORT", body: "Publish current-vs-target dashboard for the workspace. Surface gaps to leadership." },
  ];
  let qx = 0.5;
  const qw = 2.2, qh = 3.2, gap = 0.15;
  steps.forEach((q, i) => {
    cardWithAccent(s, qx, 1.4, qw, qh, [C.TEAL, C.AMBER, C.DEEP, C.GREEN][i], C.WHITE);
    s.addShape(pres.shapes.OVAL, {
      x: qx + qw / 2 - 0.3, y: 1.6, w: 0.6, h: 0.6,
      fill: { color: [C.TEAL, C.AMBER, C.DEEP, C.GREEN][i] },
      line: { color: [C.TEAL, C.AMBER, C.DEEP, C.GREEN][i], width: 0 },
    });
    s.addText(String(i + 1), {
      x: qx + qw / 2 - 0.3, y: 1.6, w: 0.6, h: 0.6,
      fontFace: FONT_H, fontSize: 22, bold: true, color: C.WHITE,
      align: "center", valign: "middle", margin: 0,
    });
    s.addText(q.label, {
      x: qx + 0.15, y: 2.35, w: qw - 0.3, h: 0.4,
      fontFace: FONT_B, fontSize: 12, bold: true, charSpacing: 2,
      color: C.INK, align: "center", margin: 0,
    });
    s.addText(q.body, {
      x: qx + 0.2, y: 2.85, w: qw - 0.4, h: 1.6,
      fontFace: FONT_B, fontSize: 11, color: C.BODY,
      align: "center", margin: 0,
    });
    qx += qw + gap;
  });
  s.addText("Every quarter. The map is alive — Decaying ratings auto-flag; missed targets auto-surface; new domains added through RFC, not slipped in.", {
    x: 0.5, y: 4.85, w: 9, h: 0.4,
    fontFace: FONT_B, fontSize: 11, italic: true, color: C.MUTED, margin: 0,
  });
  footer(s, "Slide 22 / 32");
}

// =====================================================
// SLIDE 23 — End-to-end worked example
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "End to end — one capability, one quarter.", { kicker: "WORKED EXAMPLE" });

  // Timeline flow
  const stages = [
    { label: "WEEK 1", title: "Stratify", body: "Traffic workspace marks obs.alert-def as applicable (all-platforms P0)." },
    { label: "WEEK 2", title: "Rate", body: "Evidence collected: dashboard URLs, runbook links, noise audit log. Current L2 (some L3 criteria partial)." },
    { label: "WEEK 3", title: "Target", body: "Target L3 by end of quarter. Progression plan filed in RFC." },
    { label: "WEEK 4-10", title: "Execute", body: "Noise audit + prune; build auto-remediation for top-3 patterns; lift coverage to 0.91." },
    { label: "WEEK 11", title: "Re-evidence", body: "All L3 predicates satisfied. Auto-evidence job green. Workspace re-rates as L3." },
    { label: "WEEK 13", title: "Report", body: "Dashboard updates: 0 → 1 capability at L3 this quarter. Decay clock starts; re-verify in 90 days." },
  ];

  const sw = 1.45, sh = 3.0, gap2 = 0.05;
  let xx = 0.5;
  stages.forEach((st, i) => {
    cardWithAccent(s, xx, 1.4, sw, sh, i === 4 ? C.GREEN : C.TEAL, C.WHITE);
    s.addText(st.label, {
      x: xx + 0.1, y: 1.55, w: sw - 0.2, h: 0.3,
      fontFace: FONT_B, fontSize: 9, bold: true, charSpacing: 3,
      color: i === 4 ? C.GREEN : C.TEAL, margin: 0,
    });
    s.addText(st.title, {
      x: xx + 0.1, y: 1.85, w: sw - 0.2, h: 0.4,
      fontFace: FONT_H, fontSize: 15, bold: true, color: C.INK, margin: 0,
    });
    s.addText(st.body, {
      x: xx + 0.15, y: 2.3, w: sw - 0.3, h: 2.05,
      fontFace: FONT_B, fontSize: 10, color: C.BODY, margin: 0,
    });
    xx += sw + gap2;
  });
  s.addText("One quarter, one capability, one L-level. Multiply across ~50 capabilities and you have the workspace's annual roadmap.", {
    x: 0.5, y: 4.55, w: 9, h: 0.4,
    fontFace: FONT_B, fontSize: 11, italic: true, color: C.MUTED, margin: 0,
  });
  footer(s, "Slide 23 / 32");
}

// =====================================================
// SLIDE 24 — RFC process
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Changes to the map go through RFCs.", { kicker: "GOVERNANCE" });

  // Flow: 4 phases
  const phases = [
    { n: 1, t: "Propose", body: "Capability owner drafts RFC: problem, proposal, alternatives, migration, evidence plan." },
    { n: 2, t: "Review", body: "Standing approver group (3-5 reviewers) reads, comments, requests changes." },
    { n: 3, t: "Approve", body: "Named approvers sign off. Open issues tracked; conditional approvals supported." },
    { n: 4, t: "Ship", body: "Catalog updated; alias maps written; workspaces notified of impact." },
  ];
  let px = 0.5;
  const pw = 2.05, ph = 2.0, pgap = 0.3;
  phases.forEach((p, i) => {
    cardWithAccent(s, px, 1.45, pw, ph, C.DEEP, C.WHITE);
    numberedCircle(s, p.n, px + 0.3, 1.6, 0.5, C.DEEP);
    s.addText(p.t, {
      x: px + 0.95, y: 1.65, w: pw - 1.0, h: 0.4,
      fontFace: FONT_H, fontSize: 16, bold: true, color: C.INK, margin: 0,
    });
    s.addText(p.body, {
      x: px + 0.2, y: 2.2, w: pw - 0.4, h: 1.15,
      fontFace: FONT_B, fontSize: 10, color: C.BODY, margin: 0,
    });
    // arrow between
    if (i < phases.length - 1) {
      s.addText("→", {
        x: px + pw, y: 2.0, w: pgap, h: 0.6,
        fontFace: FONT_H, fontSize: 24, bold: true, color: C.AMBER,
        align: "center", valign: "middle", margin: 0,
      });
    }
    px += pw + pgap;
  });

  cardWithAccent(s, 0.5, 3.85, 9, 1.15, C.AMBER, C.WHITE);
  s.addText("WHAT RFCs COVER", {
    x: 0.7, y: 3.95, w: 8.5, h: 0.25,
    fontFace: FONT_B, fontSize: 9, bold: true, charSpacing: 3, color: C.AMBER, margin: 0,
  });
  s.addText("New domains and capabilities  ·  Skill ladder changes  ·  L4 gate changes  ·  Decay window changes  ·  Migration semantics", {
    x: 0.7, y: 4.25, w: 8.5, h: 0.3,
    fontFace: FONT_B, fontSize: 11, color: C.INK_TEXT, margin: 0,
  });
  s.addText("Workspace-side rating changes do NOT need an RFC — they're operational. Catalog-side changes do.", {
    x: 0.7, y: 4.6, w: 8.5, h: 0.3,
    fontFace: FONT_B, fontSize: 10, italic: true, color: C.BODY, margin: 0,
  });
  footer(s, "Slide 24 / 32");
}

// =====================================================
// SLIDE 25 — 12-month roadmap (Gantt-style)
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "The 12-month design roadmap.", { kicker: "WHEN THINGS HAPPEN" });

  // Header months Q1-Q4
  const qx = 1.8, qy = 1.3;
  const qw = 1.9;
  const quarters = ["Q1", "Q2", "Q3", "Q4"];
  quarters.forEach((q, i) => {
    s.addText(q, {
      x: qx + i * qw, y: qy, w: qw, h: 0.4,
      fontFace: FONT_B, fontSize: 12, bold: true, color: C.TEAL,
      align: "center", margin: 0,
    });
  });
  // Vertical separators
  for (let i = 1; i < 4; i++) {
    s.addShape(pres.shapes.LINE, {
      x: qx + i * qw, y: qy + 0.4, w: 0, h: 3.3,
      line: { color: C.MIST, width: 0.5 },
    });
  }

  // Bars
  const bars = [
    { label: "Pre-import bugs (B1, B3, B4)", start: 0, end: 0.5, color: C.AMBER, lbl: "v1.3.1 patch" },
    { label: "Schema additions + ownership model", start: 0, end: 1.0, color: C.TEAL },
    { label: "kb domain (RFC + design)", start: 0.2, end: 1.5, color: C.DEEP },
    { label: "biz domain (RFC + design)", start: 0.3, end: 1.8, color: C.DEEP },
    { label: "aio domain (gated on kb.rag L2)", start: 1.0, end: 2.5, color: C.DEEP },
    { label: "G capability RFCs (parallel)", start: 1.0, end: 2.8, color: C.TEAL_SOFT },
    { label: "Pilot workspace (Traffic) eval", start: 1.5, end: 2.5, color: C.AMBER },
    { label: "AI-quality gate pairings (C2)", start: 1.5, end: 3.0, color: C.TEAL },
    { label: "L1-L4 ladder reframe", start: 2.0, end: 3.0, color: C.TEAL_SOFT },
    { label: "Tier reorder + glossary + worked example", start: 2.8, end: 3.8, color: C.INK },
    { label: "v1.4 ship & freeze begins", start: 3.8, end: 4.0, color: C.GREEN, lbl: "v1.4!" },
  ];
  let by = 1.75;
  const bh = 0.28;
  bars.forEach((b) => {
    // label
    s.addText(b.label, {
      x: 0.5, y: by, w: 1.25, h: bh,
      fontFace: FONT_B, fontSize: 9, color: C.INK_TEXT, valign: "middle", margin: 0,
    });
    // bar
    const bx = qx + b.start * qw;
    const bw = (b.end - b.start) * qw;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: bx, y: by + 0.04, w: Math.max(bw, 0.1), h: bh - 0.08,
      fill: { color: b.color }, line: { color: b.color, width: 0 },
      rectRadius: 0.05,
    });
    if (b.lbl) {
      s.addText(b.lbl, {
        x: bx + bw + 0.05, y: by, w: 1.5, h: bh,
        fontFace: FONT_B, fontSize: 8, bold: true, color: b.color, valign: "middle", margin: 0,
      });
    }
    by += bh + 0.02;
  });
  footer(s, "Slide 25 / 32");
}

// =====================================================
// SLIDE 26 — Q1-Q2 detail
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "First half — foundations and new-domain RFCs.", { kicker: "Q1 + Q2" });

  cardWithAccent(s, 0.5, 1.3, 4.4, 3.6, C.TEAL, C.WHITE);
  s.addText("Q1  ·  MONTHS 1-3", {
    x: 0.7, y: 1.45, w: 4.0, h: 0.3,
    fontFace: FONT_B, fontSize: 10, bold: true, charSpacing: 4, color: C.TEAL, margin: 0,
  });
  s.addText("Foundations & framework", {
    x: 0.7, y: 1.78, w: 4.0, h: 0.4,
    fontFace: FONT_H, fontSize: 18, bold: true, color: C.INK, margin: 0,
  });
  s.addText([
    { text: "Ship v1.3.1 patch (pre-import bugs)", options: { bullet: true, breakLine: true } },
    { text: "RFC framework live (template + approvers)", options: { bullet: true, breakLine: true } },
    { text: "kb domain RFC ratified", options: { bullet: true, breakLine: true } },
    { text: "Authority matrix signed", options: { bullet: true, breakLine: true } },
    { text: "NOC alignment for biz", options: { bullet: true, breakLine: true } },
    { text: "Severity rename (T*, SEV*) propagated", options: { bullet: true, breakLine: true } },
    { text: "Ownership-model schema shipped", options: { bullet: true } },
  ], {
    x: 0.7, y: 2.3, w: 4.0, h: 2.5,
    fontFace: FONT_B, fontSize: 11, color: C.BODY, paraSpaceAfter: 3, margin: 0,
  });

  cardWithAccent(s, 5.1, 1.3, 4.4, 3.6, C.DEEP, C.WHITE);
  s.addText("Q2  ·  MONTHS 4-6", {
    x: 5.3, y: 1.45, w: 4.0, h: 0.3,
    fontFace: FONT_B, fontSize: 10, bold: true, charSpacing: 4, color: C.DEEP, margin: 0,
  });
  s.addText("New domains & evidence regime", {
    x: 5.3, y: 1.78, w: 4.0, h: 0.4,
    fontFace: FONT_H, fontSize: 18, bold: true, color: C.INK, margin: 0,
  });
  s.addText([
    { text: "biz domain RFC ratified", options: { bullet: true, breakLine: true } },
    { text: "aio domain RFC ratified", options: { bullet: true, breakLine: true } },
    { text: "G capability RFCs bundled & ratified", options: { bullet: true, breakLine: true } },
    { text: "evidence_predicates.yaml schema shipped", options: { bullet: true, breakLine: true } },
    { text: "Pilot workspace (Traffic) begins evidence run", options: { bullet: true, breakLine: true } },
    { text: "Ownership model populated across all capabilities", options: { bullet: true, breakLine: true } },
    { text: "AI-quality labeled-set process operational", options: { bullet: true } },
  ], {
    x: 5.3, y: 2.3, w: 4.0, h: 2.5,
    fontFace: FONT_B, fontSize: 11, color: C.BODY, paraSpaceAfter: 3, margin: 0,
  });

  s.addText("Milestone gate at end of Q2: All RFCs approved, ownership populated, kb.rag at L2 unlocks aio rating.", {
    x: 0.5, y: 5.0, w: 9, h: 0.3,
    fontFace: FONT_B, fontSize: 10, italic: true, color: C.AMBER, margin: 0,
  });
  footer(s, "Slide 26 / 32");
}

// =====================================================
// SLIDE 27 — Q3-Q4 detail
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Second half — validate, integrate, ship.", { kicker: "Q3 + Q4" });

  cardWithAccent(s, 0.5, 1.3, 4.4, 3.6, C.AMBER, C.WHITE);
  s.addText("Q3  ·  MONTHS 7-9", {
    x: 0.7, y: 1.45, w: 4.0, h: 0.3,
    fontFace: FONT_B, fontSize: 10, bold: true, charSpacing: 4, color: C.AMBER, margin: 0,
  });
  s.addText("Build & validate", {
    x: 0.7, y: 1.78, w: 4.0, h: 0.4,
    fontFace: FONT_H, fontSize: 18, bold: true, color: C.INK, margin: 0,
  });
  s.addText([
    { text: "Pilot workspace evidence-cost report published", options: { bullet: true, breakLine: true } },
    { text: "Predicate consolidation decisions made", options: { bullet: true, breakLine: true } },
    { text: "AI-quality pairings applied to existing L4 gates", options: { bullet: true, breakLine: true } },
    { text: "L1-L4 ladder reframe (L0-L4) authored", options: { bullet: true, breakLine: true } },
    { text: "New domains (kb, biz, aio) reach L1 across the board", options: { bullet: true, breakLine: true } },
    { text: "Worked-example service authored", options: { bullet: true } },
  ], {
    x: 0.7, y: 2.3, w: 4.0, h: 2.5,
    fontFace: FONT_B, fontSize: 11, color: C.BODY, paraSpaceAfter: 3, margin: 0,
  });

  cardWithAccent(s, 5.1, 1.3, 4.4, 3.6, C.GREEN, C.WHITE);
  s.addText("Q4  ·  MONTHS 10-12", {
    x: 5.3, y: 1.45, w: 4.0, h: 0.3,
    fontFace: FONT_B, fontSize: 10, bold: true, charSpacing: 4, color: C.GREEN, margin: 0,
  });
  s.addText("Integrate & ship", {
    x: 5.3, y: 1.78, w: 4.0, h: 0.4,
    fontFace: FONT_H, fontSize: 18, bold: true, color: C.INK, margin: 0,
  });
  s.addText([
    { text: "Tier-based presentation re-order applied", options: { bullet: true, breakLine: true } },
    { text: "Migration count reconciliation", options: { bullet: true, breakLine: true } },
    { text: "Translation bundle (zh-CN) updated", options: { bullet: true, breakLine: true } },
    { text: "Foreword & capability-vs-skill positioning", options: { bullet: true, breakLine: true } },
    { text: "Industry alignment statement published", options: { bullet: true, breakLine: true } },
    { text: "Alias-map freeze", options: { bullet: true, breakLine: true } },
    { text: "v1.4 ships → 12-month freeze begins", options: { bullet: true, bold: true } },
  ], {
    x: 5.3, y: 2.3, w: 4.0, h: 2.6,
    fontFace: FONT_B, fontSize: 11, color: C.BODY, paraSpaceAfter: 3, margin: 0,
  });
  footer(s, "Slide 27 / 32");
}

// =====================================================
// SLIDE 28 — Governance model
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Governance — RFC-based, named approvers, time-boxed review.", { kicker: "WHO DECIDES" });

  // 3 column model
  const cols = [
    { x: 0.5, t: "Catalog Owner", role: "Single accountable owner. Sets the agenda. Approves all RFCs in concert with the approver group.", color: C.INK },
    { x: 3.65, t: "Approver Group", role: "3-5 named reviewers. Rotating capability owners. Two-week SLA per RFC review cycle.", color: C.TEAL },
    { x: 6.8, t: "RFC Authors", role: "Capability owners propose changes to their domain. Provide migration impact and evidence plan.", color: C.AMBER },
  ];
  cols.forEach((c) => {
    cardWithAccent(s, c.x, 1.3, 2.85, 3.0, c.color, C.WHITE);
    s.addText(c.t.toUpperCase(), {
      x: c.x + 0.2, y: 1.45, w: 2.65, h: 0.3,
      fontFace: FONT_B, fontSize: 10, bold: true, charSpacing: 3, color: c.color, margin: 0,
    });
    s.addText(c.t, {
      x: c.x + 0.2, y: 1.8, w: 2.65, h: 0.5,
      fontFace: FONT_H, fontSize: 20, bold: true, color: C.INK, margin: 0,
    });
    s.addText(c.role, {
      x: c.x + 0.2, y: 2.4, w: 2.65, h: 1.7,
      fontFace: FONT_B, fontSize: 11, color: C.BODY, margin: 0,
    });
  });

  cardWithAccent(s, 0.5, 4.5, 9, 0.6, C.AMBER, C.WHITE);
  s.addText([
    { text: "Major-version freeze: ", options: { bold: true, color: C.AMBER } },
    { text: "After v1.4 ships, 12-month freeze. v1.4.x patches are additive-only. v2.0 triggers on accumulated-pressure (N breaking-change requests).", options: { color: C.INK_TEXT } },
  ], {
    x: 0.7, y: 4.6, w: 8.6, h: 0.45,
    fontFace: FONT_B, fontSize: 11, margin: 0,
  });
  footer(s, "Slide 28 / 32");
}

// =====================================================
// SLIDE 29 — Risk register
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Risks we know about — and how we manage them.", { kicker: "WHAT COULD GO WRONG" });

  const headerOpts = { fill: { color: C.INK }, color: C.WHITE, bold: true, fontFace: FONT_B, fontSize: 10, valign: "middle" };
  const data = [
    [
      { text: "Risk", options: headerOpts },
      { text: "Likelihood", options: headerOpts },
      { text: "Impact", options: headerOpts },
      { text: "Mitigation", options: headerOpts },
    ],
    ["12-month timeline slips", "High", "High", "Quarterly milestone gates + slip-to-v1.5 valve"],
    ["RFC bottleneck on approvers", "Medium", "High", "Named pool of 3-5; 2-week review SLA"],
    ["Evidence regime exceeds team capacity (>5%)", "Medium", "High", "Pilot workspace in Q2 provides early signal"],
    ["biz stalls on business-stakeholder availability", "Medium", "High", "NOC alignment confirmed Q1, before kick-off"],
    ["AIOps starts before kb.rag is ready", "Medium", "Medium", "Explicit gate: aio rating requires kb.rag L2+"],
    ["Active-planning phase keeps decisions fluid", "Medium", "High", "Design-freeze date end of Q1 enforced"],
    ["AI-quality labeled set never built", "High", "Medium", "Labeled set is Q2 deliverable, named owner"],
    ["Capability sprawl makes the map unwieldy", "Medium", "Medium", "Tier reorder + quick-reference card in Q4"],
  ];
  s.addTable(data, {
    x: 0.5, y: 1.3, w: 9, colW: [3.4, 1.2, 1.0, 3.4],
    border: { pt: 0.5, color: C.MIST },
    fontSize: 10, color: C.INK_TEXT, fontFace: FONT_B,
    valign: "middle", rowH: 0.34,
  });
  footer(s, "Slide 29 / 32");
}

// =====================================================
// SLIDE 30 — Call to action by role
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "What we need from you.", { kicker: "ASKS" });

  const asks = [
    { role: "Leadership / Sponsors", color: C.AMBER, body: "Approve the 12-month design timeline. Endorse the v1.4 freeze commitment. Adjudicate stakeholder conflicts when they reach the RFC review group." },
    { role: "Platform PMs", color: C.TEAL, body: "Commit platform work for PM-Track capabilities (status page, KB platform, business-metric ingestion, etc.). Name a delivery date per commitment." },
    { role: "Capability Owners", color: C.DEEP, body: "Author RFCs for capabilities in your domain. Populate ownership model fields. Curate evidence_predicates entries for your gates." },
    { role: "SRE Practitioners", color: C.INK, body: "Rate your workspace capabilities with evidence. Set targets for your roadmap cycle. Drive re-evidence and re-targeting quarterly." },
    { role: "Cross-functional (Security, Compliance, NOC)", color: C.GREEN, body: "Align on shared concerns: policy-as-code, audit cadences, business-metric mapping. Identify named contacts for RFC reviews touching your domain." },
  ];
  let ay = 1.25;
  const ah = 0.72;
  asks.forEach((a) => {
    cardWithAccent(s, 0.5, ay, 9, ah, a.color, C.WHITE);
    s.addText(a.role, {
      x: 0.7, y: ay + 0.1, w: 3.5, h: 0.52,
      fontFace: FONT_B, fontSize: 13, bold: true, color: a.color, valign: "middle", margin: 0,
    });
    s.addText(a.body, {
      x: 4.3, y: ay + 0.1, w: 5.1, h: 0.52,
      fontFace: FONT_B, fontSize: 10, color: C.BODY, valign: "middle", margin: 0,
    });
    ay += ah + 0.06;
  });
  footer(s, "Slide 30 / 32");
}

// =====================================================
// SLIDE 31 — Open questions still being decided
// =====================================================
{
  const s = pres.addSlide();
  light(s);
  pageTitle(s, "Open questions — design phase active.", { kicker: "STILL IN PLAY" });

  const qs = [
    { q: "Should `tm` (Team Capability) live in this catalog or in HR/People?", note: "Lean: include as org-only with explicit framing." },
    { q: "Is `aio` a standalone domain or a cross-cutting concern?", note: "Lean: standalone domain (cross-cuts die without owners)." },
    { q: "Does sec.compliance decay stay at 365 days (audit-anchored)?", note: "Confirmed: yes; ADR captured." },
    { q: "Pilot success threshold — what % of team capacity is too much?", note: "Working assumption: >5% triggers consolidation." },
    { q: "L1-L4 ladder reframe — retroactive or forward-only?", note: "Open. Migration cost considerable if retroactive." },
    { q: "Translation cadence post-freeze — synchronous or lagging?", note: "Open. Needs named maintainer." },
  ];
  let qy = 1.25;
  const qh = 0.58;
  qs.forEach((qq, i) => {
    cardWithAccent(s, 0.5, qy, 9, qh, i % 2 ? C.TEAL : C.AMBER, C.WHITE);
    s.addText(`Q${i + 1}.`, {
      x: 0.7, y: qy + 0.07, w: 0.5, h: 0.45,
      fontFace: FONT_H, fontSize: 16, bold: true, color: i % 2 ? C.TEAL : C.AMBER,
      valign: "middle", margin: 0,
    });
    s.addText(qq.q, {
      x: 1.2, y: qy + 0.05, w: 6.0, h: 0.5,
      fontFace: FONT_B, fontSize: 11, bold: true, color: C.INK, valign: "middle", margin: 0,
    });
    s.addText(qq.note, {
      x: 7.25, y: qy + 0.05, w: 2.15, h: 0.5,
      fontFace: FONT_B, fontSize: 9, italic: true, color: C.BODY, valign: "middle", margin: 0,
    });
    qy += qh + 0.05;
  });
  footer(s, "Slide 31 / 32");
}

// =====================================================
// SLIDE 32 — Q&A / Discussion
// =====================================================
{
  const s = pres.addSlide();
  dark(s);
  s.addText("DISCUSSION", {
    x: 0.5, y: 0.6, w: 9, h: 0.4,
    fontFace: FONT_B, fontSize: 12, bold: true, charSpacing: 6, color: C.AMBER, align: "left", margin: 0,
  });
  s.addText("Three questions to spark it.", {
    x: 0.5, y: 1.0, w: 9, h: 0.6,
    fontFace: FONT_H, fontSize: 32, bold: true, color: C.WHITE, align: "left", margin: 0,
  });

  const questions = [
    { n: 1, q: "Which capability in your platform is hardest to evidence today — and why?" },
    { n: 2, q: "If you could only set targets on three capabilities next quarter, which three?" },
    { n: 3, q: "What would make you stop rating? What's the cost we haven't surfaced yet?" },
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

  s.addText("Catalog repo · Hexagon workspace · RFC template · Working group sync — links in speaker notes", {
    x: 0.5, y: 5.0, w: 9, h: 0.3,
    fontFace: FONT_B, fontSize: 10, color: C.MIST, charSpacing: 2, align: "left", margin: 0,
  });
}

// --- Save ---
pres.writeFile({ fileName: "/sessions/charming-adoring-ptolemy/mnt/outputs/SRE_Capability_Catalog_v1.4_Deck.pptx" })
  .then((f) => console.log("Saved:", f))
  .catch((e) => { console.error(e); process.exit(1); });
