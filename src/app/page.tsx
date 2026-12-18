import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Sparkles,
  Zap,
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#101828]">
      {/* Navbar */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#635BFF] text-white">
            <Zap size={20} fill="currentColor" />
          </div>
          <span className="text-xl font-bold tracking-tight">Toknix</span>
        </Link>

        <div className="hidden items-center gap-9 text-sm font-medium text-slate-600 md:flex">
          <a href="#how-it-works" className="transition hover:text-[#635BFF]">
            How it works
          </a>

          <a href="#features" className="transition hover:text-[#635BFF]">
            Features
          </a>

          <a href="#about" className="transition hover:text-[#635BFF]">
            About
          </a>
        </div>

        {/* FIXED: Navbar now navigates to the analyzer page */}
        <Link
          href="/analyzer"
          className="flex items-center gap-2 rounded-full bg-[#101828] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#635BFF]"
        >
          Analyze costs <ArrowUpRight size={16} />
        </Link>
      </nav>

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 pt-16 lg:grid-cols-2 lg:px-10 lg:pt-24">
        <div>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-medium text-[#635BFF]">
            <Sparkles size={15} />
            The smarter way to manage LLM costs
          </div>

          <h1 className="max-w-2xl text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
            Make every
            <span className="block text-[#635BFF]">token count.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
            Your AI bills shouldn&apos;t be a mystery. Analyze your LLM usage,
            discover cheaper alternatives, and cut costs without compromising
            quality.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/analyzer"
              className="flex items-center gap-2 rounded-full bg-[#101828] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#635BFF]"
            >
              Analyze costs <ArrowUpRight size={16} />
            </Link>

            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-7 py-4 font-semibold text-slate-700 transition hover:border-indigo-300"
            >
              See how it works
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500">
            <span className="flex items-center gap-2">
              <Check size={16} className="text-emerald-500" />
              Free cost analysis
            </span>

            <span className="flex items-center gap-2">
              <Check size={16} className="text-emerald-500" />
              No account required
            </span>

            <span className="flex items-center gap-2">
              <Check size={16} className="text-emerald-500" />
              Multiple AI providers
            </span>
          </div>
        </div>

        {/* Preview card */}
        <div className="relative">
          <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full bg-indigo-200/50 blur-3xl" />
          <div className="absolute -bottom-8 -left-8 h-48 w-48 rounded-full bg-cyan-200/50 blur-3xl" />

          <div className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-200/70 sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Your potential savings
                </p>

                <h2 className="mt-2 text-4xl font-bold tracking-tight">
                  $2,840
                  <span className="text-xl text-slate-400">/mo</span>
                </h2>
              </div>

              <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-600">
                <ArrowUpRight size={25} />
              </div>
            </div>

            <div className="mt-7 rounded-2xl bg-slate-50 p-5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-600">
                  Current monthly spend
                </span>
                <span className="font-semibold">$4,200</span>
              </div>

              <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-200">
                <div className="h-full w-full rounded-full bg-slate-400" />
              </div>

              <div className="mt-6 flex items-center justify-between text-sm">
                <span className="font-medium text-slate-600">
                  Optimized monthly spend
                </span>
                <span className="font-semibold text-emerald-600">$1,360</span>
              </div>

              <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-200">
                <div className="h-full w-[32.4%] rounded-full bg-emerald-500" />
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-indigo-50 p-2.5 text-[#635BFF]">
                    <Sparkles size={19} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      Model optimization
                    </p>
                    <p className="text-xs text-slate-500">
                      Smarter model selection
                    </p>
                  </div>
                </div>

                <span className="text-sm font-semibold text-emerald-600">
                  -42%
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
                    <Zap size={19} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold">Prompt caching</p>
                    <p className="text-xs text-slate-500">
                      Reduce repeated token costs
                    </p>
                  </div>
                </div>

                <span className="text-sm font-semibold text-emerald-600">
                  -18%
                </span>
              </div>
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
              <span className="text-sm text-slate-500">
                Estimated annual savings
              </span>

              <span className="text-xl font-bold text-emerald-600">
                $34,080
              </span>
            </div>

            <p className="mt-4 text-center text-xs text-slate-400">
              Illustrative preview. Actual savings depend on your workload.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-[#F8FAFC] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#635BFF]">
              Simple process
            </span>

            <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Less guessing.
              <span className="block text-[#635BFF]">More saving.</span>
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-500">
              Find out where your AI budget goes and how much you could save.
              Three simple steps. No complicated setup.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Describe your workload",
                description:
                  "Tell us which models you use, your request volume, token usage, and the tasks you're running.",
                icon: "01",
              },
              {
                number: "02",
                title: "Analyze your spending",
                description:
                  "Our cost engine compares model prices and identifies opportunities across caching, batching, and routing.",
                icon: "02",
              },
              {
                number: "03",
                title: "Discover your savings",
                description:
                  "Get a detailed breakdown of your potential savings, recommended models, and optimization strategies.",
                icon: "03",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="rounded-3xl border border-slate-200 bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-lg font-bold text-[#635BFF]">
                  {step.icon}
                </div>

                <p className="mt-8 text-sm font-bold tracking-widest text-slate-400">
                  STEP {step.number}
                </p>

                <h3 className="mt-3 text-xl font-bold">{step.title}</h3>

                <p className="mt-4 leading-7 text-slate-500">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Provider strip */}
      <section className="border-y border-slate-200 bg-white py-9">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            One place to optimize your AI spend
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-12 gap-y-5 text-lg font-bold text-slate-400">
            <span>OpenAI</span>
            <span>Anthropic</span>
            <span>Gemini</span>
            <span>Mistral</span>
            <span>DeepSeek</span>
            <span>Groq</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#635BFF]">
              Built for smarter AI spending
            </span>

            <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Every dollar has
              <span className="block text-[#635BFF]">
                room to work harder.
              </span>
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-500">
              Toknix looks beyond model prices to uncover practical ways
              to reduce your AI infrastructure costs.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: "↗",
                title: "Smarter model choices",
                description:
                  "Find lower-cost models that can handle your workload without compromising the quality you need.",
                tag: "MODEL OPTIMIZATION",
              },
              {
                icon: "⌁",
                title: "Prompt caching",
                description:
                  "Identify repeated prompt content and estimate how much provider-specific caching could save.",
                tag: "TOKEN EFFICIENCY",
              },
              {
                icon: "◷",
                title: "Batch processing",
                description:
                  "Discover savings on requests that don't need an immediate response and can wait for batch processing.",
                tag: "LOWER PROCESSING COST",
              },
              {
                icon: "⇄",
                title: "Intelligent routing",
                description:
                  "Route different tasks to suitable models instead of paying frontier-model prices for everything.",
                tag: "SMARTER WORKFLOWS",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="group rounded-3xl border border-slate-200 bg-[#F8FAFC] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:bg-white hover:shadow-xl hover:shadow-indigo-100/50"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-2xl font-bold text-[#635BFF]">
                  {feature.icon}
                </div>

                <p className="mt-8 text-[10px] font-bold tracking-[0.16em] text-[#635BFF]">
                  {feature.tag}
                </p>

                <h3 className="mt-3 text-xl font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-500">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-[#F8FAFC] px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#635BFF]">
            About Toknix
          </span>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900">
            Better AI economics, without the guesswork.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Toknix helps developers and businesses understand their LLM
            spending, compare suitable models, and identify practical ways to
            reduce costs without compromising the quality their applications
            need.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#101828] px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-300">
            Your AI budget deserves better
          </span>

          <h2 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Stop overpaying for AI.
            <span className="block text-indigo-400">
              Start optimizing today.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Discover how much your AI workloads could save with smarter
            model choices, caching, batching, and routing.
          </p>

          <Link
            href="/analyzer"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-[#635BFF] px-7 py-4 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700"
          >
            Analyze my AI costs <ArrowRight size={18} />
          </Link>

          <p className="mt-5 text-sm text-slate-400">
            Free to use. No account required.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-xl font-bold text-slate-900">
              <span className="text-[#635BFF]">ϟ</span>
              Toknix
            </div>

            <p className="mt-2 text-sm text-slate-500">
              Make every token count.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-slate-500">
            <a href="#how-it-works" className="transition hover:text-[#635BFF]">
              How it works
            </a>

            <a href="#features" className="transition hover:text-[#635BFF]">
              Features
            </a>

            <a href="#about" className="transition hover:text-[#635BFF]">
              About
            </a>

            <a
              href="mailto:hello@Toknix.app"
              className="transition hover:text-[#635BFF]"
            >
              Contact
            </a>
          </div>

          <p className="text-sm text-slate-400">
            © 2026 Toknix. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}