import type {
  IntakeRequest,
  LegalHoldRecord,
  LegalHoldSummary,
  MatterRecord,
  MatterWorkspaceSummary
} from '../../contracts/src/index.js';

export interface DatabaseHealthSnapshot {
  status: 'healthy' | 'scaffolded';
  driver: 'scaffolded-memory' | 'postgresql';
  timestamp: string;
  seededTables: string[];
  note: string;
}

const matterRecords: MatterRecord[] = [
  {
    id: 'MAT-2026-001',
    title: 'Commercial vendor renewal review',
    client: 'Procurement',
    owner: 'Alex Morgan',
    status: 'active',
    priority: 'high',
    openedAt: '2026-04-03',
    moduleId: 'matter-management'
  },
  {
    id: 'MAT-2026-002',
    title: 'Employment advisory escalation',
    client: 'People Operations',
    owner: 'Jordan Lee',
    status: 'in-review',
    priority: 'medium',
    openedAt: '2026-04-04',
    moduleId: 'matter-management'
  },
  {
    id: 'MAT-2026-003',
    title: 'Privacy impact follow-up',
    client: 'Security',
    owner: 'Taylor Singh',
    status: 'open',
    priority: 'urgent',
    openedAt: '2026-04-06',
    moduleId: 'matter-management'
  }
];

const intakeRequests: IntakeRequest[] = [
  {
    id: 'IN-2026-014',
    requestor: 'Sales Operations',
    title: 'Urgent redline request for reseller amendment',
    status: 'triaged',
    priority: 'high',
    submittedAt: '2026-04-06T09:15:00Z',
    targetModule: 'contracts'
  },
  {
    id: 'IN-2026-015',
    requestor: 'Finance',
    title: 'Question about outside counsel spend approval path',
    status: 'new',
    priority: 'medium',
    submittedAt: '2026-04-07T08:40:00Z',
    targetModule: 'spend-billing'
  },
  {
    id: 'IN-2026-016',
    requestor: 'IT',
    title: 'Data-retention exception review',
    status: 'in-review',
    priority: 'urgent',
    submittedAt: '2026-04-07T11:10:00Z',
    targetModule: 'records-retention'
  }
];

const legalHoldRecords: LegalHoldRecord[] = [
  {
    id: 'LH-2026-001',
    matterId: 'MAT-2026-001',
    name: 'Vendor renewal preservation notice',
    owner: 'Alex Morgan',
    status: 'active',
    custodians: 14,
    pendingAcknowledgements: 3,
    approvalRequired: true
  },
  {
    id: 'LH-2026-002',
    matterId: 'MAT-2026-003',
    name: 'Privacy incident evidence preservation',
    owner: 'Taylor Singh',
    status: 'active',
    custodians: 9,
    pendingAcknowledgements: 1,
    approvalRequired: false
  }
];

export const databaseRuntimeConfig = {
  provider: 'scaffolded-memory' as const,
  connectionString: process.env.DATABASE_URL ?? 'memory://legal-platform-phase2b',
  maxPoolSize: Number(process.env.DATABASE_POOL_MAX ?? '10'),
  sslMode: process.env.DATABASE_SSL_MODE ?? 'disable'
};

export function listMatterRecords(): MatterRecord[] {
  return matterRecords.map((matter) => ({ ...matter }));
}

export function listIntakeRequests(): IntakeRequest[] {
  return intakeRequests.map((request) => ({ ...request }));
}

export function listLegalHoldRecords(): LegalHoldRecord[] {
  return legalHoldRecords.map((record) => ({ ...record }));
}

export function getMatterWorkspaceSummary(): MatterWorkspaceSummary {
  const matters = listMatterRecords();
  const queue = listIntakeRequests();

  return {
    openMatterCount: matters.length,
    openIntakeCount: queue.length,
    urgentIntakeCount: queue.filter((request) => request.priority === 'urgent').length,
    activeHighPriorityMatters: matters.filter((matter) => matter.priority === 'high' || matter.priority === 'urgent').length,
    databaseDriver: databaseRuntimeConfig.provider
  };
}

export function getLegalHoldSummary(): LegalHoldSummary {
  const holds = listLegalHoldRecords();

  return {
    activeHoldCount: holds.filter((hold) => hold.status === 'active').length,
    pendingAcknowledgementCount: holds.reduce(
      (total, hold) => total + hold.pendingAcknowledgements,
      0
    ),
    approvalRequiredCount: holds.filter((hold) => hold.approvalRequired).length,
    releasedHoldCount: holds.filter((hold) => hold.status === 'released').length
  };
}

export function getDatabaseHealthSnapshot(): DatabaseHealthSnapshot {
  return {
    status: 'healthy',
    driver: databaseRuntimeConfig.provider,
    timestamp: new Date().toISOString(),
    seededTables: ['intake_requests', 'matters', 'legal_holds'],
    note: 'Phase 2C uses an auditable in-memory database scaffold so the intake, matter, and legal-hold flows can evolve safely before a later production persistence section.'
  };
}
