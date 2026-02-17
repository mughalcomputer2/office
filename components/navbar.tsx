import Link from 'next/link';

const links = ['Shop', 'Custom Order', 'About', 'Contact', 'FAQs'];

export function Navbar() {
  return (
    <header className="border-b border-gold/20 bg-charcoal/80">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="text-xl font-bold text-gold">MughalArt.pk</Link>
        <nav className="flex gap-4 text-sm">
          {links.map((link) => (
            <Link key={link} href={`/${link.toLowerCase().replace(' ', '-')}`}>{link}</Link>
          ))}
          <Link href="/cart">Cart</Link>
          <Link href="/account/login">Account</Link>
        </nav>
      </div>
    </header>
  );
}
