import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '../lib/dashboard';
import { sessionsApi } from '../lib/sessions';
import { Layout } from '../components/Layout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAuthStore } from '../contexts/auth';
import type { Session } from '../types';

function ScoreBadge({ score }: { score: number | null }) {
  if (score === null) return <span className="text-gray-400">—</span>;
  const color =
    score >= 8 ? 'text-green-700 bg-green-50' : score >= 5 ? 'text-yellow-700 bg-yellow-50' : 'text-red-700 bg-red-50';
  return (
    <span className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${color}`}>
      {Math.round(score)}
    </span>
  );
}

function SessionRow({ session }: { session: Session }) {
  const date = new Date(session.startedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
  return (
    <div className="flex items-center justify-between border-t border-gray-100 px-5 py-3 text-sm hover:bg-gray-50">
      <div className="flex items-center gap-3">
        <ScoreBadge score={session.overallScore} />
        <div>
          <p className="font-medium text-gray-800">{session.targetRole}</p>
          <p className="text-xs text-gray-400">
            {date} · {session.sessionType.toLowerCase()} · {session.industry}
          </p>
        </div>
      </div>
      {session.status === 'COMPLETED' && (
        <Link
          to={`/summary/${session.id}`}
          className="text-xs font-medium text-indigo-600 hover:underline"
        >
          View summary
        </Link>
      )}
    </div>
  );
}

export function Dashboard() {
  const user = useAuthStore((s) => s.user);

  const { data: stats } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: dashboardApi.getStats,
  });

  const { data: sessions } = useQuery({
    queryKey: ['sessions'],
    queryFn: () => sessionsApi.list(undefined, 10),
  });

  return (
    <Layout>
      <div className="mx-auto max-w-4xl px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Welcome back, {user?.name?.split(' ')[0]}
            </h1>
            <p className="mt-0.5 text-sm text-gray-500">
              {user?.targetRole ? `Preparing for ${user.targetRole}` : 'Ready to practice?'}
            </p>
          </div>
          <Link
            to="/chat"
            className="hidden rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 sm:block"
          >
            Start session
          </Link>
        </div>

        {/* Stats */}
        <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <Card className="p-5">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
              Total sessions
            </p>
            <p className="mt-1 text-3xl font-bold text-gray-900">{stats?.totalSessions ?? '—'}</p>
          </Card>
          <Card className="p-5">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">Avg score</p>
            <p className="mt-1 text-3xl font-bold text-gray-900">
              {stats?.averageScore != null ? stats.averageScore.toFixed(1) : '—'}
              <span className="ml-1 text-base font-normal text-gray-400">/10</span>
            </p>
          </Card>
          <Card className="col-span-2 p-5 sm:col-span-1">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">Plan</p>
            <p className="mt-1 text-xl font-bold capitalize text-indigo-600">
              {user?.subscriptionTier?.toLowerCase() ?? 'free'}
            </p>
            {user?.subscriptionTier === 'FREE' && (
              <p className="mt-0.5 text-xs text-gray-400">3 sessions/week</p>
            )}
          </Card>
        </div>

        {/* Score trend */}
        {stats?.scoreTrend && stats.scoreTrend.length > 0 && (
          <Card className="mb-6 p-5">
            <h2 className="mb-4 text-sm font-semibold text-gray-700">Recent scores</h2>
            <div className="flex items-end gap-2" style={{ height: 64 }}>
              {stats.scoreTrend.slice(0, 15).map((s, i) => {
                const h = s.score != null ? Math.round((s.score / 10) * 100) : 0;
                const color =
                  (s.score ?? 0) >= 8
                    ? 'bg-green-400'
                    : (s.score ?? 0) >= 5
                      ? 'bg-indigo-400'
                      : 'bg-red-400';
                return (
                  <div
                    key={i}
                    title={s.score != null ? `Score: ${s.score}` : 'No score'}
                    className={`flex-1 rounded-t ${color} transition-all`}
                    style={{ height: `${h}%`, minHeight: 4 }}
                    role="presentation"
                  />
                );
              })}
            </div>
            <p className="mt-2 text-right text-xs text-gray-400">Most recent →</p>
          </Card>
        )}

        {/* Session history */}
        <Card>
          <div className="flex items-center justify-between px-5 py-4">
            <h2 className="text-sm font-semibold text-gray-700">Session history</h2>
            <Link to="/chat" className="text-sm font-medium text-indigo-600 hover:underline">
              + New session
            </Link>
          </div>
          {sessions && sessions.length > 0 ? (
            sessions.map((s) => <SessionRow key={s.id} session={s} />)
          ) : (
            <div className="px-5 py-10 text-center text-sm text-gray-400">
              No sessions yet.{' '}
              <Link to="/chat" className="font-medium text-indigo-600 hover:underline">
                Start your first practice
              </Link>
            </div>
          )}
        </Card>
      </div>
    </Layout>
  );
}
