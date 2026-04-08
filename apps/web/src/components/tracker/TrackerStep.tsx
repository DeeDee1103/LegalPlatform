import type { WorkflowStep } from '../../types/tracker.js';

interface TrackerStepProps {
  step: WorkflowStep;
  index: number;
  total: number;
  isLast: boolean;
}

const STATUS_CONFIG = {
  complete: {
    bg: 'bg-green-500 dark:bg-green-600',
    border: 'border-green-500 dark:border-green-600',
    text: 'text-green-700 dark:text-green-400',
    label: 'Complete',
    icon: '✓'
  },
  active: {
    bg: 'bg-brand-500 dark:bg-brand-600',
    border: 'border-brand-500 dark:border-brand-600',
    text: 'text-brand-700 dark:text-brand-400',
    label: 'In progress',
    icon: '●'
  },
  error: {
    bg: 'bg-red-500 dark:bg-red-600',
    border: 'border-red-500 dark:border-red-600',
    text: 'text-red-700 dark:text-red-400',
    label: 'Error',
    icon: '✕'
  },
  pending: {
    bg: 'bg-gray-200 dark:bg-gray-700',
    border: 'border-gray-300 dark:border-gray-600',
    text: 'text-gray-500 dark:text-gray-400',
    label: 'Pending',
    icon: String(0)
  }
} as const;

export function TrackerStep({ step, index, isLast }: TrackerStepProps) {
  const config = STATUS_CONFIG[step.status];
  const stepNumber = index + 1;

  return (
    <li className="flex flex-col items-center flex-1 min-w-0">
      <div className="flex items-center w-full">
        <div
          className={[
            'flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center',
            'border-2 font-semibold text-sm text-white z-10',
            config.bg,
            config.border,
            step.status === 'active' ? 'animate-step-pulse ring-2 ring-offset-2 ring-brand-400' : ''
          ].join(' ')}
          aria-hidden="true"
        >
          {step.status === 'pending'
            ? stepNumber
            : config.icon}
        </div>
        {!isLast && (
          <div
            className={[
              'flex-1 h-0.5 mx-1',
              step.status === 'complete'
                ? 'bg-green-400 dark:bg-green-600'
                : 'bg-gray-200 dark:bg-gray-700'
            ].join(' ')}
            aria-hidden="true"
          />
        )}
      </div>
      <div className="mt-2 text-center px-1 w-full">
        <p
          className={[
            'text-xs font-semibold truncate',
            config.text
          ].join(' ')}
        >
          {step.label}
        </p>
        {step.completedAt && (
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5 truncate">
            {step.completedAt}
          </p>
        )}
      </div>
    </li>
  );
}
