import { NavLink } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext.js';
import { getNavigationModules } from '../../lib/moduleRegistry.js';

const MODULE_ICONS: Record<string, string> = {
  shell: '⬡',
  admin: '⚙',
  'matter-management': '📁',
  intake: '📨',
  'legal-hold': '🛡'
};

export function Sidebar() {
  const { role } = useAuth();
  const navModules = getNavigationModules({ role });

  return (
    <nav
      className="flex flex-col w-56 min-h-0 bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700"
      aria-label="Primary navigation"
    >
      <ul className="flex flex-col gap-0.5 p-3 flex-1" role="list">
        {navModules.map((mod) => (
          <li key={mod.id} role="listitem">
            <NavLink
              to={mod.defaultRoute}
              end={mod.id === 'shell'}
              className={({ isActive }) =>
                [
                  'flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
                  isActive
                    ? 'bg-brand-100 dark:bg-brand-900 text-brand-700 dark:text-brand-300'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                ].join(' ')
              }
              aria-label={mod.displayName}
            >
              <span aria-hidden="true" className="text-base w-5 text-center">
                {MODULE_ICONS[mod.id] ?? '◻'}
              </span>
              <span>{mod.displayName}</span>
            </NavLink>
          </li>
        ))}
      </ul>
      <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700 space-y-1">
        <p className="text-xs text-gray-400 dark:text-gray-500">
          Phase 2C · Intake + matter + legal hold
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500">
          Session role: {role}
        </p>
      </div>
    </nav>
  );
}
