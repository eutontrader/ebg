import Link from 'next/link';

export default function TeacherOnboardingPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8">
      <div className="text-xs font-mono-tech uppercase tracking-wider text-cyan-400">Teacher Onboarding</div>
      <h1 className="font-display text-3xl font-bold">Access 5E Lesson Plans &amp; Projector Mode</h1>
      <p className="text-sm text-[var(--text-secondary)]">
        Open the Teacher Hub to browse printable 5E lesson plans, practice grids, and classroom slide reveals.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link href="/teacher/dashboard" className="rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950">
          Open Teacher Hub
        </Link>
        <Link href="/teacher/classroom/number-theory-and-bases" className="rounded-lg border border-emerald-500 px-4 py-2 text-sm font-semibold text-emerald-400">
          Launch Projector Demo
        </Link>
      </div>
    </div>
  );
}
