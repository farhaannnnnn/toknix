# Model Quality and Eligibility Policy

## 1. Purpose

Toknix recommends lower-cost models only when they satisfy the workload's configured task and quality requirements.

A lower price or smaller model tier does not establish equivalent output quality. Recommendations are estimates based on published evidence and conservative product rules, not guarantees.

## 2. Quality preferences

| User preference | Recommendation policy |
|---|---|
| Frontier | Keep the current model. Do not automatically downgrade. |
| Good enough | Consider frontier and mid-tier models. Small models require task-specific evidence. |
| Cheapest that works | Consider the lowest-cost models that pass the task-specific eligibility rules. |

## 3. Task-specific eligibility

| Task | Frontier | Mid | Small | Reasoning |
|---|---|---|---|---|
| Chat / Conversation | Eligible | Eligible | Conditional | Small models may work for simple, repetitive conversations but need validation. |
| Classification / Extraction | Eligible | Eligible | Eligible with validation | Structured, bounded tasks can often be evaluated using accuracy and schema compliance. |
| Summarisation | Eligible | Eligible | Conditional | Performance depends on document length, factual consistency and information retention. |
| Code Generation | Eligible | Conditional | Not automatically eligible | Code must be evaluated through execution and tests, not general language benchmarks alone. |
| RAG / Q&A | Eligible | Conditional | Not automatically eligible | Grounded answer accuracy, retrieval context and citation correctness matter. |
| Agentic / Multi-step | Eligible | Conditional | Not automatically eligible | Tool selection, tool-call accuracy and multi-step completion must be evaluated. |

Conditional means the model should not be recommended solely because of its tier. Relevant benchmark evidence or workload-specific evaluation is required.

## 4. Evidence required by task

| Task | Relevant evaluation evidence |
|---|---|
| Chat | Human preference evaluations, instruction following and task-specific quality tests |
| Classification / Extraction | Accuracy, precision, recall, F1 and structured-output validity |
| Summarisation | Factual consistency, coverage, relevance and human evaluation |
| Code Generation | SWE-bench, LiveCodeBench, execution success and repository-specific tests |
| RAG / Q&A | Answer correctness, faithfulness, context relevance and citation accuracy |
| Agentic / Multi-step | Tool-call accuracy, task completion rate and multi-step reliability |

A benchmark score is meaningful only when its dataset, evaluation method, model version and testing setup are understood.

## 5. Recommendation safeguards

1. Never treat model size or provider tier as proof of equivalent quality.
2. Do not recommend a downgrade for frontier-quality workloads.
3. Do not automatically recommend small models for code, RAG or agentic workloads.
4. Consider context length, structured output and tool-calling requirements.
5. Compare models using the same workload assumptions.
6. Show estimated savings separately from quality claims.
7. Encourage users to validate recommendations against representative production examples.
8. If sufficient evidence is unavailable, retain the current model rather than making an unsupported recommendation.

## 6. Benchmark limitations

Public benchmarks are useful indicators, not guarantees of production performance.

Results can vary because of:
- Prompt design
- Model version
- Evaluation harness
- Sampling settings
- Context length
- Tool availability
- Dataset contamination
- Workload complexity

Toknix must not claim that two models are equivalent merely because they belong to the same tier.

## 7. Sources and evaluation references

- Microsoft Foundry: Model Benchmarks and Leaderboards.
- Google DeepMind: Gemini Model Cards and Evaluation Methodology.
- Anthropic: System Cards.
- SWE-bench: Software engineering task evaluation.
- LiveCodeBench: Contamination-resistant coding evaluation.
- RAGAS: Evaluation framework for retrieval-augmented generation.

## 8. Current implementation status

The current cost engine uses conservative task-based tier restrictions.

These restrictions are preliminary product assumptions. They must not be represented as benchmark-verified model equivalence.

Future improvements should include:
- Model-specific benchmark evidence.
- Versioned evaluation records.
- Workload-specific quality validation.
- Clear explanations when evidence is incomplete.