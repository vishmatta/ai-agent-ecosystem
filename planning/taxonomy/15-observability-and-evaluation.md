## 15. Observability and Evaluation

### What is agent observability and evaluation
*(not yet drafted)*

### Why observability and evaluation matter for agents
*(not yet drafted)*

### When to apply which observability or evaluation method
*(not yet drafted)*

### How agents are observed and evaluated
*(not yet drafted)*

### Where observability and evaluation is heading
*(not yet drafted)*

**Observability**
- Tracing
- Logs
- Metrics
- Token usage
- Cost tracking
- Latency
- Tool-calls
- Drift detection
  - → capability of the Observability tools listed below, not a separate tool category
- → tool list in Observability and Evaluation Landscape below

**Evaluation**
- Agent evals
  - Task success
  - Trajectory evaluation
  - Regression testing
  - Tool-use accuracy
  - Hallucination
  - Safety
- Model benchmarking
- Code review / PR quality
  - AI-driven review of pull requests and code diffs — output-quality assurance for human- and agent-written code alike, distinct from the agent-trajectory evals above
  - → tool list in Observability and Evaluation Landscape below
- Evaluation methods
  - Deterministic (code-based)
    - → implemented via the Observability tools already listed above
  - LLM-as-a-judge
    - → also implemented natively by Langfuse, Braintrust, and Phoenix (Arize) above
    - → tool list in Observability and Evaluation Landscape below
  - Human-in-the-loop
    - → see §14 Human Oversight
- → benchmark list in Observability and Evaluation Landscape below

**Debugging / Optimization**
- Trace replay
- Failure analysis
- Prompt analysis
- Trajectory analysis
- Cost optimization
- Latency optimization

### Observability and Evaluation Landscape → (separate page)

