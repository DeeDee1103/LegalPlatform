import { Link } from 'react-router-dom';
import { WorkflowTracker } from '../components/tracker/WorkflowTracker.js';
import { canAccessModule, getDashboardModules, getFeatureFlagSummary } from '../lib/moduleRegistry.js';
import { intakeQueueItems, matterWorkspaceItems } from '../data/intakeMatterDemo.js';
import { legalHoldItems } from '../data/legalHoldDemo.js';
import type { ModuleId } from '../types/module.js';
import type { WorkflowStep } from '../types/tracker.js';

const DEMO_STEPS: WorkflowStep[] = [
  {
    id: 'intake',
    label: 'Intake',
    description: 'Matter received and logged',
    status: 'complete',
    completedAt: '2026-04-05'
  },
  {
    id: 'review',
    label: 'Review',
    description: 'Under legal review',
    status: 'active'
  },
  {
    id: 'analysis',
    label: 'Analysis',
    description: 'Risk and impact assessment',
    status: 'pending'
  },
  {
    id: 'action',
    label: 'Action',
    description: 'Resolution or escalation',
    status: 'pending'
  },
  {
    id: 'close',
    label: 'Close',
    description: 'Matter closed and archived',
    status: 'pending'
  }
];

export function DashboardPage() {
  const flagSummary = getFeatureFlagSummary();
  const dashboardModules = getDashboardModules();
  const allWorkspaceLinks: Array<{
    moduleId: ModuleId;
    route: string;
    badge: string;
    title: string;
    description: string;
  }> = [
    {
      moduleId: 'intake',
      route: '/intake',
      badge: 'Phase 2B Workspace',
      title: 'Legal Intake',
      description: 'Review the seeded request queue and triage flow.'
    },
    {
      moduleId: 'matter-management',
      route: '/matter-management',
      badge: 'Phase 2B Workspace',
      title: 'Matter Management',
      description: 'Track owners, priorities, and active matter state.'
    },
    {
      moduleId: 'legal-hold',
      route: '/legal-hold',
      badge: 'Phase 2C Workspace',
      title: 'Legal Hold',
      description: 'Track preservation notices, acknowledgements, and escalations.'
    }
  ];
  const workspaceLinks = allWorkspaceLinks.filter((workspace) =>
    canAccessModule(workspace.moduleId, 'routes')
  );

  const cards = [
    {
      label: 'Active Matters',
      value: String(matterWorkspaceItems.length),
      note: 'Database-backed workspace records ready for Phase 2B'
    },
    {
      label: 'Open Intake Queue',
      value: String(intakeQueueItems.length),
      note: 'Requests waiting for triage or conversion to matters'
    },
    {
      label: 'Enabled Modules',
      value: String(flagSummary.enabledModules),
      note: `${dashboardModules.length} currently visible in the shell dashboard`
    },
    {
      label: 'Active Holds',
      value: String(legalHoldItems.length),
      note: 'Preservation notices with acknowledgement tracking and approval checkpoints'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Legal operations overview — Phase 2C intake, matter, legal-hold, and package-aware shell
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {workspaceLinks.map((workspace) => (
          <Link
            key={workspace.moduleId}
            to={workspace.route}
            className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-5 shadow-sm transition-colors hover:border-brand-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">{workspace.badge}</p>
            <h2 className="mt-1 text-lg font-semibold text-gray-900 dark:text-gray-100">{workspace.title}</h2>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{workspace.description}</p>
          </Link>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
        <WorkflowTracker
          steps={DEMO_STEPS}
          label="Matter Workflow — Phase 2B demo"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((card) => (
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
    </div>
  );
}
