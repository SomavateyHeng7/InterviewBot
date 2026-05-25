import { Injectable } from '@nestjs/common';
import { SubscriptionPlan } from '@prisma/client';

export interface ScoreAnswerInput {
  question: string;
  answer: string;
  role: string;
  industry: string;
  tier: SubscriptionPlan;
}

export interface DimensionScores {
  relevance: number;
  structure: number;
  specificity: number;
  keywords: number;
  conciseness: number;
}

export interface ScoreFeedback {
  overallScore: number;
  dimensionScores: DimensionScores;
  strengths: string[];
  gaps: string[];
  tips: string[];
}

@Injectable()
export class LlmService {
  // TODO: replace stub with real OpenAI call (gpt-4o for Pro, gpt-3.5-turbo for Free)
  async scoreAnswer(_input: ScoreAnswerInput): Promise<ScoreFeedback> {
    return {
      overallScore: 7,
      dimensionScores: {
        relevance: 7,
        structure: 6,
        specificity: 7,
        keywords: 6,
        conciseness: 8,
      },
      strengths: ['Clear communication'],
      gaps: ['Could include specific metrics or outcomes'],
      tips: ['Structure your answer using STAR: Situation, Task, Action, Result.'],
    };
  }
}
