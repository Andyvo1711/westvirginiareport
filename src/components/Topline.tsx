import { formatDate } from "@/lib/dates";

function safeEditionDate(): string {
  try {
    const now = new Date();
    const formatted = formatDate(now.toISOString());
    return formatted === "Date unavailable" ? "" : formatted.toUpperCase();
  } catch {
    return "";
  }
}

export default function Topline() {
  const dateLabel = safeEditionDate();

  return (
    <div className="border-b border-t border-line-light bg-paper">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-1 px-4 py-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-6 lg:px-8">
        <p className="mono-label whitespace-nowrap text-[10px] text-ink-soft sm:text-[11px]">
          {dateLabel || "STATEWIDE EDITION"}
          <span className="mx-2 opacity-40">&bull;</span>
          CHARLESTON, WEST VIRGINIA
          <span className="mx-2 opacity-40">&bull;</span>
          STATEWIDE EDITION
        </p>
        <p className="mono-label no-scrollbar overflow-x-auto whitespace-nowrap text-[10px] text-muted sm:text-[11px]">
          MORGANTOWN &bull; HUNTINGTON &bull; WHEELING &bull; BECKLEY
        </p>
      </div>
    </div>
  );
}
