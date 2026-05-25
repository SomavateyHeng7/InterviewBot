export type SessionType = 'QUICK' | 'FULL' | 'CUSTOM';
export type SessionStatus = 'ACTIVE' | 'PAUSED' | 'COMPLETED' | 'ABANDONED';
export type QuestionCategory =
  | 'BEHAVIORAL'
  | 'TECHNICAL'
  | 'SITUATIONAL'
  | 'COMPETENCY_BASED'
  | 'CULTURE_FIT';
export type SubscriptionPlan = 'FREE' | 'PRO' | 'ENTERPRISE';

export interface User {
  id: string;
  email: string;
  name: string;
  targetRole: string | null;
  industry: string | null;
  experienceLevel: 'JUNIOR' | 'MID' | 'SENIOR' | null;
  subscriptionTier: SubscriptionPlan;
  createdAt: string;
}

export interface DimensionScores {
  relevance: number;
  structure: number;
  specificity: number;
  keywords: number;
  conciseness: number;
}

export interface AiFeedback {
  overallScore: number;
  dimensionScores: DimensionScores;
  strengths: string[];
  gaps: string[];
  tips: string[];
}

export interface Question {
  id: string;
  text: string;
  category: QuestionCategory;
}

export interface SessionQuestion {
  id: string;
  questionId: string;
  orderIndex: number;
  userAnswer: string | null;
  aiFeedback: AiFeedback | null;
  answeredAt: string | null;
  question: Question;
}

export interface Session {
  id: string;
  sessionType: SessionType;
  status: SessionStatus;
  targetRole: string;
  industry: string;
  overallScore: number | null;
  startedAt: string;
  completedAt: string | null;
}

export interface SessionDetail extends Session {
  sessionQuestions: SessionQuestion[];
}

export interface Summary {
  id: string;
  sessionId: string;
  overallScore: number;
  strengths: string[];
  improvements: string[];
  recommendations: string[];
  pdfUrl: string | null;
  generatedAt: string;
}

export interface AnswerResponse {
  feedback: AiFeedback;
  nextQuestion: Question | null;
  sessionComplete: boolean;
}

export interface DashboardStats {
  totalSessions: number;
  averageScore: number | null;
  scoreTrend: Array<{
    score: number | null;
    completedAt: string | null;
    sessionType: SessionType;
    targetRole: string;
  }>;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}
