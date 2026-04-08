import { spawnSync } from 'node:child_process';

const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm';

function run(stepName, args, cwd) {
  console.log(`\n==> Running ${stepName}`);
  const result = spawnSync(npmCommand, args, {
    cwd: cwd ?? process.cwd(),
    stdio: 'inherit',
    shell: process.platform === 'win32'
  });

  if (result.error) {
    console.error(`Quality gate execution error during step: ${stepName}`);
    console.error(result.error.message);
    process.exit(1);
  }

  if (result.status !== 0) {
    console.error(`Quality gate failed during step: ${stepName}`);
    process.exit(result.status ?? 1);
  }
}

const root = process.cwd();

// Root-level gates
run('lint', ['run', 'lint'], root);
run('typecheck', ['run', 'typecheck'], root);
run('test', ['run', 'test'], root);
run('test:services', ['run', 'test:services'], root);
run('validate:registry', ['run', 'validate:registry'], root);
run('validate:docs', ['run', 'validate:docs'], root);
run('validate:docs:automation', ['run', 'validate:docs:automation'], root);
run('validate:ci-workflow', ['run', 'validate:ci-workflow'], root);
run('validate:shell-e2e', ['run', 'validate:shell-e2e'], root);
run('validate:routes', ['run', 'validate:routes'], root);
run('validate:services', ['run', 'validate:services'], root);
run('validate:gateway', ['run', 'validate:gateway'], root);
run('validate:orchestration', ['run', 'validate:orchestration'], root);
run('validate:mcp', ['run', 'validate:mcp'], root);
run('validate:auth', ['run', 'validate:auth'], root);
run('validate:security', ['run', 'validate:security'], root);
run('validate:phase2', ['run', 'validate:phase2'], root);

// Web app gates
run('web:typecheck', ['run', 'typecheck'], `${root}/apps/web`);
run('web:test', ['run', 'test'], `${root}/apps/web`);

console.log('\nAll active quality gates passed, including the Phase 2A-2C operating-model scaffold.');
