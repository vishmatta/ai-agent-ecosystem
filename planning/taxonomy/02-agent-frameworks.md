## 2. Agent Frameworks

### What is an agent framework
- A toolkit for building your own agent rather than a finished agent product: it supplies the tool-calling loop, tool definitions, state, and multi-agent primitives, and you assemble them into something you ship
- Comes in two forms: code frameworks (libraries and SDKs a developer programs against) and no-code / low-code builders (visual or natural-language tools for assembling agents without writing the loop)
- → distinct from an agent harness (§1): a harness is the finished wrapper you use; a framework is what you would build one with. The line can blur — the Claude Agent SDK is Claude Code's own harness, exposed as a library

### Why use an agent framework
- An agent embedded in your own product or workflow means owning its loop: which tools it can call, what it remembers, when a person has to approve. A framework supplies that loop instead of re-implementing it from a raw model API
- Frameworks package the recurring hard parts: tool schemas, validated structured output, persisting and resuming state, handing work between agents, and tracing hooks

### When to use a framework vs. a harness
- A harness fits when the task is your own (coding, research) and a finished product already does it; a framework fits when the agent is part of something you are building for other people
- Choosing among code frameworks usually comes down to four criteria: language (Python, TypeScript, .NET, Java, Go — few frameworks cover more than two); model commitment (a model vendor's own SDK is thinnest on that vendor's models, while provider-agnostic frameworks trade some of that for portability); how much state the agent keeps (a simple tool loop vs. durable, checkpointed graphs that pause for human input and resume); and cloud alignment (each hyperscaler's framework deploys most directly to its own managed runtime — see §13 Agent Operations and Deployment)
- No-code / low-code builders fit when the people defining the agent aren't engineers, or the work is mostly integration glue between existing systems; they run out of room as agent logic grows complex
- Continuity risk applies here too: Microsoft folded AutoGen and Semantic Kernel into Microsoft Agent Framework, and Flowise wound down entirely in 2026 — see Legacy below for both

### How agent frameworks are used
- Common shapes: one agent in a tool-calling loop; an explicit graph or state machine with checkpoints between steps; teams of role-based agents with assigned goals; event-driven workflows that react to typed events
- → related to §3 Orchestration Patterns: frameworks are where those patterns are implemented
- In production, a framework is usually paired with a managed runtime to host the agent (§13), a gateway for model access (§6 Model Routers, Gateways and Proxies), and an observability layer (§15)

### Where agent frameworks are heading
- Consolidation: Microsoft Agent Framework 1.0 (April 2026) replaced AutoGen and Semantic Kernel. AutoGen now continues only as a community-managed codebase in maintenance mode, and AG2 carries its classic agent classes forward
- Model vendors' SDKs are absorbing harness features — the Claude Agent SDK ships Claude Code's file tools, permissions, subagents, and hooks as a library
- Open-source frameworks increasingly come with a hosted commercial layer for deployment and observability — LangSmith Agent Server for LangGraph, Mastra Platform for Mastra
- Low-code builders are under pressure from coding agents: Flowise's maintainers cited developers moving complex work to coding agents when they wound it down

### Frameworks Landscape → (separate page)

**Code Frameworks**
- Commercial / Proprietary
  - [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview) (Anthropic)
    - The harness behind Claude Code, exposed as a library: file tools, shell execution, permissions, subagents, hooks, and in-process MCP servers
    - The SDK is MIT-licensed, but it's built for Claude models only, so it doesn't qualify as provider-agnostic — the same test applied to Gemini CLI in §1's Legacy list
  - [Mastra](https://mastra.ai/docs/mastra-platform/overview)
    - Hosted commercial layer (Mastra Platform: deployment, observability, hosted Studio) under the same brand
- Open Source / Provider-agnostic
  - [OpenAI Agents SDK](https://openai.github.io/openai-agents-python/)
  - [LangChain](https://www.langchain.com/langchain)
  - [LangGraph](https://www.langchain.com/langgraph) (LangChain)
    - Graph orchestration with checkpointed, resumable state. Its commercial deployment layer is separately branded — see LangSmith Agent Server in §13
  - [Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview) (LangChain)
    - Open source (MIT) agent harness built on LangGraph, used as a library: planning, subagents, a virtual filesystem, and long-term memory
    - → the terminal coding agent built on it, Deep Agents Code, is listed in §1 Harnesses Landscape
  - [CrewAI](https://crewai.com/)
  - [Agent Development Kit](https://adk.dev/) (Google)
    - Abbreviated ADK
  - [Microsoft Agent Framework](https://learn.microsoft.com/en-us/agent-framework/)
    - Successor to AutoGen and Semantic Kernel (see Legacy below); Python and .NET
  - [LlamaIndex](https://developers.llamaindex.ai/python/framework/)
    - [LlamaIndex Workflows](https://developers.llamaindex.ai/python/llamaagents/workflows/) is its event-driven orchestration layer
  - [PydanticAI](https://pydantic.dev/pydantic-ai)
  - [smolagents](https://huggingface.co/docs/smolagents) (Hugging Face)
  - [Mastra](https://github.com/mastra-ai/mastra)
    - Self-hostable open-source core; enterprise features and the hosted layer are commercial, under the same brand, above
  - [AI SDK](https://ai-sdk.dev/) (Vercel)
  - [DSPy](https://dspy.ai/) (Stanford)
  - [Haystack](https://haystack.deepset.ai/) (deepset)
  - [AG2](https://www.ag2.ai/)
    - Community-driven continuation of the AutoGen codebase; the classic `autogen` classes now live on as AG2 Classic — see AutoGen in Legacy below
  - [Strands Agents](https://strandsagents.com/) (AWS)
    - Model-agnostic, defaulting to Amazon Bedrock; Apache 2.0
- Legacy / Decommissioned
  - [AutoGen](https://github.com/microsoft/autogen) (Microsoft) — superseded by Microsoft Agent Framework, the direct successor built by the same team; shipped as MAF 1.0, April 3, 2026. The repo is now in maintenance mode and community-managed, and AG2 above continues its codebase
  - [Semantic Kernel](https://github.com/microsoft/semantic-kernel) (Microsoft) — likewise superseded by Microsoft Agent Framework, same team, same April 2026 release; SK continues to receive critical bug/security fixes only, with new feature development happening in MAF

**No-code / Low-code Builders**
- Commercial / Proprietary
  - [Agentforce](https://www.salesforce.com/agentforce/) (Salesforce)
    - Agents built on Salesforce's CRM data, flows, and business logic, with prebuilt templates for sales, service, marketing, and commerce
  - [Sema4.ai Studio](https://sema4.ai/products/studio/)
    - Natural-language "Runbooks" instead of code; prebuilt enterprise-app integrations (SharePoint, SAP, Snowflake) plus MCP
  - [n8n](https://n8n.io/)
    - Visual workflow automation with AI agent steps. Self-hostable, but source-available under its Sustainable Use License rather than open source, so it's listed here only
  - [Microsoft Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)
  - [Agent Studio](https://docs.cloud.google.com/gemini-enterprise-agent-platform/agent-studio) (Google)
    - Part of Gemini Enterprise Agent Platform: a visual workspace for building agents without writing code
  - [Oracle AI Agent Studio for Fusion Applications](https://www.oracle.com/applications/dawn-of-ai-enterprise-agent-workforce/)
    - Builds agents that work inside Oracle Fusion Applications
  - [Agent Bricks](https://www.databricks.com/product/artificial-intelligence/agent-bricks) (Databricks)
    - Formerly Mosaic AI; builds and governs agents grounded in enterprise data
  - [LangSmith Fleet](https://www.langchain.com/langsmith/fleet) (LangChain)
    - No-code platform for building and running agents from templates, with connected accounts and approvals for important actions
    - Formerly Agent Builder
    - → part of LangSmith, with LangSmith Agent Server in §13, LangSmith Sandboxes in §12, and LangSmith in §15
- Open Source / Provider-agnostic
  - [Langflow](https://www.langflow.org/)
    - Visual builder for agents and LLM workflows; MIT-licensed
- Legacy / Decommissioned
  - [Flowise](https://github.com/FlowiseAI/Flowise/discussions/6727) — visual drag-and-drop builder for LLM apps and agents, wound down in 2026: code freeze July 29, repo archived August 13, end of life August 31. Code remains Apache 2.0 and forkable

## Changelog

**2026-12-23**
- Updated the mentions of LangSmith Deployment to its new name, LangSmith Agent Server (§13, #125)

**2026-11-12**
- Added Deep Agents (LangChain) to Code Frameworks under Open Source / Provider-agnostic and LangSmith Fleet (LangChain) to No-code / Low-code Builders under Commercial, per #125. Deep Agents: its README calls it "an open source agent harness" and says it works with any LLM that supports tool calling; the repository and the `deepagents` packages on PyPI and npm are MIT. It sits here beside the Claude Agent SDK, which is also a harness shipped as a library; LangChain's docs file it under "agent harnesses", so the owner may prefer §1 (raised on #125). Linked to the docs overview, which the package's PyPI metadata names as its homepage. LangSmith Fleet: the docs page says "Agent Builder is now LangSmith Fleet" and calls it a no-code platform; linked to LangChain's product page, which LangChain's own `deepagents` examples README links. Neither link could be loaded from the session that made the change (network policy)
- Left out langchain-mcp-adapters: no MCP-client category exists to hold a library (§7 lists clients only as a concept), and its Python repository's README now says it is no longer actively maintained, with MCP support moved into `langchain` (`langchain.mcp`).
- Left out Open Agent Platform from Legacy / Decommissioned for now and raised it on #125: its README says the repository "has been deprecated" in favor of Agent Builder (now LangSmith Fleet, listed above), but states no shutdown or end-of-life, and the archived flag couldn't be read from this session, so it doesn't yet meet `CONTRIBUTING.md`'s completed-sunset test
- Checked, not changed: LangChain and LangGraph are still LangChain's, and Langflow is not a LangChain product

**2026-09-15**
- Added the cloud vendors' agent services that fit this section's existing categories, per the owner's direction after the Cloud AI Platforms hub (#96): Strands Agents (AWS); Microsoft Copilot Studio; Agent Studio (Google); Oracle AI Agent Studio for Fusion Applications; Agent Bricks (Databricks). Each name is the vendor's current one, checked at its product or documentation page, and each links there. New categories these vendors would need (tool gateways, managed retrieval, agent memory, policy planes, payments, document parsing) are a separate decision
- Renamed entries to their current official names (`CONTRIBUTING.md` → Lead with the current name): Google ADK is "Agent Development Kit (Google)", as Google's pages name it, noted "Abbreviated ADK"; Vercel AI SDK is "AI SDK (Vercel)"

**2026-09-13**
- Linked every Landscape entry to its official page, `[Name](url) (Creator)`; each URL was loaded and its title checked against the product. Dual-listed Mastra links to Mastra Platform under Commercial and to its repository under Open Source. Legacy entries link to the archived or maintenance-mode repository (AutoGen, Semantic Kernel) or the end-of-life announcement (Flowise)
- Split out of `ai-agent-ecosystem-v2.19.md` unchanged, when the taxonomy became one file per section. Earlier history is in [changelog.md](changelog.md).
