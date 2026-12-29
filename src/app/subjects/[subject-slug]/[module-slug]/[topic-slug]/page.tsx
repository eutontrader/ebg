import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getSubjectCatalog, VALID_SUBJECTS } from '@/lib/subject-guard';
import { ModuleTree } from '@/components/workspace/ModuleTree';
import { StepByStepSolver } from '@/components/workspace/StepByStepSolver';
import { InteractiveSandbox } from '@/components/workspace/InteractiveSandbox';
import { ResourceCard } from '@/components/workspace/ResourceCard';

export function generateStaticParams() {
  const params: { 'subject-slug': string; 'module-slug': string; 'topic-slug': string }[] = [];
  for (const slug of VALID_SUBJECTS) {
    const catalog = getSubjectCatalog(slug);
    if (!catalog) continue;
    for (const mod of catalog.modules) {
      for (const topic of mod.topics) {
        params.push({
          'subject-slug': slug,
          'module-slug': mod.slug,
          'topic-slug': topic.slug,
        });
      }
    }
  }
  return params;
}

export default async function TopicWorkspacePage({
  params,
}: {
  params: Promise<{ 'subject-slug': string; 'module-slug': string; 'topic-slug': string }>;
}) {
  const { 'subject-slug': subjectSlug, 'module-slug': moduleSlug, 'topic-slug': topicSlug } = await params;
  const catalog = getSubjectCatalog(subjectSlug);
  if (!catalog) notFound();

  const mod = catalog.modules.find((m) => m.slug === moduleSlug) ?? catalog.modules[0];
  const topic = mod?.topics.find((t) => t.slug === topicSlug) ?? mod?.topics[0];
  if (!mod || !topic) notFound();

  return (
    <div className="grid gap-6 lg:grid-cols-[260px_1fr_300px]">
      <ModuleTree subjectSlug={catalog.slug} modules={catalog.modules} activeTopicSlug={topic.slug} />

      <div className="space-y-6">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <div className="text-xs font-mono-tech text-[var(--text-secondary)]">{catalog.title} · {mod.title}</div>
          <h1 className="mt-1 font-display text-2xl font-bold">{topic.title}</h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{topic.conceptSummary}</p>
          <div className="mt-4 flex flex-wrap gap-3 text-xs">
            <Link href={`/teacher/lesson-plans/${topic.slug}`} className="font-semibold text-cyan-400">
              View 5E Lesson Plan →
            </Link>
            <Link href={`/teacher/classroom/${topic.slug}`} className="font-semibold text-emerald-400">
              Launch Projector Mode →
            </Link>
          </div>
        </div>

        <StepByStepSolver examples={topic.workedExamples} />
        <InteractiveSandbox sandboxType={topic.sandboxType} quiz={topic.quiz} />

        <div className="grid gap-3 sm:grid-cols-2">
          {topic.resources.map((r) => <ResourceCard key={r.id} resource={r} />)}
        </div>
      </div>

      <aside className="space-y-4">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
          <h2 className="text-xs font-bold uppercase tracking-wider">Key Formulas &amp; Terms</h2>
          <div className="mt-3 space-y-2.5">
            {topic.formulas.map((f) => (
              <div key={f.label} className="rounded-lg bg-[var(--bg-subtle)] p-2.5 text-xs">
                <div className="font-semibold">{f.label}</div>
                <div className="mt-1 font-mono-tech">{f.notation}</div>
                <div className="mt-1 text-[var(--text-secondary)]">{f.note}</div>
              </div>
            ))}
          </div>
        </div>
        {topic.officialLinks.map((link) => <ResourceCard key={link.url + link.label} officialLink={link} />)}
      </aside>
    </div>
  );
}
