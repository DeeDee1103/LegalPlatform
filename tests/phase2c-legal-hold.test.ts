import { describe, expect, it } from '../apps/web/node_modules/vitest/dist/index.js';

import {
  getLegalHoldSummary as getDatabaseLegalHoldSummary,
  listLegalHoldRecords,
  getDatabaseHealthSnapshot
} from '../packages/database/src/index.js';
import {
  getLegalHoldSummary,
  getMatterServiceHealth,
  listLegalHoldWorkspaceRecords,
  matterServiceManifest
} from '../services/matter-service/src/index.js';

describe('Phase 2C legal hold management scaffold', () => {
  it('provides seeded legal hold records with auditable acknowledgement tracking', () => {
    const databaseHealth = getDatabaseHealthSnapshot();
    const holds = listLegalHoldRecords();
    const summary = getDatabaseLegalHoldSummary();

    expect(databaseHealth.seededTables).toContain('legal_holds');
    expect(holds.length).toBeGreaterThan(0);
    expect(summary.activeHoldCount).toBe(holds.length);
    expect(summary.pendingAcknowledgementCount).toBeGreaterThanOrEqual(1);
  });

  it('keeps the matter-service legal hold summary aligned to the new persistence layer', () => {
    const summary = getLegalHoldSummary();

    expect(getMatterServiceHealth().serviceId).toBe('matter-service');
    expect(matterServiceManifest.moduleIds).toEqual(
      expect.arrayContaining(['legal-hold'])
    );
    expect(summary.activeHoldCount).toBe(listLegalHoldWorkspaceRecords().length);
    expect(summary.approvalRequiredCount).toBeGreaterThanOrEqual(1);
  });
});
