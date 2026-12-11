import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ProductNotFoundError } from './errors';
import { fetchProduct } from './products';

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

const fetchMock = vi.fn<typeof fetch>();

describe('fetchProduct', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it('requests the product endpoint with the given id', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ id: '1' }));

    await fetchProduct('1');

    expect(fetchMock).toHaveBeenCalledWith(
      'https://dulces-petalos.jakala.es/api/v1/product/1',
    );
  });

  it('throws ProductNotFoundError when the API responds 404', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ message: 'not found' }, 404));

    await expect(fetchProduct('99')).rejects.toBeInstanceOf(
      ProductNotFoundError,
    );
  });

  it('throws Error when the API responds with another status', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ message: 'crash' }, 500));

    await expect(fetchProduct('1')).rejects.toThrow(
      'Failed to fetch product: 500',
    );
  });
});
