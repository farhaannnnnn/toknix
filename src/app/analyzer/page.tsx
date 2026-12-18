"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Plus,
  Trash2,
  Zap,
  Calculator,
  TrendingDown,
} from "lucide-react";
import {
  calculateWorkloadCost,
  getTopModelAlternatives,
  type WorkloadInput,
  type CostBreakdown,
  type ModelAlternative,
} from "@/lib/cost-engine";

type Workload = {
  id: number;
  name: string;
  provider: string;
  model: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
  task: string;
  quality: string;
  caching: number;
  batch: number;
};

type WorkloadResult = {
  id: number;
  name: string;
  result: CostBreakdown;
  alternatives: ModelAlternative[];
};

type Totals = {
  currentSpend: number;
  optimizedSpend: number;
  savings: number;
  annualSavings: number;
  modelSavings: number;
  cachingSavings: number;
  batchSavings: number;
  meterlineSavings: number;
};

const providers: Record<string, string[]> = {
  OpenAI: ["GPT-6.3 Astra", "GPT-6.2 Sol", "GPT-6.1 Terra", "GPT-6 Luna"],
  Anthropic: [
    "Claude Opus 5.5",
    "Claude Sonnet 5.5",
    "Claude Haiku 5.5",
  ],
  Gemini: ["Gemini 3.1 Pro Preview", "Gemini 3.8 Flash"],
  Mistral: ["Mistral Large 4", "Mistral Small 4", "Ministral 3 3B"],
  DeepSeek: ["DeepSeek V4 Pro", "DeepSeek V4.1 Flash"],
  Groq: ["GPT-OSS 120B", "GPT-OSS 20B"],
};

const createWorkload = (id: number): Workload => ({
  id,
  name: `Workload ${id}`,
  provider: "OpenAI",
  model: "GPT-6.3 Astra",
  requests: 10000,
  inputTokens: 1000,
  outputTokens: 500,
  task: "chat",
  quality: "good",
  caching: 0,
  batch: 0,
});

const inputClass =
  "mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm text-slate-900 outline-none transition focus:border-[#635BFF] focus:ring-2 focus:ring-[#635BFF]/10";
const labelClass = "text-sm font-medium text-slate-700";

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);

