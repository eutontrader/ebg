import Link from 'next/link';
import plans from '@/data/lesson-plans-5e.json';

export default function TeacherDashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold">Teacher Hub — 5E Lesson Plans</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {plans.map((plan) => (
          <div key={plan.topicSlug} className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <div className="font-mono-tech text-xs text-cyan-400">{plan.departmentName} · {plan.defaultDuration}</div>
            <h2 className="mt-1 font-display text-lg font-bold">{plan.topicSlug.replace(/-/g, ' ')}</h2>
            <p className="mt-2 text-xs text-[var(--text-secondary)]">{plan.specificObjectives[0]}</p>
            <div className="mt-4 flex gap-4 text-xs font-semibold">
              <Link href={`/teacher/lesson-plans/${plan.topicSlug}`} className="text-emerald-400">Open 5E Plan →</Link>
              <Link href={`/teacher/classroom/${plan.topicSlug}`} className="text-cyan-400">Projector Mode →</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
