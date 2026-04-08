import type { CurriculumDay } from "./types";

/** Five AFH practice lines this program weaves into Forge workflows (educational; verify all regs locally). */
export const AFH_SERVICE_LINES = [
  {
    id: "wabo-conversion",
    title: "AFH WABO conversion",
    blurb:
      "Building and occupancy pathways for conversion to licensed AFH capacity — plan sets, jurisdictional checks, and repeatable agent checklists (not legal advice).",
  },
  {
    id: "wabo-potential",
    title: "AFH WABO potential property",
    blurb:
      "Screening potential sites: feasibility, zoning/WABO questions, and red-flag lists before capital is committed.",
  },
  {
    id: "compliance",
    title: "AFH compliance consulting",
    blurb:
      "Survey readiness, documentation hygiene, and policy templates — with humans verifying against current WAC/DSHS rules.",
  },
  {
    id: "placement",
    title: "AFH placement concierge",
    blurb:
      "Intake narratives, matching workflows, and family communications — PHI-safe defaults and no automated care decisions.",
  },
  {
    id: "operations",
    title: "AFH operation consulting",
    blurb:
      "Staffing, training, KPIs, and daily ops — agents draft SOPs and schedules; owners approve every change.",
  },
] as const;

export const PROGRAM_OVERVIEW = {
  audience:
    "Washington Adult Family Home providers, consultants, and operators in the Puget Sound + I-5 corridor who want to automate documentation-heavy work without replacing licensed judgment.",
  cohortExamples: [
    "WSRHA / local provider associations",
    "AFH owner peer groups",
    "Home care consultants",
    "Licensing prep workshops",
    "County & city building counter familiarity (informal)",
  ],
  groupSize: "Small cohorts (e.g. 8–12 participants) for hands-on mentoring.",
  duration: "7 consecutive days; ~4–6 hours/day structured time plus homework.",
  format:
    "Hybrid — in-person blocks in Puget Sound / greater Seattle plus async homework. Optional virtual office hours.",
  goals: [
    "Stand up Claude Code + Claude Forge with MCP so agents assist with WABO conversion, property screening, compliance, placement, and operations workflows — with explicit human approval.",
    "Leave with documented prompts, slash-command habits, and at least one automation per service line (sandboxed).",
    "Build PHI-aware defaults: least data, no resident identifiers in shared prompts, verification steps before any external send.",
  ],
  prerequisites: [
    "Laptop; GitHub account; Anthropic API key (Claude); Node.js/npm before Day 1.",
    "Claude Code installed per current Anthropic instructions.",
    "No coding mastery required — orchestration and review skills matter most.",
  ],
  materials: [
    "Cohort workspace (Notion/Drive); Forge repo pinned by facilitator; optional DSHS / WAC reference links (you verify currency).",
    "This site’s Prompts page; internal templates stay in your secure environment.",
  ],
  cost: "Set by facilitator; may include venue and materials. API usage is variable — track spend.",
  facilitation:
    "Facilitators familiar with Claude Code + Forge and AFH operations; optional guest: licensed consultant or former surveyor (non-legal).",
  assessment: "Reflections, Day 7 demos, optional pre/post time-on-task survey.",
  seattleVenues: [
    { name: "Bellevue / Renton / Tacoma co-working", note: "Breakouts for live Forge demos." },
    { name: "Community rooms or partner training space", note: "Good Wi‑Fi and screen for repo walkthroughs." },
    { name: "Virtual hybrid option", note: "Same rhythm; teams share screen only with redacted samples." },
  ],
} as const;

