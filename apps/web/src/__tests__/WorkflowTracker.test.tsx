import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { WorkflowTracker } from '../components/tracker/WorkflowTracker.js';
import type { WorkflowStep } from '../types/tracker.js';

const STEPS: WorkflowStep[] = [
  { id: 'intake', label: 'Intake', status: 'complete' },
  { id: 'review', label: 'Review', status: 'active' },
  { id: 'analysis', label: 'Analysis', status: 'pending' },
  { id: 'close', label: 'Close', status: 'pending' }
];

describe('WorkflowTracker', () => {
  it('renders all step labels', () => {
    render(<WorkflowTracker steps={STEPS} label="Test Workflow" />);
    expect(screen.getByText('Intake')).toBeInTheDocument();
    expect(screen.getByText('Review')).toBeInTheDocument();
    expect(screen.getByText('Analysis')).toBeInTheDocument();
    expect(screen.getByText('Close')).toBeInTheDocument();
  });

  it('renders the tracker label as a heading', () => {
    render(<WorkflowTracker steps={STEPS} label="Matter Progress" />);
    expect(screen.getByText('Matter Progress')).toBeInTheDocument();
  });

  it('has progressbar role with correct aria values', () => {
    render(<WorkflowTracker steps={STEPS} label="Matter Progress" />);
    const bar = screen.getByRole('progressbar');
    expect(bar).toHaveAttribute('aria-valuenow', '25');
    expect(bar).toHaveAttribute('aria-valuemin', '0');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
  });

  it('shows current step text for active step', () => {
    render(<WorkflowTracker steps={STEPS} label="Test" />);
    expect(screen.getByText(/current step: review/i)).toBeInTheDocument();
  });

  it('shows completed count', () => {
    render(<WorkflowTracker steps={STEPS} label="Test" />);
    expect(screen.getByText('1 / 4 complete')).toBeInTheDocument();
  });

  it('renders with no active step without crashing', () => {
    const allComplete: WorkflowStep[] = STEPS.map((s) => ({ ...s, status: 'complete' }));
    render(<WorkflowTracker steps={allComplete} label="All done" />);
    expect(screen.getByText('4 / 4 complete')).toBeInTheDocument();
  });

  it('renders with empty steps without crashing', () => {
    render(<WorkflowTracker steps={[]} label="Empty" />);
    expect(screen.getByText('0 / 0 complete')).toBeInTheDocument();
  });

  it('renders error step', () => {
    const withError: WorkflowStep[] = [
      { id: 'intake', label: 'Intake', status: 'error' },
      { id: 'review', label: 'Review', status: 'pending' }
    ];
    render(<WorkflowTracker steps={withError} label="Error test" />);
    expect(screen.getByText('Intake')).toBeInTheDocument();
  });

  it('shows completedAt when provided', () => {
    const steps: WorkflowStep[] = [
      { id: 'intake', label: 'Intake', status: 'complete', completedAt: '2026-04-01' }
    ];
    render(<WorkflowTracker steps={steps} label="Test" />);
    expect(screen.getByText('2026-04-01')).toBeInTheDocument();
  });
});
