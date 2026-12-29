import type { LessonPlan5E } from '@/types/curriculum';

export function PracticeGridAppendix({ grid }: { grid: LessonPlan5E['practiceGrid'] }) {
  return (
    <section className="print-sheet rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
      <h3 className="font-display text-sm font-bold uppercase tracking-wider">
        Appendix: Student Activity / Practice Grid
      </h3>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-[var(--border-subtle)] p-3 text-xs">
          <div className="font-semibold">Worked Example</div>
          <p className="mt-1 font-mono-tech">{grid.example}</p>
        </div>
        <div className="rounded-lg border border-[var(--border-subtle)] p-3 text-xs">
          <div className="font-semibold">Quick Reference / Helper Guide</div>
          <p className="mt-1 text-[var(--text-secondary)]">{grid.helperGuide}</p>
        </div>
        <div className="rounded-lg border border-[var(--border-subtle)] p-3 text-xs">
          <div className="font-semibold">Problem 1</div>
          <p className="mt-1">{grid.problem1}</p>
        </div>
        <div className="rounded-lg border border-[var(--border-subtle)] p-3 text-xs">
          <div className="font-semibold">Problem 2</div>
          <p className="mt-1">{grid.problem2}</p>
        </div>
      </div>
    </section>
  );
}
