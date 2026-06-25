'use client';

import Link from 'next/link';
import { FadeIn } from '@/components/animations/FadeIn';
import { ProductImage } from '@/components/shared/ProductImage';
import { categories } from '@/lib/mock-data';
import { ROUTES } from '@/constants';

export default function CategoriesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <FadeIn>
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Kategoriyalar</h1>
          <p className="text-muted mt-1">Kategoriyalar bo'yicha to'plamimizni ko'rib chiqing</p>
        </div>
      </FadeIn>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {categories.map((cat, i) => (
          <FadeIn key={cat.id} delay={i * 0.05}>
            <Link
              href={`${ROUTES.PRODUCTS}?category=${cat.slug}`}
              className="group relative block h-72 rounded-2xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-300"
            >
              <ProductImage
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                zoomOnHover
                containerClassName="group"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {cat.name}
                </h3>
                <p className="text-sm text-muted mt-1">{cat.productCount} ta mahsulot</p>
                <div className="mt-3 inline-flex items-center gap-1 text-sm text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Xarid qilish
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </Link>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
