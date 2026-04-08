/**
 * Deep-dive copy for Forge loop UI (educational; not legal, clinical, or licensing advice).
 * Verify all citations and rules against current WAC/RCW, local codes, and DSHS materials.
 */

export type DetailLink = { label: string; href: string };

export type DetailSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  links?: DetailLink[];
};

export type ForgeLoopDetail = {
  id: string;
  title: string;
  eyebrow: string;
  sections: DetailSection[];
};

/** Parallel to ELEVEN_AGENTS order in curriculum-days.ts */
export const ELEVEN_AGENT_SLUGS = [
  "planner",
  "architect",
  "researcher",
  "strategist",
  "coder",
  "tester",
  "code-reviewer",
  "security-reviewer",
  "critic-devils-advocate",
  "deployer",
  "retro-reflector",
] as const;

const disclaimer =
  "Educational overview only. Confirm requirements with your jurisdiction, licensed professionals, DSHS/ALTSA materials, and counsel. Agents do not replace code officials, surveyors, attorneys, or clinicians.";

function d(): DetailSection {
  return {
    heading: "Disclaimer",
    paragraphs: [disclaimer],
  };
}

export const FORGE_LOOP_DETAILS: Record<string, ForgeLoopDetail> = {
  "wabo-conversion": {
    id: "wabo-conversion",
    title: "AFH WABO conversion",
    eyebrow: "Building & occupancy pathway",
    sections: [
      d(),
      {
        heading: "What “WABO” usually means here",
        paragraphs: [
          "In Washington, local building departments coordinate plan review and inspections using adopted codes and local amendments. The Washington Association of Building Officials (WABO) publishes resources and helps align how codes are interpreted across jurisdictions — but your city or county building department issues the decisions that matter for a specific address.",
          "Conversion to licensed Adult Family Home (AFH) capacity typically intersects state residential care rules (e.g., Chapter 388-76 WAC administered by DSHS/ALTSA) with building/fire/life-safety requirements enforced locally. The two threads do not automatically match: a use may be licensable under care rules while still needing building department approval for alterations, occupancy classification questions, or deferred submittals.",
        ],
        bullets: [
          "Separate “care license pathway” artifacts from “building permit pathway” artifacts in your repo so reviewers do not mix authorities.",
          "Treat the model as drafting checklists and question lists — not as a substitute for stamped drawings or official interpretations.",
        ],
      },
      {
        heading: "Typical technical workstreams",
        paragraphs: [
          "Teams often maintain: existing conditions documentation; proposed floor plans and egress paths; fire/life-safety narratives; accessibility considerations; mechanical/ventilation notes; and a jurisdictional Q&A log (what was asked, what was answered, and what is still open).",
        ],
        bullets: [
          "Deferred submittals: structural, energy, fire sprinklers — track dependencies so nothing ships to construction without sign-off.",
          "Revision control: name files and drawing sets so permit corrections round-trip cleanly.",
        ],
      },
      {
        heading: "Where agents help (Forge pattern)",
        paragraphs: [
          "Planner scopes which artifacts belong in v1 vs later. Researcher pulls only public sources (municipal code libraries, published guides). Architect structures templates and review packets. Critic challenges scope creep and missing assumptions. Security reviewer flags if drafts could expose addresses or PHI if emailed.",
        ],
      },
      {
        heading: "Official references to bookmark (verify currency)",
        paragraphs: ["Use primary sources for binding language; LLMs paraphrase and drift."],
        links: [
          { label: "Chapter 388-76 WAC (WA Legislature)", href: "https://app.leg.wa.gov/wac/default.aspx?cite=388-76" },
          { label: "DSHS ALTSA — Adult Family Homes", href: "https://www.dshs.wa.gov/altssa/adult-family-homes" },
        ],
      },
    ],
  },

  "wabo-potential": {
    id: "wabo-potential",
    title: "AFH WABO potential property",
    eyebrow: "Screening before capital",
    sections: [
      d(),
      {
        heading: "Purpose of a property screen",
        paragraphs: [
          "Before earnest money and remodel budgets, operators need a disciplined pass/fail and ranked-risk view: zoning and use permissions at a high level, site constraints (parking, access, lot coverage), building shell suitability (bedroom count, egress, separation), and environmental or neighbor issues (noise, drainage).",
          "This is not an automated “buy” recommendation. It is a structured memo that tells owners where to invest in surveys, architects, or code consultants next — and where to walk away early.",
        ],
      },
      {
        heading: "Washington-specific lenses",
        paragraphs: [
          "Local comprehensive plans and zoning maps set the first gate. Separately, building code feasibility (existing vs proposed occupancy, egress, fire separation) may drive cost even when zoning allows residential care uses.",
          "For care operations, also preview how staffing, training, and documentation requirements (see Chapter 388-76 WAC and related training rules) intersect with the physical layout you hope to run — agents can help you keep those questions visible in one rubric.",
        ],
        bullets: [
          "Public records only in cohort exercises — no scraping private systems or bypassing paywalls.",
          "Never paste real resident or referral data into shared prompts; use synthetic parcels in class.",
        ],
      },
      {
        heading: "Rubric ingredients",
        bullets: [
          "Access & parking: turnover, EV of visitor load, ambulance/fire access assumptions (confirm with AHJ).",
          "Interior: bedroom count vs licensed capacity goals; single-household vs suite separation questions.",
          "Systems: electrical load for lifts/med equipment; HVAC and infection-control practicalities.",
          "Project risk: remodel magnitude, unknowns in older homes (lead, seismic, foundations).",
          "Regulatory red flags: unresolved enforcement actions, unpermitted work discovered late.",
        ],
      },
      {
        heading: "Forge handoffs",
        paragraphs: [
          "Researcher gathers citations; Strategist weighs tradeoffs against your business model; Architect locks the rubric into versioned Markdown; Tester defines pass/fail checks on each field; Security reviewer ensures no PHI in shared artifacts.",
        ],
      },
    ],
  },

  compliance: {
    id: "compliance",
    title: "AFH compliance consulting",
    eyebrow: "Survey readiness & documentation",
    sections: [
      d(),
      {
        heading: "What “compliance” means in WA AFH",
        paragraphs: [
          "Licensed Adult Family Homes must maintain systems that match Chapter 388-76 WAC and related requirements: policies, records, training, resident rights, infection control, incidents, and more — enforced through DSHS/ALTSA Residential Care Services (RCS) processes including surveys and investigations.",
          "“Compliance consulting” in this curriculum means improving documentation hygiene, traceability, and training discipline so owners can demonstrate consistent practice — not generating guarantees about survey outcomes.",
        ],
      },
      {
        heading: "Documentation hygiene patterns",
        bullets: [
          "Single source of truth per policy area; controlled revision dates; named owners for each policy.",
          "Evidence trails: logs that match what staff actually do on shift — not aspirational binders.",
          "Corrective action loops: when a gap is found, who fixes it, by when, and how effectiveness is checked.",
        ],
      },
      {
        heading: "Common survey themes (illustrative)",
        paragraphs: [
          "DSHS publishes periodic “top citations” materials that illustrate where providers stumble — useful for internal drills. Your facilitator may use redacted examples; always pull authoritative lists from DSHS/ALTSA directly for real operations.",
        ],
        links: [
          { label: "DSHS ALTSA publications (search AFH / RCS)", href: "https://www.dshs.wa.gov/altssa" },
          { label: "388-76 WAC index", href: "https://app.leg.wa.gov/wac/default.aspx?cite=388-76" },
        ],
      },
      {
        heading: "Where agents help",
        paragraphs: [
          "Agents can draft gap-analysis checklists, convert messy notes into structured tables, and run second-pass consistency checks — with humans verifying every regulatory claim and every client-specific fact.",
        ],
      },
    ],
  },

  placement: {
    id: "placement",
    title: "AFH placement concierge",
    eyebrow: "Intake, matching & communications",
    sections: [
      d(),
      {
        heading: "Clinical, ethical, and privacy boundaries",
        paragraphs: [
          "Placement touches vulnerable adults, families, case managers, and payers. In Washington, resident rights (e.g., Chapter 70.129 RCW) and abuse reporting obligations (e.g., Chapter 74.34 RCW) frame how communications and records must be handled.",
          "Protected Health Information (PHI) under HIPAA (and related state privacy rules where applicable) means default-minimum disclosure, workforce training, access controls, and no “helpful” forwarding chains in personal inboxes.",
        ],
        bullets: [
          "No automated care decisions: models may draft language; licensed humans decide suitability.",
          "Consent and authority: verify who may speak for the prospective resident.",
        ],
      },
      {
        heading: "Workflow pieces teams automate safely",
        bullets: [
          "Internal intake forms with PHI segregated from model prompts; synthetic narratives for class.",
          "Family update templates with neutral tone and factual status — reviewed before send.",
          "Checklists for referral packets: assessments received, medication questions escalated, tour steps completed.",
        ],
      },
      {
        heading: "Security reviewer role",
        paragraphs: [
          "Every artifact that could leave your vault should pass a security reviewer + critic: identify re-identification risk, accidental clipboard leaks, and unsafe summarization of medical detail.",
        ],
      },
    ],
  },

  operations: {
    id: "operations",
    title: "AFH operation consulting",
    eyebrow: "Staffing, training & daily ops",
    sections: [
      d(),
      {
        heading: "Operations span people, process, and place",
        paragraphs: [
          "Day-to-day AFH operations include staffing coverage, training compliance (including Washington long-term care training frameworks), infection prevention, medication systems, emergency preparedness, food safety, vendor management, and quality metrics — aligned with WAC expectations and your policies.",
        ],
      },
      {
        heading: "KPIs that survive audits",
        bullets: [
          "Shift coverage vs plan; overtime triggers; training due dates and completions.",
          "Incident timelines: discovery → actions → notifications → follow-up.",
          "Maintenance and environmental rounds: documented, dated, and closed loops.",
        ],
      },
      {
        heading: "How Forge maps here",
        paragraphs: [
          "Coder + architect produce SOP drafts and schedules; tester defines table-top scenarios; deployer packages internal-only automation; retro/reflector captures what failed in prompts after incidents or busy weeks — so your skills library improves without blaming individuals.",
        ],
      },
    ],
  },

  planner: {
    id: "planner",
    title: "Planner",
    eyebrow: "Forge agent role",
    sections: [
      d(),
      {
        heading: "Accountability",
        paragraphs: [
          "Turns vague AFH goals into scoped work: which service line, which artifact, which deadline, which human approvers, and what “done” means. Prevents agents from building the wrong packet beautifully.",
        ],
        bullets: [
          "Outputs: scope one-pagers, milestone lists, risk flags (PHI, regulatory, operational).",
          "Handoff: to Architect for structure, Researcher for sources, Strategist for tradeoffs.",
        ],
      },
      {
        heading: "AFH examples",
        bullets: [
          "Conversion: “Deliver permit Q&A log + owner review checklist by Friday — no jurisdictional claims without AHJ contact.”",
          "Compliance: “Gap analysis for three policy domains only (e.g., incidents, infection control, resident rights) — not every WAC section at once.”",
          "Placement: “Draft family update template only — matching decisions stay with provider.”",
        ],
      },
    ],
  },

  architect: {
    id: "architect",
    title: "Architect",
    eyebrow: "Forge agent role",
    sections: [
      d(),
      {
        heading: "Accountability",
        paragraphs: [
          "Designs templates, folder layouts, and information architecture so drafts stay consistent across days — critical when WABO memos, compliance binders, and placement communications must share naming and revision rules.",
        ],
        bullets: [
          "Outputs: Markdown/Doc schemas, repo layout, field definitions, reviewer slots.",
          "Pair: Critic to challenge ambiguous sections early.",
        ],
      },
      {
        heading: "AFH examples",
        bullets: [
          "Repo layout: `policies/`, `permits/`, `placement/`, `redacted-samples/` with README explaining what belongs in each.",
          "Field naming: `resident_id` never in cohort repos; use `synthetic_case_id` in class exercises.",
          "Template headers: owner, reviewer, effective date, revision, and link to source WAC/RCW when cited.",
        ],
      },
    ],
  },

  researcher: {
    id: "researcher",
    title: "Researcher",
    eyebrow: "Forge agent role",
    sections: [
      d(),
      {
        heading: "Accountability",
        paragraphs: [
          "Gathers citations from public sources: WAC/RCW links, municipal code, published DSHS PDFs, and vendor manuals. Flags what is uncertain or jurisdiction-specific.",
        ],
        bullets: [
          "Never present model hallucinations as citations — primary links only.",
          "MCP fetch tools should be scoped; cache URLs you intend to quote.",
        ],
      },
      {
        heading: "AFH examples",
        bullets: [
          "Pull 388-76 WAC definitions from the Legislature site; snapshot the cite URL in your packet.",
          "For building topics, capture municipal code sections and the city’s published handouts — not forum posts.",
          "When DSHS publishes “top citations” PDFs, treat them as study aids, not legal advice.",
        ],
      },
    ],
  },

  strategist: {
    id: "strategist",
    title: "Strategist",
    eyebrow: "Forge agent role",
    sections: [
      d(),
      {
        heading: "Accountability",
        paragraphs: [
          "Weighs tradeoffs when multiple compliant paths exist: speed vs documentation depth, centralized vs distributed workflows, buy vs build for templates.",
        ],
        bullets: [
          "In AFH, strategy must respect resident wellbeing and regulatory non-negotiables — not only business convenience.",
        ],
      },
      {
        heading: "AFH examples",
        bullets: [
          "Choose one: deep audit on one home vs light touch across a chain — Planner sets the tradeoff explicitly.",
          "Decide whether placement intake is centralized vs per-home with shared standards — affects PHI boundaries.",
          "Balance automation: what can run unattended vs what must always ping a human.",
        ],
      },
    ],
  },

  coder: {
    id: "coder",
    title: "Coder",
    eyebrow: "Forge agent role",
    sections: [
      d(),
      {
        heading: "Accountability",
        paragraphs: [
          "Implements automations in Claude Code: scripts, hooks, slash-command wrappers, and repo generators — turning Architect’s schemas into working artifacts.",
        ],
        bullets: [
          "Keep secrets and PHI out of git; use `.env` patterns and local-only tools in cohort sandboxes.",
        ],
      },
      {
        heading: "AFH examples",
        bullets: [
          "Hook that blocks commit if filenames match `*resident*` or `*SSN*` in cohort sandboxes.",
          "Script to render a checklist from YAML with reviewer fields — not to generate clinical content.",
          "Slash command `/wabo-q` that inserts a blank jurisdictional Q&A table with owner fields.",
        ],
      },
    ],
  },

  tester: {
    id: "tester",
    title: "Tester",
    eyebrow: "Forge agent role",
    sections: [
      d(),
      {
        heading: "Accountability",
        paragraphs: [
          "Defines acceptance checks: does this checklist cover WAC themes the owner cares about? Does this email template leak identifiers? Does this rubric score consistently?",
        ],
        bullets: [
          "Prefer table-top tests with synthetic cases — not live resident data.",
        ],
      },
      {
        heading: "AFH examples",
        bullets: [
          "Negative test: paste a fake address into a draft — should fail or be redacted.",
          "Survey-style walkthrough: pick three DSHS themes and verify your policy doc references them with evidence.",
          "Placement email: assert no medication dosing, no promises of availability, no unverified payer info.",
        ],
      },
    ],
  },

  "code-reviewer": {
    id: "code-reviewer",
    title: "Code reviewer",
    eyebrow: "Forge agent role",
    sections: [
      d(),
      {
        heading: "Accountability",
        paragraphs: [
          "Reviews automation and templates like code: clarity, edge cases, failure modes, and maintainability — including whether prompts embed outdated regulatory snippets.",
        ],
      },
      {
        heading: "AFH examples",
        bullets: [
          "Flag stale WAC citations hard-coded in prompts — replace with “insert current cite from owner” or dynamic lookup.",
          "Check that “reviewer” fields in templates cannot be auto-filled by models.",
          "Ensure error messages don’t dump stack traces to shared channels where PHI might appear.",
        ],
      },
    ],
  },

  "security-reviewer": {
    id: "security-reviewer",
    title: "Security reviewer",
    eyebrow: "Forge agent role",
    sections: [
      d(),
      {
        heading: "Accountability",
        paragraphs: [
          "Threat-models AFH workflows: PHI in logs, unsafe defaults in MCP servers, overbroad file access, and risky “helpful” exports to email or cloud links.",
        ],
        bullets: [
          "Mandatory gate before any workflow touches placement or clinical-like narratives.",
        ],
      },
      {
        heading: "AFH examples",
        bullets: [
          "MCP scope: filesystem read limited to `redacted/`; block `/etc` and home dirs in class.",
          "Clipboard: warn against copying intake fields into chat logs.",
          "Backups: ensure synthetic cohort data is not synced to personal cloud drives.",
        ],
      },
    ],
  },

  "critic-devils-advocate": {
    id: "critic-devils-advocate",
    title: "Critic / devil’s advocate",
    eyebrow: "Forge agent role",
    sections: [
      d(),
      {
        heading: "Accountability",
        paragraphs: [
          "Challenges assumptions: Is this scope creep? Is this claim sourced? Would a surveyor ask for evidence we have not produced? Would a family misread this message?",
        ],
      },
      {
        heading: "AFH examples",
        bullets: [
          "Conversion: “Are we implying permit approval when we only drafted questions?”",
          "Compliance: “Does this policy match what staff actually do on the floor?”",
          "Placement: “Could this wording be read as a guarantee of availability or level of care?”",
        ],
      },
    ],
  },

  deployer: {
    id: "deployer",
    title: "Deployer",
    eyebrow: "Forge agent role",
    sections: [
      d(),
      {
        heading: "Accountability",
        paragraphs: [
          "Packages releases for internal use: tagged versions of templates, hook configs, and runbooks — not public deployment of resident data.",
        ],
        bullets: [
          "Pair with Security reviewer for any change that widens automation or integrations.",
        ],
      },
      {
        heading: "AFH examples",
        bullets: [
          "Tag `templates/v1.2.0` after facilitator review; changelog lists what changed for owners.",
          "Runbook: “how to roll back hooks” if a cohort prompt causes unintended file writes.",
          "Separate internal GitHub org from any public marketing site — no accidental PHI exposure.",
        ],
      },
    ],
  },

  "retro-reflector": {
    id: "retro-reflector",
    title: "Retro / reflector",
    eyebrow: "Forge agent role",
    sections: [
      d(),
      {
        heading: "Accountability",
        paragraphs: [
          "Captures lessons after drills or cohort weeks: which prompts failed, which skills need edits, which MCP tools tempted shortcut-taking. Turns experience into updated `SKILL.md` and hooks — the organizational memory loop.",
        ],
      },
      {
        heading: "AFH examples",
        bullets: [
          "After a survey drill: what evidence was missing — update prompts to ask for it next time.",
          "After a busy week: which shortcuts skipped Security reviewer — tighten hooks.",
          "Quarterly: re-read DSHS top-citation themes and diff against your checklist coverage.",
        ],
      },
    ],
  },

  evaluate: {
    id: "evaluate",
    title: "Evaluate",
    eyebrow: "Phase — readiness & rubrics",
    sections: [
      d(),
      {
        heading: "What you measure",
        paragraphs: [
          "Evaluation scores property feasibility, packet completeness, or workflow readiness using rubrics you own. Agents may compute scores from structured fields — they do not replace appraisals, code officials, surveyors, or clinical judgment.",
        ],
        bullets: [
          "Property: zoning/use first pass, red-flag list, cost-band assumptions (human-reviewed).",
          "Compliance: policy coverage map vs WAC themes you prioritize; evidence sampling plan.",
          "Placement: intake completeness, consent status, communication risk scan.",
        ],
      },
      {
        heading: "Outputs",
        bullets: [
          "Scored worksheet with assumptions log.",
          "Go/no-go recommendation only by licensed/authorized humans.",
        ],
      },
    ],
  },

  implement: {
    id: "implement",
    title: "Implement",
    eyebrow: "Phase — drafts & artifacts",
    sections: [
      d(),
      {
        heading: "What gets built",
        paragraphs: [
          "Implementation turns redacted inputs into checklists, templates, permit question lists, and repo artifacts. Critic and security reviewers block scope creep and unsafe sharing defaults before drafts circulate.",
        ],
        bullets: [
          "Version everything: `v2026-04-07` style labels for templates used in real operations.",
          "Separate draft vs approved states — humans move items across the line.",
        ],
      },
    ],
  },

  critique: {
    id: "critique",
    title: "Critique",
    eyebrow: "Phase — review gates",
    sections: [
      d(),
      {
        heading: "Who reviews what",
        paragraphs: [
          "Code reviewer + security reviewer + critic combine for anything that could affect licensing evidence, PHI, or family trust. The goal is to catch weak citations, ambiguous duties, and re-identification risk while language is still cheap to fix.",
        ],
        bullets: [
          "Checklist: sourced claims, minimum-necessary PHI, jurisdiction named where needed, owner sign-off slot present.",
        ],
      },
    ],
  },

  retro: {
    id: "retro",
    title: "Retro",
    eyebrow: "Phase — learn & update skills",
    sections: [
      d(),
      {
        heading: "After cohort or after incidents",
        paragraphs: [
          "Retro captures what failed in prompts and processes: unclear scope, missing reviewer, MCP overreach. Updates skills, hooks, and facilitator notes so the next cohort does not repeat the same failure mode.",
        ],
        bullets: [
          "Prefer blameless framing: systems and prompts, not individuals.",
          "Track regulatory drift by scheduling periodic human re-validation of key citations.",
        ],
      },
    ],
  },
};
