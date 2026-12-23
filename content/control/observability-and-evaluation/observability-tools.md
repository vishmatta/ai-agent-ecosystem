---
title: Observability Tools
type: landscape
tags:
  - Governance
---

## Commercial / Proprietary

- [LangSmith](https://www.langchain.com/langsmith/observability) (LangChain)
  - LangSmith Evaluation is listed in [[control/observability-and-evaluation/evaluation-tools|Evaluation Tools]], and LangSmith Agent Server in the [[run/agent-operations/landscape|Operations and Deployment Landscape]]
- [Braintrust](https://www.braintrust.dev/)
- [Weave](https://wandb.ai/site/weave/) (Weights & Biases)
- [Datadog Agent Observability](https://www.datadoghq.com/product/llm-observability/)
  - Formerly Datadog LLM Observability
- [Honeycomb](https://www.honeycomb.io/use-cases/agent-observability)
- [Langfuse](https://langfuse.com/) (ClickHouse)
  - Hosted commercial layer under the same brand as the open-source core (see Open Source)
- [Helicone](https://www.helicone.ai/)
  - Hosted commercial layer under the same brand as the open-source core (see Open Source)
  - A separate product from Helicone AI Gateway, listed in [[connect/model-infrastructure/routers-gateways-and-proxies|Model Routers, Gateways and Proxies]]: one company, two product lines under one brand. This entry is the original observability and logging product; the Gateway is a routing and fallback product added later
  - [Acquired by Mintlify](https://www.helicone.ai/blog/joining-mintlify), March 2026; in maintenance mode, with customers encouraged to migrate
- [Arize AX](https://arize.com/)
  - Commercial platform under a separate brand name, built on Phoenix
- [Phoenix](https://phoenix.arize.com/) (Arize)
  - Self-hostable, but source-available under the Elastic License 2.0, not open source
  - Commercial platform available under a separate brand, Arize AX
- [Fiddler AI](https://www.fiddler.ai/)
  - Positions itself as a control plane across agents built on any framework: telemetry, evaluation, monitoring, and policy enforcement in one layer
- [Amazon Bedrock AgentCore Observability](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability.html)
- [Foundry Observability](https://learn.microsoft.com/en-us/azure/foundry/concepts/observability) (Microsoft)
  - Tracing, monitoring, and evaluation for agents and models
- [MLflow](https://www.databricks.com/product/managed-mlflow) (Databricks)
  - Hosted as Managed MLflow on Databricks (see Open Source)

## Open Source / Provider-agnostic

- [Langfuse](https://github.com/langfuse/langfuse) (ClickHouse)
  - Self-hostable core, with a commercial layer under the same brand (see Commercial)
- [Helicone](https://github.com/Helicone/helicone)
  - Self-hostable core, with a commercial layer under the same brand (see Commercial)
  - Distinct from Helicone AI Gateway, listed in [[connect/model-infrastructure/routers-gateways-and-proxies|Model Routers, Gateways and Proxies]]
  - Acquired by Mintlify, March 2026; in maintenance mode, with customers encouraged to migrate
- [MLflow](https://mlflow.org/) (Databricks)
  - Self-hostable open-source core; hosted commercially as Managed MLflow (see Commercial)

## Legacy / Decommissioned

No legacy or decommissioned observability tools are catalogued in this category.
