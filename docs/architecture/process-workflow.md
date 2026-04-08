# Process Workflow

```mermaid
flowchart TD
  A[Read relevant workflow] --> B[Inspect existing tools and validators]
  B --> C[Restate section and success criteria]
  C --> D[Implement only in-scope changes]
  D --> E[Update config, workflows, agents, and docs]
  E --> F[Run lint, typecheck, tests, and validations]
  F --> G[Run Phase 2A and docs automation checks]
  G --> H[Update docs and changelog]
  H --> I[Summarize evidence of completion]
  I --> J[Stop and wait for the next section]
```

## Phase 2A checkpoint
For legal-domain or package-scaffold changes, also run:

1. `npm.cmd run validate:phase2`
2. `npm.cmd run test:services`
3. `npm.cmd run ci`

## Documentation automation checkpoint
For documentation-affecting changes, always run:

1. `npm.cmd run docs:index`
2. `npm.cmd run validate:docs`
3. `npm.cmd run validate:docs:automation`

## CI/CD checkpoint
When the quality-gate contract changes, also run:

1. `npm.cmd run validate:ci-workflow`
2. `npm.cmd run ci`

## Operating rule
Do not proceed into the next section until the current one is implemented, validated, documented, and evidenced.
