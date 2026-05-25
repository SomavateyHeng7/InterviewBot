import { memo } from 'react';
import { IrisAvatar } from '../Layout';

interface IrisBubbleProps {
  text: string;
  isQuestion?: boolean;
}

export const IrisBubble = memo(function IrisBubble({ text, isQuestion = false }: IrisBubbleProps) {
  return (
    <div className="flex items-start gap-3" role="listitem">
      <IrisAvatar size="md" />
      <div className="max-w-[75%]">
        {isQuestion && (
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-indigo-400">
            Question
          </p>
        )}
        <div className="rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm ring-1 ring-gray-200">
          <p className="text-sm leading-relaxed text-gray-800">{text}</p>
        </div>
      </div>
    </div>
  );
});

interface UserBubbleProps {
  text: string;
}

export const UserBubble = memo(function UserBubble({ text }: UserBubbleProps) {
  return (
    <div className="flex items-end justify-end" role="listitem">
      <div className="max-w-[75%] rounded-2xl rounded-br-sm bg-indigo-600 px-4 py-3 shadow-sm">
        <p className="text-sm leading-relaxed text-white">{text}</p>
      </div>
    </div>
  );
});

export const SystemBubble = memo(function SystemBubble({ text }: { text: string }) {
  return (
    <div className="flex justify-center" role="listitem">
      <span className="rounded-full bg-gray-100 px-4 py-1 text-xs text-gray-500">{text}</span>
    </div>
  );
});
