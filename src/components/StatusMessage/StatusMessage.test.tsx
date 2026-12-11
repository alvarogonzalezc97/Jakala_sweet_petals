import type { ComponentProps } from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { StatusMessage } from './StatusMessage';

function renderMessage(props: ComponentProps<typeof StatusMessage>) {
  return render(
    <MemoryRouter>
      <StatusMessage {...props} />
    </MemoryRouter>,
  );
}

describe('StatusMessage', () => {
  it('shows the given title and description', () => {
    renderMessage({
      title: 'Loading product…',
      description: 'Wait a moment.',
    });

    const status = screen.getByRole('status');
    expect(status).toHaveTextContent('Loading product…');
    expect(status).toHaveTextContent('Wait a moment.');
  });

  it('shows only the title when there is no description', () => {
    renderMessage({ title: 'Loading products…' });

    expect(screen.getByRole('status')).toHaveTextContent('Loading products…');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('acts as an alert when the tone is error', () => {
    renderMessage({
      title: 'Error loading',
      description: 'Something went wrong.',
      tone: 'error',
    });

    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('Error loading');
    expect(alert).toHaveTextContent('Something went wrong.');
  });

  it('renders the action as a link to the given path', () => {
    renderMessage({
      title: 'Product not found',
      action: { label: 'Back to home', to: '/' },
    });

    const link = screen.getByRole('link', { name: 'Back to home' });
    expect(link).toHaveAttribute('href', '/');
  });
});
