import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import { describe, expect, it, beforeEach } from 'vitest';
import type { Product } from '../../api/types';
import { ProductCard } from './ProductCard';
import i18n from '../../i18n';

const product: Product = {
  id: 'ZmGrkLRPXOTpxsU4jjAcv',
  name: 'Orquídea',
  binomialName: 'Ophrys tenthredinifera',
  price: 4.95,
  imgUrl: 'https://example.com/ophrys.jpeg',
  wateringsPerWeek: 1,
  fertilizerType: 'phosphorus',
  heightInCm: 30,
};

beforeEach(() => {
  i18n.changeLanguage('es');
});

function renderCard() {
  return render(
    <MemoryRouter>
      <I18nextProvider i18n={i18n}>
        <ProductCard product={product} />
      </I18nextProvider>
    </MemoryRouter>,
  );
}

describe('ProductCard', () => {
  it('shows the product data', () => {
    renderCard();

    expect(screen.getByText('Orquídea')).toBeInTheDocument();
    expect(screen.getByText('Ophrys tenthredinifera')).toBeInTheDocument();
    expect(screen.getByText(/4,95/)).toBeInTheDocument();

    const image = screen.getByRole('img', { name: 'Orquídea' });
    expect(image).toHaveAttribute('src', product.imgUrl);
  });

  it('links to the product detail', () => {
    renderCard();

    const link = screen.getByRole('link', {
      name: 'Ver detalle de Orquídea',
    });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', `/products/${product.id}`);
  });
});
