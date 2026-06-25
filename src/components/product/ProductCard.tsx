'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Product } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { Rating } from '@/components/ui/Rating';
import { Button } from '@/components/ui/Button';
import { ProductImage } from '@/components/shared/ProductImage';
import { useCartStore } from '@/store/cart-store';
import { useWishlistStore } from '@/store/wishlist-store';
import { useUIStore } from '@/store/ui-store';
import { ROUTES } from '@/constants';
import { formatPrice, formatDiscount } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();
  const { addToast } = useUIStore();
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      name: product.name,
      image: product.images[0],
      price: product.price,
      quantity: 1,
      maxQuantity: product.stockCount,
    });
    addToast({ type: 'success', message: 'Savatga qo‘shildi!' });
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product.id);
    addToast({
      type: inWishlist ? 'info' : 'success',
      message: inWishlist ? 'Istalganlardan olib tashlandi' : 'Istalganlarga qo‘shildi!',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link
        href={ROUTES.PRODUCT_DETAIL(product.id)}
        className="group block rounded-2xl border border-border bg-surface overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
      >
        <div className="relative aspect-square bg-surface-alt overflow-hidden">
          <ProductImage
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            zoomOnHover
            priority={index < 4}
            containerClassName="group"
          />

          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-20">
            {product.discount && <Badge variant="discount">{formatDiscount(product.discount)}</Badge>}
            {product.isNew && <Badge variant="new">Yangi</Badge>}
          </div>

          <button
            onClick={handleToggleWishlist}
            className="absolute top-3 right-3 z-20 w-9 h-9 flex items-center justify-center rounded-full bg-background/80 backdrop-blur-sm border border-border shadow-sm hover:bg-background transition-colors"
          >
            <svg
              className={`w-4 h-4 ${inWishlist ? 'text-red-500 fill-red-500' : 'text-muted'}`}
              fill={inWishlist ? 'currentColor' : 'none'}
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>

          <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-surface/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0 z-20">
            <Button size="sm" className="w-full" onClick={handleAddToCart}>
              Savatga qo‘shish
            </Button>
          </div>
        </div>

        <div className="p-4">
          <p className="text-xs text-muted mb-1">{product.category.name}</p>
          <h3 className="text-sm font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <Rating rating={product.rating} reviewCount={product.reviewCount} size="sm" />
          <div className="flex items-center gap-2 mt-1">
            <span className="text-base font-bold text-foreground">{formatPrice(product.price)}</span>
            {product.comparePrice && (
              <span className="text-sm text-muted line-through">{formatPrice(product.comparePrice)}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
