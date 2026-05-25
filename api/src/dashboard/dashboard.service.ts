import { Injectable } from '@nestjs/common';
import { SessionStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getStats(userId: string) {
    const [totalSessions, recentSessions] = await Promise.all([
      this.prisma.session.count({
        where: { userId, status: SessionStatus.COMPLETED },
      }),
      this.prisma.session.findMany({
        where: { userId, status: SessionStatus.COMPLETED, overallScore: { not: null } },
        select: { overallScore: true, completedAt: true, sessionType: true, targetRole: true },
        orderBy: { completedAt: 'desc' },
        take: 30,
      }),
    ]);

    const scores = recentSessions.map((s) => s.overallScore!);
    const averageScore = scores.length
      ? Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10) / 10
      : null;

    return {
      totalSessions,
      averageScore,
      scoreTrend: recentSessions.map((s) => ({
        score: s.overallScore,
        completedAt: s.completedAt,
        sessionType: s.sessionType,
        targetRole: s.targetRole,
      })),
    };
  }
}
