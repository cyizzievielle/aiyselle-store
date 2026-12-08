import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import StorefrontShell from '@/components/StorefrontShell';
import { PRODUCTS } from '@/lib/mock-data';
import { CATEGORY_SLUGS, getCategoryNameFromSlug } from '@/lib/product-url';

interface SlugPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return [
    ...CATEGORY_SLUGS.map((slug) => ({ slug })),
    ...PRODUCTS.map((p) => ({ slug: p.id })),
  ];
}

export async function generateMetadata({ params }: SlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const categoryName = getCategoryNameFromSlug(slug);
  if (categoryName) {
    return {
      title: `Kategori ${categoryName} — Aiyselle Store`,
      description: `Daftar akun premium kategori ${categoryName} bergaransi replace 100% di Aiyselle Store.`,
    };
  }

  const product = PRODUCTS.find((p) => p.id.toLowerCase() === slug.toLowerCase());
  if (!product) {
    return { title: 'Halaman Tidak Ditemukan — Aiyselle Store' };
  }
  return {
    title: `${product.name} Premium Mulai Rp ${(product.startingPrice / 1000).toFixed(0)}rb — Aiyselle Store`,
    description: product.description,
  };
}

export default async function SlugPage({ params }: SlugPageProps) {
  const { slug } = await params;
  const categoryName = getCategoryNameFromSlug(slug);

  if (categoryName) {
    return <StorefrontShell initialCategory={categoryName} />;
  }

  const product = PRODUCTS.find((p) => p.id.toLowerCase() === slug.toLowerCase());
  if (!product) {
    notFound();
  }

  return <StorefrontShell initialProductSlug={product.id} />;
}
