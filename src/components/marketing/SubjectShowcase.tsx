import Link from 'next/link';
import subjects from '@/data/subjects.json';

export function SubjectShowcase() {
  return (
    <section className="grid gap-6 md:grid-cols-2">
      {subjects.map((subj) => {
        const isMath = subj.slug === 'csec-mathematics';
        return (
          <div
            key={subj.slug}
            className={`rounded-2xl border p-6 ${
              isMath
                ? 'border-emerald-500/40 bg-emerald-500/5'
                : 'border-cyan-500/40 bg-cyan-500/5'
            }`}
          >
            <div className="text-xs font-mono-tech uppercase tracking-wider opacity-80">
              {subj.syllabusCode} · {subj.examWindow}
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold">{subj.name}</h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">{subj.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {subj.papers.map((p) => (
                <span key={p} className="rounded bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-mono-tech">
                  {p}
                </span>
              ))}
            </div>
            <div className="mt-6">
              <Link
                href={`/subjects/${subj.slug}`}
                className={`inline-block rounded-lg px-4 py-2 text-sm font-semibold text-slate-950 ${
                  isMath ? 'bg-emerald-500' : 'bg-cyan-400'
                }`}
              >
                Open {subj.name} Hub
              </Link>
            </div>
          </div>
        );
      })}
    </section>
  );
}
