'use client';

import Link from 'next/link';
import { useCartStore } from '@/store/cart-store';
import { CartItem } from '@/components/cart/CartItem';
import { Button } from '@/components/ui/Button';
import { FadeIn } from '@/components/animations/FadeIn';
import { ROUTES, freeShippingThreshold } from '@/constants';
import { formatPrice, getCartTotal, getShippingCost, getTax } from '@/lib/utils';

export default function CartPage() {
  const { items, clearCart } = useCartStore();
  const subtotal = getCartTotal(items);
  const shipping = getShippingCost(subtotal);
  const tax = getTax(subtotal);
  const total = subtotal + shipping + tax;
  const freeShippingRemaining = Math.max(0, freeShippingThreshold - subtotal);

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="w-24 h-24 bg-surface-alt rounded-full flex items-center justify-center mb-6">
            <svg className="w-12 h-12 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold mb-2">Savatingiz bo'sh</h1>
          <p className="text-muted mb-6">Hali hech narsa qo'shmagansiz</p>
          <Link href={ROUTES.PRODUCTS}>
            <Button>Xaridni davom ettirish</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <FadeIn>
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Savat ({items.length})</h1>
          <Button variant="ghost" size="sm" onClick={clearCart}>Savatni tozalash</Button>
        </div>
      </FadeIn>

      {freeShippingRemaining > 0 && (
        <div className="mb-6 p-4 rounded-xl bg-surface-alt border border-border">
          <p className="text-sm text-muted text-center">
            <span className="font-semibold text-foreground">Bepul yetkazib berish</span> uchun yana {formatPrice(freeShippingRemaining)} qo'shing
          </p>
          <div className="mt-2 h-2 bg-border rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-300"
              style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <CartItem key={item.productId} item={item} />
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="p-6 rounded-2xl bg-surface border border-border sticky top-24">
            <h2 className="text-lg font-semibold mb-4">Buyurtma xulosasi</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted">Oraliq jami</span>
                <span className="font-medium">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Yetkazib berish</span>
                <span className="font-medium">{shipping === 0 ? 'Bepul' : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Soliq</span>
                <span className="font-medium">{formatPrice(tax)}</span>
              </div>
              <div className="flex justify-between text-base font-bold pt-3 border-t border-border">
                <span>Jami</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
            <Link href={ROUTES.CHECKOUT}>
              <Button className="w-full mt-4" size="lg">Buyurtma berish</Button>
            </Link>
            <Link
              href={ROUTES.PRODUCTS}
              className="block text-center text-sm text-muted hover:text-foreground transition-colors mt-3"
            >
              Xaridni davom ettirish
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
