import { packageCatalog } from '../lib/moduleRegistry.js';
import { matterWorkspaceItems } from '../data/intakeMatterDemo.js';

export function MatterManagementPage() {
  const tierCoverage = packageCatalog.tiers.filter((tier) =>
    tier.includedModules.includes('matter-management')
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Matter Management</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Phase 2B matter workspace for owners, status tracking, and package-aware legal operations planning.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">Active Matters</p>
          <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-gray-100">{matterWorkspaceItems.length}</p>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Tracked in the current seeded workspace view</p>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">Package Tier Coverage</p>
          <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-gray-100">{tierCoverage.length}</p>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Starter through enterprise planning coverage</p>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">Database Layer</p>
          <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-gray-100">Connected</p>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Matter state now has a shared, auditable persistence scaffold</p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-700 dark:text-gray-300">Matter Workspace</h2>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Use this view to organize intake handoffs into owner-led legal matters without overstating future automation.</p>
        </div>
        <ul className="divide-y divide-gray-100 dark:divide-gray-800" role="list">
          {matterWorkspaceItems.map((item) => (
            <li key={item.id} className="px-6 py-4">
              <div className="flex flex-col gap-2 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{item.title}</p>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{item.client} · Owner: {item.owner} · {item.id}</p>
                </div>
                <div className="flex gap-2 flex-wrap">
                  <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300">{item.priority}</span>
                  <span className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">{item.status}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
