import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { App } from '../App.js';

function renderAppAt(route: string) {
  window.history.replaceState({}, 'Section M shell flow', route);

  return render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}

describe('Section M shell end-to-end behavior', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState({}, 'Section M reset', '/');
    document.documentElement.className = 'dark';
    document.documentElement.style.colorScheme = 'dark';
  });

  afterEach(() => {
    cleanup();
  });

  it('keeps the admin route blocked for a guest, allows an admin demo upgrade, and re-blocks on sign out', async () => {
    const user = userEvent.setup();

    renderAppAt('/admin');

    expect(screen.getByText(/session: guest/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Administration' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /use admin demo session/i }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Administration' })).toBeInTheDocument();
    });

    expect(screen.getByText(/session: admin/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Administration' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /return to guest session/i }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument();
    });

    expect(screen.getByText(/session: guest/i)).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Administration' })).not.toBeInTheDocument();
  });

  it('supports sidebar navigation between the dashboard and administration views for the admin demo session', async () => {
    const user = userEvent.setup();

    renderAppAt('/');

    expect(screen.getByRole('heading', { name: 'Dashboard' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /use admin demo session/i }));
    await user.click(screen.getByRole('link', { name: 'Administration' }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Administration' })).toBeInTheDocument();
    });

    await user.click(screen.getByRole('link', { name: 'Platform Shell' }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Dashboard' })).toBeInTheDocument();
    });
  });

  it('returns the operator to the dashboard from a disabled module deep link', async () => {
    const user = userEvent.setup();

    renderAppAt('/contracts');

    expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument();
    expect(screen.getByText(/module is not enabled/i)).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /go to dashboard/i }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Dashboard' })).toBeInTheDocument();
    });

    expect(window.location.pathname).toBe('/');
  });

  it('persists the theme preference across a fresh shell mount', async () => {
    const user = userEvent.setup();
    const firstRender = renderAppAt('/');

    const toggle = screen.getByRole('button', { name: /switch to light mode/i });
    await user.click(toggle);

    expect(window.localStorage.getItem('lp-theme')).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    firstRender.unmount();

    renderAppAt('/');

    expect(screen.getByRole('button', { name: /switch to dark mode/i })).toBeInTheDocument();
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });
});
