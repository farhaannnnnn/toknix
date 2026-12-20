import { notFound } from "next/navigation";
import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase/server";
import Link from "next/link";

export const instant = false;
const publicIdSchema = z.string().uuid();

type WorkloadReport = {
  name: string;
  provider: string;
  model: string;
  currentSpend: number;
  optimizedSpend: number;
  savings: number;
  explanation: string;
};

type ReportData = {
  currentSpend: number;
  optimizedSpend: number;
  monthlySavings: number;
  annualSavings: number;
  savingsPercentage: number;
  workloads: WorkloadReport[];
};

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);

export default async function PublicReportPage({
  params,
}: {
  params: Promise<{ publicId: string }>;
}) {
  const { publicId } = await params;

  const validation = publicIdSchema.safeParse(publicId);

  if (!validation.success) {
    notFound();
  }

  const { data, error } = await supabaseAdmin
    .from("reports")
    .select("report_data, created_at")
    .eq("public_id", publicId)
    .eq("is_public", true)
    .maybeSingle();

  if (error) {
    console.error("Public report retrieval failed:", error);
    throw new Error("Unable to load this report.");
  }

  if (!data) {
    notFound();
  }

  const report = data.report_data as ReportData;

  if (
    !report ||
    !Array.isArray(report.workloads) ||
    typeof report.currentSpend !== "number" ||
    typeof report.optimizedSpend !== "number" ||
    typeof report.monthlySavings !== "number" ||
    typeof report.annualSavings !== "number" ||
    typeof report.savingsPercentage !== "number"
  ) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#080B12] px-5 py-12 text-white sm:px-8">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <header className="mb-12 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            toknix<span className="text-emerald-400">.</span>
          </Link>

          <span className="rounded-full border border-white/10 px-4 py-2 text-xs text-slate-400">
            Public cost report
          </span>
        </header>

        {/* Introduction */}
        <section className="mb-10">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-emerald-400">
            LLM workload analysis
          </p>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
            Your AI costs, <span className="text-emerald-400">optimized.</span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            A breakdown of current LLM spending, optimized costs, and
            potential savings across your workloads.
          </p>
        </section>

        {/* Main savings card */}
        <section className="mb-6 rounded-3xl border border-emerald-400/20 bg-emerald-400/[0.06] p-7 sm:p-10">
          <p className="text-sm text-slate-400">
            Potential monthly savings
          </p>

          <div className="mt-3 text-4xl font-bold text-emerald-400 sm:text-6xl">
            {formatCurrency(report.monthlySavings)}
          </div>

          <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-400">
            <span>
              {report.savingsPercentage.toFixed(1)}% cost reduction
            </span>
            <span>•</span>
            <span>
              {formatCurrency(report.annualSavings)} annual savings
            </span>
          </div>
        </section>

        {/* Cost comparison */}
        <section className="mb-10 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-sm text-slate-400">Current monthly spend</p>
            <p className="mt-3 text-3xl font-semibold">
              {formatCurrency(report.currentSpend)}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-sm text-slate-400">Optimized monthly spend</p>
            <p className="mt-3 text-3xl font-semibold text-emerald-400">
              {formatCurrency(report.optimizedSpend)}
            </p>
          </div>
        </section>

        {/* Workload breakdown */}
        <section>
          <div className="mb-5">
            <h2 className="text-xl font-semibold">
              Workload breakdown
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Cost comparison and recommended models for each workload.
            </p>
          </div>

          <div className="space-y-4">
            {report.workloads.map((workload, index) => (
              <article
                key={`${workload.name}-${index}`}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row">
                  <div>
                    <h3 className="text-lg font-semibold">
                      {workload.name}
                    </h3>

                    <p className="mt-1 text-sm text-slate-400">
                      {workload.provider} · {workload.model}
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <p className="text-sm text-slate-400">
                      Potential savings
                    </p>
                    <p className="mt-1 text-xl font-semibold text-emerald-400">
                      {formatCurrency(workload.savings)}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                  <div>
                    <p className="text-xs text-slate-500">Current cost</p>
                    <p className="mt-1 font-medium">
                      {formatCurrency(workload.currentSpend)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Optimized cost</p>
                    <p className="mt-1 font-medium text-emerald-400">
                      {formatCurrency(workload.optimizedSpend)}
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-6 text-slate-400">
                  {workload.explanation}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Disclaimer */}
        <footer className="mt-12 border-t border-white/10 pt-6">
          <p className="text-xs leading-6 text-slate-500">
            This report contains estimated costs and potential savings
            based on the workload information provided. Actual costs may
            vary depending on usage, provider pricing, model availability,
            and implementation. This report does not guarantee savings.
          </p>

          <p className="mt-5 text-sm text-slate-500">
            Generated with{" "}
            <Link href="/" className="font-semibold text-emerald-400">
              Toknix
            </Link>
            {" "}· Make every token count.
          </p>
        </footer>

      </div>
    </main>
  );
}