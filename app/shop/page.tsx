import { prisma } from '@/lib/prisma';

export const metadata = { title: 'Shop | MughalArt.pk' };

export default async function ShopPage() {
  const products = await prisma.product.findMany({ include: { category: true } });
  return (
    <div>
      <h1 className="mb-6 text-3xl text-gold">Shop</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {products.map((product) => (
          <a key={product.id} href={`/product/${product.slug}`} className="rounded-lg border border-gold/20 p-4">
            <p className="font-semibold">{product.name}</p>
            <p className="text-sm text-gray-300">{product.category.name}</p>
            <p className="mt-2 text-gold">PKR {String(product.price)}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
