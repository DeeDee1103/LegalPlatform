export const legalHoldItems = [
  {
    id: 'LH-2026-001',
    matterId: 'MAT-2026-001',
    name: 'Vendor renewal preservation notice',
    owner: 'Alex Morgan',
    status: 'Active',
    custodians: 14,
    pendingAcknowledgements: 3,
    approval: 'Required'
  },
  {
    id: 'LH-2026-002',
    matterId: 'MAT-2026-003',
    name: 'Privacy incident evidence preservation',
    owner: 'Taylor Singh',
    status: 'Active',
    custodians: 9,
    pendingAcknowledgements: 1,
    approval: 'Approved'
  }
] as const;
