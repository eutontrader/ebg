import { notFound } from 'next/navigation';
import { getSubjectCatalog, VALID_SUBJECTS } from '@/lib/subject-guard';
import { ResourceCard } from '@/components/workspace/ResourceCard';

export function generateStaticParams() {
  return VALID_SUBJECTS.map((slug) => ({ 'subject-slug': slug }));
}

export default async function OfficialResourcesPage({
  params,
}: {
  params: Promise<{ 'subject-slug': string }>;
}) {
  const { 'subject-slug': slug } = await params;
  const catalog = getSubjectCatalog(slug);
  if (!catalog) notFound();

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold">{catalog.title} — Official Outbound Resources</h1>
      <p className="text-sm text-[var(--text-secondary)]">
        CaribbeanExaminationEdge does not host CXC® PDFs or past papers. Use the links below to visit official channels.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <ResourceCard officialLink={{ label: 'CXC® Official Website', url: 'https://www.cxc.org/', category: 'Syllabus & Notices' }} />
        <ResourceCard officialLink={{ label: 'Official CXC® Store', url: 'https://www.cxc.org/store/', category: 'Publications' }} />
      </div>
    </div>
  );
}
