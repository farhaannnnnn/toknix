import { z } from "zod";

const MAX_WORKLOADS = 8;

export const providerSchema = z.enum([
  "OpenAI",
  "Anthropic",
  "Gemini",
  "Mistral",
  "DeepSeek",
  "Groq",
]);

export const taskSchema = z.enum([
  "chat",
  "classification",
  "summarization",
  "code",
  "rag",
  "agentic",
]);

export const qualitySchema = z.enum([
  "frontier",
  "good",
  "cheapest",
]);

export const parsedWorkloadSchema = z.object({
  name: z.string().min(1).max(100),
  provider: providerSchema,
  model: z.string().min(1).max(100),
  requests: z.number().int().min(1).max(1_000_000_000),
  inputTokens: z.number().int().min(1).max(10_000_000),
  outputTokens: z.number().int().min(1).max(10_000_000),
  task: taskSchema,
  quality: qualitySchema,
  caching: z.number().min(0).max(100),
  batch: z.number().min(0).max(100),
  inferredFields: z.array(z.string()),
  assumptions: z.array(z.string()),
});

export const parsedResponseSchema = z.object({
  workloads: z
    .array(parsedWorkloadSchema)
    .min(1)
    .max(MAX_WORKLOADS),
});

// JSON Schema supplied directly to Gemini.
export const geminiResponseSchema = {
  type: "OBJECT",
  properties: {
    workloads: {
      type: "ARRAY",
      minItems: 1,
      maxItems: MAX_WORKLOADS,
      items: {
        type: "OBJECT",
        properties: {
          name: { type: "STRING" },
          provider: {
            type: "STRING",
            enum: ["OpenAI", "Anthropic", "Gemini", "Mistral", "DeepSeek", "Groq"],
          },
          model: { type: "STRING" },
          requests: { type: "INTEGER" },
          inputTokens: { type: "INTEGER" },
          outputTokens: { type: "INTEGER" },
          task: {
            type: "STRING",
            enum: ["chat", "classification", "summarization", "code", "rag", "agentic"],
          },
          quality: {
            type: "STRING",
            enum: ["frontier", "good", "cheapest"],
          },
          caching: { type: "NUMBER" },
          batch: { type: "NUMBER" },
          inferredFields: {
            type: "ARRAY",
            items: { type: "STRING" },
          },
          assumptions: {
            type: "ARRAY",
            items: { type: "STRING" },
          },
        },
        required: [
          "name",
          "provider",
          "model",
          "requests",
          "inputTokens",
          "outputTokens",
          "task",
          "quality",
          "caching",
          "batch",
          "inferredFields",
          "assumptions",
        ],
      },
    },
  },
  required: ["workloads"],
};

export function validateParsedWorkloads(input: unknown) {
  const normalizedOutput = Array.isArray(input)
    ? { workloads: input }
    : input;

  return parsedResponseSchema.safeParse(normalizedOutput);
}