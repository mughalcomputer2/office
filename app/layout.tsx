import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { WhatsAppFloating } from '@/components/whatsapp-floating';

export const metadata: Metadata = {
  title: 'MughalArt.pk - CNC Metal Wall Décor',
  description: 'Premium CNC metal and steel wall art in Pakistan.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="container py-8">{children}</main>
        <Footer />
        <WhatsAppFloating />
      </body>
    </html>
  );
}
