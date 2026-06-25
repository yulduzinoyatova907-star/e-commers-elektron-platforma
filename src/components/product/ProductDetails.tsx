'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { Rating } from '@/components/ui/Rating';
import { Button } from '@/components/ui/Button';
import { ProductImage } from '@/components/shared/ProductImage';
import { useCartStore } from '@/store/cart-store';
import { useWishlistStore } from '@/store/wishlist-store';
import { useUIStore } from '@/store/ui-store';
import { formatPrice, formatDiscount } from '@/lib/utils';

interface ProductDetailsProps {
  product: Product;
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]?.name);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();
  const { addToast } = useUIStore();
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      image: product.images[0],
      price: product.price,
      quantity,
      color: selectedColor,
      maxQuantity: product.stockCount,
    });
    addToast({ type: 'success', message: `${product.name} savatga qo‘shildi!` });
  };

  const handleToggleWishlist = () => {
    toggleItem(product.id);
    addToast({
      type: inWishlist ? 'info' : 'success',
      message: inWishlist ? 'Istalganlardan olib tashlandi' : 'Istalganlarga qo‘shildi!',
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
      <div className="space-y-4">
        <div className="relative aspect-square rounded-2xl overflow-hidden border border-border bg-surface-alt group cursor-crosshair">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0"
            >
              <ProductImage
                src={product.images[selectedImage]}
                alt={`${product.name} - Image ${selectedImage + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
                zoomOnHover
                containerClassName="group"
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute top-4 left-4 flex flex-col gap-2 z-20">
            {product.discount && <Badge variant="discount" size="md">{formatDiscount(product.discount)}</Badge>}
            {product.isNew && <Badge variant="new" size="md">Yangi kelgan</Badge>}
          </div>
        </div>
        <div className="flex gap-3">
          {product.images.map((img, i) => (
            <button
              key={i}
              onClick={() => setSelectedImage(i)}
              className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl border-2 transition-all duration-200 overflow-hidden bg-surface-alt ${
                selectedImage === i ? 'border-primary ring-1 ring-primary' : 'border-border hover:border-muted'
              }`}
            >
              <ProductImage
                src={img}
                alt={`${product.name} thumbnail ${i + 1}`}
                fill
                sizes="80px"
              />
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <p className="text-sm text-muted mb-1">{product.category.name}</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">{product.name}</h1>
          <div className="flex items-center gap-3 mt-2">
            <Rating rating={product.rating} showValue size="md" />
            <span className="text-sm text-muted">({product.reviewCount} ta sharh)</span>
          </div>
        </div>

        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-bold text-foreground">{formatPrice(product.price)}</span>
          {product.comparePrice && (
            <span className="text-lg text-muted line-through">{formatPrice(product.comparePrice)}</span>
          )}
          {product.discount && (
            <Badge variant="discount" size="md">{formatDiscount(product.discount)}</Badge>
          )}
        </div>

        <p className="text-muted leading-relaxed">{product.description}</p>

        {product.colors && product.colors.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">Rang: {selectedColor}</h3>
            <div className="flex gap-3">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  className={`w-10 h-10 rounded-full border-2 transition-all duration-200 ${
                    selectedColor === color.name ? 'border-primary scale-110 shadow-lg' : 'border-border hover:scale-105'
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center gap-4">
          <div className="flex items-center border border-border rounded-xl overflow-hidden">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-10 h-10 flex items-center justify-center text-muted hover:text-foreground hover:bg-surface-alt transition-colors"
            >
              -
            </button>
            <span className="w-12 text-center text-sm font-medium">{quantity}</span>
            <button
              onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
              className="w-10 h-10 flex items-center justify-center text-muted hover:text-foreground hover:bg-surface-alt transition-colors"
            >
              +
            </button>
          </div>

          {product.inStock ? (
            <span className="text-xs text-green-600 dark:text-green-400 font-medium">Mavjud</span>
          ) : (
            <span className="text-xs text-red-500 font-medium">Tugagan</span>
          )}
        </div>

        <div className="flex gap-3">
          <Button size="lg" className="flex-1" onClick={handleAddToCart} disabled={!product.inStock}>
            Savatga qo‘shish
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={handleToggleWishlist}
            className={inWishlist ? 'border-red-200 text-red-500 dark:border-red-800' : ''}
          >
            <svg
              className={`w-5 h-5 ${inWishlist ? 'fill-red-500 text-red-500' : ''}`}
              fill={inWishlist ? 'currentColor' : 'none'}
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </Button>
        </div>

        <div className="border-t border-border pt-6">
          <h3 className="text-sm font-semibold text-foreground mb-3">Asosiy xususiyatlar</h3>
          <ul className="space-y-2">
            {product.features.map((feature, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted">
                <svg className="w-4 h-4 text-primary mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-border pt-6">
          <h3 className="text-sm font-semibold text-foreground mb-3">Texnik xususiyatlar</h3>
          <div className="grid grid-cols-2 gap-3">
            {product.specifications.map((spec, i) => (
              <div key={i} className="text-sm">
                <span className="text-muted">{spec.label}:</span>{' '}
                <span className="text-foreground font-medium">{spec.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
