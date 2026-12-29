import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-10 text-sm">
      <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="font-display font-bold">CaribbeanExaminationEdge</div>
          <div className="flex flex-wrap gap-5 text-[var(--text-secondary)]">
            <Link href="/subjects">Subjects</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/teacher/dashboard">Teacher Hub</Link>
            <a href="https://www.cxc.org/" target="_blank" rel="noopener noreferrer">cxc.org</a>
          </div>
        </div>
        <p className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
          CaribbeanExaminationEdge is an independent educational platform and is not affiliated with, endorsed by, or sponsored by the Caribbean Examinations Council (CXC®). All study guides, diagrams, interactive tools, and practice questions are original works created to support student learning.
        </p>
        <div className="text-xs text-[var(--text-secondary)]">
          © 2026 CaribbeanExaminationEdge. CSEC® Mathematics &amp; CSEC® Information Technology only.
        </div>
      </div>
    </footer>
  );
}