export const POST_PROGRAM = {
  ongoing: [
    "30-day follow-up: tighten prompts, MCP scopes, and PHI review with your privacy counsel.",
    "Monthly agent audit: what runs unattended vs. human-gated.",
  ],
  metrics: [
    "Hours per week on plans, compliance packets, placement comms, and ops admin.",
    "Checklists completed with fewer errors; time-to-handoff for WABO packages (internal only).",
    "Documented Forge setup: agents, MCPs, slash commands — with owners.",
  ],
  challenges: [
    {
      issue: "PHI in prompts or logs",
      mitigation: "Synthetic data in class; redaction; separate vaults; no live resident data in cohort demos.",
    },
    {
      issue: "Regulatory drift",
      mitigation: "Agents cite sources; humans verify WAC/DSHS updates; never ship compliance claims from LLMs alone.",
    },
    {
      issue: "Over-automation",
      mitigation: "Human gates on placement, licensing submissions, and family-facing messages.",
    },
    {
      issue: "Adoption fatigue",
      mitigation: "Start with one workflow per service line; one weekly retro.",
    },
  ],
} as const;

export const ELEVEN_AGENTS = [
  "Planner",
  "Architect",
  "Researcher",
  "Strategist",
  "Coder",
  "Tester",
  "Code reviewer",
  "Security reviewer",
  "Critic / devil’s advocate",
  "Deployer",
  "Retro / reflector",
] as const;

