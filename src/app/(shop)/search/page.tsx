'use client';

import { Suspense, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { ProductGrid } from '@/components/product/ProductGrid';
import { FadeIn } from '@/components/animations/FadeIn';
import { getFilteredProducts } from '@/lib/mock-data';

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';

  const results = useMemo(() => {
    if (!query) return [];
    return getFilteredProducts({ search: query });
  }, [query]);

  return (
    <>
      <FadeIn>
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Qidiruv natijalari</h1>
          {query ? (
            <p className="text-muted mt-1">
              &ldquo;{query}&rdquo; bo'yicha {results.length} ta natija
            </p>
          ) : (
            <p className="text-muted mt-1">Mahsulotlarni topish uchun qidiruv so'zini kiriting</p>
          )}
        </div>
      </FadeIn>
      {query ? (
        <ProductGrid products={results} />
      ) : (
        <div className="text-center py-20 text-muted">
          <p>Boshlash uchun qidiruv satriga biror narsa yozing</p>
        </div>
      )}
    </>
  );
}

function SearchFallback() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default function SearchPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Suspense fallback={<SearchFallback />}>
        <SearchContent />
      </Suspense>
    </div>
  );
}
