import { describe, expect, it } from 'vitest';
import type { Product } from '../../api/types';
import { filterProducts } from './ProductList.logic';

function buildProduct(id: string, name: string, binomialName: string): Product {
  return {
    id,
    name,
    binomialName,
    price: 1,
    imgUrl: 'https://example.com/image.jpeg',
    wateringsPerWeek: 1,
    fertilizerType: 'phosphorus',
    heightInCm: 30,
  };
}

const orchid = buildProduct('1', 'Orquídea', 'Ophrys tenthredinifera');
const rose = buildProduct('2', 'Rosa', 'Rosa canina');
const lily = buildProduct('3', 'Lirio', 'Lilium candidum');

const products = [orchid, rose, lily];

describe('filterProducts', () => {
  it('returns everything when the query is empty', () => {
    expect(filterProducts(products, '   ')).toEqual(products);
  });

  it('matches by name ignoring case and accents', () => {
    expect(filterProducts(products, 'ORQUÍDEA')).toEqual([orchid]);
    expect(filterProducts(products, 'orquidea')).toEqual([orchid]);
  });

  it('matches by binomial name', () => {
    expect(filterProducts(products, 'Rosa Canina')).toEqual([rose]);
  });

  it('returns an empty list when nothing matches', () => {
    expect(filterProducts(products, 'tulipán')).toEqual([]);
  });

  it('does not mutate the input list', () => {
    filterProducts(products, 'rosa');
    expect(products).toEqual([orchid, rose, lily]);
  });
});
