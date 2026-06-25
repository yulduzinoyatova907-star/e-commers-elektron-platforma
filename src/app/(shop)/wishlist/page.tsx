'use client';

import Link from 'next/link';
import { useWishlistStore } from '@/store/wishlist-store';
import { ProductGrid } from '@/components/product/ProductGrid';
import { Button } from '@/components/ui/Button';
import { FadeIn } from '@/components/animations/FadeIn';
import { products } from '@/lib/mock-data';
import { ROUTES } from '@/constants';

export default function WishlistPage() {
  const { items, clearWishlist } = useWishlistStore();
  const wishlistProducts = products.filter((p) => items.includes(p.id));

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="w-24 h-24 bg-surface-alt rounded-full flex items-center justify-center mb-6">
            <svg className="w-12 h-12 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold mb-2">Istalganlar ro'yxati bo'sh</h1>
          <p className="text-muted mb-6">Sevimli mahsulotlaringizni shu yerda saqlang</p>
          <Link href={ROUTES.PRODUCTS}>
            <Button>Mahsulotlarni ko'rish</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <FadeIn>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Istalganlar</h1>
            <p className="text-muted mt-1">{items.length} ta saqlangan</p>
          </div>
          <Button variant="ghost" size="sm" onClick={clearWishlist}>Hammasini tozalash</Button>
        </div>
      </FadeIn>
      <ProductGrid products={wishlistProducts} />
    </div>
  );
}
