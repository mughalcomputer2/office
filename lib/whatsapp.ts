export function productWhatsappLink(name: string, variant: string, url: string) {
  const phone = process.env.WHATSAPP_NUMBER || '923001234567';
  const text = encodeURIComponent(`Salam MughalArt! I want to order: ${name} | Variant: ${variant} | URL: ${url}`);
  return `https://wa.me/${phone}?text=${text}`;
}
