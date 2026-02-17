import { prisma } from '@/lib/prisma';

export default async function sitemap() {
  const products = await prisma.product.findMany({ select: { slug: true, updatedAt: true } as any });
  const categories = await prisma.category.findMany({ select: { slug: true } });
  return [
    { url: 'https://mughalart.pk', lastModified: new Date() },
    ...products.map((p: any) => ({ url: `https://mughalart.pk/product/${p.slug}`, lastModified: p.updatedAt || new Date() })),
    ...categories.map((c) => ({ url: `https://mughalart.pk/category/${c.slug}`, lastModified: new Date() }))
  ];
}
