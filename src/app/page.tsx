
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Sparkles,
  Zap,
} from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#101828]">
      {/* Navbar */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <a href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#635BFF] text-white">
            <Zap size={20} fill="currentColor" />
          </div>
          <span className="text-xl font-bold tracking-tight">TokenWise</span>
        </a>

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

        <a
          href="#analyzer"
          className="flex items-center gap-2 rounded-full bg-[#101828] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#635BFF]"
        >
          Analyze costs <ArrowUpRight size={16} />
        </a>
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
            Your AI bills shouldn't be a mystery. Analyze your LLM usage,
            discover cheaper alternatives, and cut costs without compromising
            quality.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#analyzer"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#635BFF] px-7 py-4 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700"
            >
              Analyze my AI costs <ArrowRight size={18} />
            </a>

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
                  $2,840<span className="text-xl text-slate-400">/mo</span>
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
                    <p className="text-sm font-semibold">Model optimization</p>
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
    </main>
  );
}