import { prisma } from '@/lib/prisma';
import { CTAButton, Section } from '@/components/ui';

export default async function HomePage() {
  const best = await prisma.product.findMany({ where: { isBestSeller: true }, take: 3 });
  return (
    <div className="space-y-8">
      <Section title="Premium Mughal Wall Art">
        <p className="mb-4 text-gray-300">Luxury CNC metal and steel décor made in Pakistan with elegant finishes.</p>
        <CTAButton href="/shop">Explore Shop</CTAButton>
      </Section>
      <Section title="Best Sellers">
        <div className="grid gap-4 md:grid-cols-3">
          {best.map((p) => <a className="rounded border border-gold/20 p-3" key={p.id} href={`/product/${p.slug}`}>{p.name}</a>)}
        </div>
      </Section>
    </div>
  );
}
