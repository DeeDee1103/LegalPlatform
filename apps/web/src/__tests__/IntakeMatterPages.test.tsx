import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';

import { IntakePage } from '../pages/IntakePage';
import { MatterManagementPage } from '../pages/MatterManagementPage';

describe('Phase 2B intake and matter pages', () => {
  it('renders the intake queue overview', () => {
    render(<IntakePage />);

    expect(screen.getByRole('heading', { name: /legal intake/i })).toBeInTheDocument();
    expect(screen.getByText(/open intake queue/i)).toBeInTheDocument();
    expect(screen.getByText(/database-backed scaffold/i)).toBeInTheDocument();
  });

  it('renders the matter management workspace overview', () => {
    render(<MatterManagementPage />);

    expect(screen.getByRole('heading', { name: /matter management/i })).toBeInTheDocument();
    expect(screen.getByText(/active matters/i)).toBeInTheDocument();
    expect(screen.getByText(/package tier coverage/i)).toBeInTheDocument();
  });
});
