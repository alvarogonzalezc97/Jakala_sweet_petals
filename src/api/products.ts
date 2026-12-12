import type { Product } from './types';
import { ProductNotFoundError } from './errors';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error('Missing VITE_API_BASE_URL: create a .env file (see README)');
}
const PRODUCTS_PATH = '/api/v1/product';

export async function fetchProducts(): Promise<Product[]> {
  const response = await fetch(`${API_BASE_URL}${PRODUCTS_PATH}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status}`);
  }

  const products: Product[] = await response.json();
  return products;
}

export async function fetchProduct(id: string): Promise<Product> {
  const response = await fetch(`${API_BASE_URL}${PRODUCTS_PATH}/${id}`);

  if (response.status === 404) {
    throw new ProductNotFoundError(id);
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch product: ${response.status}`);
  }

  const product: Product = await response.json();
  return product;
}
