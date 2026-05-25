import { memo } from 'react';
import type { AiFeedback } from '../../types';
import { IrisAvatar } from '../Layout';

interface FeedbackCardProps {
  feedback: AiFeedback;
}

function ScoreColor(score: number) {
  if (score >= 8) return 'text-green-600 bg-green-50 ring-green-200';
  if (score >= 5) return 'text-yellow-700 bg-yellow-50 ring-yellow-200';
  return 'text-red-600 bg-red-50 ring-red-200';
}

function DimensionBar({ label, value }: { label: string; value: number }) {
  const pct = Math.round((value / 10) * 100);
  const color = value >= 8 ? 'bg-green-500' : value >= 5 ? 'bg-yellow-400' : 'bg-red-400';
  return (
    <div className="flex items-center gap-2">
      <span className="w-24 shrink-0 text-xs text-gray-500 capitalize">{label}</span>
      <div className="flex-1 overflow-hidden rounded-full bg-gray-100" style={{ height: 6 }}>
        <div
          className={`h-full rounded-full transition-all ${color}`}
          style={{ width: `${pct}%` }}
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={10}
          aria-label={`${label} score ${value} out of 10`}
        />
      </div>
      <span className="w-5 text-right text-xs font-medium text-gray-600">{value}</span>
    </div>
  );
}

export const FeedbackCard = memo(function FeedbackCard({ feedback }: FeedbackCardProps) {
  const { overallScore, dimensionScores, strengths, gaps, tips } = feedback;

  return (
    <div className="flex items-start gap-3" role="listitem">
      <IrisAvatar size="md" />
      <div className="max-w-[85%] flex-1">
        <div className="rounded-2xl rounded-tl-sm bg-white shadow-sm ring-1 ring-gray-200 overflow-hidden">
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-gray-100 px-4 py-3">
            <span
              className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg font-bold ring-1 ${ScoreColor(overallScore)}`}
            >
              {overallScore}
            </span>
            <div>
              <p className="text-sm font-semibold text-gray-800">Answer Feedback</p>
              <p className="text-xs text-gray-500">Score out of 10</p>
            </div>
          </div>

          <div className="px-4 py-3 space-y-4">
            {/* Dimension bars */}
            <div className="space-y-2">
              {Object.entries(dimensionScores).map(([key, val]) => (
                <DimensionBar key={key} label={key} value={val} />
              ))}
            </div>

            {/* Strengths */}
            {strengths.length > 0 && (
              <div className="rounded-lg bg-green-50 p-3 ring-1 ring-green-200">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-green-700">
                  Strengths
                </p>
                <ul className="space-y-1">
                  {strengths.map((s, i) => (
                    <li key={i} className="flex items-start gap-1.5 text-sm text-green-800">
                      <span className="mt-0.5 shrink-0">+</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Gaps */}
            {gaps.length > 0 && (
              <div className="rounded-lg bg-orange-50 p-3 ring-1 ring-orange-200">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-orange-700">
                  Areas to improve
                </p>
                <ul className="space-y-1">
                  {gaps.map((g, i) => (
                    <li key={i} className="flex items-start gap-1.5 text-sm text-orange-800">
                      <span className="mt-0.5 shrink-0">~</span>
                      {g}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tips */}
            {tips.length > 0 && (
              <div className="rounded-lg bg-blue-50 p-3 ring-1 ring-blue-200">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
                  Tips
                </p>
                <ul className="space-y-1">
                  {tips.map((t, i) => (
                    <li key={i} className="flex items-start gap-1.5 text-sm text-blue-800">
                      <span className="mt-0.5 shrink-0">*</span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
});
