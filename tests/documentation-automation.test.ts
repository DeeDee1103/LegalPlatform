import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from '../apps/web/node_modules/vitest/dist/index.js';

import { buildDocsIndex, REQUIRED_DOC_PATHS } from '../tools/generate-docs-index.mjs';

describe('Section K documentation automation', () => {
  it('keeps the generated docs hub synchronized with the repository markdown inventory', () => {
    const docsRoot = resolve(process.cwd(), 'docs');
    const generatedIndex = buildDocsIndex(docsRoot);
    const currentIndex = readFileSync(resolve(docsRoot, 'README.md'), 'utf-8');

    expect(currentIndex).toBe(generatedIndex);
  });

  it('includes the current architecture and integration documents in the generated docs hub', () => {
    const docsRoot = resolve(process.cwd(), 'docs');
    const generatedIndex = buildDocsIndex(docsRoot);

    expect(generatedIndex).toContain('architecture/ai-design.md');
    expect(generatedIndex).toContain('integrations/mcp-provider-interface.md');
    expect(generatedIndex).toContain('## Automation commands');
  });

  it('tracks all required documentation paths in the generated inventory contract', () => {
    expect(REQUIRED_DOC_PATHS).toContain('docs/architecture/system-overview.md');
    expect(REQUIRED_DOC_PATHS).toContain('docs/architecture/ai-design.md');
    expect(REQUIRED_DOC_PATHS).toContain('docs/integrations/mcp-provider-interface.md');
    expect(REQUIRED_DOC_PATHS.length).toBeGreaterThanOrEqual(14);
  });
});
