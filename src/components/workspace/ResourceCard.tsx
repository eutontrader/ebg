import type { OfficialLink, ResourceItem } from '@/types/curriculum';

export function ResourceCard({
  resource,
  officialLink,
}: {
  resource?: ResourceItem;
  officialLink?: OfficialLink;
}) {
  if (officialLink) {
    return (
      <a
        href={officialLink.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block rounded-xl border border-cyan-500/40 bg-cyan-500/10 p-3.5 text-xs transition hover:border-cyan-400"
      >
        <div className="font-semibold text-cyan-300">{officialLink.label} ↗</div>
        <div className="mt-0.5 text-[var(--text-secondary)]">{officialLink.category} · External</div>
      </a>
    );
  }
  if (!resource) return null;

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 text-xs">
      <div>
        <div className="font-semibold">{resource.title}</div>
        <div className="text-[var(--text-secondary)]">{resource.summary}</div>
      </div>
      <span className="rounded bg-[var(--bg-subtle)] px-2.5 py-1 font-mono-tech">
        {resource.proOnly ? 'Pro PDF' : 'Free PDF'}
      </span>
    </div>
  );
}
