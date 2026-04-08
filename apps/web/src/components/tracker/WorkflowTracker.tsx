import type { WorkflowTrackerProps } from '../../types/tracker.js';
import { TrackerStep } from './TrackerStep.js';

export function WorkflowTracker({ steps, label, className = '' }: WorkflowTrackerProps) {
  const activeIndex = steps.findIndex((s) => s.status === 'active');
  const completedCount = steps.filter((s) => s.status === 'complete').length;
  const progressValue = steps.length > 0
    ? Math.round((completedCount / steps.length) * 100)
    : 0;

  return (
    <section
      className={['w-full', className].join(' ')}
      aria-label={label}
    >
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
          {label}
        </h2>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {completedCount} / {steps.length} complete
        </span>
      </div>

      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={progressValue}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext={`${completedCount} of ${steps.length} steps complete`}
        className="sr-only"
      />

      <ol
        className="flex items-start w-full gap-0"
        aria-label={`${label} steps`}
      >
        {steps.map((step, index) => (
          <TrackerStep
            key={step.id}
            step={step}
            index={index}
            total={steps.length}
            isLast={index === steps.length - 1}
          />
        ))}
      </ol>

      {activeIndex >= 0 && steps[activeIndex] && (
        <p
          className="mt-3 text-xs text-brand-600 dark:text-brand-400 font-medium"
          aria-live="polite"
          aria-atomic="true"
        >
          Current step: {steps[activeIndex].label}
          {steps[activeIndex].description
            ? ` — ${steps[activeIndex].description}`
            : ''}
        </p>
      )}
    </section>
  );
}
