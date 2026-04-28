import { CircleAlert } from "lucide-react";

export default function ErrorState({ message }) {
  if (!message) return null;

  return (
    <div
      aria-live="polite"
      className="flex items-start gap-3 rounded-lg border border-rose-200 bg-rose-50/95 px-4 py-3 text-sm font-medium leading-6 text-rose-800 shadow-sm"
    >
      <CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
      {message}
    </div>
  );
}
