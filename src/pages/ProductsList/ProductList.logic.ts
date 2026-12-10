import type { Product } from '../../api/types';

function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export function filterProducts(products: Product[], query: string): Product[] {
  const normalizedQuery = normalizeText(query.trim());

  if (normalizedQuery === '') {
    return products;
  }

  return products.filter(
    (product) =>
      normalizeText(product.name).includes(normalizedQuery) ||
      normalizeText(product.binomialName).includes(normalizedQuery),
  );
}
