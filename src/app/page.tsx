import Link from 'next/link';
import { SubjectShowcase } from '@/components/marketing/SubjectShowcase';
import { PricingMatrix } from '@/components/marketing/PricingMatrix';

export default function HomePage() {
  return (
    <div className="space-y-14">
      <section className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 sm:p-12">
        <div className="inline-block rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400">
          Exclusive CSEC® Math &amp; IT Scope
        </div>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          Master CSEC® Mathematics &amp; Information Technology.
        </h1>
        <p className="mt-4 max-w-2xl text-base text-[var(--text-secondary)]">
          Original interactive workspaces, step-by-step solvers, SBA guides, and 5E lesson plans for students and educators.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/subjects/csec-mathematics" className="rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950">
            Student Workspace
          </Link>
          <Link href="/teacher/dashboard" className="rounded-xl border border-cyan-400 px-5 py-3 text-sm font-semibold text-cyan-400">
            Teacher 5E Hub
          </Link>
        </div>
      </section>

      <SubjectShowcase />
      <PricingMatrix />
    </div>
  );
}
