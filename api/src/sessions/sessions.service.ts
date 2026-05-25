import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { SessionStatus, SessionType, SubscriptionPlan, User } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { LlmService } from '../llm/llm.service';
import { QuestionsService } from '../questions/questions.service';
import { CreateSessionDto } from './dto/create-session.dto';

const FREE_WEEKLY_LIMIT = 3;

@Injectable()
export class SessionsService {
  constructor(
    private prisma: PrismaService,
    private llm: LlmService,
    private questions: QuestionsService,
  ) {}

  async create(user: User, dto: CreateSessionDto) {
    // Enforce Free tier weekly limit
    if (user.subscriptionTier === SubscriptionPlan.FREE) {
      await this.enforceFreeLimit(user.id);
    }

    const session = await this.prisma.session.create({
      data: {
        userId: user.id,
        sessionType: dto.sessionType,
        targetRole: dto.targetRole ?? user.targetRole ?? 'General',
        industry: dto.industry ?? user.industry ?? 'General',
        status: SessionStatus.ACTIVE,
      },
    });

    // Load first question and attach to session
    const firstQuestion = await this.questions.pickNext(session, []);
    await this.prisma.sessionQuestion.create({
      data: {
        sessionId: session.id,
        questionId: firstQuestion.id,
        orderIndex: 1,
      },
    });

    return { session, currentQuestion: firstQuestion };
  }

  async list(userId: string, pagination: { after?: string; limit: number }) {
    return this.prisma.session.findMany({
      where: { userId },
      take: pagination.limit,
      ...(pagination.after ? { cursor: { id: pagination.after }, skip: 1 } : {}),
      orderBy: { startedAt: 'desc' },
      select: {
        id: true, sessionType: true, status: true,
        targetRole: true, industry: true, overallScore: true,
        startedAt: true, completedAt: true,
      },
    });
  }

  async findOne(userId: string, sessionId: string) {
    const session = await this.prisma.session.findFirst({
      where: { id: sessionId, userId },
      include: {
        sessionQuestions: {
          select: {
            id: true, questionId: true, orderIndex: true,
            userAnswer: true, answeredAt: true,
            question: { select: { id: true, text: true } },
          },
          orderBy: { orderIndex: 'asc' },
        },
      },
    });
    if (!session) throw new NotFoundException({ code: 'SESSION_NOT_FOUND', message: 'Session not found.' });
    return session;
  }

  async submitAnswer(user: User, sessionId: string, answerText: string) {
    const session = await this.findOne(user.id, sessionId);

    if (session.status !== SessionStatus.ACTIVE) {
      throw new BadRequestException({ code: 'SESSION_NOT_ACTIVE', message: 'Session is not active.' });
    }

    // Edge cases: empty, too short, too long
    const trimmed = answerText.trim();
    if (!trimmed) return null; // EC-01: ignore silently
    if (trimmed.length < 10) {
      return { prompt: "Can you expand on that? A good answer usually includes a specific example, your role, and the outcome." };
    }
    const safeAnswer = trimmed.slice(0, 5000); // EC-02: truncate at 5000 chars

    // Find the current unanswered question
    const current = session.sessionQuestions.find((sq) => !sq.answeredAt);
    if (!current) throw new BadRequestException({ code: 'NO_ACTIVE_QUESTION', message: 'No active question.' });

    // Run scoring (hybrid: rule-based + LLM)
    const feedback = await this.llm.scoreAnswer({
      question: current.question.text,
      answer: safeAnswer,
      role: session.targetRole,
      industry: session.industry,
      tier: user.subscriptionTier,
    });

    // Persist the answer + feedback
    await this.prisma.sessionQuestion.update({
      where: { id: current.id },
      data: { userAnswer: safeAnswer, aiFeedback: feedback as object, answeredAt: new Date() },
    });

    // Store messages for context window
    await this.prisma.message.createMany({
      data: [
        { sessionId, role: 'USER', text: safeAnswer },
        { sessionId, role: 'ASSISTANT', text: JSON.stringify(feedback) },
      ],
    });

    // Decide next question or end session
    const answeredIds = session.sessionQuestions
      .filter((sq) => sq.answeredAt || sq.id === current.id)
      .map((sq) => sq.questionId);

    const questionLimit = this.getQuestionLimit(session.sessionType);
    const sessionComplete = answeredIds.length >= questionLimit;

    let nextQuestion = null;
    if (!sessionComplete) {
      nextQuestion = await this.questions.pickNext(session, answeredIds);
      await this.prisma.sessionQuestion.create({
        data: {
          sessionId,
          questionId: nextQuestion.id,
          orderIndex: current.orderIndex + 1,
        },
      });
    }

    return { feedback, nextQuestion, sessionComplete };
  }

  async complete(userId: string, sessionId: string) {
    const session = await this.findOne(userId, sessionId);

    await this.prisma.session.update({
      where: { id: sessionId },
      data: { status: SessionStatus.COMPLETED, completedAt: new Date() },
    });

    // Async: queue summary generation job here (BullMQ)
    // summaryQueue.add('generate', { sessionId });

    return { message: 'Session completed. Summary is being generated.' };
  }

  async getSummary(userId: string, sessionId: string) {
    const summary = await this.prisma.summary.findFirst({
      where: { sessionId, userId },
    });
    if (!summary) throw new NotFoundException({ code: 'SUMMARY_NOT_READY', message: 'Summary not ready yet.' });
    return summary;
  }

  private async enforceFreeLimit(userId: string) {
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const count = await this.prisma.session.count({
      where: { userId, startedAt: { gte: weekAgo } },
    });
    if (count >= FREE_WEEKLY_LIMIT) {
      throw new ForbiddenException({
        code: 'FREE_LIMIT_REACHED',
        message: "You've used your 3 free sessions this week. Upgrade to Pro for unlimited?",
      });
    }
  }

  private getQuestionLimit(type: SessionType) {
    return { QUICK: 3, FULL: 10, CUSTOM: 7 }[type] ?? 5;
  }
}
