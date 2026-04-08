import { useAuth } from '../auth/AuthContext.js';
import {
  getFeatureFlagSummary,
  getRoleScopes,
  moduleRegistry,
  packageCatalog
} from '../lib/moduleRegistry.js';

export function AdminPage() {
  const { role } = useAuth();
  const summary = getFeatureFlagSummary({ role });
  const roleScopes = getRoleScopes(role);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Administration
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Platform configuration, package posture, and intake/matter operating controls
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          {
            label: 'Enabled Modules',
            value: String(summary.enabledModules),
            note: `${summary.disabledModules} remain disabled by feature flag`
          },
          {
            label: 'Previewable Modules',
            value: String(summary.previewableModules),
            note: 'May be enabled deliberately through configuration'
          },
          {
            label: 'Package Tiers',
            value: String(packageCatalog.tiers.length),
            note: 'Commercial structure remains configuration-driven'
          },
          {
            label: 'Authorized Scopes',
            value: String(roleScopes.length),
            note: `Current session role: ${role}`
          }
        ].map((card) => (
          <div
            key={card.label}
            className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5 shadow-sm"
          >
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
              {card.label}
            </p>
            <p className="mt-1 text-3xl font-bold text-gray-800 dark:text-gray-100">
              {card.value}
            </p>
            <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
              {card.note}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
          Package Summary
        </h2>
        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
          The current shell supports three package tiers and a bounded database-backed intake/matter scaffold.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {packageCatalog.tiers.map((tier) => (
            <span
              key={tier.tier}
              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300"
            >
              {tier.displayName}
            </span>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
          Authorization Scopes
        </h2>
        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
          Section H keeps access configuration-driven and auditable. The current demo session inherits the following scopes.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {roleScopes.map((scope) => (
            <span
              key={scope}
              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
            >
              {scope}
            </span>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
            Module Registry
          </h2>
          <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
            Registry v{moduleRegistry.version} — {moduleRegistry.description}
          </p>
        </div>
        <ul className="divide-y divide-gray-100 dark:divide-gray-800" role="list">
          {moduleRegistry.modules.map((mod) => (
            <li key={mod.id} className="px-6 py-4">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                    {mod.displayName}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {mod.description}
                  </p>
                  <div className="flex flex-wrap gap-2 text-xs text-gray-400 dark:text-gray-500">
                    <span className="font-mono">{mod.id}</span>
                    <span>Route: {mod.defaultRoute}</span>
                    <span>Roles: {mod.roles.join(', ')}</span>
                    <span>Lifecycle: {mod.featureFlags.lifecycle}</span>
                    <span>Tier: {mod.minimumTier}</span>
                    <span>Domain: {mod.domainGroup}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 lg:justify-end">
                  <span
                    className={[
                      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold',
                      mod.enabled
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400'
                    ].join(' ')}
                    aria-label={`${mod.displayName} is ${mod.enabled ? 'enabled' : 'disabled'}`}
                  >
                    {mod.enabled ? 'Enabled' : 'Disabled'}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                    {mod.featureFlags.allowEnvironmentOverride ? 'Previewable' : 'Fixed by platform'}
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
