import type { Product } from './types';

export function getCategorySlug(category: string): string {
  switch (category) {
    case 'Streaming':
      return 'streaming';
    case 'Musik':
      return 'listening';
    case 'AI & Belajar':
      return 'ai';
    case 'Editing':
      return 'editing';
    default:
      return 'tools';
  }
}

export function isValidCategorySlugForProduct(slug: string, category: string): boolean {
  const clean = slug.toLowerCase();
  const expected = getCategorySlug(category);
  if (clean === expected) return true;
  if (expected === 'listening' && clean === 'musik') return true;
  return false;
}

export function getProductPath(product: Pick<Product, 'id' | 'category'>): string {
  return `/${getCategorySlug(product.category)}/${product.id}`;
}
