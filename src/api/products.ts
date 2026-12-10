import type { Product } from './types';

const API_BASE_URL = 'https://dulces-petalos.jakala.es';
const PRODUCTS_PATH = '/api/v1/product';

export async function fetchProducts(): Promise<Product[]> {
  const response = await fetch(`${API_BASE_URL}${PRODUCTS_PATH}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status}`);
  }

  const products: Product[] = await response.json();
  return products;
}
