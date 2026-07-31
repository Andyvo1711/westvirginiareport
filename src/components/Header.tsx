"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MAIN_NAV } from "@/lib/nav";
import Wordmark from "@/components/Wordmark";
import LocalDropdown from "@/components/LocalDropdown";
import MobileMenu from "@/components/MobileMenu";
import SearchModal from "@/components/SearchModal";
import { SITE_TAGLINE } from "@/lib/metadata";

export default function Header() {
  const [compact, setCompact] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    function onScroll() {
      setCompact(window.scrollY > 120);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line-light bg-paper/95 backdrop-blur">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between gap-4 transition-[padding] duration-300 ${compact ? "py-3" : "py-5"}`}>
          <div className="flex items-center gap-3">
            <MobileMenu />
            <Wordmark variant={compact ? "compact" : "horizontal"} className="hidden sm:flex" />
            <Wordmark variant="compact" className="sm:hidden" />
          </div>

          <nav aria-label="Primary" className="no-scrollbar hidden items-center gap-5 overflow-x-auto md:flex lg:gap-6">
            {MAIN_NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`whitespace-nowrap border-b-2 py-1 font-sans text-[13px] transition lg:text-sm ${
                    active ? "border-rust text-ink" : "border-transparent text-ink/80 hover:border-rust hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <LocalDropdown />
          </nav>

          <div className="flex items-center gap-2">
            <SearchModal />
          </div>
        </div>

        {!compact ? (
          <p className="mono-label hidden pb-3 text-[11px] text-muted md:block">{SITE_TAGLINE}</p>
        ) : null}
      </div>
    </header>
  );
}
