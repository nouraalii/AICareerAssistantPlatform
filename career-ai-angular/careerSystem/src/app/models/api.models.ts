export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface User {
  _id: string;
  fullName: string;
  email: string;
  title?: string;
  bio?: string;
  currentRole?: string;
  targetRole?: string;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CV {
  _id: string;
  userId: string;
  fileName?: string;
  fileType: string;
  version: number;
  title: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  analysis?: any; // Kept for legacy support
}

export interface AnalysisSkill {
  name: string;
  category: 'technical' | 'soft';
}

export interface Analysis {
  _id: string;
  userId: string;
  cvId: string;
  extractedSkills: AnalysisSkill[];
  experienceLevel: 'junior' | 'mid' | 'senior';
  missingSkills: string[];
  resumeScore: number;
  scoreBreakdown: {
    skillsCoverage: number;
    experienceLevel: number;
    completeness: number;
    industryRelevance: number;
  };
  targetRole: string;
  createdAt: string;
}

export interface Recommendation {
  suggestedSkills: string[];
  recommendedTechnologies: string[];
  careerPathProgression: {
    step: string;
    description: string;
  }[];
}

export interface RoadmapResource {
  title: string;
  type: 'course' | 'article' | 'project' | 'docs';
  url?: string | null;
}

export interface RoadmapStep {
  _id: string;
  title: string;
  description: string;
  month: number;
  resources: RoadmapResource[];
  status: 'not_started' | 'in_progress' | 'completed';
}

export interface Roadmap {
  _id: string;
  userId: string;
  targetRole: string;
  steps: RoadmapStep[];
  generatedAt: string;
}

export interface SkillProgress {
  _id: string;
  userId: string;
  skill: string;
  status: 'not_started' | 'in_progress' | 'completed';
  notes?: string;
  updatedAt: string;
}

export interface DashboardStats {
  resumeScoreHistory: { date: string; score: number }[];
  skillsOverview: {
    byCategory: { technical: number; soft: number };
    byStatus: { not_started: number; in_progress: number; completed: number };
  };
  currentExperienceLevel: string | null;
  roadmapProgress: {
    completedSteps: number;
    totalSteps: number;
    percentage: number;
  };
}
