import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { sessionsApi } from '../lib/sessions';
import { Layout } from '../components/Layout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

function ScoreBadgeLarge({ score }: { score: number }) {
  const color =
    score >= 8
      ? 'from-green-500 to-emerald-600'
      : score >= 5
        ? 'from-yellow-400 to-orange-500'
        : 'from-red-400 to-red-600';
  return (
    <div
      className={`inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br ${color} text-3xl font-bold text-white shadow-lg`}
      aria-label={`Overall score: ${score} out of 10`}
    >
      {score}
    </div>
  );
}

function Section({ title, items, color }: { title: string; items: string[]; color: string }) {
  if (!items.length) return null;
  return (
    <div className={`rounded-xl p-4 ring-1 ${color}`}>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide opacity-70">{title}</p>
      <ul className="space-y-1">
        {items.map((item, i) => (
          <li key={i} className="text-sm leading-relaxed">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Summary() {
  const { sessionId } = useParams<{ sessionId: string }>();

  const {
    data: summary,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['summary', sessionId],
    queryFn: () => sessionsApi.getSummary(sessionId!),
    enabled: !!sessionId,
    retry: 5,
    retryDelay: 2000,
  });

  return (
    <Layout>
      <div className="mx-auto max-w-2xl px-4 py-10">
        <div className="mb-6">
          <Link to="/dashboard" className="text-sm text-indigo-600 hover:underline">
            ← Dashboard
          </Link>
        </div>

        {isLoading && (
          <Card className="flex flex-col items-center gap-4 py-16 text-center">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
            <p className="text-sm text-gray-500">
              Iris is generating your summary — this takes a few seconds...
            </p>
          </Card>
        )}

        {isError && (
          <Card className="p-8 text-center">
            <p className="text-gray-500">Summary not ready yet. Give it a moment and refresh.</p>
            <Button
              variant="secondary"
              className="mt-4"
              onClick={() => window.location.reload()}
            >
              Refresh
            </Button>
          </Card>
        )}

        {summary && (
          <>
            <div className="mb-8 flex flex-col items-center gap-3 text-center">
              <ScoreBadgeLarge score={Math.round(summary.overallScore)} />
              <h1 className="text-2xl font-bold text-gray-900">Session Summary</h1>
              <p className="text-sm text-gray-500">
                Overall score: {summary.overallScore.toFixed(1)} / 10
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <Section
                title="Strengths"
                items={summary.strengths}
                color="bg-green-50 ring-green-200 text-green-900"
              />
              <Section
                title="Areas to improve"
                items={summary.improvements}
                color="bg-orange-50 ring-orange-200 text-orange-900"
              />
              <Section
                title="Recommendations"
                items={summary.recommendations}
                color="bg-blue-50 ring-blue-200 text-blue-900"
              />
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/chat" className="flex-1">
                <Button className="w-full">Practice again</Button>
              </Link>
              {summary.pdfUrl && (
                <a href={summary.pdfUrl} download className="flex-1">
                  <Button variant="secondary" className="w-full">
                    Download PDF
                  </Button>
                </a>
              )}
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}
