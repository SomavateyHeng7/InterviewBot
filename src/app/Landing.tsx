import { Link } from 'react-router-dom';
import { useAuthStore } from '../contexts/auth';

export function Landing() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white">
      {/* Nav */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
        <div className="flex items-center gap-2 font-semibold text-indigo-600">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-sm font-bold text-white">
            I
          </div>
          InterviewBot AI
        </div>
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <Link
              to="/dashboard"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="text-sm text-gray-600 hover:text-gray-900">
                Sign in
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
              >
                Get started free
              </Link>
            </>
          )}
        </div>
      </header>

      {/* Hero */}
      <main className="mx-auto max-w-4xl px-4 py-20 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-1.5 text-sm text-indigo-700">
          <span className="h-2 w-2 rounded-full bg-indigo-500"></span>
          AI-powered mock interviews, available 24/7
        </div>
        <h1 className="mt-4 text-5xl font-bold tracking-tight text-gray-900">
          Practice interviews with
          <span className="text-indigo-600"> Iris</span>, your AI coach
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-500">
          Realistic interview simulations, instant feedback on every answer, and personalised coaching
          — tailored to your role and industry. Build confidence before the real thing.
        </p>

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            to="/register"
            className="w-full rounded-xl bg-indigo-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg hover:bg-indigo-700 sm:w-auto"
          >
            Start practicing for free
          </Link>
          <Link
            to="/login"
            className="w-full rounded-xl border border-gray-300 bg-white px-8 py-3.5 text-base font-semibold text-gray-700 hover:bg-gray-50 sm:w-auto"
          >
            Sign in
          </Link>
        </div>
        <p className="mt-3 text-xs text-gray-400">No credit card required · 3 free sessions per week</p>

        {/* Feature grid */}
        <div className="mt-20 grid gap-6 text-left sm:grid-cols-3">
          {[
            {
              title: 'Role-specific questions',
              body: '500+ curated questions across 30+ roles and 10 industries — behavioral, technical, situational, and more.',
            },
            {
              title: 'Instant, structured feedback',
              body: 'Every answer scored across 5 dimensions: relevance, STAR structure, specificity, keywords, and conciseness.',
            },
            {
              title: 'Track your progress',
              body: 'See your score trends, practice streaks, and weakest skill areas on your personal dashboard.',
            },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
              <h3 className="font-semibold text-gray-900">{f.title}</h3>
              <p className="mt-2 text-sm text-gray-500">{f.body}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