export default function AnalyzerPage() {
  const [workloads, setWorkloads] = useState<Workload[]>([createWorkload(1)]);
  const [loaded, setLoaded] = useState(false);
  const [results, setResults] = useState<WorkloadResult[] | null>(null);
  const [calculationError, setCalculationError] = useState("");

  // Restore saved workloads after the component mounts.
  useEffect(() => {
    const saved = localStorage.getItem("toknix-workloads");

    const frame = requestAnimationFrame(() => {
      if (saved) {
        try {
          const parsed: unknown = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setWorkloads(parsed as Workload[]);
          }
        } catch {
          console.error("Could not restore saved workloads.");
        }
      }
      setLoaded(true);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  // Persist workloads whenever they change.
  useEffect(() => {
    if (loaded) {
      localStorage.setItem("toknix-workloads", JSON.stringify(workloads));
    }
  }, [workloads, loaded]);

  // Update a workload field.
  const updateWorkload = (
    id: number,
    field: keyof Workload,
    value: string | number
  ) => {
    setResults(null);
    setCalculationError("");

    setWorkloads((current) =>
      current.map((workload) =>
        workload.id === id
          ? {
              ...workload,
              [field]: value,
              ...(field === "provider"
                ? { model: providers[String(value)]?.[0] ?? "" }
                : {}),
            }
          : workload
      )
    );
  };

  // Add a new workload.
  const addWorkload = () => {
    const nextId =
      Math.max(...workloads.map((workload) => workload.id), 0) + 1;

    setResults(null);
    setCalculationError("");
    setWorkloads((current) => [...current, createWorkload(nextId)]);
  };

  // Remove a workload. Keep at least one workload in the form.
  const removeWorkload = (id: number) => {
    if (workloads.length === 1) return;

    setResults(null);
    setCalculationError("");
    setWorkloads((current) =>
      current.filter((workload) => workload.id !== id)
    );
  };

  // Calculate costs and the three cheapest eligible alternatives per workload.
  const calculateCosts = () => {
    setCalculationError("");

    try {
      const calculatedResults: WorkloadResult[] = workloads.map(
        (workload) => {
          const input: WorkloadInput = {
            id: String(workload.id),
            name: workload.name,
            provider: workload.provider,
            model: workload.model,
            requests: workload.requests,
            inputTokens: workload.inputTokens,
            outputTokens: workload.outputTokens,
            task: workload.task,
            quality: workload.quality,
            caching: workload.caching,
            batch: workload.batch,
            useMeterline: false,
          };

          return {
            id: workload.id,
            name: workload.name,
            result: calculateWorkloadCost(input),
            alternatives: getTopModelAlternatives(input),
          };
        }
      );

      setResults(calculatedResults);

      requestAnimationFrame(() => {
        document
          .getElementById("results")
          ?.scrollIntoView({ behavior: "smooth" });
      });
    } catch (error) {
      console.error("Cost calculation failed:", error);
      setCalculationError(
        error instanceof Error
          ? error.message
          : "Something went wrong while calculating costs."
      );
      setResults(null);
    }
  };

  // Aggregate the individual workload results.
  const totals: Totals | null = results
    ? results.reduce<Totals>(
        (total, item) => ({
          currentSpend: total.currentSpend + item.result.currentSpend,
          optimizedSpend: total.optimizedSpend + item.result.optimizedSpend,
          savings: total.savings + item.result.savings,
          annualSavings: total.annualSavings + item.result.annualSavings,
          modelSavings: total.modelSavings + item.result.modelSavings,
          cachingSavings: total.cachingSavings + item.result.cachingSavings,
          batchSavings: total.batchSavings + item.result.batchSavings,
          meterlineSavings:
            total.meterlineSavings + item.result.meterlineSavings,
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
        }
      )
    : null;

  if (!loaded) {
    return (
      <main className="min-h-screen bg-[#F8FAFC] p-10">
        Loading your workloads...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8FAFC] px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>

        <div className="mb-10">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold tracking-wider text-[#635BFF]">
            <Zap size={18} />
            TOKNIX ANALYZER
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[#101828] sm:text-4xl">
            Let&apos;s understand your AI spending.
          </h1>
          <p className="mt-3 max-w-2xl text-slate-500">
            Tell us about the models powering your product. We&apos;ll identify
            opportunities to reduce your AI infrastructure costs.
          </p>
        </div>

        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-semibold text-[#101828]">
              Your workloads
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Add each type of AI workload you currently run.
            </p>
          </div>
          <button
            type="button"
            onClick={addWorkload}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#635BFF] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5148e5]"
          >
            <Plus size={17} />
            Add workload
          </button>
        </div>

        <div className="space-y-6">
          {workloads.map((workload, index) => (
            <section
              key={workload.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
            >
              <div className="mb-7 flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold tracking-widest text-[#635BFF]">
                    WORKLOAD {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-slate-900">
                    {workload.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => removeWorkload(workload.id)}
                  disabled={workloads.length === 1}
                  className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-30"
                  aria-label={`Remove ${workload.name}`}
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor={`name-${workload.id}`}>
                    Workload name
                  </label>
                  <input
                    id={`name-${workload.id}`}
                    className={inputClass}
                    value={workload.name}
                    onChange={(event) =>
                      updateWorkload(workload.id, "name", event.target.value)
                    }
                    placeholder="e.g. Customer support chatbot"
                  />
                </div>

                <div>
                  <label
                    className={labelClass}
                    htmlFor={`provider-${workload.id}`}
                  >
                    AI provider
                  </label>
                  <select
                    id={`provider-${workload.id}`}
                    className={inputClass}
                    value={workload.provider}
                    onChange={(event) =>
                      updateWorkload(
                        workload.id,
                        "provider",
                        event.target.value
                      )
                    }
                  >
                    {Object.keys(providers).map((provider) => (
                      <option key={provider} value={provider}>
                        {provider}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass} htmlFor={`model-${workload.id}`}>
                    Current model
                  </label>
                  <select
                    id={`model-${workload.id}`}
                    className={inputClass}
                    value={workload.model}
                    onChange={(event) =>
                      updateWorkload(workload.id, "model", event.target.value)
                    }
                  >
                    {(providers[workload.provider] ?? []).map((model) => (
                      <option key={model} value={model}>
                        {model}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    className={labelClass}
                    htmlFor={`requests-${workload.id}`}
                  >
                    Monthly requests
                  </label>
                  <input
                    id={`requests-${workload.id}`}
                    type="number"
                    min="0"
                    className={inputClass}
                    value={workload.requests}
                    onChange={(event) =>
                      updateWorkload(
                        workload.id,
                        "requests",
                        Number(event.target.value)
                      )
                    }
                  />
                </div>

                <div>
                  <label
                    className={labelClass}
                    htmlFor={`input-${workload.id}`}
                  >
                    Average input tokens per request
                  </label>
                  <input
                    id={`input-${workload.id}`}
                    type="number"
                    min="0"
                    className={inputClass}
                    value={workload.inputTokens}
                    onChange={(event) =>
                      updateWorkload(
                        workload.id,
                        "inputTokens",
                        Number(event.target.value)
                      )
                    }
                  />
                </div>

                <div>
                  <label
                    className={labelClass}
                    htmlFor={`output-${workload.id}`}
                  >
                    Average output tokens per request
                  </label>
                  <input
                    id={`output-${workload.id}`}
                    type="number"
                    min="0"
                    className={inputClass}
                    value={workload.outputTokens}
                    onChange={(event) =>
                      updateWorkload(
                        workload.id,
                        "outputTokens",
                        Number(event.target.value)
                      )
                    }
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor={`task-${workload.id}`}>
                    Task type
                  </label>
                  <select
                    id={`task-${workload.id}`}
                    className={inputClass}
                    value={workload.task}
                    onChange={(event) =>
                      updateWorkload(workload.id, "task", event.target.value)
                    }
                  >
                    <option value="chat">Chat / Conversation</option>
                    <option value="classification">
                      Classification / Extraction
                    </option>
                    <option value="summarization">Summarisation</option>
                    <option value="code">Code generation</option>
                    <option value="rag">RAG / Q&amp;A</option>
                    <option value="agentic">Agentic / Multi-step</option>
                  </select>
                </div>

                <div>
                  <label
                    className={labelClass}
                    htmlFor={`quality-${workload.id}`}
                  >
                    Quality requirement
                  </label>
                  <select
                    id={`quality-${workload.id}`}
                    className={inputClass}
                    value={workload.quality}
                    onChange={(event) =>
                      updateWorkload(workload.id, "quality", event.target.value)
                    }
                  >
                    <option value="frontier">Frontier quality</option>
                    <option value="good">Good enough</option>
                    <option value="cheapest">Cheapest that works</option>
                  </select>
                </div>

                <div>
                  <label
                    className={labelClass}
                    htmlFor={`caching-${workload.id}`}
                  >
                    Repeated prompt prefix: {workload.caching}%
                  </label>
                  <input
                    id={`caching-${workload.id}`}
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    className="mt-5 w-full accent-[#635BFF]"
                    value={workload.caching}
                    onChange={(event) =>
                      updateWorkload(
                        workload.id,
                        "caching",
                        Number(event.target.value)
                      )
                    }
                  />
                  <p className="mt-2 text-xs text-slate-500">
                    How much of your input is repeated across requests?
                  </p>
                </div>

                <div>
                  <label
                    className={labelClass}
                    htmlFor={`batch-${workload.id}`}
                  >
                    Requests that can wait 24 hours: {workload.batch}%
                  </label>
                  <input
                    id={`batch-${workload.id}`}
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    className="mt-5 w-full accent-[#635BFF]"
                    value={workload.batch}
                    onChange={(event) =>
                      updateWorkload(
                        workload.id,
                        "batch",
                        Number(event.target.value)
                      )
                    }
                  />
                  <p className="mt-2 text-xs text-slate-500">
                    What percentage of requests can use batch processing?
                  </p>
                </div>
              </div>
            </section>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-indigo-100 bg-indigo-50 p-5">
          <p className="text-sm font-medium text-indigo-900">
            Your workloads are automatically saved in this browser.
          </p>
          <p className="mt-1 text-xs text-indigo-700">
            You can return later without losing your entries.
          </p>
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={calculateCosts}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#635BFF] px-6 py-4 text-base font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-[#5148e5]"
          >
            <Calculator size={20} />
            Calculate my AI costs
          </button>

          {calculationError && (
            <p className="mt-4 rounded-lg bg-red-50 p-4 text-sm text-red-700">
              {calculationError}
            </p>
          )}
        </div>

        {results && totals && (
          <section id="results" className="mt-14 scroll-mt-8">
            <div className="mb-8">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold tracking-wider text-[#635BFF]">
                <TrendingDown size={18} />
                YOUR COST ANALYSIS
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#101828]">
                Your potential savings.
              </h2>
              <p className="mt-2 text-slate-500">
                Here&apos;s what your workloads could cost after the
                recommended optimisations.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <p className="text-sm text-slate-500">Current monthly spend</p>
                <p className="mt-3 text-3xl font-bold text-[#101828]">
                  {formatCurrency(totals.currentSpend)}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <p className="text-sm text-slate-500">
                  Optimised monthly spend
                </p>
                <p className="mt-3 text-3xl font-bold text-[#635BFF]">
                  {formatCurrency(totals.optimizedSpend)}
                </p>
              </div>
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
                <p className="text-sm font-medium text-emerald-700">
                  Monthly savings
                </p>
                <p className="mt-3 text-3xl font-bold text-emerald-700">
                  {formatCurrency(totals.savings)}
                </p>
                <p className="mt-2 text-sm text-emerald-600">
                  {formatCurrency(totals.annualSavings)} saved annually
                </p>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-[#101828]">
                Where your savings come from
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Estimated contribution from each optimisation. Components may
                interact, so these figures are explanatory rather than
                independent additive discounts.
              </p>

              <div className="mt-7 space-y-5">
                {[
                  { label: "Model optimisation", value: totals.modelSavings },
                  { label: "Prompt caching", value: totals.cachingSavings },
                  { label: "Batch processing", value: totals.batchSavings },
                  {
                    label: "Meterline capacity discount",
                    value: totals.meterlineSavings,
                  },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="mb-2 flex justify-between gap-4 text-sm">
                      <span className="text-slate-600">{item.label}</span>
                      <span className="font-semibold text-slate-900">
                        {formatCurrency(item.value)}
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-[#635BFF] transition-all"
                        style={{
                          width: `${
                            totals.savings > 0
                              ? Math.min(
                                  100,
                                  (item.value / totals.savings) * 100
                                )
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <h3 className="mb-5 text-xl font-semibold text-[#101828]">
                Workload breakdown
              </h3>

              <div className="space-y-5">
                {results.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-slate-200 bg-white p-6"
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                      <div>
                        <h4 className="font-semibold text-slate-900">
                          {item.name}
                        </h4>
                        <p className="mt-1 text-sm text-slate-500">
                          {item.result.currentModel}
                          {" → "}
                          {item.result.recommendedModel}
                        </p>
                      </div>
                      <div className="sm:text-right">
                        <p className="text-xs text-slate-500">
                          Estimated monthly savings
                        </p>
                        <p className="mt-1 text-xl font-bold text-emerald-600">
                          {formatCurrency(item.result.savings)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
                      <div>
                        <p className="text-xs text-slate-500">
                          Current monthly cost
                        </p>
                        <p className="mt-1 font-semibold text-slate-900">
                          {formatCurrency(item.result.currentSpend)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">
                          Optimised monthly cost
                        </p>
                        <p className="mt-1 font-semibold text-[#635BFF]">
                          {formatCurrency(item.result.optimizedSpend)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 rounded-lg bg-slate-50 p-4">
                      <p className="text-sm leading-relaxed text-slate-600">
                        {item.result.explanation}
                      </p>
                    </div>

                    {item.alternatives.length > 0 && (
                      <div className="mt-6 border-t border-slate-100 pt-6">
                        <h5 className="text-base font-semibold text-slate-900">
                          Cheaper model alternatives
                        </h5>
                        <p className="mt-1 text-sm text-slate-500">
                          Other models that fit your selected quality
                          requirement, ranked by estimated monthly cost.
                        </p>

                        <div className="mt-4 space-y-3">
                          {item.alternatives.map((alternative) => (
                            <div
                              key={alternative.id}
                              className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center"
                            >
                              <div>
                                <p className="font-semibold text-slate-900">
                                  {alternative.name}
                                </p>
                                <p className="mt-1 text-xs text-slate-500">
                                  {alternative.provider} . {alternative.tier}{" "}
                                  tier
                                </p>
                                <div className="mt-2 flex flex-wrap gap-2">
                                  {alternative.supportsCaching && (
                                    <span className="rounded-full bg-indigo-50 px-2 py-1 text-xs text-indigo-700">
                                      Caching supported
                                    </span>
                                  )}
                                  {alternative.supportsBatch && (
                                    <span className="rounded-full bg-blue-50 px-2 py-1 text-xs text-blue-700">
                                      Batch supported
                                    </span>
                                  )}
                                </div>
                              </div>
                              <div className="sm:text-right">
                                <p className="text-lg font-bold text-slate-900">
                                  {formatCurrency(alternative.monthlyCost)}
                                  <span className="text-xs font-normal text-slate-500">
                                    /month
                                  </span>
                                </p>
                                <p className="mt-1 text-sm font-medium text-emerald-600">
                                  Save{" "}
                                  {formatCurrency(alternative.monthlySavings)}{" "}
                                  ({alternative.savingsPercentage.toFixed(1)}%)
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {item.alternatives.length === 0 &&
                      item.result.recommendationType === "none" && (
                        <div className="mt-5 rounded-xl border border-amber-100 bg-amber-50 p-4">
                          <p className="text-sm font-medium text-amber-900">
                            No suitable cheaper alternatives identified.
                          </p>
                          <p className="mt-1 text-xs text-amber-700">
                            We&apos;re prioritising your selected quality
                            requirement over potential cost reductions.
                          </p>
                        </div>
                      )}
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-slate-400">
              Estimates are based on the pricing catalogue and workload
              assumptions currently configured in Toknix. Actual costs may
              vary based on provider pricing, model availability, usage
              patterns and additional fees. Model eligibility rules are
              heuristic and do not guarantee equivalent output quality.
            </p>
          </section>
        )}
      </div>
    </main>
  );
}
