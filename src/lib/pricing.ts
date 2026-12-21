export type ModelPricing = {
  id: string;
  name: string;
  provider: string;

  // USD per million tokens
  inputPrice: number;
  outputPrice: number;

  // Cached input token price, when published
  cachedInputPrice?: number;

  // Explicit batch prices, when published
  batchInputPrice?: number;
  batchOutputPrice?: number;

  // Optional pricing for requests above a context threshold
  longContextPricing?: {
    threshold: number;
    inputPrice: number;
    outputPrice: number;
    cachedInputPrice?: number;
    batchInputPrice?: number;
    batchOutputPrice?: number;
  };

  // Optional future pricing changes
  futurePricing?: {
    effectiveFrom: string;
    inputPrice: number;
    outputPrice: number;
    cachedInputPrice?: number;
    batchInputPrice?: number;
    batchOutputPrice?: number;
  };

  // Toknix's own quality classification, not a provider guarantee
  tier: "frontier" | "mid" | "small";

  source: string;
  lastVerified: string;
  notes?: string;
};

export const pricingCatalog: ModelPricing[] = [
  // ==========================================
  // OPENAI
  // ==========================================

  {
    id: "gpt-6.3-astra",
    name: "GPT-6.3 Astra",
    provider: "OpenAI",
    inputPrice: 8,
    outputPrice: 40,
    cachedInputPrice: 0.4,
    batchInputPrice: 4,
    batchOutputPrice: 20,
    longContextPricing: {
  threshold: 272_000,
  inputPrice: 16,
  outputPrice: 60,
  cachedInputPrice: 0.8,
  batchInputPrice: 8,
  batchOutputPrice: 30,
},
    tier: "frontier",
    source: "https://developers.openai.com/api/docs/pricing",
    lastVerified: "2026-12-17",
  },
  {
    id: "gpt-6.2-sol",
    name: "GPT-6.2 Sol",
    provider: "OpenAI",
    inputPrice: 2,
    outputPrice: 10,
    cachedInputPrice: 0.1,
    batchInputPrice: 1,
    batchOutputPrice: 5,
    longContextPricing: {
  threshold: 272_000,
  inputPrice: 4,
  outputPrice: 15,
  cachedInputPrice: 0.2,
  batchInputPrice: 2,
  batchOutputPrice: 7.5,
},
    tier: "mid",
    source: "https://developers.openai.com/api/docs/pricing",
    lastVerified: "2026-12-17",
  },
  {
    id: "gpt-6.1-terra",
    name: "GPT-6.1 Terra",
    provider: "OpenAI",
    inputPrice: 1,
    outputPrice: 5,
    cachedInputPrice: 0.05,
    batchInputPrice: 0.5,
    batchOutputPrice: 2.5,
    longContextPricing: {
  threshold: 272_000,
  inputPrice: 2,
  outputPrice: 7.5,
  cachedInputPrice: 0.1,
  batchInputPrice: 1,
  batchOutputPrice: 3.75,
},
    tier: "mid",
    source: "https://developers.openai.com/api/docs/pricing",
    lastVerified: "2026-12-17",
  },
  {
    id: "gpt-6-luna",
    name: "GPT-6 Luna",
    provider: "OpenAI",
    inputPrice: 0.1,
    outputPrice: 0.5,
    cachedInputPrice: 0.01,
    batchInputPrice: 0.05,
    batchOutputPrice: 0.25,
    longContextPricing: {
  threshold: 272_000,
  inputPrice: 0.2,
  outputPrice: 0.75,
  cachedInputPrice: 0.02,
  batchInputPrice: 0.1,
  batchOutputPrice: 0.375,
},
    tier: "small",
    source: "https://developers.openai.com/api/docs/pricing",
    lastVerified: "2026-12-17",
  },
  {
  id: "gpt-4o",
  name: "GPT-4o",
  provider: "OpenAI",
  inputPrice: 2.5,
  outputPrice: 10,
  cachedInputPrice: 1.25,
  batchInputPrice: 1.25,
  batchOutputPrice: 5,
  tier: "frontier",
  source: "https://developers.openai.com/api/docs/models/gpt-4o",
  lastVerified: "2026-12-21",
  notes: "Deprecated model. Retained for existing workload cost calculations.",
},

  // ==========================================
  // ANTHROPIC
  // ==========================================

  {
    id: "claude-opus-5-5",
    name: "Claude Opus 5.5",
    provider: "Anthropic",
    inputPrice: 4,
    outputPrice: 20,
    batchInputPrice: 2,
    batchOutputPrice: 10,
    cachedInputPrice: 0.2,
    tier: "frontier",
    source: "https://platform.claude.com/docs/en/about-claude/pricing",
    lastVerified: "2026-12-18",
  },
  {
    id: "claude-sonnet-5-5",
    name: "Claude Sonnet 5.5",
    provider: "Anthropic",
    inputPrice: 2,
    outputPrice: 10,
    cachedInputPrice: 0.1,
    batchInputPrice: 1,
    batchOutputPrice: 5,
    tier: "mid",
    source: "https://platform.claude.com/docs/en/about-claude/pricing",
    lastVerified: "2026-12-18",
  },
  {
  id: "claude-haiku-5-5",
  name: "Claude Haiku 5.5",
  provider: "Anthropic",
  inputPrice: 0.1,
  outputPrice: 0.5,
  cachedInputPrice: 0.01,
  batchInputPrice: 0.05,
  batchOutputPrice: 0.25,
  longContextPricing: {
    threshold: 100_000,
    inputPrice: 0.5,
    outputPrice: 2.5,
    cachedInputPrice: 0.05,
    batchInputPrice: 0.25,
    batchOutputPrice: 1.25,
  },
  tier: "small",
  source: "https://platform.claude.com/docs/en/about-claude/pricing",
  lastVerified: "2026-12-18",
  notes:
    "Prices depend on prompt length. Above 100K input tokens, higher rates apply to the entire request, including cached input. Batch pricing is 50% of standard rates.",
},

  // ==========================================
  // GOOGLE GEMINI
  // ==========================================

  {
    id: "gemini-3.1-pro-preview",
    name: "Gemini 3.1 Pro Preview",
    provider: "Gemini",
    inputPrice: 2,
    outputPrice: 12,
    cachedInputPrice: 0.2,
    batchInputPrice: 1,
    batchOutputPrice: 6,
    tier: "frontier",
    source: "https://ai.google.dev/gemini-api/docs/pricing",
    lastVerified: "2026-12-17",
    notes:
      "Prices apply to prompts up to 200K tokens. Larger prompts use higher rates.",
    longContextPricing: {
      threshold: 200_000,
      inputPrice: 4,
      outputPrice: 18,
      cachedInputPrice: 0.4,
      batchInputPrice: 2,
      batchOutputPrice: 9,
    },
  },
  {
    id: "gemini-3.8-flash",
    name: "Gemini 3.8 Flash",
    provider: "Gemini",
    inputPrice: 0.75,
    outputPrice: 3.75,
    cachedInputPrice: 0.075,
    batchInputPrice: 0.375,
    batchOutputPrice: 1.875,
    tier: "mid",
    source: "https://ai.google.dev/gemini-api/docs/pricing",
    lastVerified: "2026-12-17",
    notes:
      "Promotional rates through 2026-12-31. From 2027-01-01, input, output, cached-input and batch rates double. Cache storage is charged separately.",
    futurePricing: {
      effectiveFrom: "2027-01-01",
      inputPrice: 1.5,
      outputPrice: 7.5,
      cachedInputPrice: 0.15,
      batchInputPrice: 0.75,
      batchOutputPrice: 3.75,
    },
  },

  // ==========================================
  // MISTRAL
  // ==========================================

  {
    id: "mistral-large-4",
    name: "Mistral Large 4",
    provider: "Mistral",
    inputPrice: 0.7,
    outputPrice: 2.1,
    cachedInputPrice: 0.07,
    tier: "frontier",
    source: "https://docs.mistral.ai/inference/pricing",
    lastVerified: "2026-12-17",
  },
  {
    id: "mistral-small-4",
    name: "Mistral Small 4",
    provider: "Mistral",
    inputPrice: 0.15,
    outputPrice: 0.6,
    tier: "mid",
    source: "https://docs.mistral.ai/inference/pricing",
    lastVerified: "2026-12-17",
    notes: "No cached-input price included in this catalogue.",
  },
  {
  id: "ministral-3-3b",
  name: "Ministral 3 3B",
  provider: "Mistral",
  inputPrice: 0.1,
  outputPrice: 0.1,
  tier: "small",
  source: "https://docs.mistral.ai/inference/pricing",
  lastVerified: "2026-12-18",
  notes: "No cached-input price published in the current official pricing catalogue.",
},

  // ==========================================
  // DEEPSEEK
  // ==========================================

  {
    id: "deepseek-v4-pro",
    name: "DeepSeek V4 Pro",
    provider: "DeepSeek",
    inputPrice: 1.32,
    outputPrice: 3.96,
    cachedInputPrice: 0.044,
    tier: "frontier",
    source: "https://api-docs.deepseek.com/quick_start/pricing/",
    lastVerified: "2026-12-17",
    notes: "Peak-hour rates. Off-peak rates are 50% lower.",
  },
  {
    id: "deepseek-flash",
    name: "DeepSeek V4.1 Flash",
    provider: "DeepSeek",
    inputPrice: 0.3,
    outputPrice: 1.2,
    cachedInputPrice: 0.006,
    tier: "small",
    source: "https://api-docs.deepseek.com/quick_start/pricing/",
    lastVerified: "2026-12-17",
    notes:
      "Peak-hour rates. Off-peak rates are 50% lower. API model ID: deepseek-flash.",
  },

  // ==========================================
  // GROQ HOSTED OPEN-WEIGHT MODELS
  // ==========================================

  {
    id: "openai/gpt-oss-120b",
    name: "GPT-OSS 120B",
    provider: "Groq",
    inputPrice: 0.33,
    outputPrice: 0.71,
    cachedInputPrice: 0.17,
    tier: "frontier",
    source: "https://console.groq.com/docs/models",
    lastVerified: "2026-12-17",
    notes:
      "Hosted open-weight model. Published cached-input price is $0.17 per million tokens.",
  },
  {
    id: "openai/gpt-oss-20b",
    name: "GPT-OSS 20B",
    provider: "Groq",
    inputPrice: 0.17,
    outputPrice: 0.36,
    cachedInputPrice: 0.09,
    tier: "small",
    source: "https://console.groq.com/docs/models",
    lastVerified: "2026-12-17",
    notes:
      "Hosted open-weight model. Published cached-input price is $0.09 per million tokens.",
  },
];