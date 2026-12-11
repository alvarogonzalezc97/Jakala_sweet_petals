import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ProductNotFoundError } from '../../api/errors';
import * as productsApi from '../../api/products';
import type { Product } from '../../api/types';
import i18n from '../../i18n';
import { ProductDetailPage } from './ProductDetail';

vi.mock('../../api/products', () => ({
  fetchProduct: vi.fn(),
}));

const mockedFetchProduct = vi.mocked(productsApi.fetchProduct);

const orchid: Product = {
  id: '42',
  name: 'Orquídea',
  binomialName: 'Ophrys tenthredinifera',
  price: 3.25,
  imgUrl: 'https://example.com/ophrys.jpeg',
  wateringsPerWeek: 1,
  fertilizerType: 'phosphorus',
  heightInCm: 30,
};

beforeEach(() => {
  i18n.changeLanguage('es');
  vi.clearAllMocks();
});

function renderPage(id = '42') {
  return render(
    <MemoryRouter initialEntries={[`/products/${id}`]}>
      <I18nextProvider i18n={i18n}>
        <Routes>
          <Route path="/products/:id" element={<ProductDetailPage />} />
        </Routes>
      </I18nextProvider>
    </MemoryRouter>,
  );
}

describe('ProductDetail', () => {
  it('shows the loading state while the request is pending', () => {
    mockedFetchProduct.mockReturnValue(new Promise(() => {}));

    renderPage();

    expect(screen.getByRole('status')).toHaveTextContent('Cargando producto…');
    expect(mockedFetchProduct).toHaveBeenCalledWith('42');
  });

  it('shows the error state when the request fails', async () => {
    mockedFetchProduct.mockRejectedValue(new Error('network down'));

    renderPage();

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Error al cargar',
    );
  });

  it('shows the not-found state when the product does not exist', async () => {
    mockedFetchProduct.mockRejectedValue(new ProductNotFoundError('99'));

    renderPage('99');

    expect(
      await screen.findByText('Producto no encontrado'),
    ).toBeInTheDocument();

    const homeLink = screen.getByRole('link', { name: 'Volver al inicio' });
    expect(homeLink).toHaveAttribute('href', '/');
  });

  it('shows the breadcrumbs once the product loads', async () => {
    mockedFetchProduct.mockResolvedValue(orchid);

    renderPage(orchid.id);

    const nav = await screen.findByRole('navigation');
    expect(within(nav).getByRole('link', { name: 'Inicio' })).toHaveAttribute(
      'href',
      '/',
    );
    expect(within(nav).getByText('Orquídea')).toBeInTheDocument();
  });

  it('shows the product card once the product loads', async () => {
    mockedFetchProduct.mockResolvedValue(orchid);

    renderPage(orchid.id);

    expect(
      await screen.findByRole('heading', { name: 'Orquídea' }),
    ).toBeInTheDocument();
    expect(screen.getByAltText('Orquídea')).toHaveAttribute(
      'src',
      orchid.imgUrl,
    );
    expect(screen.getByText('Ophrys tenthredinifera')).toBeInTheDocument();
    expect(screen.getByText('3,25 €')).toBeInTheDocument();
    expect(screen.getByText('· Regar 1 vez por semana')).toBeInTheDocument();
    expect(screen.getByText('· Fertilizar con fósforo')).toBeInTheDocument();

    const addButton = screen.getByRole('button', {
      name: 'Añadir al carrito',
    });
    expect(addButton).not.toBeDisabled();
    fireEvent.click(addButton);
    expect(
      screen.getByRole('heading', { name: 'Orquídea' }),
    ).toBeInTheDocument();
  });

  it('shows the plural watering text when the product needs more waterings', async () => {
    mockedFetchProduct.mockResolvedValue({ ...orchid, wateringsPerWeek: 2 });

    renderPage(orchid.id);

    expect(
      await screen.findByText('· Regar 2 veces por semana'),
    ).toBeInTheDocument();
  });

  it('translates the card when the language changes to English', async () => {
    mockedFetchProduct.mockResolvedValue(orchid);

    renderPage(orchid.id);
    await screen.findByRole('heading', { name: 'Orquídea' });

    await i18n.changeLanguage('en');

    expect(
      await screen.findByRole('button', { name: 'Add to cart' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute(
      'href',
      '/',
    );
    expect(screen.getByText('· Water 1 time per week')).toBeInTheDocument();
    expect(screen.getByText('· Fertilize with phosphorus')).toBeInTheDocument();
  });
});
