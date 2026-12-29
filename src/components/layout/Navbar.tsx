'use client';

import Link from 'next/link';
import { useRole } from '@/lib/role-context';
import { RoleSwitcher } from './RoleSwitcher';

export function Navbar() {
  const { role, theme, toggleTheme } = useRole();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Link href="/" className="font-display text-base font-bold tracking-tight">
            CaribbeanExamination<span className="text-emerald-500">Edge</span>
          </Link>
          <nav className="hidden items-center gap-4 text-sm md:flex">
            {role === 'student' ? (
              <>
                <Link href="/subjects" className="hover:text-emerald-500">Subjects</Link>
                <Link href="/subjects/csec-mathematics/sba-guide" className="hover:text-emerald-500">SBA Hub</Link>
              </>
            ) : (
              <>
                <Link href="/teacher/dashboard" className="hover:text-cyan-400">Teacher Hub</Link>
                <Link href="/teacher/lesson-plans/number-theory-and-bases" className="hover:text-cyan-400">5E Plans</Link>
                <Link href="/teacher/classroom/number-theory-and-bases" className="hover:text-cyan-400">Projector</Link>
              </>
            )}
            <Link href="/pricing" className="hover:opacity-80">Pricing</Link>
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          <RoleSwitcher />
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light or dark theme"
            className="rounded-lg border border-[var(--border-subtle)] px-2.5 py-1.5 text-xs font-medium"
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          <Link
            href={role === 'student' ? '/onboarding/student' : '/onboarding/teacher'}
            className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white dark:bg-white dark:text-slate-900"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}
