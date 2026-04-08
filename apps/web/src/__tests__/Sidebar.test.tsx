import { beforeEach, describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../auth/AuthContext.js';
import { Sidebar } from '../components/shell/Sidebar.js';
import { getNavigationModules } from '../lib/moduleRegistry.js';

describe('Sidebar', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders navigation landmark', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <Sidebar />
        </AuthProvider>
      </MemoryRouter>
    );
    expect(screen.getByRole('navigation', { name: /primary navigation/i })).toBeInTheDocument();
  });

  it('renders only enabled navigation modules for the guest session by default', () => {
    const expected = getNavigationModules({ role: 'guest' });
    render(
      <MemoryRouter>
        <AuthProvider>
          <Sidebar />
        </AuthProvider>
      </MemoryRouter>
    );
    const links = screen.getAllByRole('link');
    expect(links.length).toBe(expected.length);
    for (const mod of expected) {
      expect(screen.getByRole('link', { name: mod.displayName })).toBeInTheDocument();
    }
  });

  it('keeps non-guest modules hidden for the default guest session', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <Sidebar />
        </AuthProvider>
      </MemoryRouter>
    );
    const hiddenForGuest = [
      'Administration',
      'Matter Management',
      'Intake',
      'Legal Hold',
      'Contracts',
      'Compliance',
      'Investigations',
      'Document Management',
      'eDiscovery',
      'Reporting'
    ];
    for (const label of hiddenForGuest) {
      expect(screen.queryByRole('link', { name: label })).not.toBeInTheDocument();
    }
  });

  it('shows the admin-facing Phase 2B-2C links for an admin demo session', () => {
    window.localStorage.setItem('lp-demo-role', 'admin');

    render(
      <MemoryRouter>
        <AuthProvider>
          <Sidebar />
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByRole('link', { name: 'Platform Shell' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Administration' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Matter Management' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Intake' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Legal Hold' })).toBeInTheDocument();
  });
});
