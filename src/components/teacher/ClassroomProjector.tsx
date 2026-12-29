'use client';

import { useState } from 'react';
import type { LessonPlan5E } from '@/types/curriculum';

export function ClassroomProjector({ plan }: { plan: LessonPlan5E }) {
  const slides = [
    { title: 'Objective', body: plan.specificObjectives[0] ?? plan.generalObjectives[0] },
    { title: 'Engage Prompt', body: plan.engage.teacherAction },
    { title: 'Explore Activity', body: plan.explore.studentAction },
    { title: 'Exit Ticket', body: plan.evaluate.exitTicket },
  ];
  const [index, setIndex] = useState(0);

  return (
    <div className="flex min-h-[70vh] flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[#0B1220] p-8 text-white">
      <div className="flex items-center justify-between text-xs uppercase tracking-widest text-cyan-300">
        <span>Classroom Projector Mode</span>
        <span>Slide {index + 1} / {slides.length}</span>
      </div>
      <div className="my-auto space-y-4">
        <h2 className="font-display text-3xl font-bold">{slides[index].title}</h2>
        <p className="text-xl leading-relaxed text-slate-200">{slides[index].body}</p>
      </div>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          className="rounded-lg border border-slate-700 px-4 py-2 text-sm"
        >
          Previous
        </button>
        <button
          type="button"
          onClick={() => setIndex((i) => Math.min(slides.length - 1, i + 1))}
          className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950"
        >
          Next Reveal
        </button>
      </div>
    </div>
  );
}
