import Link from "next/link";
import type { Category } from "@/types/article";
import { getCategoryMeta } from "@/lib/categories";

interface ReportBreadcrumbProps {
  category: Category;
  className?: string;
}

export default function ReportBreadcrumb({ category, className }: ReportBreadcrumbProps) {
  const meta = getCategoryMeta(category);
  const segments = [
    { label: "Report", href: "/" },
    { label: "West Virginia", href: "/category/west-virginia" },
  ];

  if (meta && meta.slug !== "west-virginia") {
    segments.push({ label: meta.technicalLabel, href: `/category/${meta.slug}` });
  }

  return (
    <nav aria-label="Breadcrumb" className={`mono-label flex flex-wrap items-center gap-2 text-[11px] text-muted ${className ?? ""}`}>
      {segments.map((segment, index) => (
        <span key={segment.href} className="flex items-center gap-2">
          {index > 0 ? (
            <span aria-hidden="true" className="opacity-50">
              &bull;
            </span>
          ) : null}
          <Link href={segment.href} className="transition hover:text-rust">
            {segment.label.toUpperCase()}
          </Link>
        </span>
      ))}
    </nav>
  );
}
