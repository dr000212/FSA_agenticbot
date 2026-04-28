export function formatDate(value) {
  if (!value) return "Not specified";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function titleCase(value) {
  if (!value) return "Not specified";

  return String(value)
    .replaceAll("_", " ")
    .split(" ")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ");
}

export function severityClasses(severity) {
  const normalized = String(severity || "").toLowerCase();

  if (normalized.includes("high")) {
    return "border-rose-200 bg-rose-50 text-rose-700";
  }

  if (normalized.includes("medium") || normalized.includes("moderate")) {
    return "border-amber-200 bg-amber-50 text-amber-800";
  }

  if (normalized.includes("low")) {
    return "border-sky-200 bg-sky-50 text-sky-700";
  }

  return "border-slate-200 bg-slate-50 text-slate-700";
}
