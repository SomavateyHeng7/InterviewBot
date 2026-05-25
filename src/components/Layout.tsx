import type { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../contexts/auth';

interface LayoutProps {
  children: ReactNode;
  fullHeight?: boolean;
}

export function Layout({ children, fullHeight = false }: LayoutProps) {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className={`flex flex-col bg-gray-50 ${fullHeight ? 'h-screen' : 'min-h-screen'}`}>
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/dashboard" className="flex items-center gap-2 font-semibold text-indigo-600">
            <IrisAvatar size="sm" />
            <span>InterviewBot AI</span>
          </Link>

          <nav className="flex items-center gap-4 text-sm">
            <Link
              to="/chat"
              className="rounded-md px-3 py-1.5 text-gray-600 hover:bg-indigo-50 hover:text-indigo-600"
            >
              Practice
            </Link>
            <Link
              to="/dashboard"
              className="rounded-md px-3 py-1.5 text-gray-600 hover:bg-indigo-50 hover:text-indigo-600"
            >
              Dashboard
            </Link>
            <button
              onClick={handleLogout}
              className="rounded-md px-3 py-1.5 text-gray-500 hover:bg-gray-100"
            >
              Sign out
            </button>
            <span className="font-medium text-gray-700">{user?.name?.split(' ')[0]}</span>
          </nav>
        </div>
      </header>

      <main className={fullHeight ? 'flex flex-1 flex-col overflow-hidden' : 'flex-1'}>
        {children}
      </main>
    </div>
  );
}

export function IrisAvatar({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizeClass = { sm: 'h-7 w-7 text-xs', md: 'h-9 w-9 text-sm', lg: 'h-11 w-11 text-base' }[
    size
  ];
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 font-semibold text-white ${sizeClass}`}
      aria-label="Iris, your AI interview coach"
    >
      I
    </div>
  );
}
