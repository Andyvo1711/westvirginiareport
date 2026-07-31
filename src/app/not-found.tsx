import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-forest-dark px-4">
      <div className="max-w-md text-center">
        <p className="font-serif text-8xl text-rust">404</p>
        <h1 className="mt-4 font-serif text-3xl text-paper">Report Not Found</h1>
        <p className="mt-3 font-sans text-sm leading-relaxed text-paper/70">
          The page you&rsquo;re looking for doesn&rsquo;t exist, or the story may have moved.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block border border-rust px-6 py-3 font-sans text-sm font-semibold text-paper transition hover:bg-rust"
        >
          Back to West Virginia Report
        </Link>
      </div>
    </div>
  );
}
