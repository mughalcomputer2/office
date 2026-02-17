import { prisma } from '@/lib/prisma';

export default async function CategoryIndex() {
  const categories = await prisma.category.findMany();
  return <div className="space-y-3">{categories.map((c) => <a className="block" key={c.id} href={`/category/${c.slug}`}>{c.name}</a>)}</div>;
}
