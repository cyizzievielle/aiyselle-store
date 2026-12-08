import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import StorefrontShell from '@/components/StorefrontShell';
import { PRODUCTS } from '@/lib/mock-data';
import { getCategorySlug, isValidCategorySlugForProduct } from '@/lib/product-url';

interface CategoryProductPageProps {
  params: Promise<{ slug: string; productId: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({
    slug: getCategorySlug(p.category),
    productId: p.id,
  }));
}

export async function generateMetadata({ params }: CategoryProductPageProps): Promise<Metadata> {
  const { slug, productId } = await params;
  const product = PRODUCTS.find((p) => p.id.toLowerCase() === productId.toLowerCase());
  if (!product || !isValidCategorySlugForProduct(slug, product.category)) {
    return { title: 'Produk Tidak Ditemukan — Aiyselle Store' };
  }
  return {
    title: `${product.name} (${product.category}) Mulai Rp ${(product.startingPrice / 1000).toFixed(0)}rb — Aiyselle Store`,
    description: product.description,
  };
}

export default async function CategoryProductPage({ params }: CategoryProductPageProps) {
  const { slug, productId } = await params;
  const product = PRODUCTS.find((p) => p.id.toLowerCase() === productId.toLowerCase());

  if (!product || !isValidCategorySlugForProduct(slug, product.category)) {
    notFound();
  }

  return <StorefrontShell initialProductSlug={product.id} />;
}
