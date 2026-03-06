import { Student } from '@/lib/students';

export default function CandidateCard({ student }: { student: Student }) {
  return (
    <section className="rounded-2xl bg-portal-card p-5 shadow-card sm:p-6">
      <h2 className="text-lg font-semibold text-portal-primary">Candidate Information</h2>
      <dl className="mt-4 space-y-3 text-sm sm:text-base">
        <div>
          <dt className="font-medium text-slate-500">Name</dt>
          <dd className="font-semibold text-portal-text">{student.name}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-500">Roll Number</dt>
          <dd className="font-semibold text-portal-text">{student.rollNumber}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-500">Email</dt>
          <dd className="break-all font-semibold text-portal-text">{student.email}</dd>
        </div>
      </dl>
    </section>
  );
}
