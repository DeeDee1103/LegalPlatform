import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';

import { LegalHoldPage } from '../pages/LegalHoldPage';

describe('Phase 2C legal hold page', () => {
  it('renders the legal hold workspace overview', () => {
    render(<LegalHoldPage />);

    expect(screen.getByRole('heading', { name: /legal hold/i })).toBeInTheDocument();
    expect(screen.getByText(/active holds/i)).toBeInTheDocument();
    expect(screen.getByText(/acknowledgement tracking/i)).toBeInTheDocument();
  });
});
