import SearchForm from '@/components/SearchForm';

export default function HomePage() {
  return (
    <main className="p-4 sm:p-6">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-5 py-6 sm:gap-6 sm:py-10">
        <section className="w-full rounded-3xl bg-portal-card p-6 shadow-card sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-portal-accent">Exam Portal Access</p>
          <h1 className="mt-1 text-2xl font-bold text-portal-primary sm:text-3xl">Candidate Portal</h1>
          <p className="mt-2 text-sm text-slate-600">Welcome to edussc. Enter your roll number to access your dashboard and exam parts.</p>
          <div className="mt-6 max-w-md">
            <SearchForm />
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl bg-white p-5 shadow-card">
            <h2 className="text-base font-semibold text-portal-primary">Portal Guidelines</h2>
            <p className="mt-2 text-sm text-slate-600">Use your exact roll number, open each part one by one, and keep your session active while reviewing question papers.</p>
          </article>
          <article className="rounded-2xl bg-white p-5 shadow-card">
            <h2 className="text-base font-semibold text-portal-primary">Need Assistance?</h2>
            <p className="mt-2 text-sm text-slate-600">
              For technical support, contact{' '}
              <a className="font-medium text-portal-primary hover:text-portal-accent" href="mailto:organization@edussc.in">
                organization@edussc.in
              </a>
              .
            </p>
          </article>
        </section>
      </div>
    </main>
  );
}
