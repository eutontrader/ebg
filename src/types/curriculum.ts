export type SubjectSlug = 'csec-mathematics' | 'csec-information-technology';
export type UserRole = 'student' | 'teacher';
export type StudyTrack = 'regular_sba_031' | 'private_alt_032';

export interface WorkedStep {
  stepNumber: number;
  expression: string;
  rationale: string;
  examTrap?: string;
}

export interface WorkedExample {
  id: string;
  title: string;
  difficulty: 'Foundation' | 'Standard' | 'Challenge';
  profileTag: string;
  problem: string;
  steps: WorkedStep[];
  finalAnswer: string;
  proOnly?: boolean;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface OfficialLink {
  label: string;
  url: string;
  category: 'Syllabus Info' | 'Official Store' | 'Announcements' | 'Outbound Only' | 'Syllabus & Notices' | 'Publications';
}

export interface ResourceItem {
  id: string;
  title: string;
  type: 'worksheet_pdf' | 'solution_key_pdf' | 'tier1_worksheet' | 'tier2_worksheet' | 'slide_outline' | 'sba_guide';
  proOnly: boolean;
  summary: string;
}

export interface Topic {
  slug: string;
  title: string;
  objectives: { code: string; summary: string }[];
  conceptSummary: string;
  formulas: { label: string; notation: string; note: string }[];
  sandboxType: 'quadratic_check' | 'bearing_explorer' | 'base_converter' | 'trace_table';
  workedExamples: WorkedExample[];
  quiz: QuizQuestion[];
  resources: ResourceItem[];
  officialLinks: OfficialLink[];
  freePreview?: boolean;
}

export interface ModuleSection {
  slug: string;
  title: string;
  hours?: number;
  credits?: number;
  topics: Topic[];
}

export interface SubjectCatalog {
  slug: SubjectSlug;
  title: string;
  syllabusCode: string;
  examWindow: string;
  tracks: { id: StudyTrack; label: string; paperCode: string }[];
  profiles: string[];
  sbaSummary: { title: string; format: string; components: string[] };
  modules: ModuleSection[];
}

export interface LessonPlan5E {
  topicSlug: string;
  subjectSlug: SubjectSlug;
  departmentName: string;
  defaultDuration: string;
  nationalGoal: string;
  generalObjectives: string[];
  specificObjectives: string[];
  materials: string[];
  engage: { teacherAction: string; studentAction: string };
  explore: { teacherAction: string; studentAction: string };
  explain: { teacherAction: string; studentAction: string };
  elaborate: {
    tier1Support: string;
    tier2Challenge: string;
    groupActivity: string;
    studentAction: string;
  };
  evaluate: { teacherAction: string; exitTicket: string };
  practiceGrid: {
    example: string;
    problem1: string;
    problem2: string;
    helperGuide: string;
  };
}

export interface PricingTier {
  id: string;
  name: string;
  priceMonthly: string;
  priceAnnual: string;
  audience: 'Student' | 'Teacher' | 'All';
  highlighted?: boolean;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
}
