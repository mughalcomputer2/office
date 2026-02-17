import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-gold/20 py-10 text-sm text-gray-300">
      <div className="container flex flex-wrap gap-5">
        <p>© {new Date().getFullYear()} MughalArt.pk</p>
        <Link href="/policies">Policies</Link>
        <Link href="/admin/dashboard">Admin</Link>
      </div>
    </footer>
  );
}
