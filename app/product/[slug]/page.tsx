import { prisma } from '@/lib/prisma';
import { productWhatsappLink } from '@/lib/whatsapp';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const product = await prisma.product.findUnique({ where: { slug: params.slug } });
  return { title: product?.metaTitle || product?.name, description: product?.metaDesc || product?.description };
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await prisma.product.findUnique({ where: { slug: params.slug }, include: { variants: true, images: true } });
  if (!product) return notFound();
  const variant = `${product.variants[0]?.size ?? 'Standard'} - ${product.variants[0]?.finish ?? 'Matte Black'}`;
  const url = `https://mughalart.pk/product/${product.slug}`;
  const wa = productWhatsappLink(product.name, variant, url);
  const jsonLd = { '@context': 'https://schema.org', '@type': 'Product', name: product.name, sku: product.sku, offers: { '@type': 'Offer', priceCurrency: 'PKR', price: product.price } };

  return (
    <div className="space-y-4">
      <h1 className="text-3xl text-gold">{product.name}</h1>
      <p>{product.description}</p>
      <p>Weight: {product.weightKg}kg | Mounting: {product.mountingInfo}</p>
      <a className="inline-block rounded bg-gold px-4 py-2 text-black" href={wa} target="_blank">Order on WhatsApp</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
