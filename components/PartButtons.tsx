import Link from 'next/link';

const parts = [
  { id: 'parta', label: 'Part A' },
  { id: 'partb', label: 'Part B' },
  { id: 'partc', label: 'Part C' },
  { id: 'partd', label: 'Part D' }
];

export default function PartButtons({ roll }: { roll: string }) {
  return (
    <section>
      <h3 className="mb-3 text-base font-semibold text-portal-primary">Question Parts</h3>
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {parts.map((part) => (
          <Link
            key={part.id}
            href={`/exam/${roll}/${part.id}`}
            className="flex min-h-20 items-center justify-center rounded-2xl bg-portal-primary px-4 py-5 text-center text-base font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-portal-accent focus:outline-none focus:ring-2 focus:ring-blue-200"
          >
            {part.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
