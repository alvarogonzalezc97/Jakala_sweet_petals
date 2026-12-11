import { useEffect, useState } from 'react';
import { fetchProducts } from '../api/products';
import type { Product } from '../api/types';
import type { State } from '../types/state';

export function useProducts(): State<Product[]> {
  const [state, setState] = useState<State<Product[]>>({
    status: 'loading',
  });

  useEffect(() => {
    async function loadProducts() {
      try {
        const products = await fetchProducts();
        setState({ status: 'success', data: products });
      } catch {
        setState({ status: 'error' });
      }
    }

    void loadProducts();
  }, []);

  return state;
}
