import { Injectable, NotFoundException } from '@nestjs/common';
import { QuestionCategory, Session } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class QuestionsService {
  constructor(private prisma: PrismaService) {}

  async pickNext(session: Session, excludeIds: string[]) {
    const where = {
      isActive: true,
      ...(excludeIds.length ? { id: { notIn: excludeIds } } : {}),
    };

    const questionSelect = {
      id: true, text: true, category: true,
      industryTags: true, roleTags: true, difficulty: true,
    };

    // Prefer questions matching session's role or industry
    const targeted = await this.prisma.question.findFirst({
      where: {
        ...where,
        OR: [
          { roleTags: { hasSome: [session.targetRole] } },
          { industryTags: { hasSome: [session.industry] } },
        ],
      },
      select: questionSelect,
      orderBy: { createdAt: 'asc' },
    });

    if (targeted) return targeted;

    // Fallback: any active question not yet answered
    const fallback = await this.prisma.question.findFirst({
      where,
      select: questionSelect,
      orderBy: { createdAt: 'asc' },
    });

    if (!fallback) {
      throw new NotFoundException({
        code: 'NO_QUESTIONS',
        message: 'No questions available for this role. Please contact support.',
      });
    }

    return fallback;
  }

  async list(
    filters: { category?: string; industry?: string; role?: string },
    pagination: { after?: string; limit: number },
  ) {
    return this.prisma.question.findMany({
      where: {
        isActive: true,
        ...(filters.category ? { category: filters.category as QuestionCategory } : {}),
        ...(filters.industry ? { industryTags: { has: filters.industry } } : {}),
        ...(filters.role ? { roleTags: { has: filters.role } } : {}),
      },
      take: pagination.limit,
      ...(pagination.after ? { cursor: { id: pagination.after }, skip: 1 } : {}),
      select: {
        id: true,
        text: true,
        category: true,
        industryTags: true,
        roleTags: true,
        difficulty: true,
      },
      orderBy: { createdAt: 'asc' },
    });
  }
}
