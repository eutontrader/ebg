import Link from 'next/link';

export default function StudentOnboardingPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8">
      <div className="text-xs font-mono-tech uppercase tracking-wider text-emerald-400">Student Onboarding</div>
      <h1 className="font-display text-3xl font-bold">Start Studying CSEC® Math &amp; IT</h1>
      <p className="text-sm text-[var(--text-secondary)]">
        Choose a subject hub below to access topic summaries, step-by-step worked examples, and interactive sandboxes.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link href="/subjects/csec-mathematics" className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950">
          Open CSEC® Mathematics
        </Link>
        <Link href="/subjects/csec-information-technology" className="rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950">
          Open CSEC® Information Technology
        </Link>
      </div>
    </div>
  );
}
