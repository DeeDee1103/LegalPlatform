import { legalHoldItems } from '../data/legalHoldDemo.js';

export function LegalHoldPage() {
  const pendingAcknowledgements = legalHoldItems.reduce(
    (total, item) => total + item.pendingAcknowledgements,
    0
  );
  const approvalRequiredCount = legalHoldItems.filter(
    (item) => item.approval === 'Required'
  ).length;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Legal Hold</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Phase 2C admin-led preservation workspace for notice delivery, acknowledgement tracking, and escalations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">Active Holds</p>
          <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-gray-100">{legalHoldItems.length}</p>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Current preservation matters under active notice</p>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">Acknowledgement Tracking</p>
          <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-gray-100">{pendingAcknowledgements}</p>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Pending custodian acknowledgements still requiring follow-up</p>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">Approval Checkpoints</p>
          <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-gray-100">{approvalRequiredCount}</p>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Admin-reviewed holds requiring explicit approval evidence</p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-700 dark:text-gray-300">Current Hold Notices</h2>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            This Phase 2C scaffold keeps acknowledgement tracking and escalation state visible without treating notice delivery as full preservation enforcement.
          </p>
        </div>
        <ul className="divide-y divide-gray-100 dark:divide-gray-800" role="list">
          {legalHoldItems.map((item) => (
            <li key={item.id} className="px-6 py-4">
              <div className="flex flex-col gap-2 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{item.name}</p>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    {item.matterId} · Owner: {item.owner} · Custodians: {item.custodians}
                  </p>
                </div>
                <div className="flex gap-2 flex-wrap">
                  <span className="inline-flex items-center rounded-full bg-violet-100 px-2.5 py-0.5 text-xs font-semibold text-violet-800 dark:bg-violet-950 dark:text-violet-300">
                    {item.status}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                    {item.pendingAcknowledgements} pending
                  </span>
                  <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {item.approval}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
