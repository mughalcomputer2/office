import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.review.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.coupon.deleteMany();
  await prisma.user.deleteMany();

  const adminPassword = await bcrypt.hash('admin123', 10);
  await prisma.user.create({
    data: {
      name: 'Admin',
      email: 'admin@mughalart.pk',
      password: adminPassword,
      role: 'ADMIN'
    }
  });

  const categories = await prisma.$transaction([
    prisma.category.create({ data: { name: 'Islamic Calligraphy', slug: 'islamic-calligraphy', description: 'Ayat & calligraphy wall art' } }),
    prisma.category.create({ data: { name: 'Nature & Abstract', slug: 'nature-abstract', description: 'Floral and abstract CNC décor' } }),
    prisma.category.create({ data: { name: 'Pakistani Landmarks', slug: 'pakistani-landmarks', description: 'Iconic landmark silhouettes' } })
  ]);

  const products = [
    ['Bismillah Elegance', 'bismillah-elegance', 14500, 0],
    ['Ayat ul Kursi Signature', 'ayat-ul-kursi-signature', 18500, 0],
    ['Allah Muhammad Duo', 'allah-muhammad-duo', 16000, 0],
    ['Golden Tree of Life', 'golden-tree-of-life', 13500, 1],
    ['Floral Geometry Arc', 'floral-geometry-arc', 12500, 1],
    ['Waves of Harmony', 'waves-of-harmony', 11000, 1],
    ['Minar-e-Pakistan Outline', 'minar-e-pakistan-outline', 15000, 2],
    ['Badshahi Masjid Frame', 'badshahi-masjid-frame', 17250, 2],
    ['Faisal Mosque Crest', 'faisal-mosque-crest', 16800, 2],
    ['Lahore Skyline Panel', 'lahore-skyline-panel', 19000, 2]
  ];

  for (const [name, slug, price, categoryIndex] of products) {
    const product = await prisma.product.create({
      data: {
        name: name as string,
        slug: slug as string,
        description: `${name} crafted in CNC cut mild steel with powder-coated finish.`,
        price: Number(price),
        categoryId: categories[Number(categoryIndex)].id,
        sku: `MA-${String(slug).slice(0, 6).toUpperCase()}`,
        stock: 20,
        weightKg: 3.5,
        mountingInfo: 'Comes with 2-inch wall spacers and screws.',
        isBestSeller: ['bismillah-elegance', 'golden-tree-of-life', 'lahore-skyline-panel'].includes(slug as string),
        metaTitle: `${name} | MughalArt.pk`,
        metaDesc: `Premium ${name} metal wall décor in Pakistan.`
      }
    });

    await prisma.productImage.createMany({
      data: [
        { productId: product.id, url: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38', alt: `${name} main` },
        { productId: product.id, url: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511', alt: `${name} lifestyle` }
      ]
    });

    await prisma.productVariant.createMany({
      data: [
        { productId: product.id, size: '24x24 inch', finish: 'Matte Black', sku: `${product.sku}-MB-24`, stock: 8, price: Number(price) },
        { productId: product.id, size: '36x36 inch', finish: 'Antique Gold', sku: `${product.sku}-AG-36`, stock: 6, price: Number(price) + 3000 }
      ]
    });
  }

  await prisma.coupon.create({ data: { code: 'MUGHAL10', discount: 10, active: true } });
}

main().finally(async () => prisma.$disconnect());