**Observability Tools**
- Commercial / Proprietary
  - [LangSmith](https://www.langchain.com/langsmith/observability) (LangChain)
    - → LangSmith Evaluation is listed under Evaluation Tools below, and LangSmith Agent Server in §13
  - [Braintrust](https://www.braintrust.dev/)
  - [Weave](https://wandb.ai/site/weave/) (Weights & Biases)
  - [Datadog Agent Observability](https://www.datadoghq.com/product/llm-observability/)
    - Formerly Datadog LLM Observability
  - [Honeycomb](https://www.honeycomb.io/use-cases/agent-observability)
  - [Langfuse](https://langfuse.com/) (ClickHouse)
    - Hosted commercial layer under the same brand
  - [Helicone](https://www.helicone.ai/)
    - Hosted commercial layer under the same brand
    - Distinct product from Helicone AI Gateway (§6) — same company, two separate product lines under one brand: this entry is the original observability/logging product; the Gateway is a separate routing/fallback product added later
    - Acquired by Mintlify, March 2026; in maintenance mode, with customers encouraged to migrate
  - [Arize AX](https://arize.com/)
    - Commercial platform under a separate brand name, built on Phoenix
  - [Phoenix](https://phoenix.arize.com/) (Arize)
    - Self-hostable, but source-available under the Elastic License 2.0, not open source
    - Commercial platform available under a separate brand, Arize AX
  - [Fiddler AI](https://www.fiddler.ai/)
    - Positions itself as a control plane across agents built on any framework — telemetry, evaluation, monitoring, and policy enforcement in one layer
  - [Amazon Bedrock AgentCore Observability](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability.html)
  - [Foundry Observability](https://learn.microsoft.com/en-us/azure/foundry/concepts/observability) (Microsoft)
    - Tracing, monitoring, and evaluation for agents and models
  - [MLflow](https://www.databricks.com/product/managed-mlflow) (Databricks)
    - Hosted as Managed MLflow on Databricks (see Open Source)
- Open Source / Provider-agnostic
  - [Langfuse](https://github.com/langfuse/langfuse) (ClickHouse)
    - Self-hostable core; commercial layer under the same brand
  - [Helicone](https://github.com/Helicone/helicone)
    - Self-hostable core; commercial layer under the same brand
    - → distinct from Helicone AI Gateway; see §6
    - Acquired by Mintlify, March 2026; in maintenance mode, with customers encouraged to migrate
  - [MLflow](https://mlflow.org/) (Databricks)
    - Self-hostable open-source core; hosted commercially as Managed MLflow (see Commercial)

**Evaluation Tools**
- Commercial / Proprietary
  - [Confident AI](https://www.confident-ai.com/)
    - Hosted commercial layer under a separate brand name, built on DeepEval
  - [Amazon Bedrock AgentCore Evaluations](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations.html)
  - [GenAI Evaluation Service](https://docs.cloud.google.com/gemini-enterprise-agent-platform/optimize/evaluation/agent-evaluation) (Google)
  - [LangSmith Evaluation](https://docs.langchain.com/langsmith/evaluation) (LangChain)
    - Offline and online evaluation of agent outputs against datasets and evaluators
    - → part of LangSmith: its observability product is listed under Observability Tools above
- Open Source / Provider-agnostic
  - [promptfoo](https://www.promptfoo.dev/) (OpenAI)
    - Founded by Ian Webster and Michael D'Angelo; acquired by OpenAI in 2026, remains open source under continued independent development
  - [Ragas](https://docs.ragas.io/) (Vibrant Labs)
    - Formerly ExplodingGradients
  - [DeepEval](https://deepeval.com/) (Confident AI)
  - [Harbor](https://harborframework.com/)
    - → official harness for Terminal-Bench 2.0; see Benchmarks below

**Code Review Tools**
- Commercial / Proprietary
  - [Macroscope](https://macroscope.com/)
  - [CodeRabbit](https://www.coderabbit.ai/)

**Benchmarks**
- Open Source / Provider-agnostic
  - [SWE-bench](https://www.swebench.com/)
  - [GAIA](https://huggingface.co/gaia-benchmark)
  - [AgentBench](https://github.com/THUDM/AgentBench)
  - [Terminal-Bench](https://www.tbench.ai/)
    - → Terminal-Bench 2.0 runs through Harbor; see Evaluation Tools above
  - [τ-bench](https://www.taubench.com/)

## Changelog

**2026-12-23**
- Updated the mention of LangSmith Deployment to its new name, LangSmith Agent Server (§13, #125)

**2026-11-12**
- Added LangSmith Evaluation (LangChain) under Evaluation Tools, Commercial / Proprietary, per #125. Its docs page (`langsmith/evaluation` in the `langchain-ai/docs` source) is titled "LangSmith Evaluation" and describes offline and online evaluation against datasets. Linked to that docs page, not the marketing page from the issue (`www.langchain.com/langsmith/evaluation`); neither could be loaded from the session that made the change (network policy)
- Found while checking #125, left for the owner: the docs source titles the observability product "LangSmith Observability" (`langsmith/observability.mdx`), while the Observability Tools entry is named "LangSmith". The entry keeps its name pending that call, which also decides how "LangSmith Evaluation" sits beside it
- Left out Insights and Chat (prompt optimization) as separate entries: LangChain's docs present them as parts of LangSmith. Raised LangSmith Engine on #125 rather than decide between its own entry and a sub-bullet here
- Added Harbor to Evaluation Tools, Open Source / Provider-agnostic (#124). Checked 2026-11-12 at its repository (`harbor-framework/harbor`; the old `laude-institute/harbor` URL resolves to the same commit), PyPI record and LICENSE: Apache-2.0; its README calls it a framework "from the creators of Terminal-Bench" for evaluating and optimizing agents and language models, runs agents such as Claude Code, OpenHands and Codex CLI, and runs on sandbox providers such as Daytona and Modal; the README states "Harbor is the official harness for Terminal-Bench-2.0"; latest commit 2026-11-12, latest release 0.25.0 (2026-10-25). The link is the site URL in the repository's CITATION.cff; the site itself was not loaded until 2026-12-23, when it answered at www.harborframework.com
- Listed without a creator, per the owner's decision on 2026-12-23: CITATION.cff and the README's BibTeX credit the "Harbor Framework Team", which repeats the product's name, so `CONTRIBUTING.md`'s rule omits it. No source names an organization: the LICENSE names no copyright holder, `pyproject.toml` lists one individual author (Alex Shaw), and the site, loaded on 2026-12-23, says only "from the makers of terminal-bench"
- Added a cross-reference between Harbor and Terminal-Bench, which already noted in the 2026-09-14 entry that Terminal-Bench 2.0 runs through Harbor. Both entries are in this section, and the pair is not in the site plan's section 7 inventory

**2026-09-15**
- Added the cloud vendors' agent services that fit this section's existing categories, per the owner's direction after the Cloud AI Platforms hub (#96): Amazon Bedrock AgentCore Observability; Foundry Observability (Microsoft); MLflow (Databricks); Amazon Bedrock AgentCore Evaluations; GenAI Evaluation Service (Google). Each name is the vendor's current one, checked at its product or documentation page, and each links there. New categories these vendors would need (tool gateways, managed retrieval, agent memory, policy planes, payments, document parsing) are a separate decision
- Renamed entries to their current official names: Datadog Agent Observability (formerly Datadog LLM Observability; Datadog's page now leads with Agent Observability), Phoenix (Arize), and Weave (Weights & Biases)

**2026-09-14**
- Linked every Landscape entry to its official page, `[Name](url) (Creator)`, for the site's catalog port (#76). A dual-listed product links its hosted service from Commercial and its repository from Open Source. Benchmarks keep name-only attribution and link to their site, dataset or repository. No entries moved
- Bucketed the Benchmarks list under Open Source / Provider-agnostic, per the owner's decision on #67 (D5)
- Found while linking, left for the owner (#76): Mintlify acquired Helicone (March 3, 2026), which now runs in maintenance mode with customers helped to migrate, and no end date; Langfuse has been part of ClickHouse since January 2026; Ragas's maker ExplodingGradients now operates as Vibrant Labs. Entries unchanged pending those calls
- Applied the owner's decisions: Helicone keeps both listings with a maintenance-mode note, since the wind-down hasn't completed (#76); Langfuse is attributed to ClickHouse and Ragas to Vibrant Labs (#76); Arize Phoenix moved to Commercial only, with its Elastic License 2.0 noted, per the rule on #88
- Checked while linking: Arize Phoenix is under the Elastic License 2.0 (source-available); Weights & Biases Weave's SDK is Apache 2.0; promptfoo's acquisition by OpenAI was announced March 9, 2026 as pending closing; Terminal-Bench 2.0 runs through the Harbor framework; τ-bench's site covers its successor, τ²-bench. None changes a placement

**2026-09-13**
- Split out of `ai-agent-ecosystem-v2.19.md` unchanged, when the taxonomy became one file per section. Earlier history is in [changelog.md](changelog.md).
