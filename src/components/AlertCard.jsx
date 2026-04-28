import { ExternalLink, Link2Off } from "lucide-react";
import { formatDate, severityClasses, titleCase } from "../utils/formatters";

export default function AlertCard({ alert }) {
  const severity = titleCase(alert.severity);
  const hazard = titleCase(alert.hazard);
  const riskType = titleCase(alert.risk_type || alert.content_type);
  const sourceUrl = alert.source_url;

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <h3 className="text-base font-semibold leading-6 text-slate-950">
          {alert.title || alert.summary || "Untitled FSA alert"}
        </h3>
        <span
          className={`inline-flex w-fit shrink-0 rounded-full border px-2.5 py-1 text-xs font-semibold ${severityClasses(
            alert.severity,
          )}`}
        >
          {severity}
        </span>
      </div>

      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
        <div className="rounded-md bg-slate-50 px-3 py-2">
          <dt className="font-medium text-slate-500">Hazard</dt>
          <dd className="mt-1 text-slate-900">{hazard}</dd>
        </div>
        <div className="rounded-md bg-slate-50 px-3 py-2">
          <dt className="font-medium text-slate-500">Risk type</dt>
          <dd className="mt-1 text-slate-900">{riskType}</dd>
        </div>
        <div className="rounded-md bg-slate-50 px-3 py-2">
          <dt className="font-medium text-slate-500">Issued</dt>
          <dd className="mt-1 text-slate-900">{formatDate(alert.issued_date)}</dd>
        </div>
      </dl>

      <div className="mt-4">
        {sourceUrl ? (
          <a
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 underline-offset-4 hover:text-emerald-950 hover:underline"
            href={sourceUrl}
            rel="noreferrer"
            target="_blank"
          >
            View source
            <ExternalLink aria-hidden="true" className="h-4 w-4" />
          </a>
        ) : (
          <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-500">
            <Link2Off aria-hidden="true" className="h-4 w-4" />
            Source link unavailable
          </span>
        )}
      </div>
    </article>
  );
}
