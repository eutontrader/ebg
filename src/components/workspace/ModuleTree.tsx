import Link from 'next/link';
import type { ModuleSection, SubjectSlug } from '@/types/curriculum';

export function ModuleTree({
  subjectSlug,
  modules,
  activeTopicSlug,
}: {
  subjectSlug: SubjectSlug;
  modules: ModuleSection[];
  activeTopicSlug: string;
}) {
  return (
    <aside className="space-y-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
      <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
        Curriculum Outline
      </div>
      {modules.map((mod) => (
        <div key={mod.slug} className="space-y-1.5">
          <div className="text-xs font-bold">{mod.title}</div>
          <ul className="space-y-1">
            {mod.topics.map((topic) => {
              const active = topic.slug === activeTopicSlug;
              return (
                <li key={topic.slug}>
                  <Link
                    href={`/subjects/${subjectSlug}/${mod.slug}/${topic.slug}`}
                    className={`block rounded-lg px-2.5 py-1.5 text-xs transition ${
                      active
                        ? 'bg-emerald-500/15 font-semibold text-emerald-400'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    {topic.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </aside>
  );
}
