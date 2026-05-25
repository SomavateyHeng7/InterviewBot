import { api } from './client';
import type { Session, SessionDetail, SessionType, Summary, AnswerResponse, Question } from '../types';

export const sessionsApi = {
  create: (body: { sessionType: SessionType; targetRole?: string; industry?: string }) =>
    api.post<{ session: Session; currentQuestion: Question }>('/sessions', body),

  list: (after?: string, limit = 10) => {
    const params = new URLSearchParams({ limit: String(limit) });
    if (after) params.set('after', after);
    return api.get<Session[]>(`/sessions?${params}`);
  },

  get: (id: string) => api.get<SessionDetail>(`/sessions/${id}`),

  submitAnswer: (sessionId: string, answer: string) =>
    api.post<AnswerResponse>(`/sessions/${sessionId}/answers`, { answer }),

  complete: (sessionId: string) => api.post<{ message: string }>(`/sessions/${sessionId}/complete`),

  getSummary: (sessionId: string) => api.get<Summary>(`/sessions/${sessionId}/summary`),
};
