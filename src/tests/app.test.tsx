import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from '../App';

describe('App', () => {
  it('renders the home page with the store title', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: 'Dulces Pétalos' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Bienvenido a la tienda')).toBeInTheDocument();
  });
});
