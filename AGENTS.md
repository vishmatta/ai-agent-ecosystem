# AI Agent Ecosystem site

A Quartz 5 static site publishing a taxonomy of AI agent tooling: Build → Connect
→ Run, plus Control as a cross-cutting hub. Live at
https://vishmatta.github.io/ai-agent-ecosystem/ — every merge to `main` deploys.

## Repo map

| Path | What it is |
|---|---|
| `content/` | The site's pages: markdown + frontmatter. Everything here is published. |
| `plugins/agent-ecosystem-*/` | This site's own Quartz plugins: page template, components, graph. |
| `quartz.config.yaml` | Site config: plugins, layout, theme, Explorer order. |
| `quartz/styles/custom.scss` | Design tokens and shared template styles. |
| `planning/` | The spec: site plan, PRD, two HTML mockups. Read on demand — see below. `issue-triage-plan.md` is the reasoning behind `docs/triage.md`. |
| `planning/taxonomy/` | The taxonomy, one file per section. Authoritative for structure and entries; the site owns the prose. |
| `planning/research/` | Research notes awaiting review, or kept as a record. Unverified input, never spec. |
| `.github/` | `build-check.yml` (required PR check), `deploy.yml` (Pages deploy), `label-hygiene.yml` and `issue-lint.yml` (issue housekeeping), `scripts/verify-build.mjs`, `scripts/check-issues.mjs`. |
| `.agents/skills/` | Optional skills that point at the docs, for tools that support skills. `.claude/skills/` holds symlinks to them for Claude Code. |
| rest of `quartz/`, `quartz.config.default.yaml`, `Dockerfile`, `CODE_OF_CONDUCT.md` | Vendored upstream Quartz. Don't read or edit. |

## Commands

```bash
node -v                  # must match .node-version (Quartz 5 needs 22+)
npm ci                   # once per checkout — each git worktree needs its own
npx quartz build         # output in public/ (there is no `npm run build`)
# What CI runs. Run it before every PR — Quartz can exit 0 on a broken build:
node .github/scripts/check-content.mjs content && (set -o pipefail; npx quartz build 2>&1 | tee quartz-build.log) && node .github/scripts/verify-build.mjs quartz-build.log public
# Dev server. Other agents may hold the default ports; pick free ones:
npx quartz build --serve --port 8081 --wsPort 3002
# Add --baseDir ai-agent-ecosystem to reproduce the Pages subpath locally.
# gh picks the `upstream` remote (Quartz) if a clone has one. Name the repo:
gh issue list -R vishmatta/ai-agent-ecosystem
```

## Workflow — several agents work in this repo in parallel