export const CURRICULUM_DAYS: CurriculumDay[] = [
  {
    day: 1,
    title: "Foundations — AFH context + Forge setup",
    focus:
      "Map the five service lines to agent workflows; install Claude Code, Forge, and baseline MCP with PHI-safe defaults.",
    outcome:
      "Participants run a hello workflow on a redacted sandbox repo and document what must never be pasted into prompts.",
    objectives: [
      "Explain how Forge agents map to WABO conversion, property screening, compliance, placement, and operations tasks.",
      "Configure API keys and MCP without storing PHI in shared repos.",
      "Agree on cohort rules: no live resident data; verification before external actions.",
    ],
    videoIdeas: [
      "Multi-agent orchestration from the lecture — applied to checklists and packets instead of product code.",
      "Human-in-the-loop as mandatory for licensing and care decisions.",
    ],
    practicalSteps: [
      "Introduce the five AFH service lines and one example pain point each.",
      "Install Claude Code + Forge per cohort pin; verify MCP smoke test (filesystem + fetch only).",
      "Create `PHI-POLICY.md` in sandbox: what is allowed in prompts vs. forbidden.",
      "Run a trivial automation: generate a blank checklist from a template.",
    ],
    morningWorkshop: {
      morning: ["Welcome; safety; not legal or medical advice.", "Facilitator maps five lines to the week."],
      workshop: ["Install in pairs; unblock table."],
    },
    afternoonWorkshop: [
      "Redact a fake property memo; run a summarization prompt without identifiers.",
      "Review `.gitignore` and secrets hygiene.",
    ],
    groupActivity: ["Each participant names one workflow to automate by Day 7 (one sentence)."],
    securitySession: [
      "PHI, consent, and Washington privacy expectations — escalate to counsel for your entity.",
    ],
    homework: ["List three tasks you spend the most time on per service line; rank by ROI."],
    eveningOptional: "Office hours for installs.",
    facilitatorNotes: [
      "If someone is unfamiliar with WABO/WAC vocabulary, give a one-page glossary (non-authoritative).",
    ],
    deliverables: ["Working Forge + baseline MCP; signed cohort rules acknowledgment.", "Sandbox PHI policy stub."],
  },
  {
    day: 2,
    title: "AFH WABO conversion — agents for plans & packets",
    focus:
      "Use researcher + architect + coder to draft conversion checklists, permit question lists, and internal review packets — never submit to authorities without human review.",
    outcome:
      "A reusable conversion checklist + critic pass for scope creep; no live jurisdictional claims.",
    objectives: [
      "Translate common WABO conversion steps into prompts and slash commands.",
      "Separate facts (from your files) vs. model suggestions — critic agent enforces.",
    ],
    videoIdeas: [
      "Handoffs between agents mirror plan review: research → structure → draft → critique.",
    ],
    practicalSteps: [
      "Import a sample (synthetic) building summary into the sandbox repo.",
      "Build `/implement` a Markdown checklist with owner and reviewer fields.",
      "Run a security review pass: what could leak if emailed?",
    ],
    morningWorkshop: {
      morning: ["Facilitator demo: conversion checklist from redacted inputs.", "Discuss when to call a PE or architect."],
      workshop: ["Teams build one checklist variant for their context."],
    },
    afternoonWorkshop: ["Peer review on clarity and safety; no real addresses in outputs."],
    groupActivity: ["Share one surprise limitation of the model on building code language."],
    homework: ["Document two slash commands you will reuse for conversion work."],
    eveningOptional: "Optional reading: your jurisdiction’s published guides (not in repo).",
    facilitatorNotes: ["Emphasize that agents are drafting aids only."],
    deliverables: ["Checklist v1 in repo; critique notes in `docs/`."],
  },
  {
    day: 3,
    title: "AFH WABO potential property — screening & feasibility",
    focus:
      "Agents help score properties using your criteria: access, parking, bedroom layout, egress — tied to structured templates, not automated purchase decisions.",
    outcome:
      "A scoring worksheet + MCP-backed research workflow (public records only) with human sign-off.",
    objectives: [
      "Define a scoring rubric in Markdown and keep it in version control.",
      "Optional: connect MCP to approved public data sources (no scraping of restricted sites without permission).",
    ],
    videoIdeas: [
      "Researcher + strategist agents as structured due diligence, not investment advice.",
    ],
    practicalSteps: [
      "Draft a property scorecard with 10 criteria.",
      "Run a devil’s advocate pass: what could go wrong post-occupancy?",
      "Log unknowns explicitly — agents must not guess zoning outcomes.",
    ],
    morningWorkshop: {
      morning: ["Rubric design; red flags vs. nice-to-haves.", "Demo: compare two synthetic parcels."],
      workshop: ["Teams build rubrics; facilitator reviews two live."],
    },
    afternoonWorkshop: ["Stress-test: inject conflicting inputs; ensure critic halts."],
    groupActivity: ["Share one criterion you would not trust an LLM to score alone."],
    homework: ["Add two MCP ideas (public data only) for your future stack."],
    eveningOptional: "None required.",
    facilitatorNotes: ["No real addresses in cohort chats."],
    deliverables: ["Scorecard v1; list of unknowns per synthetic parcel."],
  },
  {
    day: 4,
    title: "AFH compliance consulting — documentation & survey readiness",
    focus:
      "Automate drafts of policy outlines, training trackers, and gap analyses — humans verify against current WAC/DSHS rules.",
    outcome:
      "A documentation gap map + prioritized fix list; no claim of compliance without human review.",
    objectives: [
      "Structure compliance work as versioned Markdown with citations to your source files.",
      "Use reviewer + security agents to catch missing controls and PII leaks.",
    ],
    videoIdeas: [
      "Critique and security review as analog to mock survey.",
    ],
    practicalSteps: [
      "Import a synthetic policy set (or outline only).",
      "Run a gap analysis prompt with strict citation rules.",
      "Retro: what would you change in prompts after false positives?",
    ],
    morningWorkshop: {
      morning: ["Facilitator: how to cite internal docs vs. external regs.", "Demo gap analysis."],
      workshop: ["Teams run gap pass on synthetic data."],
    },
    afternoonWorkshop: ["Peer review on clarity; redact any accidental identifiers."],
    groupActivity: ["Share one compliance task you would never automate end-to-end."],
    homework: ["Document a reviewer rubric for your compliance packets."],
    eveningOptional: "Office hours.",
    facilitatorNotes: ["No sharing of actual survey reports in class."],
    deliverables: ["Gap map + retro notes."],
  },
  {
    day: 5,
    title: "AFH placement concierge — intake, matching, communications",
    focus:
      "Draft templates for intake summaries and family updates with strict PHI boundaries; automate scheduling of human review, not placement decisions.",
    outcome:
      "A communications playbook + prompts that refuse to rank residents without human approval.",
    objectives: [
      "Design prompts that never include resident names or MRNs in shared logs.",
      "Use hooks to schedule human review before outbound email (if integrated).",
    ],
    videoIdeas: [
      "Automation hooks as human gates — parallel to CI/CD in the lecture.",
    ],
    practicalSteps: [
      "Write three email templates with merge fields only in your secure CRM.",
      "Run critic: identify any PHI leakage risk.",
      "Optional: simulate a daily digest for internal staff only.",
    ],
    morningWorkshop: {
      morning: ["PHI boundaries; consent; what belongs in email vs. portal.", "Template demo."],
      workshop: ["Teams build templates; redact aggressively."],
    },
    afternoonWorkshop: ["Red-team: adversarial prompts trying to elicit PHI."],
    groupActivity: ["Share one placement workflow you will keep manual forever."],
    homework: ["List MCP integrations you would never connect without BAA."],
    eveningOptional: "Optional social.",
    facilitatorNotes: ["If any participant handles real PHI, they must stay in their own environment."],
    deliverables: ["Template pack v1; PHI risk review."],
  },
  {
    day: 6,
    title: "AFH operation consulting — staffing, training, KPIs",
    focus:
      "SOP drafts, shift handoff templates, training trackers, and KPI dashboards as Markdown — agents assist, owners approve.",
    outcome:
      "Ops automation plan with owners, metrics, and rollback; demo prep for Day 7.",
    objectives: [
      "Map KPIs to data you actually have (no fantasy metrics).",
      "Parallelize agent tasks for SOPs with human editors.",
    ],
    videoIdeas: [
      "Scaling agent throughput without losing accountability — logs and owners.",
    ],
    practicalSteps: [
      "Pick one KPI (e.g. med pass documentation timeliness) as synthetic example.",
      "Draft SOP skeleton; run reviewer pass.",
      "Dry-run demo: 5 minutes with timer.",
    ],
    morningWorkshop: {
      morning: ["KPI realism; leading vs. lagging indicators.", "Demo dry-run."],
      workshop: ["Teams build SOP + KPI stub."],
    },
    afternoonWorkshop: ["Peer feedback on demos; fix brittle prompts."],
    groupActivity: ["Share one ops task that failed when automated."],
    homework: ["Polish demo; redact all secrets."],
    eveningOptional: "Networking optional.",
    facilitatorNotes: ["No real staffing disputes in shared chat."],
    deliverables: ["Ops demo script; demo checklist."],
  },
  {
    day: 7,
    title: "Deployment, showcase & next steps",
    focus:
      "Show working Forge setups per service line; measure time saved; plan 30-day follow-up with counsel and privacy review.",
    outcome:
      "Each participant leaves with a showcase artifact, a next-step plan, and clear boundaries on what agents may not do.",
    objectives: [
      "Demonstrate at least one automation per participant with redacted inputs.",
      "Agree on audit cadence for prompts and MCP scopes.",
    ],
    videoIdeas: [
      "Sustaining leverage: weekly audits, not one-week novelty.",
    ],
    practicalSteps: [
      "Timed demos; feedback slips; facilitator synthesis.",
      "Group reflection: surprises, privacy lessons, ROI hypotheses.",
      "Closing resources: DSHS/DSHS contractor pages, local associations — verify yourself.",
    ],
    morningWorkshop: {
      morning: ["Demo block; buffer for AV failures."],
      workshop: ["Cohort FAQ capture."],
    },
    afternoonWorkshop: ["Action plans; optional guest Q&A (non-legal)."],
    homework: ["Optional testimonial for facilitator (with approval)."],
    eveningOptional: "Celebrate offline.",
    facilitatorNotes: ["Record consent before photos or quotes."],
    deliverables: ["Demo done; 30-day action note; optional certificate."],
  },
];
