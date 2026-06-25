'use client';

import { CartItem as CartItemType } from '@/types';
import { useCartStore } from '@/store/cart-store';
import { ProductImage } from '@/components/shared/ProductImage';
import { formatPrice } from '@/lib/utils';

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartStore();

  return (
    <div className="flex gap-4 p-4 rounded-2xl bg-surface border border-border">
      <div className="relative w-20 h-20 sm:w-24 sm:h-24 bg-surface-alt rounded-xl overflow-hidden shrink-0">
        <ProductImage
          src={item.image}
          alt={item.name}
          fill
          sizes="96px"
        />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-semibold text-foreground truncate">{item.name}</h3>
        {item.color && (
          <p className="text-xs text-muted mt-0.5">Rang: {item.color}</p>
        )}
        <p className="text-sm font-semibold text-primary mt-1">{formatPrice(item.price)}</p>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
              className="w-8 h-8 flex items-center justify-center text-muted hover:text-foreground hover:bg-surface-alt transition-colors text-sm"
            >
              -
            </button>
            <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
              className="w-8 h-8 flex items-center justify-center text-muted hover:text-foreground hover:bg-surface-alt transition-colors text-sm"
            >
              +
            </button>
          </div>
          <button
            onClick={() => removeItem(item.productId)}
            className="text-xs text-red-500 hover:text-red-600 transition-colors"
          >
            O'chirish
          </button>
        </div>
      </div>
      <div className="text-right shrink-0">
        <p className="text-sm font-bold text-foreground">{formatPrice(item.price * item.quantity)}</p>
      </div>
    </div>
  );
}
