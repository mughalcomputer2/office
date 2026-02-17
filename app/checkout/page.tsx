import { shippingConfig } from '@/lib/shipping';

export default function CheckoutPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl text-gold">Checkout</h1>
      <p>Guest checkout enabled.</p>
      <p>Payment methods: COD, Bank Transfer, EasyPaisa, JazzCash.</p>
      <pre className="rounded bg-charcoal p-3 text-xs">{JSON.stringify(shippingConfig, null, 2)}</pre>
    </div>
  );
}
