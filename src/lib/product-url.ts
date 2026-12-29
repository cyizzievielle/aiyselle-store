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
    case 'Website':
      return 'website';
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

export const CATEGORY_SLUGS = ['streaming', 'listening', 'musik', 'ai', 'editing', 'website', 'tools'] as const;

export function getCategoryNameFromSlug(slug: string): string | null {
  switch (slug.toLowerCase()) {
    case 'streaming':
      return 'Streaming';
    case 'listening':
    case 'musik':
      return 'Musik';
    case 'ai':
      return 'AI & Belajar';
    case 'editing':
      return 'Editing';
    case 'website':
      return 'Website';
    case 'tools':
      return 'Tools & Lain';
    default:
      return null;
  }
}

export function getProductPath(product: Pick<Product, 'id' | 'category'>): string {
  return `/${getCategorySlug(product.category)}/${product.id}`;
}
