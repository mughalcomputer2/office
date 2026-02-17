export function WhatsAppFloating() {
  const phone = process.env.WHATSAPP_NUMBER || '923001234567';
  return (
    <a
      href={`https://wa.me/${phone}`}
      target="_blank"
      className="fixed bottom-6 right-6 rounded-full bg-green-500 px-4 py-3 font-semibold text-black"
      rel="noreferrer"
    >
      WhatsApp Us
    </a>
  );
}
