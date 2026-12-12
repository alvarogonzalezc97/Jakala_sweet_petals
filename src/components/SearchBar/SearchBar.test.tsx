import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import '../../i18n';
import { SearchBar } from '../../components/SearchBar/SearchBar';

describe('SearchBar', () => {
  it('shows the value it receives', () => {
    render(<SearchBar value="rosa" onSearch={vi.fn()} />);

    expect(screen.getByRole('searchbox')).toHaveValue('rosa');
  });

  it('calls onSearch with the typed text', () => {
    const onSearch = vi.fn();
    render(<SearchBar value="" onSearch={onSearch} />);

    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'orq' },
    });

    expect(onSearch).toHaveBeenCalledWith('orq');
  });
});
