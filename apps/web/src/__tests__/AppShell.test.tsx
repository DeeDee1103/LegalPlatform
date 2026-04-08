import { beforeEach, describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../auth/AuthContext.js';
import { AppShell } from '../components/shell/AppShell.js';

function renderShell(children: string) {
  render(
    <MemoryRouter>
      <AuthProvider>
        <AppShell>
          <p>{children}</p>
        </AppShell>
      </AuthProvider>
    </MemoryRouter>
  );
}

describe('AppShell', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders header banner', () => {
    renderShell('Content');
    expect(screen.getByRole('banner')).toBeInTheDocument();
  });

  it('renders navigation', () => {
    renderShell('Content');
    expect(screen.getByRole('navigation')).toBeInTheDocument();
  });

  it('renders main content area', () => {
    renderShell('Test content');
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByText('Test content')).toBeInTheDocument();
  });

  it('renders dark mode toggle button', () => {
    renderShell('Content');
    const toggle = screen.getByRole('button', { name: /switch to (light|dark) mode/i });
    expect(toggle).toBeInTheDocument();
  });

  it('renders a skip-to-content link for keyboard users', () => {
    renderShell('Content');
    expect(screen.getByRole('link', { name: /skip to main content/i })).toHaveAttribute('href', '#main-content');
  });

  it('toggles the theme control label when clicked', async () => {
    const user = userEvent.setup();
    renderShell('Content');

    const toggle = screen.getByRole('button', { name: /switch to (light|dark) mode/i });
    const originalLabel = toggle.getAttribute('aria-label');
    const originalPressed = toggle.getAttribute('aria-pressed');

    await user.click(toggle);

    expect(toggle.getAttribute('aria-label')).not.toBe(originalLabel);
    expect(toggle.getAttribute('aria-pressed')).not.toBe(originalPressed);
  });

  it('renders platform title', () => {
    renderShell('Content');
    expect(screen.getByText('Legal Platform')).toBeInTheDocument();
  });
});
