import { notFound } from 'next/navigation';
import { getSubjectCatalog, VALID_SUBJECTS } from '@/lib/subject-guard';

export function generateStaticParams() {
  return VALID_SUBJECTS.map((slug) => ({ 'subject-slug': slug }));
}

export default async function SbaGuidePage({
  params,
}: {
  params: Promise<{ 'subject-slug': string }>;
}) {
  const { 'subject-slug': slug } = await params;
  const catalog = getSubjectCatalog(slug);
  if (!catalog) notFound();

  return (
    <div className="space-y-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8">
      <h1 className="font-display text-3xl font-bold">{catalog.sbaSummary.title}</h1>
      <p className="text-sm text-[var(--text-secondary)]">{catalog.sbaSummary.format}</p>
      <ol className="space-y-2 text-sm">
        {catalog.sbaSummary.components.map((c, i) => (
          <li key={c} className="rounded-lg bg-[var(--bg-subtle)] p-3">{i + 1}. {c}</li>
        ))}
      </ol>
    </div>
  );
}
