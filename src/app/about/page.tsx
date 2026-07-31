import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description: "Learn about West Virginia Report, a statewide digital news publication covering the entire state of West Virginia.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
        <p className="mono-label text-[11px] text-rust">About Us</p>
        <h1 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">West Virginia Report</h1>
        <p className="mt-2 font-serif text-xl italic text-ink-soft">Clear Reporting Across the Mountain State.</p>

        <div className="prose-article mt-8">
          <p>
            West Virginia Report is a statewide digital news publication built around a simple idea: West Virginia
            is more than any single city, industry, or headline. Our newsroom covers the people, places, and
            decisions connecting Charleston and Morgantown to Bluefield and the Eastern Panhandle, treating every
            region of the state as newsworthy.
          </p>
          <p>
            We report on politics, business, communities, the environment, travel, beauty and wellness, sports,
            arts and culture, and opinion with the same editorial standard, whether the story originates in a
            statehouse committee room or a county courthouse.
          </p>
          <h2>Our Coverage Area</h2>
          <p>
            West Virginia Report reports across Charleston, Morgantown, Huntington, Wheeling, Parkersburg, Beckley,
            Martinsburg, and every region in between &mdash; Northern West Virginia, Central West Virginia,
            Southern West Virginia, the Eastern Panhandle, the Ohio Valley, the Kanawha Valley, the New River
            Region, and rural West Virginia. Statewide journalism, to us, means covering the whole map, not just
            the capital.
          </p>
          <h2>Editorial Independence</h2>
          <p>
            West Virginia Report is editorially independent. Our reporting and opinion sections are clearly
            separated, and our journalists are expected to disclose conflicts of interest and correct errors
            transparently. Read our full <a href="/editorial-standards">Editorial Standards</a> for more detail.
          </p>
        </div>
      </div>
    </div>
  );
}
