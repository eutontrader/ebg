import type { SubjectCatalog, SubjectSlug } from '@/types/curriculum';
import mathData from '@/data/curriculum-math.json';
import itData from '@/data/curriculum-it.json';

export const VALID_SUBJECTS: readonly SubjectSlug[] = [
  'csec-mathematics',
  'csec-information-technology',
] as const;

export function isValidSubjectSlug(slug: string): slug is SubjectSlug {
  return (VALID_SUBJECTS as readonly string[]).includes(slug);
}

export function getSubjectCatalog(slug: string): SubjectCatalog | null {
  if (!isValidSubjectSlug(slug)) return null;
  return slug === 'csec-mathematics'
    ? (mathData as SubjectCatalog)
    : (itData as SubjectCatalog);
}
