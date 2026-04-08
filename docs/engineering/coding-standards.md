# Coding Standards and Naming Conventions

## Naming
- directories and workflow files: `kebab-case`
- TypeScript functions and variables: `camelCase`
- TypeScript types and interfaces: `PascalCase`
- environment variables: `UPPER_SNAKE_CASE`

## Repository rules
- keep implementations configuration-driven where possible
- prefer deterministic tools over manual one-off steps
- update docs and changelog with meaningful changes
- do not treat client-side hiding as authorization
- keep secrets in `.env` only

## Delivery rules
- work one section at a time
- verify quality gates before claiming completion
- stop after the current section is fully evidenced
