import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getSubjectCatalog, VALID_SUBJECTS } from '@/lib/subject-guard';
import { ResourceCard } from '@/components/workspace/ResourceCard';

export function generateStaticParams() {
  return VALID_SUBJECTS.map((slug) => ({ 'subject-slug': slug }));
}

export default async function SubjectHubPage({
  params,
}: {
  params: Promise<{ 'subject-slug': string }>;
}) {
  const { 'subject-slug': slug } = await params;
  const catalog = getSubjectCatalog(slug);
  if (!catalog) notFound();

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <div>
          <div className="font-mono-tech text-xs text-[var(--text-secondary)]">{catalog.syllabusCode}</div>
          <h1 className="font-display text-3xl font-bold">{catalog.title}</h1>
          <div className="mt-3 flex flex-wrap gap-2">
            {catalog.profiles.map((p) => (
              <span key={p} className="rounded-full bg-[var(--bg-subtle)] px-3 py-1 text-xs font-medium">
                Profile: {p}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {catalog.modules.map((mod) => (
            <section key={mod.slug} className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <h2 className="font-display text-lg font-bold">{mod.title}</h2>
              <ul className="mt-3 space-y-2">
                {mod.topics.map((t) => (
                  <li key={t.slug}>
                    <Link
                      href={`/subjects/${catalog.slug}/${mod.slug}/${t.slug}`}
                      className="block rounded-lg bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm hover:opacity-90"
                    >
                      {t.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <aside className="space-y-4">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <h2 className="font-display text-base font-bold">{catalog.sbaSummary.title}</h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">{catalog.sbaSummary.format}</p>
          <ul className="mt-3 space-y-1.5 text-xs">
            {catalog.sbaSummary.components.map((c) => <li key={c}>• {c}</li>)}
          </ul>
          <Link href={`/subjects/${catalog.slug}/sba-guide`} className="mt-4 inline-block text-xs font-semibold text-emerald-400">
            Open SBA Guide →
          </Link>
        </div>
        <ResourceCard officialLink={{ label: 'Official CXC® Portal', url: 'https://www.cxc.org/', category: 'Outbound Only' }} />
      </aside>
    </div>
  );
}
