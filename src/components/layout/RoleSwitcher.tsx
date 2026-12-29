'use client';

import { useRole } from '@/lib/role-context';

export function RoleSwitcher() {
  const { role, setRole } = useRole();

  return (
    <div
      role="group"
      aria-label="Portal role switcher"
      className="inline-flex rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-0.5 text-xs font-medium"
    >
      <button
        type="button"
        onClick={() => setRole('student')}
        className={`rounded-full px-3 py-1 transition ${
          role === 'student'
            ? 'bg-emerald-500 text-slate-950 font-semibold'
            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
        }`}
      >
        Student
      </button>
      <button
        type="button"
        onClick={() => setRole('teacher')}
        className={`rounded-full px-3 py-1 transition ${
          role === 'teacher'
            ? 'bg-cyan-400 text-slate-950 font-semibold'
            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
        }`}
      >
        Teacher
      </button>
    </div>
  );
}
