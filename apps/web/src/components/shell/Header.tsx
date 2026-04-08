import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../../auth/AuthContext.js';

interface HeaderProps {
  title?: string;
}

const DEMO_BUTTON_CLASS =
  'rounded-md px-2.5 py-1.5 text-xs font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500';

export function Header({ title = 'Legal Platform' }: HeaderProps) {
  const [isDark, setIsDark] = useState(true);
  const { role, isAuthenticated, signInAs, signOut } = useAuth();

  useEffect(() => {
    const html = document.documentElement;
    const savedTheme = window.localStorage.getItem('lp-theme');
    const shouldUseDark = savedTheme
      ? savedTheme === 'dark'
      : html.classList.contains('dark');

    html.classList.toggle('dark', shouldUseDark);
    html.style.colorScheme = shouldUseDark ? 'dark' : 'light';
    setIsDark(shouldUseDark);
  }, []);

  const toggleTheme = useCallback(() => {
    const html = document.documentElement;
    const next = !html.classList.contains('dark');

    html.classList.toggle('dark', next);
    html.style.colorScheme = next ? 'dark' : 'light';
    window.localStorage.setItem('lp-theme', next ? 'dark' : 'light');
    setIsDark(next);
  }, []);

  return (
    <header
      className="flex flex-col gap-3 px-6 py-3 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-sm lg:flex-row lg:items-center lg:justify-between"
      role="banner"
    >
      <div className="flex items-center gap-3">
        <span
          className="text-brand-600 dark:text-brand-400 font-bold text-xl tracking-tight"
          aria-label="Legal Platform logo"
        >
          LP
        </span>
        <div>
          <span className="text-gray-800 dark:text-gray-100 font-semibold text-base block">
            {title}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            Session: {role}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => signInAs('user')}
          aria-label="Use user demo session"
          className={DEMO_BUTTON_CLASS}
        >
          User demo
        </button>
        <button
          type="button"
          onClick={() => signInAs('admin')}
          aria-label="Use admin demo session"
          className={DEMO_BUTTON_CLASS}
        >
          Admin demo
        </button>
        {isAuthenticated ? (
          <button
            type="button"
            onClick={signOut}
            aria-label="Return to guest session"
            className={DEMO_BUTTON_CLASS}
          >
            Sign out
          </button>
        ) : null}
        <button
          type="button"
          onClick={toggleTheme}
          aria-pressed={isDark}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="rounded-md px-3 py-1.5 text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          {isDark ? 'Light' : 'Dark'}
        </button>
      </div>
    </header>
  );
}
