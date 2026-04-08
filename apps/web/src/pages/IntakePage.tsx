import { packageCatalog } from '../lib/moduleRegistry.js';
import { intakeQueueItems } from '../data/intakeMatterDemo.js';

export function IntakePage() {
  const starterCoverage = packageCatalog.tiers.find((tier) => tier.tier === 'starter');

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Legal Intake</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Phase 2B intake workspace with a database-backed scaffold for triage, routing, and request visibility.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">Open Intake Queue</p>
          <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-gray-100">{intakeQueueItems.length}</p>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Requests waiting for routing or active review</p>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">Starter Coverage</p>
          <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-gray-100">{starterCoverage ? 'Yes' : 'Planned'}</p>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Included in the starter operating model</p>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">Data Layer</p>
          <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-gray-100">Ready</p>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Auditable database-backed scaffold for intake and matter data</p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-700 dark:text-gray-300">Current Queue</h2>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">This database-backed scaffold shows the kind of intake triage flow the matter team will manage in Phase 2B.</p>
        </div>
        <ul className="divide-y divide-gray-100 dark:divide-gray-800" role="list">
          {intakeQueueItems.map((item) => (
            <li key={item.id} className="px-6 py-4">
              <div className="flex flex-col gap-2 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{item.title}</p>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{item.requestor} · {item.id}</p>
                </div>
                <div className="flex gap-2 flex-wrap">
                  <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300">{item.priority}</span>
                  <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-800 dark:bg-blue-950 dark:text-blue-300">{item.status}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
