import plans from '@/data/lesson-plans-5e.json';
import mathData from '@/data/curriculum-math.json';
import itData from '@/data/curriculum-it.json';
import { ClassroomProjector } from '@/components/teacher/ClassroomProjector';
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

export default async function ClassroomPage({
  params,
}: {
  params: Promise<{ 'topic-slug': string }>;
}) {
  const { 'topic-slug': topicSlug } = await params;
  const plan = (plans as LessonPlan5E[]).find((p) => p.topicSlug === topicSlug) ?? (plans[0] as LessonPlan5E);
  return <ClassroomProjector plan={plan} />;
}
