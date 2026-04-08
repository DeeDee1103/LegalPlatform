import { describe, expect, it, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { App } from '../App.js';

describe('Section H auth session experience', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('shows a guest session by default and keeps the admin route unavailable', () => {
    render(
      <MemoryRouter initialEntries={['/admin']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByText(/session: guest/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument();
  });

  it('lets the operator switch into the admin demo session from the header', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /use admin demo session/i }));

    expect(screen.getByText(/session: admin/i)).toBeInTheDocument();
  });
});
