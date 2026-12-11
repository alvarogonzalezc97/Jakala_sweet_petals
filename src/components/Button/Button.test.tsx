import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './Button';

describe('Button', () => {
  it('renders its children', () => {
    render(<Button>Add to cart</Button>);

    expect(
      screen.getByRole('button', { name: 'Add to cart' }),
    ).toBeInTheDocument();
  });

  it('calls onClick when pressed', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Accept</Button>);

    fireEvent.click(screen.getByRole('button', { name: 'Accept' }));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
