import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { App } from '../App.js';

describe('Section B shell flow', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders the dashboard for the root route', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'Dashboard' })).toBeInTheDocument();
    expect(screen.getByText(/matter workflow/i)).toBeInTheDocument();
  });

  it('renders the admin page for /admin when an admin demo session is active', () => {
    window.localStorage.setItem('lp-demo-role', 'admin');

    render(
      <MemoryRouter initialEntries={['/admin']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'Administration' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /module registry/i })).toBeInTheDocument();
  });

  it('renders the not found page for a disabled module route', () => {
    render(
      <MemoryRouter initialEntries={['/contracts']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument();
    expect(screen.getByText(/module is not enabled/i)).toBeInTheDocument();
  });
});
