import { useEffect, useState } from 'react';
import { ProductNotFoundError } from '../api/errors';
import { fetchProduct } from '../api/products';
import type { Product } from '../api/types';
import type { State } from '../types/state';

type ProductDetailState = State<Product> | { status: 'not-found' };

export function useProduct(id: string): ProductDetailState {
  const [state, setState] = useState<ProductDetailState>({
    status: 'loading',
  });

  useEffect(() => {
    async function loadProduct() {
      try {
        const product = await fetchProduct(id);
        setState({ status: 'success', data: product });
      } catch (error) {
        setState({
          status: error instanceof ProductNotFoundError ? 'not-found' : 'error',
        });
      }
    }

    void loadProduct();
  }, [id]);

  return state;
}
