'use client';

import { use } from 'react';
import Link from 'next/link';
import { ProductDetails } from '@/components/product/ProductDetails';
import { ProductGrid } from '@/components/product/ProductGrid';
import { FadeIn } from '@/components/animations/FadeIn';
import { getProductById, getRelatedProducts, reviews } from '@/lib/mock-data';
import { Rating } from '@/components/ui/Rating';
import { ROUTES } from '@/constants';
import { notFound } from 'next/navigation';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product.id);
  const productReviews = reviews.filter((r) => r.productId === product.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-2 text-sm text-muted mb-6">
        <Link href={ROUTES.HOME} className="hover:text-foreground transition-colors">Bosh sahifa</Link>
        <span>/</span>
        <Link href={ROUTES.PRODUCTS} className="hover:text-foreground transition-colors">Mahsulotlar</Link>
        <span>/</span>
        <span className="text-foreground">{product.category.name}</span>
        <span>/</span>
        <span className="text-foreground truncate">{product.name}</span>
      </div>

      <ProductDetails product={product} />

      <section className="mt-16">
        <h2 className="text-2xl font-bold mb-2">Mijoz sharhlari</h2>
        <div className="flex items-center gap-3 mb-6">
          <Rating rating={product.rating} showValue size="lg" />
          <span className="text-sm text-muted">{product.reviewCount} ta sharh asosida</span>
        </div>
        <div className="space-y-4">
          {productReviews.length > 0 ? (
            productReviews.map((review) => (
              <div key={review.id} className="p-5 rounded-2xl bg-surface border border-border">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                      {review.userName.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{review.userName}</p>
                      <p className="text-xs text-muted">{review.createdAt}</p>
                    </div>
                  </div>
                  <Rating rating={review.rating} size="sm" />
                </div>
                <h4 className="font-medium text-sm mb-1">{review.title}</h4>
                <p className="text-sm text-muted leading-relaxed">{review.comment}</p>
                <div className="flex items-center gap-2 mt-3 text-xs text-muted">
                  <button className="hover:text-foreground transition-colors">Foydali ({review.helpful})</button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted">Hozircha sharhlar yo'q. Ushbu mahsulotga birinchi bo'lib sharh qoldiring!</p>
          )}
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="mt-16">
          <FadeIn>
            <h2 className="text-2xl font-bold mb-8">O'xshash mahsulotlar</h2>
          </FadeIn>
          <ProductGrid products={relatedProducts} columns={4} />
        </section>
      )}
    </div>
  );
}
