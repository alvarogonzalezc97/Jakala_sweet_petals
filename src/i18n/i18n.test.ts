import { describe, expect, it } from 'vitest';
import en from './locales/en.json';
import es from './locales/es.json';

type TranslationTree = { [key: string]: string | TranslationTree };

function flattenKeys(tree: TranslationTree, prefix = ''): string[] {
  return Object.entries(tree).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return typeof value === 'string' ? [path] : flattenKeys(value, path);
  });
}

describe('i18n locales', () => {
  it('keeps the same translation keys in every locale', () => {
    expect(flattenKeys(en)).toEqual(flattenKeys(es));
  });
});