1. **Work comes from GitHub Issues.** If you weren't given one, pick the next
   one with `docs/triage.md` → Picking the next issue. It skips issues that
   are claimed, blocked (`Blocked by #N` while #N is open), scheduled
   (`Not before YYYY-MM-DD` while that date is ahead), or waiting on the
   owner, and ranks the rest by priority. Say which issue you picked and
   why. On a `pipeline` issue, do only its next unchecked stage
   (`docs/agents/README.md`).
2. **Claim it** before starting:
   `gh issue edit <n> -R vishmatta/ai-agent-ecosystem --add-label in-progress`.
3. **Branch from `origin/main`**: `git fetch origin && git switch -c <n>-<short-slug> origin/main`.
4. **One issue per PR.** Something else you notice becomes a new issue, not scope
   creep. Rebase on `origin/main` before pushing if you touched a shared file
   (`quartz.config.yaml`, `AGENTS.md`, `docs/`).
5. **Open a PR** in the shape of `.github/pull_request_template.md`:
   `Closes #<n>`, a summary, and a test plan. `main` accepts squash merges
   only, after the required `quartz-build-check` passes and every review
   thread is resolved. Squash-merge once green, unless the issue says to
   leave it for review or the PR holds something the owner hasn't approved:
   a rename, a new permanent URL, new page prose, or an open choice
   (`docs/practices.md` → Decisions). Say so in the PR body. Pass no commit
   subject or body to the merge itself: an explicit one overrides the repo's
   default and drops the branch commit's message and its trailers.
6. **Don't make the owner's calls.** Naming, structure, scope, and anything the
   spec leaves open: comment on the issue with the options and your
   recommendation, add `needs-decision`, and stop.

Without write access to this repo (working from a fork), claim an issue by
commenting on it instead. Open the PR from your fork, and leave labels and
merging to the maintainer.

Issue templates: `.github/ISSUE_TEMPLATE/task.md` for ordinary work,
`section.md` for a section's content-pipeline run (label it `pipeline`),
`idea.md` for a rough content idea, which `docs/agents/intake.md` turns into
one of the other two, and `feature.md` for a request for a capability the
project doesn't have, which `docs/features.md` evaluates before the owner
decides.
`gh issue create --body-file` doesn't apply a template, so copy the
template's headings, without its front matter, into your body file. Give
every new issue one type label and one priority label (`docs/triage.md`).
Issues should be self-contained enough that no other context is needed.

## Rules that are easy to break

- Claude commits as `Claude <noreply@anthropic.com>`, not as the person it's
  working for. If git is configured with another identity, pass this one per
  commit and leave the config alone:
  `git -c user.name=Claude -c user.email=noreply@anthropic.com commit`.
  Everyone else, other agents included, commits with the identity already
  configured on their machine; if there is none, stop and ask. Never use a
  personal email, since the repo is public and `main` can't be rewritten.
- Never rename the `quartz-build-check` job — the branch ruleset matches it by
  name. Never make `deploy.yml` a required check; it doesn't run on PRs.
- Links rendered by components must be relative (`resolveRelative` from
  `@quartz-community/utils`). The site is served from a subpath, so absolute
  paths 404.
- A component renders nothing when its frontmatter key is absent. Never add a
  placeholder for a missing tier (the spec's silent-omission rule).
- This is Quartz **5**: YAML config, plugins as plain ESM using preact `h()`.
  The planning docs assume Quartz v4 (`quartz.config.ts`, `.tsx`) — where they
  differ, the code and `docs/` are right.

## Read before you touch

| If your task touches… | Read first |
|---|---|
| anything (once per session, before your first commit) | `docs/practices.md` |
| picking, opening, or triaging an issue | `docs/triage.md` |
| a content idea for the site (new entry, concept, correction, section) | `docs/agents/intake.md` |
| a job post, JD or skills map, dropped in for the skills it names | `docs/agents/intake.md` step 3, then `planning/research/README.md` → Skill-demand notes |
| a feature request for the project itself (an integration, a feed, an API, a new surface) | `docs/features.md` |
| changing the taxonomy | `docs/practices.md` → Changing the taxonomy |
| `planning/research/` — adding or reviewing research | `planning/research/README.md` |
| a `pipeline` issue (a section's content run) | `docs/agents/README.md`, then your stage's file |
| `content/**` — pages, frontmatter, sections | `docs/content.md`, and `docs/style.md` for anything you write |
| `plugins/**`, `quartz.config.yaml`, styles | `docs/plugins.md` |
| `.github/**` | the header comment of the file you're changing |
| one section's taxonomy content | that section's file in `planning/taxonomy/`, plus `CONTRIBUTING.md` for entry formatting rules |
| page visual design | `planning/agent-harnesses-page-example.html`, `planning/agent-behavior-page-example.html` |
| why a site decision was made | `planning/site-content-plan-v2.md`, via the index in `docs/content.md` |

The planning docs are the authority on decisions. Read only what you need:
one taxonomy file, and the site plan by section (`grep -n '^## ' <file>`).
Skip every `## Changelog`; it's history. The site plan's "Next step" and
"Open questions" are historical; current work is in GitHub Issues.

## Keep these docs true

If your change makes anything in `AGENTS.md` or `docs/` wrong, fix it in the
same PR. Keep this file short — detail belongs in `docs/`.
