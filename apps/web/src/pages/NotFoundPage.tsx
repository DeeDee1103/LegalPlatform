import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-full py-20 text-center"
      role="main"
      aria-label="Page not found"
    >
      <p className="text-6xl font-bold text-gray-200 dark:text-gray-700" aria-hidden="true">
        404
      </p>
      <h1 className="mt-4 text-xl font-semibold text-gray-800 dark:text-gray-200">
        Page not found
      </h1>
      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
        This route does not exist or the module is not enabled.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-medium bg-brand-600 hover:bg-brand-700 text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
      >
        Go to dashboard
      </Link>
    </div>
  );
}
