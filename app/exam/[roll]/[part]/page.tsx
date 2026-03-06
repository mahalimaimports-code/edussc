import SessionGuard from '@/components/SessionGuard';
import ZoomViewer from '@/components/ZoomViewer';
import { getStudentByRoll, isValidPart } from '@/lib/students';
import { redirect } from 'next/navigation';

const partTitleMap = {
  parta: 'Part A',
  partb: 'Part B',
  partc: 'Part C',
  partd: 'Part D'
};

export default function ExamPartPage({
  params
}: {
  params: {
    roll: string;
    part: string;
  };
}) {
  const student = getStudentByRoll(params.roll);

  if (!student || !isValidPart(params.part)) {
    redirect('/');
  }

  const imagePath = `/results/${params.roll}/${params.part}.png`;

  return (
    <main className="min-h-screen p-3 sm:p-6">
      <SessionGuard roll={params.roll} />
      <div className="mx-auto w-full max-w-6xl space-y-3 sm:space-y-4">
        <header className="rounded-2xl bg-portal-primary px-4 py-3 text-white shadow-card sm:px-5 sm:py-4">
          <h1 className="text-lg font-bold sm:text-2xl">{partTitleMap[params.part]} Question Viewer</h1>
          <p className="mt-1 text-xs text-blue-100 sm:text-sm">
            Pinch or scroll to zoom. Drag to pan across the image.
          </p>
        </header>

        <ZoomViewer src={imagePath} alt={`${partTitleMap[params.part]} questions`} />
        <section className="rounded-2xl bg-white p-4 shadow-card sm:p-5">
          <p className="text-xs text-slate-600 sm:text-sm">
            You are viewing official edussc exam content. For image issues or access support, email{' '}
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
