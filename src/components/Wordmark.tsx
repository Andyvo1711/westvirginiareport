import Link from "next/link";

interface WordmarkProps {
  variant?: "horizontal" | "stacked" | "compact";
  tone?: "ink" | "paper";
  className?: string;
}

export default function Wordmark({ variant = "horizontal", tone = "ink", className }: WordmarkProps) {
  const textColor = tone === "paper" ? "text-paper" : "text-ink";

  if (variant === "compact") {
    return (
      <Link href="/" aria-label="West Virginia Report home" className={`font-serif text-lg tracking-tight ${textColor} ${className ?? ""}`}>
        WV <span className="border-b-2 border-rust pb-0.5">Report</span>
      </Link>
    );
  }

  if (variant === "stacked") {
    return (
      <Link href="/" aria-label="West Virginia Report home" className={`block font-serif leading-[0.95] ${textColor} ${className ?? ""}`}>
        <span className="block text-2xl tracking-tight sm:text-3xl">WEST VIRGINIA</span>
        <span className="mt-1 inline-block border-b-2 border-rust pb-0.5 text-2xl tracking-tight sm:text-3xl">
          REPORT
        </span>
      </Link>
    );
  }

  return (
    <Link href="/" aria-label="West Virginia Report home" className={`flex items-baseline gap-2 font-serif text-xl tracking-tight sm:text-2xl ${textColor} ${className ?? ""}`}>
      <span>WEST VIRGINIA</span>
      <span className={`border-b-2 ${tone === "paper" ? "border-rust" : "border-rust"} pb-0.5`}>REPORT</span>
    </Link>
  );
}
