import Link from "next/link";
import { LOCAL_NAV } from "@/lib/nav";

export default function LocalDropdown() {
  return (
    <details className="group relative">
      <summary className="flex cursor-pointer list-none items-center gap-1.5 font-sans text-sm text-ink/85 transition hover:text-ink [&::-webkit-details-marker]:hidden">
        Local
        <span aria-hidden="true" className="text-[10px] transition group-open:rotate-180">
          &#9662;
        </span>
      </summary>
      <div className="absolute right-0 top-full z-50 mt-3 grid w-64 max-h-[70vh] grid-cols-1 gap-0 overflow-y-auto border border-line-light bg-white py-2 shadow-xl">
        {LOCAL_NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block px-4 py-2 font-sans text-sm text-ink/80 transition hover:bg-paper hover:text-forest"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </details>
  );
}
