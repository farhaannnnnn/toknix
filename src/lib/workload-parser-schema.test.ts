import { describe, it, expect } from "vitest";
import { validateParsedWorkloads } from "./workload-parser-schema";

describe("AI workload parser validation", () => {
  const validWorkload = {
    name: "Customer Support Chat",
    provider: "OpenAI",
    model: "GPT-6.3 Astra",
    requests: 10000,
    inputTokens: 1000,
    outputTokens: 500,
    task: "chat",
    quality: "good",
    caching: 20,
    batch: 0,
    inferredFields: ["caching"],
    assumptions: ["Default request volume assumed"],
  };

  it("accepts valid AI output returned as an array", () => {
    const result = validateParsedWorkloads([validWorkload]);

    expect(result.success).toBe(true);

    if (result.success) {
      expect(result.data.workloads).toHaveLength(1);
      expect(result.data.workloads[0].provider).toBe("OpenAI");
    }
  });

  it("rejects invalid AI-generated workload data", () => {
    const invalidWorkload = {
      ...validWorkload,
      provider: "UnknownProvider",
      requests: "ten thousand",
    };

    const result = validateParsedWorkloads([invalidWorkload]);

    expect(result.success).toBe(false);
  });
});