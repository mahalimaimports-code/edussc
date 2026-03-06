export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:text-sm">
        <p>© {new Date().getFullYear()} edussc. All rights reserved.</p>
        <p>
          Support: <a className="font-medium text-portal-primary hover:text-portal-accent" href="mailto:organization@edussc.in">organization@edussc.in</a>
        </p>
      </div>
    </footer>
  );
}
