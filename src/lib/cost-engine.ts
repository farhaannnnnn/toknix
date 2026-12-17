import { pricingCatalog, type ModelPricing } from "./pricing";

export type WorkloadInput = {
  id: string;
  name: string;
  provider: string;
  model: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
  task: string;
  quality: "frontier" | "good" | "cheap" | string;
  caching: number;
  batch: number;
  useMeterline?: boolean;
};

export type CostBreakdown = {
  currentSpend: number;
  optimizedSpend: number;
  savings: number;
  savingsPercentage: number;
  annualSavings: number;
  modelSavings: number;
  cachingSavings: number;
  batchSavings: number;
  meterlineSavings: number;
  currentModel: string;
  recommendedModel: string;
  recommendationType: "downgrade" | "routing" | "none";
  explanation: string;
};

const MILLION = 1_000_000;
const METERLINE_DISCOUNT = 0.2;

type TaskType =
  | "chat"
  | "classification"
  | "summarization"
  | "code"
  | "rag"
  | "agentic";

type QualityTier = ModelPricing["tier"];

// --------------------------------------------------
// INPUT NORMALISATION
// --------------------------------------------------

function normalizeTask(task: string): TaskType {
  const value = task.toLowerCase();

  if (value.includes("classif") || value.includes("extract")) {
    return "classification";
  }

  if (value.includes("summar")) {
    return "summarization";
  }

  if (value.includes("code")) {
    return "code";
  }

  if (value.includes("rag") || value.includes("q&a")) {
    return "rag";
  }

  if (value.includes("agent")) {
    return "agentic";
  }

  return "chat";
}

function normalizeQuality(quality: string): string {
  const value = quality.toLowerCase();

  if (value.includes("frontier")) return "frontier";

  if (
    value.includes("cheap") ||
    value.includes("cheapest")
  ) {
    return "cheap";
  }

  return "good";
}

function clampPercentage(value: number): number {
  if (!Number.isFinite(value)) return 0;

  return Math.min(100, Math.max(0, value));
}

// --------------------------------------------------
// MODEL LOOKUP
// --------------------------------------------------

function findModel(
  provider: string,
  model: string,
): ModelPricing | undefined {
  return pricingCatalog.find(
    (item) =>
      item.provider.toLowerCase() === provider.toLowerCase() &&
      (item.id.toLowerCase() === model.toLowerCase() ||
        item.name.toLowerCase() === model.toLowerCase()),
  );
}

// --------------------------------------------------
// TASK-AWARE QUALITY RULES
// --------------------------------------------------

function getAllowedTiers(
  quality: string,
  task: string,
): QualityTier[] {
  const normalizedQuality = normalizeQuality(quality);
  const normalizedTask = normalizeTask(task);

  // Frontier quality never permits a downgrade
  if (normalizedQuality === "frontier") {
    return ["frontier"];
  }

  // Conservative task-specific restrictions.
  // These are Toknix product assumptions, not benchmark guarantees.
  const taskTiers: Record<TaskType, QualityTier[]> = {
    chat: ["frontier", "mid", "small"],

    classification: ["frontier", "mid", "small"],

    summarization: ["frontier", "mid", "small"],

    code: ["frontier", "mid"],

    rag: ["frontier", "mid"],

    agentic: ["frontier", "mid"],
  };

  const allowed = taskTiers[normalizedTask];

  // Good enough: use any tier allowed for the task.
  if (normalizedQuality === "good") {
    return allowed;
  }

  // Cheapest that works:
  // Prefer small models where permitted.
  if (allowed.includes("small")) {
    return ["small"];
  }

  // For more demanding tasks, mid is the lowest permitted tier.
  return ["mid"];
}

// --------------------------------------------------
// COST CALCULATIONS
// --------------------------------------------------

function calculateStandardCost(
  model: ModelPricing,
  requests: number,
  inputTokens: number,
  outputTokens: number,
): number {
  return (
    (requests * inputTokens * model.inputPrice) / MILLION +
    (requests * outputTokens * model.outputPrice) / MILLION
  );
}

