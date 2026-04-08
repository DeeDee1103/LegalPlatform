import { describe, expect, it } from '../apps/web/node_modules/vitest/dist/index.js';

import {
  getDatabaseHealthSnapshot,
  getDocumentWorkspaceSummary as getDatabaseDocumentWorkspaceSummary,
  listDocumentRecords,
  listKnowledgeEntries
} from '../packages/database/src/index.js';
import {
  documentServiceManifest,
  getDocumentServiceHealth,
  getDocumentWorkspaceSummary,
  listDocumentWorkspaceRecords,
  listKnowledgeWorkspaceEntries
} from '../services/document-service/src/index.js';

describe('Phase 2D document and knowledge management scaffold', () => {
  it('provides seeded document and knowledge records through the shared database layer', () => {
    const databaseHealth = getDatabaseHealthSnapshot();
    const documents = listDocumentRecords();
    const knowledgeEntries = listKnowledgeEntries();
    const summary = getDatabaseDocumentWorkspaceSummary();

    expect(databaseHealth.seededTables).toContain('documents');
    expect(databaseHealth.seededTables).toContain('knowledge_entries');
    expect(documents.length).toBeGreaterThan(0);
    expect(knowledgeEntries.length).toBeGreaterThan(0);
    expect(summary.documentCount).toBe(documents.length);
  });

  it('keeps the document-service summary aligned to the new database-backed workspace', () => {
    const summary = getDocumentWorkspaceSummary();

    expect(getDocumentServiceHealth().serviceId).toBe('document-service');
    expect(documentServiceManifest.dependencies).toEqual(
      expect.arrayContaining([{ id: 'database', kind: 'package', required: true }])
    );
    expect(summary.documentCount).toBe(listDocumentWorkspaceRecords().length);
    expect(summary.knowledgeEntryCount).toBe(listKnowledgeWorkspaceEntries().length);
  });
});
