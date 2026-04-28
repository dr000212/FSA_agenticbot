import { MessageSquareText } from "lucide-react";

function renderInline(text) {
  const parts = [];
  const pattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith("**")) {
      parts.push(
        <strong className="font-semibold text-slate-950" key={`${token}-${match.index}`}>
          {token.slice(2, -2)}
        </strong>,
      );
    } else {
      const linkMatch = token.match(/\[([^\]]+)\]\(([^)]+)\)/);
      if (linkMatch) {
        parts.push(
          <a
            className="font-semibold text-emerald-800 underline-offset-4 hover:text-emerald-950 hover:underline"
            href={linkMatch[2]}
            key={`${token}-${match.index}`}
            rel="noreferrer"
            target="_blank"
          >
            {linkMatch[1]}
          </a>,
        );
      }
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

function FormattedAnswer({ text }) {
  const lines = text.split(/\r?\n/);

  return (
    <div className="space-y-3 text-base leading-8 text-slate-700">
      {lines.map((line, index) => {
        const trimmed = line.trim();

        if (!trimmed) {
          return <div aria-hidden="true" className="h-2" key={index} />;
        }

        if (trimmed.startsWith("####")) {
          return (
            <h4 className="pt-2 text-base font-semibold text-slate-950" key={index}>
              {renderInline(trimmed.replace(/^####\s*/, ""))}
            </h4>
          );
        }

        if (trimmed.startsWith("###")) {
          return (
            <h3 className="text-lg font-semibold text-slate-950" key={index}>
              {renderInline(trimmed.replace(/^###\s*/, ""))}
            </h3>
          );
        }

        const numberedItem = trimmed.match(/^(\d+)\.\s+(.*)$/);
        if (numberedItem) {
          return (
            <p className="pl-3" key={index}>
              <span className="mr-2 font-semibold text-emerald-800">
                {numberedItem[1]}.
              </span>
              {renderInline(numberedItem[2])}
            </p>
          );
        }

        const bulletItem = trimmed.match(/^-\s+(.*)$/);
        if (bulletItem) {
          return (
            <p className="pl-5" key={index}>
              <span className="-ml-5 mr-2 text-emerald-700">•</span>
              {renderInline(bulletItem[1])}
            </p>
          );
        }

        return <p key={index}>{renderInline(trimmed)}</p>;
      })}
    </div>
  );
}

export default function AnswerCard({ answer }) {
  if (!answer) return null;

  return (
    <section className="overflow-hidden rounded-lg border border-emerald-100 bg-white shadow-soft">
      <div className="h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-300" />
      <div className="p-5 sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-md bg-emerald-950 text-emerald-100">
          <MessageSquareText aria-hidden="true" className="h-5 w-5" />
        </div>
        <h2 className="text-lg font-semibold text-slate-950">Answer</h2>
      </div>
      <FormattedAnswer text={answer} />
      </div>
    </section>
  );
}
