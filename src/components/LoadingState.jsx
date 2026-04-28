import { Search } from "lucide-react";

export default function LoadingState() {
  return (
    <div
      aria-live="polite"
      className="flex items-center gap-3 rounded-lg border border-emerald-200 bg-white/80 px-4 py-3 text-sm font-semibold text-emerald-900 shadow-sm backdrop-blur"
    >
      <Search aria-hidden="true" className="h-4 w-4 animate-pulse" />
      Searching UK FSA food alerts...
    </div>
  );
}
