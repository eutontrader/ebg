'use client';

import { useState } from 'react';
import type { WorkedExample } from '@/types/curriculum';

export function StepByStepSolver({ examples }: { examples: WorkedExample[] }) {
  const [openId, setOpenId] = useState<string>(examples[0]?.id ?? '');
  const [revealedCount, setRevealedCount] = useState<number>(1);

  if (!examples.length) {
    return (
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-sm text-[var(--text-secondary)]">
        Worked examples for this topic are queued in the original question bank.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {examples.map((ex) => {
        const isOpen = openId === ex.id;
        return (
          <div
            key={ex.id}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
          >
            <button
              type="button"
              onClick={() => {
                setOpenId(ex.id);
                setRevealedCount(1);
              }}
              className="flex w-full items-center justify-between text-left"
            >
              <div>
                <span className="mr-2 rounded bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-mono-tech">
                  {ex.profileTag} · {ex.difficulty}
                </span>
                <span className="font-semibold">{ex.title}</span>
              </div>
              <span className="text-xs text-[var(--text-secondary)]">{isOpen ? 'Hide' : 'Open'}</span>
            </button>

            {isOpen && (
              <div className="mt-4 space-y-3 border-t border-[var(--border-subtle)] pt-4">
                <p className="text-sm font-medium">{ex.problem}</p>
                {ex.steps.slice(0, revealedCount).map((step) => (
                  <div key={step.stepNumber} className="rounded-lg bg-[var(--bg-subtle)] p-3 text-sm">
                    <div className="font-mono-tech text-xs font-semibold text-emerald-400">
                      Step {step.stepNumber}: {step.expression}
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">{step.rationale}</p>
                    {step.examTrap && (
                      <p className="mt-1.5 text-xs text-amber-400">Exam trap: {step.examTrap}</p>
                    )}
                  </div>
                ))}

                <div className="flex flex-wrap items-center gap-2">
                  {revealedCount < ex.steps.length ? (
                    <button
                      type="button"
                      onClick={() => setRevealedCount((c) => c + 1)}
                      className="rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-slate-950"
                    >
                      Reveal Step {revealedCount + 1}
                    </button>
                  ) : (
                    <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold">
                      Final Answer: <span className="font-mono-tech">{ex.finalAnswer}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
