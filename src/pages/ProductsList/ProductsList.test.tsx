import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as productsApi from '../../api/products';
import type { Product } from '../../api/types';
import { ProductsListPage } from './ProductsList';

vi.mock('../../api/products', () => ({
  fetchProducts: vi.fn(),
}));

const mockedFetchProducts = vi.mocked(productsApi.fetchProducts);

function renderPage() {
  return render(
    <MemoryRouter>
      <ProductsListPage />
    </MemoryRouter>,
  );
}

const orchid: Product = {
  id: '1',
  name: 'Orquídea',
  binomialName: 'Ophrys tenthredinifera',
  price: 4.95,
  imgUrl: 'https://example.com/ophrys.jpeg',
  wateringsPerWeek: 1,
  fertilizerType: 'phosphorus',
  heightInCm: 30,
};

const rose: Product = {
  id: '2',
  name: 'Rosa',
  binomialName: 'Rosa canina',
  price: 3.5,
  imgUrl: 'https://example.com/rosa.jpeg',
  wateringsPerWeek: 2,
  fertilizerType: 'nitrogen',
  heightInCm: 60,
};

describe('ProductsList', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows the loading state while the request is pending', () => {
    mockedFetchProducts.mockReturnValue(new Promise(() => {}));

    renderPage();

    expect(screen.getByText('Cargando productos…')).toBeInTheDocument();
  });

  it('shows every product once loaded', async () => {
    mockedFetchProducts.mockResolvedValue([orchid, rose]);

    renderPage();

    expect(await screen.findByText('Orquídea')).toBeInTheDocument();
    expect(screen.getByText('Rosa')).toBeInTheDocument();
  });

  it('shows the error state when the request fails', async () => {
    mockedFetchProducts.mockRejectedValue(new Error('network down'));

    renderPage();

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Error al cargar',
    );
  });

  it('shows the empty state when the API returns no products', async () => {
    mockedFetchProducts.mockResolvedValue([]);

    renderPage();

    expect(await screen.findByText('No hay productos')).toBeInTheDocument();
  });

  it('filters the list while typing in the search bar', async () => {
    mockedFetchProducts.mockResolvedValue([orchid, rose]);

    renderPage();
    await screen.findByText('Orquídea');

    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'rosa' },
    });

    expect(screen.getByText('Rosa')).toBeInTheDocument();
    expect(screen.queryByText('Orquídea')).not.toBeInTheDocument();
  });

  it('shows the no-results state when the search has no matches', async () => {
    mockedFetchProducts.mockResolvedValue([orchid, rose]);

    renderPage();
    await screen.findByText('Orquídea');

    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'tulipán' },
    });

    expect(screen.getByText('Sin resultados')).toBeInTheDocument();
    expect(
      screen.getByText('No hay productos que coincidan con «tulipán».'),
    ).toBeInTheDocument();
  });
});