function calculateOptimizedUsageCost(
  model: ModelPricing,
  workload: WorkloadInput,
) {
  const requests = Math.max(0, workload.requests);
  const inputTokens = Math.max(0, workload.inputTokens);
  const outputTokens = Math.max(0, workload.outputTokens);

  const batchShare = clampPercentage(workload.batch) / 100;
  const cachingShare = clampPercentage(workload.caching) / 100;

  // Split requests into separate groups.
  // Caching is applied only to synchronous requests.
  // Batch requests are never counted again for caching.

  const batchRequests = requests * batchShare;
  const synchronousRequests = requests - batchRequests;

  const hasBatchPricing =
    model.batchInputPrice !== undefined &&
    model.batchOutputPrice !== undefined;

  const batchInputPrice = hasBatchPricing
    ? model.batchInputPrice!
    : model.inputPrice;

  const batchOutputPrice = hasBatchPricing
    ? model.batchOutputPrice!
    : model.outputPrice;

  // Batch processing cost
  const batchCost =
    (batchRequests *
      (inputTokens * batchInputPrice +
        outputTokens * batchOutputPrice)) /
    MILLION;

  // Synchronous input tokens
  const cachedInputTokens =
    synchronousRequests * inputTokens * cachingShare;

  const regularInputTokens =
    synchronousRequests * inputTokens * (1 - cachingShare);

  const synchronousInputCost =
    (regularInputTokens * model.inputPrice) / MILLION;

  const cachedInputCost =
    (cachedInputTokens *
      (model.cachedInputPrice ?? model.inputPrice)) /
    MILLION;

  // Synchronous output tokens
  const synchronousOutputCost =
    (synchronousRequests * outputTokens * model.outputPrice) /
    MILLION;

  // Actual savings from caching
  const cachingSavings =
    model.cachedInputPrice !== undefined
      ? (cachedInputTokens *
          (model.inputPrice - model.cachedInputPrice)) /
        MILLION
      : 0;

  // Actual savings from batch processing
  const batchSavings = hasBatchPricing
    ? (batchRequests *
        (inputTokens * (model.inputPrice - batchInputPrice) +
          outputTokens * (model.outputPrice - batchOutputPrice))) /
      MILLION
    : 0;

  return {
    total:
      batchCost +
      synchronousInputCost +
      cachedInputCost +
      synchronousOutputCost,

    cachingSavings,
    batchSavings,
  };
}

// --------------------------------------------------
// CROSS-PROVIDER MODEL RECOMMENDATION
// --------------------------------------------------
function findRecommendedModel(
  currentModel: ModelPricing,
  workload: WorkloadInput,
): ModelPricing {
  const normalizedQuality = normalizeQuality(workload.quality);

  // Frontier means the user explicitly requires the highest
  // quality tier. Do not assume another provider's frontier
  // label guarantees equivalent model quality.
  if (normalizedQuality === "frontier") {
    return currentModel;
  }

  const allowedTiers = getAllowedTiers(
    workload.quality,
    workload.task,
  );

  const currentStandardCost = calculateStandardCost(
    currentModel,
    workload.requests,
    workload.inputTokens,
    workload.outputTokens,
  );

  const currentOptimizedCost = calculateOptimizedUsageCost(
    currentModel,
    workload,
  ).total;

  const candidates = pricingCatalog.filter((model) => {
    if (model.id === currentModel.id) return false;

    if (!allowedTiers.includes(model.tier)) return false;

    // Only compare candidates that support the requested
    // optimisation features.
    if (
      workload.caching > 0 &&
      model.cachedInputPrice === undefined
    ) {
      return false;
    }

    if (
      workload.batch > 0 &&
      (model.batchInputPrice === undefined ||
        model.batchOutputPrice === undefined)
    ) {
      return false;
    }

    const candidateStandardCost = calculateStandardCost(
      model,
      workload.requests,
      workload.inputTokens,
      workload.outputTokens,
    );

    // A model recommendation must save money independently
    // of caching, batch processing, or Meterline.
    return candidateStandardCost < currentStandardCost;
  });

  const cheaperCandidates = candidates.filter((model) => {
    const candidateCost = calculateOptimizedUsageCost(
      model,
      workload,
    ).total;

    return candidateCost < currentOptimizedCost;
  });

  if (cheaperCandidates.length === 0) {
    return currentModel;
  }

  return cheaperCandidates.reduce((cheapest, candidate) => {
    const candidateCost = calculateOptimizedUsageCost(
      candidate,
      workload,
    ).total;

    const cheapestCost = calculateOptimizedUsageCost(
      cheapest,
      workload,
    ).total;

    return candidateCost < cheapestCost ? candidate : cheapest;
  });
}


// --------------------------------------------------
// INPUT VALIDATION
// --------------------------------------------------

function validateWorkload(workload: WorkloadInput): void {
  const numericFields = [
    ["Monthly requests", workload.requests],
    ["Input tokens", workload.inputTokens],
    ["Output tokens", workload.outputTokens],
    ["Caching percentage", workload.caching],
    ["Batch percentage", workload.batch],
  ] as const;

  for (const [label, value] of numericFields) {
    if (!Number.isFinite(value) || value < 0) {
      throw new Error(`${label} must be a valid non-negative number.`);
    }
  }

  if (workload.caching > 100 || workload.batch > 100) {
    throw new Error(
      "Caching and batch percentages cannot exceed 100%.",
    );
  }
}

// --------------------------------------------------
// MAIN WORKLOAD CALCULATOR
// --------------------------------------------------

