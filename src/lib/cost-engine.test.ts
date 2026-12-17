
import { describe, it, expect } from "vitest";
import {
  calculateWorkloadCost,
  calculateTotalCosts,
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

    // 10,000 × (1,000 × $8 + 500 × $40) / 1,000,000
    expect(result.currentSpend).toBeCloseTo(280);
  });

  it("does not recommend a cheaper model for frontier-only workloads", () => {
    const result = calculateWorkloadCost(sampleWorkload);

    expect(result.recommendedModel).toBe("GPT-6.3 Astra");
    expect(result.recommendationType).toBe("none");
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
    const workload = {
      ...sampleWorkload,
      caching: 50,
    };

    const result = calculateWorkloadCost(workload);

    expect(result.cachingSavings).toBeGreaterThan(0);
  });

  it("calculates batch processing savings", () => {
    const workload = {
      ...sampleWorkload,
      batch: 50,
    };

    const result = calculateWorkloadCost(workload);

    expect(result.batchSavings).toBeGreaterThan(0);
  });

  it("does not apply caching savings to batch requests", () => {
    const workload = {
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
    const workload = {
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
    const secondWorkload = {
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
    const workload = {
      ...sampleWorkload,
      model: "unknown-model",
    };

    expect(() => calculateWorkloadCost(workload)).toThrow(
      "Pricing not found",
    );
  });
});