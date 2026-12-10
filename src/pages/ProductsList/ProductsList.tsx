import { useMemo, useState, type ReactNode } from 'react';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { SearchBar } from '../../components/SearchBar/SearchBar';
import { StatusMessage } from '../../components/StatusMessage/StatusMessage';
import { useProducts } from '../../hooks/useProducts';
import { filterProducts } from './ProductList.logic';
import './ProductsList.scss';

export function ProductsListPage() {
  const { status, products } = useProducts();
  const [query, setQuery] = useState<string>('');

  const visibleProducts = useMemo(
    () => filterProducts(products, query),
    [products, query],
  );

  function renderContent(): ReactNode {
    if (status === 'loading') {
      return <StatusMessage variant="loading" />;
    }
    if (status === 'error') {
      return <StatusMessage variant="error" />;
    }
    if (products.length === 0) {
      return <StatusMessage variant="empty" />;
    }
    if (visibleProducts.length === 0) {
      return <StatusMessage variant="no-results" query={query} />;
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