export function calculateWorkloadCost(
  workload: WorkloadInput,
): CostBreakdown {
  validateWorkload(workload);

  const currentModel = findModel(
    workload.provider,
    workload.model,
  );

  if (!currentModel) {
    throw new Error(
      `Pricing not found for ${workload.provider} / ${workload.model}.`,
    );
  }

  // 1. Current model cost without optimisation
  const currentSpend = calculateStandardCost(
    currentModel,
    workload.requests,
    workload.inputTokens,
    workload.outputTokens,
  );

  // 2. Find the cheapest eligible model across providers
  const recommendedModel = findRecommendedModel(
    currentModel,
    workload,
  );

  const recommendationType =
    recommendedModel.id === currentModel.id
      ? "none"
      : recommendedModel.provider === currentModel.provider
        ? "downgrade"
        : "routing";

  // 3. Model-only savings
  const modelOnlySpend = calculateStandardCost(
    recommendedModel,
    workload.requests,
    workload.inputTokens,
    workload.outputTokens,
  );

  const modelSavings = Math.max(
    0,
    currentSpend - modelOnlySpend,
  );

  // 4. Apply caching and batch optimisations
  const usageOptimization = calculateOptimizedUsageCost(
    recommendedModel,
    workload,
  );

  const preMeterlineSpend = usageOptimization.total;

  // 5. Apply Meterline's assumed 20% discount
  const meterlineSavings = workload.useMeterline
    ? preMeterlineSpend * METERLINE_DISCOUNT
    : 0;

  const optimizedSpend = Math.max(
    0,
    preMeterlineSpend - meterlineSavings,
  );

  // 6. Total savings
  const savings = Math.max(
    0,
    currentSpend - optimizedSpend,
  );

  const savingsPercentage =
    currentSpend > 0
      ? (savings / currentSpend) * 100
      : 0;

  // 7. Explain the recommendation
  let explanation: string;

  if (recommendationType === "none") {
    explanation =
      "No cheaper model was found within the selected quality and task requirements. Your current model remains the recommended option.";
  } else if (recommendationType === "routing") {
    explanation =
      `Route this workload from ${currentModel.name} (${currentModel.provider}) to ${recommendedModel.name} (${recommendedModel.provider}). The alternative has a lower estimated cost and meets Toknix's configured task and quality eligibility rules.`;
  } else {
    explanation =
      `Switch from ${currentModel.name} to ${recommendedModel.name}. The alternative has a lower estimated cost and meets Toknix's configured task and quality eligibility rules.`;
  }

  if (workload.caching > 0) {
    if (recommendedModel.cachedInputPrice !== undefined) {
      explanation +=
        ` Prompt caching is estimated to reduce input costs for ${workload.caching}% of synchronous requests.`;
    } else {
      explanation +=
        " Prompt caching was not applied because no cached-input price is configured for the recommended model.";
    }
  }

  if (workload.batch > 0) {
    if (
      recommendedModel.batchInputPrice !== undefined &&
      recommendedModel.batchOutputPrice !== undefined
    ) {
      explanation +=
        ` Batch pricing is applied to ${workload.batch}% of requests.`;
    } else {
      explanation +=
        " No batch discount was applied because batch pricing is not configured for the recommended model.";
    }
  }

  if (workload.useMeterline) {
    explanation +=
      " An assumed 20% Meterline committed-capacity discount is applied to the remaining spend.";
  }

  return {
    currentSpend,
    optimizedSpend,
    savings,
    savingsPercentage,
    annualSavings: savings * 12,

    modelSavings,
    cachingSavings: usageOptimization.cachingSavings,
    batchSavings: usageOptimization.batchSavings,
    meterlineSavings,

    currentModel: currentModel.name,
    recommendedModel: recommendedModel.name,
    recommendationType,
    explanation,
  };
}

// --------------------------------------------------
// MULTI-WORKLOAD AGGREGATION
// --------------------------------------------------

export function calculateTotalCosts(workloads: WorkloadInput[]) {
  const breakdowns = workloads.map((workload) => ({
    workloadId: workload.id,
    workloadName: workload.name,
    ...calculateWorkloadCost(workload),
  }));

  const total = breakdowns.reduce(
    (result, item) => ({
      currentSpend: result.currentSpend + item.currentSpend,
      optimizedSpend: result.optimizedSpend + item.optimizedSpend,
      savings: result.savings + item.savings,
      annualSavings: result.annualSavings + item.annualSavings,
      modelSavings: result.modelSavings + item.modelSavings,
      cachingSavings: result.cachingSavings + item.cachingSavings,
      batchSavings: result.batchSavings + item.batchSavings,
      meterlineSavings:
        result.meterlineSavings + item.meterlineSavings,
    }),
    {
      currentSpend: 0,
      optimizedSpend: 0,
      savings: 0,
      annualSavings: 0,
      modelSavings: 0,
      cachingSavings: 0,
      batchSavings: 0,
      meterlineSavings: 0,
    },
  );

  return {
    ...total,
    savingsPercentage:
      total.currentSpend > 0
        ? (total.savings / total.currentSpend) * 100
        : 0,
    breakdowns,
  };
}