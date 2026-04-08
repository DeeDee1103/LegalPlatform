import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';

import { DocumentManagementPage } from '../pages/DocumentManagementPage';

describe('Phase 2D document management page', () => {
  it('renders the document and knowledge workspace overview', () => {
    render(<DocumentManagementPage />);

    expect(screen.getByRole('heading', { name: /document management/i })).toBeInTheDocument();
    expect(screen.getByText(/classified documents/i)).toBeInTheDocument();
    expect(screen.getByText(/knowledge links/i)).toBeInTheDocument();
  });
});
