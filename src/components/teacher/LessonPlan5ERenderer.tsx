'use client';

import { useState } from 'react';
import type { LessonPlan5E } from '@/types/curriculum';
import { PracticeGridAppendix } from './PracticeGridAppendix';

export function LessonPlan5ERenderer({ plan }: { plan: LessonPlan5E }) {
  const [teacher, setTeacher] = useState('');
  const [date, setDate] = useState('2026-12-29');
  const [gradeClass, setGradeClass] = useState('Form 4 / Grade 10');
  const [strengths, setStrengths] = useState('');
  const [improvements, setImprovements] = useState('');

  return (
    <article className="space-y-6">
      <section className="print-sheet rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
        <h2 className="font-display text-lg font-bold tracking-tight">
          {plan.departmentName} DEPARTMENT LESSON PLAN
        </h2>
        <div className="mt-4 grid gap-3 text-xs sm:grid-cols-3">
          <label className="space-y-1">
            <span className="text-[var(--text-secondary)]">Teacher</span>
            <input value={teacher} onChange={(e) => setTeacher(e.target.value)} className="w-full rounded border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1.5" />
          </label>
          <label className="space-y-1">
            <span className="text-[var(--text-secondary)]">Date</span>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full rounded border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1.5" />
          </label>
          <label className="space-y-1">
            <span className="text-[var(--text-secondary)]">Grade / Class</span>
            <input value={gradeClass} onChange={(e) => setGradeClass(e.target.value)} className="w-full rounded border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1.5" />
          </label>
        </div>
        <div className="mt-4 grid gap-2 text-xs text-[var(--text-secondary)] sm:grid-cols-2">
          <div><strong className="text-[var(--text-primary)]">National Goal:</strong> {plan.nationalGoal}</div>
          <div><strong className="text-[var(--text-primary)]">Duration:</strong> {plan.defaultDuration}</div>
          <div><strong className="text-[var(--text-primary)]">General Objective:</strong> {plan.generalObjectives.join('; ')}</div>
          <div><strong className="text-[var(--text-primary)]">Specific Objective:</strong> {plan.specificObjectives.join('; ')}</div>
        </div>
      </section>

      <section className="print-sheet space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
        {[
          ['1. Engage', plan.engage.teacherAction, plan.engage.studentAction],
          ['2. Explore', plan.explore.teacherAction, plan.explore.studentAction],
          ['3. Explain', plan.explain.teacherAction, plan.explain.studentAction],
        ].map(([stage, tAction, sAction]) => (
          <div key={stage} className="grid gap-3 rounded-lg border border-[var(--border-subtle)] p-3.5 text-xs md:grid-cols-3">
            <div className="font-bold">{stage}</div>
            <div><span className="font-semibold">Teacher:</span> {tAction}</div>
            <div><span className="font-semibold">Student:</span> {sAction}</div>
          </div>
        ))}

        <div className="grid gap-3 rounded-lg border border-[var(--border-subtle)] p-3.5 text-xs md:grid-cols-2">
          <div>
            <div className="font-bold">4. Elaborate / Differentiate — Tier 1 Support</div>
            <p className="mt-1 text-[var(--text-secondary)]">{plan.elaborate.tier1Support}</p>
            <p className="mt-1 text-[var(--text-secondary)]">Group: {plan.elaborate.groupActivity}</p>
          </div>
          <div>
            <div className="font-bold">Tier 2 Extension / Challenge</div>
            <p className="mt-1 text-[var(--text-secondary)]">{plan.elaborate.tier2Challenge}</p>
            <p className="mt-1 text-[var(--text-secondary)]">Action: {plan.elaborate.studentAction}</p>
          </div>
        </div>

        <div className="rounded-lg border border-[var(--border-subtle)] p-3.5 text-xs">
          <div className="font-bold">5. Evaluate &amp; Exit Ticket</div>
          <p className="mt-1">{plan.evaluate.teacherAction}</p>
          <p className="mt-1 font-mono-tech text-emerald-400">Exit Ticket: {plan.evaluate.exitTicket}</p>
        </div>
      </section>

      <PracticeGridAppendix grid={plan.practiceGrid} />

      <section className="print-sheet grid gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 text-xs sm:grid-cols-2">
        <label className="space-y-1">
          <span className="font-semibold">Post-Lesson Reflection: Strengths</span>
          <textarea rows={3} value={strengths} onChange={(e) => setStrengths(e.target.value)} className="w-full rounded border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-2" />
        </label>
        <label className="space-y-1">
          <span className="font-semibold">Areas for Improvement / Next Steps</span>
          <textarea rows={3} value={improvements} onChange={(e) => setImprovements(e.target.value)} className="w-full rounded border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-2" />
        </label>
      </section>
    </article>
  );
}
