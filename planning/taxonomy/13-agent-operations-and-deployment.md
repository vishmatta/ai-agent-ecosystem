## 13. Agent Operations and Deployment

### What is agent operations and deployment
*(not yet drafted)*

### Why dedicated operations tooling matters
*(not yet drafted)*

### When operations concerns come into play
*(not yet drafted)*

### How agents are operated and deployed
*(not yet drafted)*

### Where agent operations and deployment is heading
*(not yet drafted)*

- Background agents
- Scheduled agents
- Event-driven agents
  - Queues
  - Webhooks
  - Cron
- Persistent workers
- Durable execution
- Remote execution
- Agent hosting
- Checkpointing
- Retry/recovery
- Long-running tasks
- Deployment
- Autoscaling
- Versioning
- Budget / token limits
  - → runtime enforcement lives in §14; this is planning-level allocation
- Agent lifecycle management

### Operations and Deployment Landscape → (separate page)

- Commercial / Proprietary
  - [Warp Factories](https://www.warp.dev/factories)
    - Agent-native fleet orchestration across the SDLC — event-driven (issue, Slack, or schedule triggers), evals/benchmarking and self-improvement loops built in
    - → also see §1 Harnesses Landscape — same company as Warp Terminal and Warp Agent CLI, but a separate product from either
  - [Temporal](https://temporal.io/cloud)
    - Hosted commercial layer via Temporal Cloud
  - [Inngest](https://www.inngest.com/)
    - Hosted service; the server is also self-hostable under the Server Side Public License, which converts to Apache 2.0 over time: source-available, not open source
  - [Trigger.dev](https://trigger.dev/)
    - Hosted commercial layer under the same brand
  - [Amazon Bedrock AgentCore](https://aws.amazon.com/bedrock/agentcore/)
    - Managed runtime for deploying and operating agents on AWS, built with any framework
  - [Agent Runtime](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/runtime) (Google)
    - Managed agent runtime within Gemini Enterprise Agent Platform — see §6 Cloud AI Platforms
    - Formerly Vertex AI Agent Engine, then Agent Engine; the API resource keeps the name `ReasoningEngine`
  - [Cloudflare Agents](https://agents.cloudflare.com/)
    - Stateful agents hosted on Cloudflare's global network. The SDK is open source (MIT) but runs only on Cloudflare, so it isn't listed under Open Source. The same company's edge inference, Workers AI, is listed in §6
  - [LangSmith Agent Server](https://www.langchain.com/langsmith/agent-server) (LangChain)
    - Hosting for long-running, stateful agents; formerly LangSmith Deployment, renamed November 2026, and before that LangGraph Platform, renamed October 2025. The separately branded commercial deployment layer for LangGraph (§2); LangSmith's observability product is listed in §15
    - → LangSmith Sandboxes is listed in §12, and LangSmith Fleet in §2 No-code / Low-code Builders
  - [Microsoft Foundry Agent Service](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)
    - Hosts declarative prompt agents, and runs your own agent code as hosted agents
  - [Managed Agents API](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/managed-agents) (Google)
    - Part of Gemini Enterprise Agent Platform: builds autonomous agents inside a managed sandbox
  - [Cortex Agents](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents) (Snowflake)
    - Orchestrates retrieval across structured and unstructured data
- Open Source / Provider-agnostic
  - [Temporal](https://github.com/temporalio/temporal)
    - Self-hostable core; commercial layer via Temporal Cloud
  - [Trigger.dev](https://github.com/triggerdotdev/trigger.dev)
    - Self-hostable core; commercial layer under the same brand
  - [BullMQ](https://bullmq.io/) (Taskforce.sh)
  - [Omnigent](https://omnigent.ai/) (Databricks)
    - A meta-harness: one layer over Claude Code, Codex, Pi and your own agents, adding policies (spend caps, model routing, escalation), an OS sandbox, and live sessions teammates can share
    - Built in the open by Databricks' AI team, Neon and outside contributors (Apache 2.0); in alpha
    - → runs above the harnesses in §1 Harnesses Landscape rather than being one

## Changelog

**2026-12-23**
- Renamed LangSmith Deployment to LangSmith Agent Server (LangChain), per the owner's decision on #125, and linked its current product page. That page, loaded on 2026-12-23, says "LangSmith Deployment has been renamed to LangSmith Agent Server as of November 2026", and the old product URL redirects to it. Both former names stay in the sub-bullet. Mentions in §2, §12 and §15 are updated to match

**2026-11-12**
- Found while checking #125, left for the owner: LangChain's docs source renamed LangSmith Deployment to "LangSmith Agent Server" in a commit dated 2026-11-12 (`docs: rename LangSmith Deployment to LangSmith Agent Server`). `langsmith/deployment.mdx` is now titled "LangSmith Agent Server" and opens with "LangSmith Deployment is now **LangSmith Agent Server**". The entry keeps its name and link pending that call; whether LangChain's marketing page has changed too couldn't be checked (network policy)
- Added a cross-reference from LangSmith Deployment to the new LangSmith Sandboxes (§12) and LangSmith Fleet (§2) entries
- Left out LangServe from Legacy / Decommissioned, per #125: its README says the project has been deprecated since November 18, 2024 and recommends LangGraph Platform (now LangSmith Deployment), but community bug fixes are still accepted and no shutdown is announced, so the sunset hasn't completed (`CONTRIBUTING.md` → Legacy). Latest PyPI release 0.3.3, October 2025. The archived flag couldn't be read from the session that checked
- Left out Studio, Agent Server and Context Hub as separate entries: LangChain's docs present them as parts of LangSmith. Agent Server is the docs' new name for LangSmith Deployment (above). Raised Managed Deep Agents on #125 rather than decide between its own entry and a sub-bullet here

**2026-09-15**
- Added Omnigent (Databricks) under Open Source / Provider-agnostic, per the owner's direction on #100, linked to omnigent.ai as the owner specified. Checked there and at its repository (omnigent-ai/omnigent: Apache 2.0, active, not archived); it wraps several providers' harnesses, so it meets the multi-provider test
- Added the cloud vendors' agent services that fit this section's existing categories, per the owner's direction after the Cloud AI Platforms hub (#96): Microsoft Foundry Agent Service; Managed Agents API (Google); Cortex Agents (Snowflake). Each name is the vendor's current one, checked at its product or documentation page, and each links there. New categories these vendors would need (tool gateways, managed retrieval, agent memory, policy planes, payments, document parsing) are a separate decision

**2026-09-14**
- Linked every Landscape entry to its official page, `[Name](url) (Creator)`, for the site's catalog port (#74). A dual-listed product links its hosted service from Commercial and its repository from Open Source. No entries moved
- Found while linking, left for the owner (#74): Google's docs now call Agent Engine "Agent Runtime" (the API resource keeps the name `ReasoningEngine` for backwards compatibility). The entry keeps its name pending that call; its link goes to the Agent Runtime page
- Applied the owner's decisions: renamed Agent Engine to Agent Runtime, with a note on its former names (#74); moved Inngest to Commercial only, with a note on its source-available license, per the rule on #88
- Checked while linking: Inngest's server is licensed under the SSPL with a delayed Apache 2.0 conversion, not an OSI open-source license, though it is self-hostable. Its Open Source placement is unchanged; noted on #74 for the owner

**2026-09-13**
- Split out of `ai-agent-ecosystem-v2.19.md` unchanged, when the taxonomy became one file per section. Earlier history is in [changelog.md](changelog.md).
