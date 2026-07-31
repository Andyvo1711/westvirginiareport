import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Use",
  description: "West Virginia Report's terms of use.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
        <p className="mono-label text-[11px] text-rust">Terms</p>
        <h1 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">Terms of Use</h1>
        <div className="prose-article mt-8">
          <p>
            By accessing West Virginia Report, you agree to use the site for lawful, personal, non-commercial
            purposes unless otherwise agreed in writing.
          </p>
          <h2>Content</h2>
          <p>
            All articles, photography, and graphics published on West Virginia Report are the property of West
            Virginia Report or its contributors and may not be reproduced without permission.
          </p>
          <h2>No Warranty</h2>
          <p>
            Content is provided &ldquo;as is&rdquo; without warranty of any kind. West Virginia Report is not liable
            for decisions made based on information published on this site.
          </p>
        </div>
      </div>
    </div>
  );
}
