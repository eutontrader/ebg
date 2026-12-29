'use client';

import { useState } from 'react';
import type { QuizQuestion, Topic } from '@/types/curriculum';

export function InteractiveSandbox({
  sandboxType,
  quiz,
}: {
  sandboxType: Topic['sandboxType'];
  quiz: QuizQuestion[];
}) {
  const [inputVal, setInputVal] = useState('11011');
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);

  const parsedDecimal = /^[01]+$/.test(inputVal.trim())
    ? parseInt(inputVal.trim(), 2)
    : null;

  return (
    <div className="space-y-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
      <div className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
        Interactive Sandbox ({sandboxType.replace('_', ' ')})
      </div>

      {sandboxType === 'base_converter' && (
        <div className="space-y-2 text-sm">
          <label className="block text-xs text-[var(--text-secondary)]">
            Binary to Decimal Checker (Base 2 → Base 10)
          </label>
          <div className="flex items-center gap-3">
            <input
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="w-40 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 font-mono-tech"
            />
            <span className="font-mono-tech text-sm">
              = {parsedDecimal !== null ? `${parsedDecimal}₁₀` : 'Enter bits 0/1'}
            </span>
          </div>
        </div>
      )}

      {sandboxType !== 'base_converter' && (
        <p className="text-sm text-[var(--text-secondary)]">
          Interactive {sandboxType.replace('_', ' ')} ready for student verification and dry-run checks.
        </p>
      )}

      {quiz.length > 0 && (
        <div className="space-y-2 border-t border-[var(--border-subtle)] pt-4">
          <div className="text-sm font-semibold">{quiz[0].prompt}</div>
          <div className="grid gap-2 sm:grid-cols-2">
            {quiz[0].options.map((opt, idx) => (
              <button
                key={opt}
                type="button"
                onClick={() => setQuizAnswer(idx)}
                className={`rounded-lg border px-3 py-2 text-left text-xs ${
                  quizAnswer === idx
                    ? 'border-cyan-400 bg-cyan-500/15 font-semibold'
                    : 'border-[var(--border-subtle)]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
          {quizAnswer !== null && (
            <p className="text-xs text-[var(--text-secondary)]">
              {quizAnswer === quiz[0].correctIndex ? 'Correct.' : 'Review required.'} {quiz[0].explanation}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
