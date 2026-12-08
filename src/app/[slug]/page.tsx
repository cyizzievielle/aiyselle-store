import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import StorefrontShell from '@/components/StorefrontShell';
import { PRODUCTS } from '@/lib/mock-data';

interface ProductSlugPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: ProductSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.id.toLowerCase() === slug.toLowerCase());
  if (!product) {
    return { title: 'Produk Tidak Ditemukan — Aiyselle Store' };
  }
  return {
    title: `${product.name} Premium Mulai Rp ${(product.startingPrice / 1000).toFixed(0)}rb — Aiyselle Store`,
    description: product.description,
  };
}

export default async function ProductSlugPage({ params }: ProductSlugPageProps) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.id.toLowerCase() === slug.toLowerCase());

  if (!product) {
    notFound();
  }

  return <StorefrontShell initialProductSlug={product.id} />;
}
