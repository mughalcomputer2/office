# MughalArt.pk (Next.js + Prisma + NextAuth)

## Setup
1. Copy env: `cp .env.example .env`
2. Install deps: `npm install`
3. Run Prisma migration: `npx prisma migrate dev --name init`
4. Seed DB: `npm run prisma:seed`
5. Start dev server: `npm run dev`

## Features
- App Router pages: Home, Shop, Category, Product, Cart, Checkout, Custom Order, About, Contact, FAQs, Policies.
- Account pages: login/register/orders.
- Admin pages: dashboard/products/categories/orders/coupons/reviews (admin-protected).
- Product system with categories, images, variants, stock, SKU, weight, mounting info, bestseller.
- Checkout methods: COD, Bank Transfer, EasyPaisa, JazzCash + shipping config.
- SEO: slugs, metadata, sitemap.xml, robots.txt, Product JSON-LD.
- WhatsApp floating CTA + product prefilled CTA.
