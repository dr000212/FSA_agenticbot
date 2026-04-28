import { ClipboardList } from "lucide-react";
import AlertCard from "./AlertCard";

export default function AlertsList({ alerts, hasAnswer }) {
  if (!hasAnswer) return null;

  return (
    <section className="space-y-4">
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-md bg-teal-950 text-teal-100">
          <ClipboardList aria-hidden="true" className="h-5 w-5" />
        </div>
        <h2 className="text-lg font-semibold text-slate-950">Relevant FSA Alerts</h2>
      </div>

      {alerts.length > 0 ? (
        <div className="grid gap-3">
          {alerts.map((alert, index) => (
            <AlertCard alert={alert} key={alert.content_id || alert.source_url || index} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-slate-300 bg-white/70 px-4 py-5 text-sm font-medium text-slate-600 shadow-sm backdrop-blur">
          No relevant alert records were returned.
        </div>
      )}
    </section>
  );
}
