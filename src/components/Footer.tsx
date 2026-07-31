import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { FOOTER_CATEGORY_NAV, FOOTER_REGIONAL_NAV } from "@/lib/nav";
import Wordmark from "@/components/Wordmark";
import { SITE_DESCRIPTOR, SITE_TAGLINE } from "@/lib/metadata";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-forest-dark bg-forest-dark text-paper">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Wordmark tone="paper" />
            <p className="mono-label mt-3 text-[11px] text-stone">{SITE_TAGLINE}</p>
            <p className="mt-4 max-w-xs font-sans text-sm text-paper/70">{SITE_DESCRIPTOR}</p>
            <div className="mt-6 flex items-center gap-4">
              <a href="#" aria-label="West Virginia Report on Twitter" className="text-paper/70 transition hover:text-stone">
                <Twitter size={18} aria-hidden="true" />
              </a>
              <a href="#" aria-label="West Virginia Report on Instagram" className="text-paper/70 transition hover:text-stone">
                <Instagram size={18} aria-hidden="true" />
              </a>
              <a href="#" aria-label="West Virginia Report on Facebook" className="text-paper/70 transition hover:text-stone">
                <Facebook size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <p className="mono-label text-[11px] text-stone">Sections</p>
            <ul className="mt-4 flex flex-col gap-2">
              {FOOTER_CATEGORY_NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="font-sans text-sm text-paper/75 transition hover:text-paper">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mono-label text-[11px] text-stone">Regions</p>
            <ul className="mt-4 flex flex-col gap-2">
              {FOOTER_REGIONAL_NAV.map((region) => (
                <li key={region.href}>
                  <Link href={region.href} className="font-sans text-sm text-paper/75 transition hover:text-paper">
                    {region.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mono-label text-[11px] text-stone">About</p>
            <ul className="mt-4 flex flex-col gap-2">
              <li>
                <Link href="/about" className="font-sans text-sm text-paper/75 transition hover:text-paper">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="font-sans text-sm text-paper/75 transition hover:text-paper">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/editorial-standards" className="font-sans text-sm text-paper/75 transition hover:text-paper">
                  Editorial Standards
                </Link>
              </li>
              <li>
                <Link href="/corrections" className="font-sans text-sm text-paper/75 transition hover:text-paper">
                  Corrections
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="font-sans text-sm text-paper/75 transition hover:text-paper">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="font-sans text-sm text-paper/75 transition hover:text-paper">
                  Terms
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="font-sans text-sm text-paper/75 transition hover:text-paper">
                  Sitemap
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-paper/15 pt-6 font-sans text-xs text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} West Virginia Report. All rights reserved.</p>
          <p className="mono-label text-[10px]">Clear Reporting Across the Mountain State.</p>
        </div>
      </div>
    </footer>
  );
}
