# Toknix Model Quality Tiers

## 1. Purpose

Toknix uses task-specific quality requirements to identify cheaper LLM alternatives without blindly recommending the lowest-priced model.

A model that works well for classification may not be suitable for complex reasoning or agentic workflows. Recommendations therefore consider workload type, quality requirements, model capabilities, and pricing.

The tiers below represent product-selection guidelines, not guaranteed benchmark rankings.

## 2. Quality Tiers

| Tier | Description | Suitable Workloads |
|---|---|---|
| Frontier | Prioritizes advanced reasoning, reliability, and complex task performance. | Complex chat, advanced coding, agentic workflows |
| Good Enough | Balances output quality, latency, and cost. | Summarization, RAG, standard chat, extraction |
| Cheapest That Works | Prioritizes low cost for tasks with predictable outputs and lower complexity. | Classification, simple extraction, basic summarization |

A lower-cost model is recommended only when it satisfies the workload's minimum quality requirement.

## 3. Task-Specific Model Selection

### Chat and Conversational Workloads

Conversational workloads vary in complexity.

- Frontier: Use higher-capability models when responses require complex reasoning or nuanced instructions.
- Good Enough: Use capable mid-tier models for standard customer support and general conversations.
- Cheapest That Works: Use smaller models for simple FAQ responses and predictable interactions.

### Classification and Information Extraction

These workloads generally have structured outputs and clearly defined objectives.

- Frontier: Use advanced models for ambiguous or complex extraction.
- Good Enough: Use mid-tier models for normal document classification and structured extraction.
- Cheapest That Works: Prefer smaller models when schemas, categories, and expected outputs are straightforward.

### Summarization

Summarization quality depends on document length, complexity, and required detail.

- Frontier: Suitable for complex documents requiring nuanced interpretation.
- Good Enough: Suitable for routine meeting notes, support conversations, and document summaries.
- Cheapest That Works: Suitable for short, repetitive, and well-structured content.

### Code Generation

Code generation requires attention to correctness, reasoning, and the complexity of the requested implementation.

- Frontier: Suitable for complex code generation, debugging, and architectural reasoning.
- Good Enough: Suitable for routine development tasks and smaller code changes.
- Cheapest That Works: Suitable for simple boilerplate and repetitive code generation when verified by tests.

### Retrieval-Augmented Generation (RAG)

RAG workloads combine retrieved information with answer generation.

- Frontier: Suitable for complex questions requiring multi-document reasoning.
- Good Enough: Suitable for standard question answering grounded in retrieved context.
- Cheapest That Works: Suitable for simple factual retrieval with constrained answers.

### Agentic and Multi-Step Workflows

Agentic workflows involve multiple reasoning steps and sometimes tool usage.

- Frontier: Suitable for complex planning, tool selection, and multi-step execution.
- Good Enough: Suitable for bounded workflows with predictable steps.
- Cheapest That Works: Suitable only for simple, constrained workflows where failures are inexpensive and recoverable.

## 4. Supported Provider Catalog

Toknix currently includes models from six provider groups.

| Provider | Models in the Catalog |
|---|---|
| OpenAI | GPT-6.3 Astra, GPT-6.2 Sol, GPT-6.1 Terra, GPT-6 Luna |
| Anthropic | Claude Opus 5.5, Claude Sonnet 5.5, Claude Haiku 5.5 |
| Google Gemini | Gemini 3.1 Pro Preview, Gemini 3.8 Flash |
| Mistral | Mistral Large 4, Mistral Small 4, Ministral 3 3B |
| DeepSeek | DeepSeek V4 Pro, DeepSeek V4.1 Flash |
| Groq | GPT-OSS 120B, GPT-OSS 20B |

Model availability and pricing should be checked against the official provider documentation before production use.

## 5. Recommendation Methodology

Toknix follows these principles when generating recommendations:

1. Identify the workload task type.
2. Read the user's minimum quality requirement.
3. Filter out models that are not eligible for that task and quality tier.
4. Compare eligible models using the pricing catalog.
5. Estimate the cost difference using the workload's input and output token volumes.
6. Consider supported optimization techniques such as prompt caching and batch processing.
7. Present eligible alternatives with estimated savings and an explanation.

The cost engine is deterministic. It does not ask an LLM to decide which recommendation is cheapest.

## 6. Evidence and Limitations

Model selection is informed by publicly available provider documentation, model capabilities, and benchmark resources.

Relevant resources include:

- OpenAI: https://developers.openai.com/api/docs/guides/model-selection
- Anthropic: https://docs.anthropic.com/
- Google Gemini: https://ai.google.dev/gemini-api/docs
- Mistral: https://docs.mistral.ai/
- DeepSeek: https://api-docs.deepseek.com/
- Groq: https://console.groq.com/docs/models
- Artificial Analysis: https://artificialanalysis.ai/

Benchmarks are useful indicators but do not guarantee performance on a particular customer's workload.

Actual quality depends on prompts, context length, output constraints, evaluation criteria, and application design.

Toknix does not claim that a cheaper model is universally equivalent to a more capable model. Users should validate recommendations against representative production examples before switching models.