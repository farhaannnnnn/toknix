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

export function validateParsedWorkloads(input: unknown) {
  const normalizedOutput = Array.isArray(input)
    ? { workloads: input }
    : input;

  return parsedResponseSchema.safeParse(normalizedOutput);
}