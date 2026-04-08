export type StepStatus = 'pending' | 'active' | 'complete' | 'error';

export interface WorkflowStep {
  id: string;
  label: string;
  description?: string;
  status: StepStatus;
  completedAt?: string;
}

export interface WorkflowTrackerProps {
  steps: WorkflowStep[];
  label: string;
  className?: string;
}
