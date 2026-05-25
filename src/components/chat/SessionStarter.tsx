import { useState } from 'react';
import type { SessionType } from '../../types';
import { Button } from '../ui/Button';

interface SessionStarterProps {
  onStart: (type: SessionType, role?: string, industry?: string) => void;
  defaultRole?: string | null;
  defaultIndustry?: string | null;
  isLoading: boolean;
}

const SESSION_TYPES: Array<{
  type: SessionType;
  label: string;
  desc: string;
  questions: string;
  time: string;
}> = [
  {
    type: 'QUICK',
    label: 'Quick Practice',
    desc: 'A short warm-up for any occasion.',
    questions: '3 questions',
    time: '~10 min',
  },
  {
    type: 'FULL',
    label: 'Full Interview',
    desc: 'A complete, realistic interview simulation.',
    questions: '10 questions',
    time: '~30 min',
  },
  {
    type: 'CUSTOM',
    label: 'Custom Topic',
    desc: 'Focus on a specific skill or question type.',
    questions: '7 questions',
    time: '~20 min',
  },
];

export function SessionStarter({
  onStart,
  defaultRole,
  defaultIndustry,
  isLoading,
}: SessionStarterProps) {
  const [selected, setSelected] = useState<SessionType | null>(null);
  const [role, setRole] = useState(defaultRole ?? '');
  const [industry, setIndustry] = useState(defaultIndustry ?? '');

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-8 px-4 py-12">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900">Ready to practice?</h1>
        <p className="mt-1 text-gray-500">Choose a session type and Iris will guide you through.</p>
      </div>

      <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-3">
        {SESSION_TYPES.map((s) => (
          <button
            key={s.type}
            onClick={() => setSelected(s.type)}
            aria-pressed={selected === s.type}
            className={`rounded-xl border-2 p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${
              selected === s.type
                ? 'border-indigo-600 bg-indigo-50'
                : 'border-gray-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/40'
            }`}
          >
            <p className="font-semibold text-gray-900">{s.label}</p>
            <p className="mt-1 text-sm text-gray-500">{s.desc}</p>
            <p className="mt-3 text-xs font-medium text-indigo-600">
              {s.questions} · {s.time}
            </p>
          </button>
        ))}
      </div>

      <div className="w-full max-w-2xl rounded-xl border border-gray-200 bg-white p-5">
        <p className="mb-3 text-sm font-medium text-gray-700">
          Customise your session <span className="font-normal text-gray-400">(optional)</span>
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="Target role (e.g. Product Manager)"
            className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            aria-label="Target role"
          />
          <input
            type="text"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            placeholder="Industry (e.g. Fintech)"
            className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            aria-label="Industry"
          />
        </div>
      </div>

      <Button
        size="lg"
        disabled={!selected}
        loading={isLoading}
        onClick={() => selected && onStart(selected, role || undefined, industry || undefined)}
        className="w-full max-w-2xl"
      >
        Start Session
      </Button>
    </div>
  );
}
