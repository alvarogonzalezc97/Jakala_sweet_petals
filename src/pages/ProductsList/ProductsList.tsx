import { useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { SearchBar } from '../../components/SearchBar/SearchBar';
import { StatusMessage } from '../../components/StatusMessage/StatusMessage';
import { useProducts } from '../../hooks/useProducts';
import { filterProducts } from './ProductList.logic';
import './ProductsList.scss';

export function ProductsListPage() {
  const { t } = useTranslation();
  const state = useProducts();
  const [query, setQuery] = useState<string>('');

  function renderContent(): ReactNode {
    if (state.status === 'loading') {
      return <StatusMessage tone="muted" title={t('states.loading')} />;
    }
    if (state.status === 'error') {
      return (
        <StatusMessage
          tone="error"
          title={t('states.error.title')}
          description={t('states.error.description')}
        />
      );
    }
    if (state.data.length === 0) {
      return (
        <StatusMessage
          title={t('states.empty.title')}
          description={t('states.empty.description')}
        />
      );
    }

    const visibleProducts = filterProducts(state.data, query);

    if (visibleProducts.length === 0) {
      return (
        <StatusMessage
          title={t('states.noResults.title')}
          description={t('states.noResults.description', { query })}
        />
      );
    }

    return (
      <ul className="products-list-grid" data-cy="product-grid">
        {visibleProducts.map((product) => (
          <li key={product.id} className="products-list-item">
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <main className="products-list">
      <SearchBar value={query} onSearch={setQuery} />
      {renderContent()}
    </main>
  );
}
