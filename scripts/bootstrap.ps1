$ErrorActionPreference = 'Stop'

Write-Host 'Installing root repository dependencies...' -ForegroundColor Cyan
npm.cmd install

Write-Host 'Installing frontend shell dependencies...' -ForegroundColor Cyan
Push-Location 'apps/web'
npm.cmd install
Pop-Location

Write-Host 'Running Phase 1 Section M quality gates...' -ForegroundColor Cyan
npm.cmd run ci
