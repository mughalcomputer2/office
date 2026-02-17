import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const category = await prisma.category.findUnique({ where: { slug: params.slug } });
  return { title: category?.metaTitle || category?.name, description: category?.metaDesc || category?.description };
}

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const category = await prisma.category.findUnique({ where: { slug: params.slug }, include: { products: true } });
  if (!category) return notFound();
  return <div><h1 className="mb-5 text-3xl text-gold">{category.name}</h1>{category.products.map((p)=><a key={p.id} className="block" href={`/product/${p.slug}`}>{p.name}</a>)}</div>;
}
