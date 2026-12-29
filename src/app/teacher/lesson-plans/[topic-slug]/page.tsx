import plans from '@/data/lesson-plans-5e.json';
import mathData from '@/data/curriculum-math.json';
import itData from '@/data/curriculum-it.json';
import { LessonPlan5ERenderer } from '@/components/teacher/LessonPlan5ERenderer';
import type { LessonPlan5E } from '@/types/curriculum';

export function generateStaticParams() {
  const slugs = new Set<string>(plans.map((p) => p.topicSlug));
  for (const mod of [...mathData.modules, ...itData.modules]) {
    for (const topic of mod.topics) {
      slugs.add(topic.slug);
    }
  }
  return Array.from(slugs).map((topicSlug) => ({ 'topic-slug': topicSlug }));
}

export default async function LessonPlanPage({
  params,
}: {
  params: Promise<{ 'topic-slug': string }>;
}) {
  const { 'topic-slug': topicSlug } = await params;
  const plan = (plans as LessonPlan5E[]).find((p) => p.topicSlug === topicSlug) ?? (plans[0] as LessonPlan5E);

  return (
    <div className="space-y-6">
      <div className="no-print flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">5E Lesson Plan Studio</h1>
        <span className="text-xs text-[var(--text-secondary)]">Use Ctrl/Cmd + P for print-ready layout</span>
      </div>
      <LessonPlan5ERenderer plan={plan} />
    </div>
  );
}
