import { describe, expect, it } from '../apps/web/node_modules/vitest/dist/index.js';

import {
  getDatabaseHealthSnapshot,
  listIntakeRequests,
  listMatterRecords
} from '../packages/database/src/index.js';
import {
  getMatterServiceHealth,
  getMatterWorkspaceSummary,
  listIntakeQueue,
  listMatterWorkspaceRecords,
  matterServiceManifest
} from '../services/matter-service/src/index.js';

describe('Phase 2B intake and matter management scaffold', () => {
  it('provides a shared database-layer scaffold with seeded legal operations data', () => {
    const databaseHealth = getDatabaseHealthSnapshot();
    const matters = listMatterRecords();
    const intakeQueue = listIntakeRequests();

    expect(databaseHealth.status).toBe('healthy');
    expect(databaseHealth.driver).toBe('scaffolded-memory');
    expect(matters.length).toBeGreaterThan(0);
    expect(intakeQueue.length).toBeGreaterThan(0);
  });

  it('keeps the matter-service manifest and workspace summary aligned to the new data layer', () => {
    const summary = getMatterWorkspaceSummary();

    expect(getMatterServiceHealth().serviceId).toBe('matter-service');
    expect(matterServiceManifest.moduleIds).toEqual(
      expect.arrayContaining(['matter-management', 'intake'])
    );
    expect(matterServiceManifest.dependencies).toEqual(
      expect.arrayContaining([{ id: 'database', kind: 'package', required: true }])
    );
    expect(summary.openMatterCount).toBe(listMatterWorkspaceRecords().length);
    expect(summary.openIntakeCount).toBe(listIntakeQueue().length);
  });
});
