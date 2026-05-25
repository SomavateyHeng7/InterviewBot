import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Session, Question, SessionType } from '../types';
import { sessionsApi } from '../lib/sessions';
import { ApiResponseError } from '../lib/client';
import { useAuthStore } from '../contexts/auth';
import { Layout } from '../components/Layout';
import { SessionStarter } from '../components/chat/SessionStarter';
import { ChatWindow } from '../components/chat/ChatWindow';

interface ActiveSession {
  session: Session;
  firstQuestion: Question;
}

export function Chat() {
  const { sessionId } = useParams<{ sessionId?: string }>();
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const [active, setActive] = useState<ActiveSession | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  const handleStart = async (type: SessionType, role?: string, industry?: string) => {
    setCreateError(null);
    setIsCreating(true);
    try {
      const result = await sessionsApi.create({
        sessionType: type,
        targetRole: role,
        industry: industry,
      });
      navigate(`/chat/${result.session.id}`, { replace: true });
      setActive({ session: result.session, firstQuestion: result.currentQuestion });
    } catch (err) {
      setCreateError(
        err instanceof ApiResponseError
          ? err.error.message
          : 'Could not start session. Please try again.',
      );
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <Layout fullHeight>
      {createError && (
        <div
          className="border-b border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700"
          role="alert"
        >
          {createError}
        </div>
      )}

      {active || sessionId ? (
        active ? (
          <ChatWindow session={active.session} firstQuestion={active.firstQuestion} />
        ) : (
          <div className="flex flex-1 items-center justify-center text-sm text-gray-400">
            Loading session...
          </div>
        )
      ) : (
        <SessionStarter
          onStart={handleStart}
          defaultRole={user?.targetRole}
          defaultIndustry={user?.industry}
          isLoading={isCreating}
        />
      )}
    </Layout>
  );
}
