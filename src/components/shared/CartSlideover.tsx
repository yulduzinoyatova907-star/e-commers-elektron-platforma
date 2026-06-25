'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '@/store/cart-store';
import { useUIStore } from '@/store/ui-store';
import { Button } from '@/components/ui/Button';
import { ProductImage } from '@/components/shared/ProductImage';
import { ROUTES, freeShippingThreshold } from '@/constants';
import { formatPrice } from '@/lib/utils';

export function CartSlideover() {
  const { items, removeItem, updateQuantity, getSubtotal } = useCartStore();
  const { cartOpen, setCartOpen } = useUIStore();

  const subtotal = getSubtotal();
  const freeShippingRemaining = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm"
          onClick={() => setCartOpen(false)}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-background shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h2 className="text-lg font-semibold">Savat ({items.length})</h2>
              <button
                onClick={() => setCartOpen(false)}
                className="p-2 text-muted hover:text-foreground rounded-lg hover:bg-surface-alt transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {freeShippingRemaining > 0 && (
              <div className="mx-4 mt-3 p-3 bg-surface-alt rounded-xl">
                <p className="text-xs text-muted text-center">
                  Bepul yetkazib berish uchun yana {formatPrice(freeShippingRemaining)} qo'shing
                </p>
                <div className="mt-2 h-1.5 bg-border rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="w-16 h-16 bg-surface-alt rounded-full flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                  </div>
                  <p className="text-muted text-sm">Savatingiz bo'sh</p>
                  <Button variant="outline" size="sm" className="mt-4" onClick={() => setCartOpen(false)}>
                    Xaridni davom ettirish
                  </Button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.productId} className="flex gap-3 p-3 rounded-xl bg-surface-alt">
                    <div className="relative w-16 h-16 bg-surface rounded-lg overflow-hidden shrink-0">
                      <ProductImage
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="64px"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{item.name}</p>
                      {item.color && (
                        <p className="text-xs text-muted">{item.color}</p>
                      )}
                      <p className="text-sm font-semibold text-primary mt-0.5">{formatPrice(item.price)}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center rounded-lg bg-surface text-muted hover:text-foreground transition-colors text-sm"
                        >
                          -
                        </button>
                        <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center rounded-lg bg-surface text-muted hover:text-foreground transition-colors text-sm"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <p className="text-sm font-semibold">{formatPrice(item.price * item.quantity)}</p>
                      <button
                        onClick={() => removeItem(item.productId)}
                        className="text-xs text-red-500 hover:text-red-600 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-border p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted">Jami</span>
                  <span className="text-sm font-semibold">{formatPrice(subtotal)}</span>
                </div>
                <Link href={ROUTES.CHECKOUT}>
                  <Button className="w-full" size="lg" onClick={() => setCartOpen(false)}>
                    Buyurtma berish - {formatPrice(subtotal)}
                  </Button>
                </Link>
                <Link
                  href={ROUTES.CART}
                  onClick={() => setCartOpen(false)}
                  className="block text-center text-sm text-primary hover:text-primary-light transition-colors"
                >
                  Savatni ko‘rish
                </Link>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
