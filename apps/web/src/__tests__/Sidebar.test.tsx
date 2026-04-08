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

  it('does not render disabled modules in navigation', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <Sidebar />
        </AuthProvider>
      </MemoryRouter>
    );
    const disabledLabels = [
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
    for (const label of disabledLabels) {
      expect(screen.queryByRole('link', { name: label })).not.toBeInTheDocument();
    }
  });

  it('shows the Administration link only for an admin demo session', () => {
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
  });
});
