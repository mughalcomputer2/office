import Link from 'next/link';
import { ReactNode } from 'react';

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-xl border border-gold/20 bg-charcoal p-6">
      <h2 className="mb-4 text-2xl font-semibold text-gold">{title}</h2>
      {children}
    </section>
  );
}

export function CTAButton({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="rounded-lg bg-gold px-4 py-2 font-semibold text-black hover:bg-mutedGold">{children}</Link>;
}
