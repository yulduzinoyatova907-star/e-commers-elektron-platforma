'use client';

import { useState, useMemo } from 'react';
import { ProductGrid } from '@/components/product/ProductGrid';
import { ProductFiltersSidebar } from '@/components/product/ProductFilters';
import { FadeIn } from '@/components/animations/FadeIn';
import { getFilteredProducts } from '@/lib/mock-data';
import { ProductFilters } from '@/types';

export default function ProductsPage() {
  const [filters, setFilters] = useState<ProductFilters>({});

  const filteredProducts = useMemo(() => getFilteredProducts(filters), [filters]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <FadeIn>
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Barcha mahsulotlar</h1>
          <p className="text-muted mt-1">
            {filteredProducts.length} ta mahsulot topildi
          </p>
        </div>
      </FadeIn>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-64 shrink-0">
          <ProductFiltersSidebar filters={filters} onFiltersChange={setFilters} />
        </aside>
        <div className="flex-1 min-w-0">
          <ProductGrid products={filteredProducts} />
        </div>
      </div>
    </div>
  );
}
