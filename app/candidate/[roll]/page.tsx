import CandidateCard from '@/components/CandidateCard';
import PartButtons from '@/components/PartButtons';
import SessionGuard from '@/components/SessionGuard';
import { getStudentByRoll } from '@/lib/students';
import { redirect } from 'next/navigation';

export default function CandidateDashboard({
  params
}: {
  params: {
    roll: string;
  };
}) {
  const student = getStudentByRoll(params.roll);

  if (!student) {
    redirect('/');
  }

  return (
    <main className="min-h-screen p-4 sm:p-6">
      <SessionGuard roll={params.roll} />
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 sm:gap-6">
        <header className="rounded-2xl bg-portal-primary px-5 py-4 text-white shadow-card">
          <h1 className="text-xl font-bold sm:text-2xl">Candidate Dashboard</h1>
          <p className="mt-1 text-sm text-blue-100">edussc secure access for part-wise question papers.</p>
        </header>

        <CandidateCard student={student} />
        <PartButtons roll={params.roll} />
        <section className="rounded-2xl bg-white p-5 shadow-card">
          <h2 className="text-base font-semibold text-portal-primary">Instructions</h2>
          <p className="mt-2 text-sm text-slate-600">
            Open the required part using the buttons above. If images do not load or you face access issues, contact{' '}
            <a className="font-medium text-portal-primary hover:text-portal-accent" href="mailto:organization@edussc.in">
              organization@edussc.in
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
