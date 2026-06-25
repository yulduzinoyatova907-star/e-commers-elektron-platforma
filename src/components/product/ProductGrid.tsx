'use client';

import { Product } from '@/types';
import { ProductCard } from './ProductCard';
import { StaggerContainer, StaggerItem } from '@/components/animations/StaggerContainer';

interface ProductGridProps {
  products: Product[];
  columns?: 2 | 3 | 4;
}

const gridCols = {
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
};

export function ProductGrid({ products, columns = 4 }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-20 h-20 bg-surface-alt rounded-full flex items-center justify-center mb-4">
          <svg className="w-10 h-10 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-1">Mahsulot topilmadi</h3>
        <p className="text-sm text-muted">Filtrlar yoki qidiruv so'rovini o'zgartirib ko'ring</p>
      </div>
    );
  }

  return (
    <StaggerContainer className={`grid ${gridCols[columns]} gap-4 sm:gap-6`}>
      {products.map((product, index) => (
        <StaggerItem key={product.id}>
          <ProductCard product={product} index={index} />
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}
