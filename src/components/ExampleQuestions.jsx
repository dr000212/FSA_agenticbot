import { Sparkles } from "lucide-react";

const EXAMPLE_QUESTIONS = [
  "Which products are dangerous for people with milk allergy?",
  "Any gluten allergy alerts?",
  "Summarise high-risk food alerts.",
  "Create a supermarket staff briefing for high-risk allergy alerts.",
  "Which recalls involve contamination?",
];

export default function ExampleQuestions({ onSelect, disabled }) {
  return (
    <section aria-label="Example questions" className="space-y-3">
      <div className="flex items-center gap-2 px-1 text-sm font-semibold text-slate-700">
        <Sparkles aria-hidden="true" className="h-4 w-4 text-emerald-700" />
        Example questions
      </div>
      <div className="flex flex-wrap gap-2">
        {EXAMPLE_QUESTIONS.map((example) => (
          <button
            className="group rounded-full border border-slate-200 bg-white px-4 py-2 text-left text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-950 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={disabled}
            key={example}
            onClick={() => onSelect(example)}
            type="button"
          >
            {example}
          </button>
        ))}
      </div>
    </section>
  );
}
