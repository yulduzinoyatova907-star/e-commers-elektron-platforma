'use client';

import Link from 'next/link';
import { useCartStore } from '@/store/cart-store';
import { CheckoutForm } from '@/components/checkout/CheckoutForm';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants';

export default function CheckoutPage() {
  const { items } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col items-center justify-center text-center">
          <h1 className="text-2xl font-bold mb-2">Buyurtma berish uchun hech narsa yo'q</h1>
          <p className="text-muted mb-6">Savatingiz bo'sh</p>
          <Link href={ROUTES.PRODUCTS}>
            <Button>Xaridni boshlash</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-2 text-sm text-muted mb-6">
        <Link href={ROUTES.HOME} className="hover:text-foreground">Bosh sahifa</Link>
        <span>/</span>
        <Link href={ROUTES.CART} className="hover:text-foreground">Savat</Link>
        <span>/</span>
        <span className="text-foreground">Buyurtma berish</span>
      </div>
      <CheckoutForm />
    </div>
  );
}
