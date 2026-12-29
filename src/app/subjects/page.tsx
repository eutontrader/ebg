import { SubjectShowcase } from '@/components/marketing/SubjectShowcase';

export default function SubjectsPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold">Active CSEC® Subjects</h1>
      <SubjectShowcase />
    </div>
  );
}
