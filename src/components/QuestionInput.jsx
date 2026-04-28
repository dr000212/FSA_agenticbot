import { SendHorizontal } from "lucide-react";

export default function QuestionInput({
  error,
  loading,
  onQuestionChange,
  onSubmit,
  question,
}) {
  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      onSubmit();
    }
  }

  return (
    <section className="rounded-lg border border-slate-200/80 bg-white p-4 shadow-soft sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-950">Ask the agent</p>
          <p className="mt-1 text-xs font-medium text-slate-500">
            UK food alerts, allergens, recalls, and contamination risks
          </p>
        </div>
        <span className="hidden rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 sm:inline-flex">
          FSA scope
        </span>
      </div>

      <label className="sr-only" htmlFor="question">
        Ask about UK food alerts, allergens, recalls, or contamination risks
      </label>
      <textarea
        className="min-h-36 w-full rounded-md border border-slate-200 bg-[linear-gradient(180deg,_#fbfcfb,_#f6f8f7)] px-4 py-3 text-base leading-7 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100"
        disabled={loading}
        id="question"
        onChange={(event) => onQuestionChange(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask about UK food alerts, allergens, recalls, or contamination risks..."
        value={question}
      />

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p aria-live="polite" className="min-h-5 text-sm font-medium text-rose-700">
          {error}
        </p>
        <button
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-emerald-800 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:hover:translate-y-0"
          disabled={loading}
          onClick={onSubmit}
          type="button"
        >
          <SendHorizontal aria-hidden="true" className="h-4 w-4" />
          {loading ? "Searching..." : "Ask Agent"}
        </button>
      </div>
    </section>
  );
}
