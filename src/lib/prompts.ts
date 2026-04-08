/** Copy-paste prompts for Claude Code + Claude Forge in Washington AFH contexts. Not legal or licensing advice. */

export const CLAUDE_MD_TEMPLATE = `## Claude Forge + AFH practice (project memory)

You work inside a Claude Code workspace with Claude Forge: agents, slash commands, skills, hooks, and MCP — for Adult Family Home operations and consulting workflows.

### Your job
- Follow AGENTS.md / Forge conventions; never claim compliance or licensing outcomes without human verification against current WAC/DSHS.
- Cite paths to internal Markdown; do not invent building or zoning facts.
- PHI: default deny — no resident names, MRNs, or addresses in shared logs or prompts used in cohort demos.

### Context (keep short; update weekly)
- Service lines active: WABO conversion, WABO property, compliance, placement, operations.
- What is out of scope for automation (e.g. submissions to AH, clinical decisions).

### Style
- Bullets; separate plan vs. draft vs. critique vs. retro.
- Flag uncertainty and required professional review (PE, attorney, RN).

### Safety
- Redact in demos. .gitignore for .env. Rotate keys if leaked.
`;

export type PromptItem = { id: string; title: string; body: string };

export const PROMPTS: PromptItem[] = [
  {
    id: "forge-afh-bootstrap",
    title: "Forge bootstrap for AFH repo",
    body: `We run a Washington AFH consulting / operator practice using Claude Forge.

List:
1) Agent lineup for: WABO conversion, property screening, compliance docs, placement comms, ops SOPs.
2) Slash commands to use first (evaluate / implement / critique / retro — use our Forge’s exact names).
3) MCP servers for phase 1 (files, fetch) vs phase 2 (approved integrations only).

End with one paragraph: human approval gates for licensing and PHI.`,
  },
  {
    id: "wabo-conversion-checklist",
    title: "WABO conversion checklist draft",
    body: `From these redacted project notes (paste or path):
- Produce a conversion checklist with owner, due date, and reviewer columns.
- Critic pass: what is missing before a human would take this to the building counter?
- Do not assert code compliance; list questions for PE / AH as bullets.`,
  },
  {
    id: "property-screen-rubric",
    title: "Potential property scorecard",
    body: `Given a synthetic property brief (no real address):
- 10 scoring criteria for AFH feasibility with weights.
- Devil’s advocate: top 5 reasons this site could fail post-license.
- Unknowns section: what site survey or jurisdiction question is still open?`,
  },
  {
    id: "compliance-gap-pass",
    title: "Compliance documentation gap analysis",
    body: `Using only our internal policy outlines (paths cited):
- Gap analysis vs. our checklist (not vs. live WAC — we verify separately).
- Security reviewer: any line that could expose PHI if emailed?
- Output: prioritized fix list with owners.`,
  },
  {
    id: "placement-template-safe",
    title: "Placement family update (template)",
    body: `Draft a family update email template with merge fields ONLY for our secure CRM — no resident names in this prompt output.
- Tone: warm, concise.
- Critic: flag any accidental identifiers or promises about care.
- Refuse to rank or select residents.`,
  },
  {
    id: "ops-sop-kpi",
    title: "Operations SOP + KPI stub",
    body: `Pick one ops area (e.g. med documentation handoff — synthetic example).
- SOP outline with roles.
- One leading and one lagging KPI we can actually measure.
- Retro: what would break if we automated this without a nurse review?`,
  },
  {
    id: "phi-mcp-review",
    title: "MCP scope review (PHI)",
    body: `We plan MCP servers: [LIST].

For each: data class, read/write, blast radius if wrong, BAA requirement if any.
Refuse connections that would exfiltrate PHI to unapproved third parties.`,
  },
  {
    id: "retro-afh-week",
    title: "Retro after cohort week",
    body: `Summarize: which service line benefited most, which prompt failed, and three prompt or hook changes for next month.
Keep under 300 words; no resident data.`,
  },
];
