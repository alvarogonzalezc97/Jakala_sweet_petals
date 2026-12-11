import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { Breadcrumbs } from './Breadcrumbs';

function renderBreadcrumbs(items: { label: string; to?: string }[]) {
  return render(
    <MemoryRouter>
      <Breadcrumbs items={items} />
    </MemoryRouter>,
  );
}

describe('Breadcrumbs', () => {
  it('renders every level as a link except the last one', () => {
    const { container } = renderBreadcrumbs([
      { label: 'Home', to: '/' },
      { label: 'Orchids', to: '/products' },
      { label: 'Orchid' },
    ]);

    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute(
      'href',
      '/',
    );
    expect(screen.getByRole('link', { name: 'Orchids' })).toHaveAttribute(
      'href',
      '/products',
    );
    expect(screen.getByText('Orchid')).toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: 'Orchid' }),
    ).not.toBeInTheDocument();
    expect(container.querySelectorAll('.breadcrumbs-item')).toHaveLength(3);
  });
});
