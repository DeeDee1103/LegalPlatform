export const intakeQueueItems = [
  {
    id: 'IN-2026-014',
    requestor: 'Sales Operations',
    title: 'Urgent redline request for reseller amendment',
    priority: 'High',
    status: 'Triaged'
  },
  {
    id: 'IN-2026-015',
    requestor: 'Finance',
    title: 'Question about outside counsel spend approval path',
    priority: 'Medium',
    status: 'New'
  },
  {
    id: 'IN-2026-016',
    requestor: 'IT',
    title: 'Data-retention exception review',
    priority: 'Urgent',
    status: 'In review'
  }
] as const;

export const matterWorkspaceItems = [
  {
    id: 'MAT-2026-001',
    title: 'Commercial vendor renewal review',
    owner: 'Alex Morgan',
    client: 'Procurement',
    status: 'Active',
    priority: 'High'
  },
  {
    id: 'MAT-2026-002',
    title: 'Employment advisory escalation',
    owner: 'Jordan Lee',
    client: 'People Operations',
    status: 'In review',
    priority: 'Medium'
  },
  {
    id: 'MAT-2026-003',
    title: 'Privacy impact follow-up',
    owner: 'Taylor Singh',
    client: 'Security',
    status: 'Open',
    priority: 'Urgent'
  }
] as const;
