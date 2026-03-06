import Link from 'next/link';

export default function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-portal-primary text-sm font-bold uppercase text-white">
            e
          </span>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-portal-accent">edussc</p>
            <p className="text-xs text-slate-500">Candidate Examination Portal</p>
          </div>
        </Link>

        <a
          href="mailto:organization@edussc.in"
          className="text-xs font-medium text-portal-primary transition hover:text-portal-accent sm:text-sm"
        >
          organization@edussc.in
        </a>
      </div>
    </header>
  );
}
