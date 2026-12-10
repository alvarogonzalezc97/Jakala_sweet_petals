import { useEffect, useState } from 'react';
import { fetchProducts } from '../api/products';
import type { Product } from '../api/types';

export type ProductsStatus = 'loading' | 'success' | 'error';

interface ProductsState {
  status: ProductsStatus;
  products: Product[];
}

export function useProducts(): ProductsState {
  const [state, setState] = useState<ProductsState>({
    status: 'loading',
    products: [],
  });

  useEffect(() => {
    async function loadProducts() {
      try {
        const products = await fetchProducts();
        setState({ status: 'success', products });
      } catch {
        setState({ status: 'error', products: [] });
      }
    }

    void loadProducts();
  }, []);

  return state;
}
