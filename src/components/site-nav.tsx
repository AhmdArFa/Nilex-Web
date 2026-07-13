import Link from "next/link";

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-sand-line bg-papyrus/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-display text-xl font-semibold tracking-tight text-ink">
            NILEX<span className="text-citrus">.AI</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/#platform" className="text-sm text-ink-soft hover:text-ink">
            Platform
          </Link>
          <Link href="/#impact" className="text-sm text-ink-soft hover:text-ink">
            Impact
          </Link>
          <Link href="/#roadmap" className="text-sm text-ink-soft hover:text-ink">
            Roadmap
          </Link>
        </nav>
        <Link
          href="/login"
          className="rounded-full bg-nile-teal px-5 py-2 text-sm font-medium text-papyrus transition hover:bg-nile-teal-deep"
        >
          Partner sign in
        </Link>
      </div>
    </header>
  );
}
