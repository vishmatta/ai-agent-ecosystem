# Content authoring

How pages under `content/` are structured. These rules are condensed from
`planning/site-content-plan-v2.md` (cited as "plan §N"). The plan is the
authority. If this file disagrees with it, the plan wins, and fix this file.

## Page tiers

Each taxonomy section (§1–15) becomes up to three tiers of pages (plan §3),
plus an optional fourth, playbooks (#146):

| Tier | `type:` | Holds | When it exists |
|---|---|---|---|
| Narrative | `narrative` | the five What/Why/When/How/Where beats — nothing else | always, one per section |
| Concept | `concept` | one item from the section's concept list | only once its content is written — never stubbed |
| Landscape | `landscape` | the attributed product list, no prose | may be stubbed ahead of content |
| Playbook | `playbook` | one reusable lesson: the situation, the call, when it does not apply, and how well it is evidenced | only once a real playbook exists — the section's `playbooks/` folder appears with its first page, never before |

Other page types: `home` (site root, the only first-person page — plan §9),
`how-to` (the how-to-use-this-site page, `content/how-to-use-this-site.md`,
linked from the footer and `unlisted` like `how-we-classify`; it describes the
site's own mechanics, so change it with them), `hub` (a cross-link page that
gathers pieces catalogued elsewhere, such as Cloud AI Platforms; a plain
body with no beats or Landscape card), and stage pages
(`content/<stage>/index.md`, no `type:`, rendered as Quartz folder pages).

**Reference tiers.** Every page type except `playbook`: narrative, concept,
Landscape, `home`, `how-to`, `hub`, and stage pages. `docs/style.md` uses the
term in this sense, and its voice and sourcing rules bind these pages exactly
as before.

**Silent omission.** A section with no concept pages yet, or no Landscape,
simply leaves out that frontmatter key. No placeholder, empty slot, or
explanatory note (plan §3). The same holds for playbooks: a section with none
has no `playbooks/` folder, entry page, link, or note about it. The shape is
uniform when present; presence is never uniform.

**Placeholders while drafting.** Mark unfinished text `TODO(pipeline): <what
goes here>`. It's allowed on a branch, and CI fails any PR that still has one,
so a half-written page can't merge.

## Where files go

- Stages: `content/build/`, `content/connect/`, `content/run/`, `content/control/`.
- A section is a folder, `content/<stage>/<section-slug>/`. Its narrative
  page is `index.md` in that folder (served at `/<stage>/<section-slug>/`), and
  its concept and Landscape pages sit beside it. The graph and breadcrumbs
  derive hierarchy from folders, not links, so anything outside that folder
  won't show as the section's child.
- A single Landscape is `landscape.md`. A Landscape split by category has one
  file per category, named with the category's slug, e.g.
  `agent-frameworks/code-frameworks.md`.
- Playbooks: `content/<stage>/<section-slug>/playbooks/`, a nested folder. Its
  entry page is `index.md` (served at `/<stage>/<section-slug>/playbooks/`; no
  `type:`, rendered as a Quartz folder page, like a stage page), with one file
  per playbook beside it, e.g. `playbooks/<descriptive-slug>.md`. Nested, not a
  flat `playbooks.md` beside `landscape.md`: Quartz derives hierarchy from
  folders, so a flat page would parent nothing. The folder's first page and
  every new playbook slug are new permanent URLs, so the owner's call.
  `index.md` carries a `title`, no `type:`, and no `deck`. Its list of the
  section's playbooks with their grades is generated from the folder, not kept
  by hand. Any prose on it is new page prose and waits for the owner.
  **CI (#150):** a `playbooks/` folder holding only `index.md` fails. An entry
  page with nothing under it is the placeholder the silent-omission rule
  forbids.
- A playbook that concerns two sections lives in one folder only. It belongs to
  the section whose decision it informs (where a reader would be when they need
  it); if that is a tie, to the section earlier in the registry below (its row
  order, which puts Control last). The other section reaches it with a `→` cross-reference to
  the playbook's full-path wikilink in the beat or concept page where its topic
  comes up, and never gets a `playbooks/` folder of its own for it. The
  playbook links back to the other section's page in its Situation.
- Slugs are descriptive, never numbered (plan §4).
- Renaming a page changes a permanent URL, so it's the owner's call. Once
  approved, `git mv` the file and list its old path under `aliases:`
  (Frontmatter, below). The build leaves a redirect at the old URL, and
  `verify-build.mjs` checks that the redirect resolves.
- Links in page bodies: use full-path wikilinks, e.g.
  `[[build/agent-frameworks/index|Agent Frameworks]]` for a section page, or
  `[[build/agent-frameworks/code-frameworks|Code Frameworks]]`. Quartz rewrites every body
  link to a relative path, so the subpath is handled for you. A bare name like
  `[[landscape]]` can resolve to the wrong page once two files share that
  name; a full path can't.

## Section registry

The registry has no playbooks column: a section has playbooks only if it has a `playbooks/` folder.

Nav order within a stage follows this table, not taxonomy § order; Connect
deliberately differs (plan §4). "Never" in the concept column means the
section's content lives entirely in its beats and Landscape (plan §3).
Landscape pages split only by the product categories the taxonomy's Landscape
already names. The Commercial / Open Source / Legacy axis is never a reason to
split (plan §3).

| Stage | Nav | § | Section | Slug | Concept tier | Landscape pages (file slugs) |
|---|---|---|---|---|---|---|
| build | 1 | 1 | Agent Harnesses | `agent-harnesses` (live) | never | 1: `landscape` |
| build | 2 | 2 | Agent Frameworks | `agent-frameworks` (live) | never | 2: Code Frameworks `code-frameworks`, No-code / Low-code Builders `no-code-builders` |
| build | 3 | 3 | Orchestration Patterns | `orchestration-patterns` (live) | yes | none — no tooling exists |
| build | 4 | 4 | Models | `models` (live) | never | 1: `landscape` |
| build | 5 | 5 | Agent Behavior and Configuration | `agent-behavior` (live) | yes | 1: `landscape` (Guardrails Tools) |
| connect | 1 | 6 | Model Infrastructure | `model-infrastructure` (live) | never | 4: Inference Providers `inference-providers`, Model Serving `model-serving`, Model Routers, Gateways and Proxies `routers-gateways-and-proxies`, Local Inference `local-inference` |
| connect | 1a | — | Cloud AI Platforms hub | `cloud-ai-platforms` (live) | — | cross-links only (plan §8.1) |
| connect | 2 | 7 | Tools and Environment Interfaces | `tools-and-environments` (live) | yes | 7: MCP Registries `mcp-registries`, Tool Gateways `tool-gateways` (#100), Browser Automation `browser-automation`, Voice / Multimodal Tools `voice-and-multimodal-tools`, Generative UI Tools `generative-ui-tools`, plus two from §14 (#36, #58): Secrets Management Tools `secrets-management-tools`, Prompt-Injection Defense Tools `prompt-injection-defense-tools` |
| connect | 3 | 9 | Context | `context` (live) | yes | none — no tooling exists |
| connect | 4 | 10 | Memory | `memory` | yes | 1: `landscape` |
| connect | 5 | 11 | Knowledge and Retrieval | `knowledge-and-retrieval` (live) | yes | 5: Vector Databases `vector-databases`, Managed Retrieval Services `managed-retrieval`, Knowledge Graphs `knowledge-graphs`, Semantic Layer Tools `semantic-layer-tools`, Document Parsing Tools `document-parsing-tools` (#100) |
| connect | 6 | 8 | Agent Communication and Interoperability | `agent-communication` (live) | yes | 2: Protocols `protocols` (formerly `landscape`, which redirects), Agentic Payments `agentic-payments` (#100) |
| run | 1 | 12 | Runtime and Execution Infrastructure | `runtime-and-execution` (live) | yes | 1: `landscape` (Sandboxes) |
| run | 2 | 13 | Agent Operations and Deployment | `agent-operations` (live) | yes | 1: `landscape` |
| control | 1 | 14 | Security and Governance | `security-and-governance` (live) | yes | 2: Agent Identity Tools `agent-identity-tools`, Agent Governance Tools `agent-governance-tools` (#100). §14's other two are §7's |
| control | 2 | 15 | Observability and Evaluation | `observability-and-evaluation` (live) | yes | 4: Observability Tools `observability-tools`, Evaluation Tools `evaluation-tools`, Code Review Tools `code-review-tools`, Benchmarks `benchmarks` |

`(live)` means the section's narrative page exists, drafted or not. §10 Memory's
page comes from its pipeline run (#50).

Build, Run and Control haven't had a reading-order pass yet, so they use taxonomy order
(plan §10). The Explorer's `sortFn` in `quartz.config.yaml` repeats this
order, and the stage pages use it too: change the table and `sortFn` together
(`docs/plugins.md`). CI fails a stage page whose list doesn't match this table,
and reads it by its row format (`| <stage> | … | \`<slug>\` |`).

**Slug rule.** Descriptive, never numbered (plan §4). Keep enough words to be
unambiguous across the site, and drop a trailing generic noun (Configuration,
Interfaces, Infrastructure) when the rest stays clear: `agent-behavior`, not
`agent-behavior-and-configuration`. `model-infrastructure` keeps its noun
because `models` is taken. Slugs are permanent URLs, so a new one is the
owner's call.

## Control mapping (§14 and §15)

Control is a hub, not a stage (plan §5). Each item gets one canonical page in
the stage that governs it. The hub links out to those pages and never copies
them.

- **→ Build, §5 Agent Behavior:** Prompt and instruction governance.
  Guardrails and the Behavioral / Model-tool scope policies are already there.
- **→ Connect, §7 Tools and Environment Interfaces:** Access and Authorization
  (except Agent identity), Secrets management and credential delegation,
  Prompt-injection defenses, and the MCP-specific attack surface (next to
  prompt-injection defenses). Each brings its own Landscape tools, so §7 gains
  Secrets Management Tools and Prompt-Injection Defense Tools pages. Those two
  pages are published straight into §7 by its catalog port, never at a
  Control URL (#58, D4); the concept items still move in §7's pipeline run.
- **→ Run, §13 Agent Operations:** Rate limiting, and Resource / budget limits,
  alongside §13's planning-level "Budget / token limits". Isolation and Network
  restrictions already moved into §12 in the taxonomy.
- **Stays on the Control hub**, in two section folders under `control/` (#58,
  D1), with `control/index.md` as the hub that links out:
  - `control/security-and-governance/` (§14): Data Governance, Agent identity
    (and its tools, `agent-identity-tools`), Audit logs, Human Oversight,
    Agent Governance Tools (`agent-governance-tools`, #100), and the
    **Policies hub** (`policies-hub`: Policy instructions and Policy
    enforcement).
  - `control/observability-and-evaluation/` (§15): all of it, kept together.

**The hub's at-a-glance index is generated** (#78), not hand-kept. A
`landscape` page tagged Security, Governance or Eval (frontmatter `tags:`)
appears on the hub under its stage, and a new governance Landscape needs only
the tag. Pick the tag by what the page is about: Security for defending against
attack and holding credentials or identity, Governance for policy, oversight and
review, Eval for measuring agent quality. Spell the tag exactly as in
`planning/taxonomy/tags.md`; CI fails any other spelling. It can't tell when a
page is missing a tag, and an untagged page is silently left off the index.

The plan (§5) fixed each item's stage; the owner picked the sections (#36).
Items move in their target section's pipeline run, not all at once. "Policies
hub" must keep that exact title so it never collides with Build's "Policies"
page.

## Frontmatter

```yaml
title: Agent Behavior and Configuration # required
type: narrative # narrative | concept | landscape | playbook | home | how-to | hub (omit on stage pages and playbooks/index.md)
deck: >- # drafted narrative: one-sentence line under the title; also the page's meta description and OG card text (an explicit `description:` wins; an undrafted page falls back to its title)
deckPending: >- # undrafted: status note, rendered visibly differently. Use one or the other.
tags: [ADE] # only tags from planning/taxonomy/tags.md (CI)
concepts: # narrative pages; omit until at least one concept page exists
  - title: Model selection
    note: Model routing — implemented in Connect # one line on its children, or "Single concept, no children"
    href: /build/agent-behavior/model-selection # site-root path; components render it relative
conceptsTotal: 15 # optional "N of M written" footnote; not a settled rule (plan §10)
aliases: # a renamed page's old path, from the site root; its old URL redirects here
  - connect/agent-communication/landscape
landscapes: # narrative pages; omit for sections with no tooling
  - title: Harnesses Landscape # "<Section> Landscape", or the category name when split
    href: /build/agent-harnesses/landscape
    stats:
      - { value: 22, label: harnesses catalogued }
```

In `stats`, a product listed in two buckets (e.g. Zed, commercial and open
source) counts once in the total and once in each bucket, so the buckets can
add up to more than the total. Labels are "… catalogued" (the total),
`commercial`, `open source`, and `legacy`. CI recounts the Landscape page and
fails on any mismatch. It counts top-level bullets only, and identifies a
product by the entry's text with links unwrapped and any trailing
`(Creator)` dropped. So a dual-listed product needs the same link text in
both buckets, or the total counts it twice.

List only concept pages that exist, in the taxonomy's own bullet order.
Position shows relative order, not rank (plan §3).

### Playbook frontmatter

```yaml
title: Route by task difficulty before choosing a model # required
type: playbook # required
evidence: lived # required: lived | observed | derived. The current grade
upgrades: # optional; oldest first
  - from: observed
    to: lived
    date: "2026-11-10" # a quoted YYYY-MM-DD string, read as a string
    note: "Reproduced on <named project>; outcome stated in the body."
retired: # optional; only when the call no longer holds
  date: "2027-03-02" # a quoted YYYY-MM-DD string, read as a string
  reason: "One line on what changed."
```

`tags` and `aliases` work as on other pages. Do not add `deck`, `concepts`,
or `landscapes`.

**What a playbook is.** Every page in a `playbooks/` folder except its
`index.md`. **CI (#150):** each has `type: playbook`, and `type: playbook` is
valid only there.

`evidence` holds the grade as it stands now. **CI (#150):** it is one of:

- `lived`: done on a named project, with the outcome stated.
- `observed`: reported by someone else (a talk, video, or post-mortem), cited
  at the claim it supports.
- `derived`: inferred from docs or behaviour, untested.

A claim tested later is upgraded: change `evidence`, add an `upgrades` entry,
and leave the original reasoning in the body, so the page records the call and
how it aged. **CI (#150):** each entry has `from`, `to`, `date` and `note`.
`from` and `to` are grades, ordered by strength `derived`, `observed`,
`lived`, and `to` is stronger than `from`. Entries run oldest first, the last
entry's `to` equals `evidence`, and `note` is one line.

A call that stops holding is retired, never downgraded: add `retired` and
change nothing else, so the page keeps its URL, its body and its `evidence`
grade, and shows a notice with the date and reason. Retiring a playbook is the
owner's decision. **CI (#150):** `retired`, when present, has `date` and
`reason`, and `reason` is one line.

## Page bodies

**Narrative:** five `###` headings, in order, whose first word is What, Why,
When, How, or Where. The template turns them into accordions by that first
word. Reuse the taxonomy's heading wording. An undrafted beat's body is
`*(not yet drafted)*`. Leave the Landscape and concept lists out of the body;
they come from frontmatter.

**Concept:** one top-level bullet of the section's list. A bundle with
children (e.g. Reasoning strategies → CoT, ReAct…) is one page, with the
children as content on that page.

**Landscape:** three `##` buckets, always all present: Commercial / Proprietary,
Open Source / Provider-agnostic, Legacy / Decommissioned. An empty bucket says
so ("No commercial tools are catalogued in this category yet"). Entries follow
`[Name](url) (Creator)`, the name linked to the official page the taxonomy
entry carries (`docs/style.md` → Links and sources), with notes as nested
sub-bullets. Read `CONTRIBUTING.md` before writing entries; it covers
dual-listing, exceptions, and attribution.

**Playbook:** three `##` headings, in this order: `Situation` (when it
applies), `Call` (what to do and why), `When it does not apply` (where the call
breaks down). **CI (#150):** each heading is level 2 with exactly that text,
appears once, comes in that order, and is followed by some content. Frontmatter
also needs `evidence`. A `lived` playbook names the project and the outcome; an
`observed` one links the source at the claim it supports (`docs/style.md` →
Links and sources). Review rules: nothing the reader needs lives outside the
three sections, and the page makes sense to a reader who knows nothing about
this repo.

**Voice, punctuation, and links:** `docs/style.md`. Its CI rules (no em dashes)
fail the build check.

**Cross-references (→):** many targets move or split in the Control migration.
Check the inventory in plan §7 before writing one. A section with no page yet
is named in plain text (e.g. "§10 Memory", until its pipeline run publishes
it), not linked. A link to a missing page ships as a 404.

**Dates:** each page shows its own last git commit date and read time
automatically, so an edit shows the old date until it's committed.

## Plan index — where the reasoning lives

| Question | Look in |
|---|---|
| Audience, scope, what this site is not | plan §1; `planning/site-prd.md` §3 |
| Word budgets | plan §2 |
| Tier rules, splitting, ordering, visual treatment | plan §3 |
| Nav, slugs, Connect order, tags | plan §4 |
| Control migration, Policies hub | plan §5 |
| What from the taxonomy isn't published | plan §6 |
| Cross-reference inventory | plan §7 |
| Cloud AI Platforms hub | plan §8 item 1 |
| Home page and how-to page | plan §9 |
| Deferred/unspecified details | plan §10 |
| V1 scope vs later | `planning/site-prd.md` §6 |
| Entry conventions, Landscape gap entries | `CONTRIBUTING.md`; `planning/taxonomy/open-items.md` |
