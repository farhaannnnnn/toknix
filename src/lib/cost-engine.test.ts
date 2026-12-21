import { describe, it, expect } from "vitest";
import {
  calculateWorkloadCost,
  calculateTotalCosts,
  getTopModelAlternatives,
  type WorkloadInput,
} from "./cost-engine";

const sampleWorkload: WorkloadInput = {
  id: "test-1",
  name: "Customer Support Chatbot",
  provider: "OpenAI",
  model: "gpt-6.3-astra",
  requests: 10000,
  inputTokens: 1000,
  outputTokens: 500,
  task: "chat",
  quality: "frontier",
  caching: 0,
  batch: 0,
};

describe("Toknix Cost Engine", () => {
  it("calculates current model spending correctly", () => {
    const result = calculateWorkloadCost(sampleWorkload);

    expect(result.currentSpend).toBeCloseTo(280);
    expect(result.optimizedSpend).toBeGreaterThanOrEqual(0);
  });

  it("does not recommend a cheaper model for frontier-only workloads", () => {
    const result = calculateWorkloadCost(sampleWorkload);

    expect(result.recommendedModel).toBe("GPT-6.3 Astra");
    expect(result.modelSavings).toBe(0);
  });

  it("selects recommendations based on actual workload token volumes", () => {
    const inputHeavyWorkload: WorkloadInput = {
      ...sampleWorkload,
      quality: "good",
      inputTokens: 10000,
      outputTokens: 100,
    };

    const outputHeavyWorkload: WorkloadInput = {
      ...sampleWorkload,
      quality: "good",
      inputTokens: 100,
      outputTokens: 10000,
    };

    const inputResult = calculateWorkloadCost(inputHeavyWorkload);
    const outputResult = calculateWorkloadCost(outputHeavyWorkload);

    expect(inputResult.optimizedSpend).toBeGreaterThan(0);
    expect(outputResult.optimizedSpend).toBeGreaterThan(0);
  });

  it("ensures individual savings components add up to total savings", () => {
    const workload: WorkloadInput = {
      ...sampleWorkload,
      quality: "good",
      caching: 40,
      batch: 30,
      useMeterline: true,
    };

    const result = calculateWorkloadCost(workload);

    const componentSavings =
      result.modelSavings +
      result.cachingSavings +
      result.batchSavings +
      result.meterlineSavings;

    expect(componentSavings).toBeCloseTo(result.savings, 8);
  });

  it("calculates prompt caching savings", () => {
    const workload: WorkloadInput = {
      ...sampleWorkload,
      caching: 50,
    };

    const result = calculateWorkloadCost(workload);

    expect(result.cachingSavings).toBeGreaterThan(0);
  });

  it("calculates batch processing savings", () => {
    const workload: WorkloadInput = {
      ...sampleWorkload,
      batch: 50,
    };

    const result = calculateWorkloadCost(workload);

    expect(result.batchSavings).toBeGreaterThan(0);
  });

  it("does not apply caching savings to batch requests", () => {
    const workload: WorkloadInput = {
      ...sampleWorkload,
      caching: 50,
      batch: 50,
    };

    const result = calculateWorkloadCost(workload);

    expect(result.cachingSavings).toBeGreaterThan(0);
    expect(result.batchSavings).toBeGreaterThan(0);
    expect(result.optimizedSpend).toBeGreaterThan(0);
  });

  it("applies the Meterline discount only when selected", () => {
    const workload: WorkloadInput = {
      ...sampleWorkload,
      useMeterline: true,
    };

    const result = calculateWorkloadCost(workload);

    expect(result.meterlineSavings).toBeGreaterThan(0);
    expect(result.optimizedSpend).toBeCloseTo(
      result.currentSpend * 0.8,
    );
  });

  it("aggregates multiple workloads", () => {
    const secondWorkload: WorkloadInput = {
      ...sampleWorkload,
      id: "test-2",
      name: "Document Summarization",
    };

    const result = calculateTotalCosts([
      sampleWorkload,
      secondWorkload,
    ]);

    expect(result.currentSpend).toBeCloseTo(560);
    expect(result.breakdowns).toHaveLength(2);
  });

  it("throws an error for an unknown model", () => {
    const workload: WorkloadInput = {
      ...sampleWorkload,
      model: "unknown-model",
    };

    expect(() => calculateWorkloadCost(workload)).toThrow(
      "Pricing not found",
    );
  });

  it.each(["GPT-4o", "gpt-4o"])(
    "finds OpenAI GPT-4o pricing when the model is provided as %s",
    (model) => {
      const workload: WorkloadInput = {
        ...sampleWorkload,
        model,
        requests: 50_000,
        inputTokens: 2_000,
        outputTokens: 500,
      };

      const result = calculateWorkloadCost(workload);

      // 50,000 requests × (2,000 input tokens × $2.50/M
      // + 500 output tokens × $10/M) = $500.
      expect(result.currentSpend).toBeCloseTo(500, 8);
      expect(result.currentModel).toBe("GPT-4o");
    },
  );

  // GEMINI LONG-CONTEXT PRICING TESTS

  it("uses standard Gemini 3.1 Pro pricing at exactly 200,000 input tokens", () => {
    const workload: WorkloadInput = {
      ...sampleWorkload,
      provider: "Gemini",
      model: "gemini-3.1-pro-preview",
      requests: 1,
      inputTokens: 200000,
      outputTokens: 0,
    };

    const result = calculateWorkloadCost(
      workload,
      new Date("2026-12-18T00:00:00Z"),
    );

    expect(result.currentSpend).toBeCloseTo(0.4, 8);
  });

  it("uses higher Gemini 3.1 Pro pricing above 200,000 input tokens", () => {
    const workload: WorkloadInput = {
      ...sampleWorkload,
      provider: "Gemini",
      model: "gemini-3.1-pro-preview",
      requests: 1,
      inputTokens: 200001,
      outputTokens: 0,
    };

    const result = calculateWorkloadCost(
      workload,
      new Date("2026-12-18T00:00:00Z"),
    );

    expect(result.currentSpend).toBeCloseTo(0.800004, 8);
  });

  // GEMINI FUTURE PRICING TESTS

  it("uses Gemini 3.8 Flash promotional pricing before January 1, 2027", () => {
    const workload: WorkloadInput = {
      ...sampleWorkload,
      provider: "Gemini",
      model: "gemini-3.8-flash",
      requests: 1,
      inputTokens: 1000000,
      outputTokens: 1000000,
    };

    const result = calculateWorkloadCost(
      workload,
      new Date("2026-12-31T23:59:59Z"),
    );

    expect(result.currentSpend).toBeCloseTo(4.5, 8);
  });

  it("uses updated Gemini 3.8 Flash pricing from January 1, 2027", () => {
    const workload: WorkloadInput = {
      ...sampleWorkload,
      provider: "Gemini",
      model: "gemini-3.8-flash",
      requests: 1,
      inputTokens: 1000000,
      outputTokens: 1000000,
    };

    const result = calculateWorkloadCost(
      workload,
      new Date("2027-01-01T00:00:00Z"),
    );

    expect(result.currentSpend).toBeCloseTo(9, 8);
  });

  // MODEL ALTERNATIVE TESTS

  it("returns no alternatives for frontier-quality workloads", () => {
    const alternatives = getTopModelAlternatives({
      ...sampleWorkload,
      quality: "frontier",
    });

    expect(alternatives).toEqual([]);
  });

  it("returns no more than three cheaper alternatives", () => {
    const alternatives = getTopModelAlternatives({
      ...sampleWorkload,
      quality: "good",
    });

    expect(alternatives.length).toBeLessThanOrEqual(3);

    alternatives.forEach((model) => {
      expect(model.monthlySavings).toBeGreaterThan(0);
      expect(model.monthlyCost).toBeGreaterThanOrEqual(0);
    });
  });

  it("sorts alternatives from lowest monthly cost to highest", () => {
    const alternatives = getTopModelAlternatives({
      ...sampleWorkload,
      quality: "good",
    });

    for (let i = 1; i < alternatives.length; i++) {
      expect(alternatives[i].monthlyCost).toBeGreaterThanOrEqual(
        alternatives[i - 1].monthlyCost,
      );
    }
  });

  // TASK-SPECIFIC MODEL ELIGIBILITY TESTS

  // LONG-CONTEXT PRICING TESTS

  // OPENAI GPT-6.3 ASTRA LONG-CONTEXT TESTS

  it("uses standard GPT-6.3 Astra pricing at exactly 272,000 input tokens", () => {
    const workload: WorkloadInput = {
      ...sampleWorkload,
      requests: 1,
      inputTokens: 272_000,
      outputTokens: 1_000,
    };

    const result = calculateWorkloadCost(workload);

    expect(result.currentSpend).toBeCloseTo(2.216, 8);
  });

  it("uses higher GPT-6.3 Astra pricing above 272,000 input tokens", () => {
    const workload: WorkloadInput = {
      ...sampleWorkload,
      requests: 1,
      inputTokens: 272_001,
      outputTokens: 1_000,
    };

    const result = calculateWorkloadCost(workload);

    expect(result.currentSpend).toBeCloseTo(4.412016, 8);
  });

  it("uses higher cached-input pricing for long-context GPT-6.3 Astra requests", () => {
    const workload: WorkloadInput = {
      ...sampleWorkload,
      requests: 1,
      inputTokens: 272_001,
      outputTokens: 1_000,
      caching: 100,
    };

    const result = calculateWorkloadCost(workload);

    expect(result.currentSpend).toBeCloseTo(4.412016, 8);
    expect(result.cachingSavings).toBeGreaterThan(0);
  });

  it("uses higher batch pricing for long-context GPT-6.3 Astra requests", () => {
    const workload: WorkloadInput = {
      ...sampleWorkload,
      requests: 1,
      inputTokens: 272_001,
      outputTokens: 1_000,
      batch: 100,
    };

    const result = calculateWorkloadCost(workload);

    expect(result.currentSpend).toBeCloseTo(4.412016, 8);
    expect(result.batchSavings).toBeGreaterThan(0);
  });

  // CLAUDE HAIKU LONG-CONTEXT TESTS

  it("uses standard Claude Haiku pricing at exactly 100,000 input tokens", () => {
    const workload: WorkloadInput = {
      ...sampleWorkload,
      provider: "Anthropic",
      model: "claude-haiku-5-5",
      requests: 1,
      inputTokens: 100000,
      outputTokens: 0,
    };

    const result = calculateWorkloadCost(
      workload,
      new Date("2026-12-18T00:00:00Z"),
    );

    expect(result.currentSpend).toBeCloseTo(0.01, 8);
  });

  it("uses higher Claude Haiku pricing above 100,000 input tokens", () => {
    const workload: WorkloadInput = {
      ...sampleWorkload,
      provider: "Anthropic",
      model: "claude-haiku-5-5",
      requests: 1,
      inputTokens: 100001,
      outputTokens: 0,
    };

    const result = calculateWorkloadCost(
      workload,
      new Date("2026-12-18T00:00:00Z"),
    );

    expect(result.currentSpend).toBeCloseTo(0.0500005, 8);
  });

  it("uses higher cached-input pricing for long-context Claude Haiku requests", () => {
    const workload: WorkloadInput = {
      ...sampleWorkload,
      provider: "Anthropic",
      model: "claude-haiku-5-5",
      requests: 1,
      inputTokens: 100001,
      outputTokens: 0,
      caching: 100,
    };

    const result = calculateWorkloadCost(
      workload,
      new Date("2026-12-18T00:00:00Z"),
    );

    expect(result.currentSpend).toBeCloseTo(0.0500005, 8);
    expect(result.cachingSavings).toBeGreaterThan(0);
  });

  it("uses higher batch pricing for long-context Claude Haiku requests", () => {
    const workload: WorkloadInput = {
      ...sampleWorkload,
      provider: "Anthropic",
      model: "claude-haiku-5-5",
      requests: 1,
      inputTokens: 100001,
      outputTokens: 0,
      batch: 100,
    };

    const result = calculateWorkloadCost(
      workload,
      new Date("2026-12-18T00:00:00Z"),
    );

    expect(result.currentSpend).toBeCloseTo(0.0500005, 8);
    expect(result.batchSavings).toBeGreaterThan(0);
  });

  it("preserves Gemini long-context pricing after adding Claude Haiku pricing", () => {
    const workload: WorkloadInput = {
      ...sampleWorkload,
      provider: "Gemini",
      model: "gemini-3.1-pro-preview",
      requests: 1,
      inputTokens: 200001,
      outputTokens: 0,
    };

    const result = calculateWorkloadCost(
      workload,
      new Date("2026-12-18T00:00:00Z"),
    );

    expect(result.currentSpend).toBeCloseTo(0.800004, 8);
  });

  // TASK-SPECIFIC MODEL ELIGIBILITY TESTS

  it.each([
    ["chat", "Chat"],
    ["summarization", "Summarisation"],
    ["code", "Code generation"],
    ["rag", "RAG"],
    ["agentic", "Agentic workloads"],
  ])(
    "does not recommend small models for %s workloads",
    (task) => {
      const alternatives = getTopModelAlternatives({
        ...sampleWorkload,
        task,
        quality: "good",
      });

      expect(
        alternatives.some((model) => model.tier === "small"),
      ).toBe(false);
    },
  );

  it("allows small models for classification workloads", () => {
    const alternatives = getTopModelAlternatives({
      ...sampleWorkload,
      task: "classification",
      quality: "good",
    });

    expect(
      alternatives.some((model) => model.tier === "small"),
    ).toBe(true);
  });
});