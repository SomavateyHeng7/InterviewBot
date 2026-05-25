import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { AiFeedback, Question, Session } from '../../types';
import { sessionsApi } from '../../lib/sessions';
import { ApiResponseError } from '../../lib/client';
import { IrisBubble, UserBubble, SystemBubble } from './MessageBubble';
import { FeedbackCard } from './FeedbackCard';
import { ChatInput } from './ChatInput';
import { Button } from '../ui/Button';

type ChatMessage =
  | { id: string; type: 'iris-system'; text: string }
  | { id: string; type: 'iris-question'; text: string }
  | { id: string; type: 'user-answer'; text: string }
  | { id: string; type: 'iris-feedback'; feedback: AiFeedback }
  | { id: string; type: 'iris-text'; text: string }
  | { id: string; type: 'session-complete' };

// Distribute Omit across union members so discriminants stay intact
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
type NewMessage = DistributiveOmit<ChatMessage, 'id'>;

let msgCounter = 0;
const mid = () => `m-${++msgCounter}`;

function buildInitialMessages(session: Session, firstQuestion: Question): ChatMessage[] {
  return [
    {
      id: mid(),
      type: 'iris-system',
      text: `Session started — ${session.targetRole} · ${session.sessionType.toLowerCase().replace('_', ' ')}`,
    },
    {
      id: mid(),
      type: 'iris-text',
      text: `Hi! I'm Iris, your interview coach. I'll ask you a series of questions and give you feedback on each answer. Take your time — there's no rush. Let's begin!`,
    },
    { id: mid(), type: 'iris-question', text: firstQuestion.text },
  ];
}

interface ChatWindowProps {
  session: Session;
  firstQuestion: Question;
}

export function ChatWindow({ session, firstQuestion }: ChatWindowProps) {
  const navigate = useNavigate();
  const bottomRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    buildInitialMessages(session, firstQuestion),
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const push = (msg: NewMessage) =>
    setMessages((prev) => [...prev, { ...msg, id: mid() } as ChatMessage]);

  const handleSend = async (answer: string) => {
    if (isSubmitting || isComplete) return;
    setErrorMsg(null);
    push({ type: 'user-answer', text: answer });
    setIsSubmitting(true);

    try {
      const result = await sessionsApi.submitAnswer(session.id, answer);

      push({ type: 'iris-feedback', feedback: result.feedback });

      if (result.sessionComplete) {
        await sessionsApi.complete(session.id);
        push({ type: 'session-complete' });
        setIsComplete(true);
      } else if (result.nextQuestion) {
        push({ type: 'iris-question', text: result.nextQuestion.text });
      }
    } catch (err) {
      const msg =
        err instanceof ApiResponseError
          ? err.error.message
          : 'Something went wrong. Please try again.';
      setErrorMsg(msg);
      setMessages((prev) => prev.filter((m) => m.type !== 'user-answer' || m.id !== prev[prev.length - 1]?.id));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      {/* Session bar */}
      <div className="flex items-center gap-2 border-b border-gray-100 bg-white px-4 py-2 text-xs text-gray-500">
        <span className="font-medium text-gray-700">{session.targetRole}</span>
        <span>·</span>
        <span>{session.industry}</span>
        <span>·</span>
        <span className="capitalize">{session.sessionType.toLowerCase()} session</span>
      </div>

      {/* Messages */}
      <div
        className="flex-1 overflow-y-auto scrollbar-thin px-4 py-6"
        role="list"
        aria-label="Chat messages"
      >
        <div className="mx-auto flex max-w-2xl flex-col gap-5">
          {messages.map((msg) => {
            switch (msg.type) {
              case 'iris-system':
                return <SystemBubble key={msg.id} text={msg.text} />;
              case 'iris-text':
                return <IrisBubble key={msg.id} text={msg.text} />;
              case 'iris-question':
                return <IrisBubble key={msg.id} text={msg.text} isQuestion />;
              case 'user-answer':
                return <UserBubble key={msg.id} text={msg.text} />;
              case 'iris-feedback':
                return <FeedbackCard key={msg.id} feedback={msg.feedback} />;
              case 'session-complete':
                return (
                  <div
                    key={msg.id}
                    className="flex flex-col items-center gap-3 rounded-2xl bg-indigo-50 p-6 text-center ring-1 ring-indigo-200"
                    role="listitem"
                  >
                    <p className="text-base font-semibold text-indigo-800">
                      Session complete — great work!
                    </p>
                    <p className="text-sm text-indigo-600">
                      Your summary is being generated. It'll be ready in a moment.
                    </p>
                    <Button
                      onClick={() => navigate(`/summary/${session.id}`)}
                      className="mt-1"
                    >
                      View Summary
                    </Button>
                  </div>
                );
            }
          })}

          {isSubmitting && (
            <div className="flex items-center gap-3" role="status" aria-label="Iris is thinking">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600">
                <span className="text-sm font-semibold text-white">I</span>
              </div>
              <div className="flex gap-1 rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm ring-1 ring-gray-200">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="h-2 w-2 animate-bounce rounded-full bg-indigo-400"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700 ring-1 ring-red-200" role="alert">
              {errorMsg}
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      <ChatInput
        onSend={handleSend}
        disabled={isSubmitting || isComplete}
        placeholder={isComplete ? 'Session ended' : 'Type your answer... (Enter to send)'}
      />
    </div>
  );
}
