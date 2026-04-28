import { AlertTriangle, DatabaseZap, ShieldCheck, Sparkles } from "lucide-react";

export default function Header() {
  return (
    <header className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-end">
      <div className="space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3 py-1 text-sm font-semibold text-emerald-900 shadow-sm backdrop-blur">
          <ShieldCheck aria-hidden="true" className="h-4 w-4" />
          Powered by AWS Bedrock + Agentic RAG
        </div>

        <div className="space-y-4">
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-normal text-slate-950 sm:text-6xl">
            UK Food Safety Intelligence Agent
          </h1>
          <p className="max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
            Ask questions about UK FSA food alerts, recalls, allergens,
            contamination risks, and high-risk products.
          </p>
        </div>
      </div>

      <div className="relative hidden min-h-56 overflow-hidden rounded-lg border border-slate-900/10 bg-slate-950 p-5 text-white shadow-soft lg:block">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,_rgba(16,185,129,0.30),_transparent_45%),linear-gradient(225deg,_rgba(251,191,36,0.18),_transparent_42%)]" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950 to-transparent" />

        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-white/12 ring-1 ring-white/15">
              <DatabaseZap aria-hidden="true" className="h-5 w-5 text-emerald-200" />
            </div>
            <span className="rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-1 text-xs font-semibold text-emerald-100">
              Live RAG endpoint
            </span>
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              {["Allergen", "Recall", "Risk"].map((label) => (
                <div
                  className="rounded-md border border-white/10 bg-white/10 px-3 py-2 text-xs font-semibold text-slate-100 backdrop-blur"
                  key={label}
                >
                  {label}
                </div>
              ))}
            </div>
            <div className="rounded-md border border-white/10 bg-white/10 p-3 backdrop-blur">
              <div className="flex items-start gap-3">
                <AlertTriangle
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-amber-200"
                />
                <div>
                  <p className="text-sm font-semibold text-white">High-risk signal</p>
                  <p className="mt-1 text-xs leading-5 text-slate-300">
                    Retrieved alerts become plain-English guidance with source links.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Sparkles
            aria-hidden="true"
            className="absolute right-3 top-16 h-5 w-5 text-emerald-200/70"
          />
        </div>
      </div>
    </header>
  );
}
