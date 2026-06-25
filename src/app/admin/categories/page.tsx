'use client';

import { Button } from '@/components/ui/Button';
import { ProductImage } from '@/components/shared/ProductImage';
import { categories } from '@/lib/mock-data';

export default function AdminCategoriesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Kategoriyalar</h1>
        <Button>Kategoriya qo'shish</Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <div key={cat.id} className="p-5 rounded-2xl bg-surface border border-border flex items-center gap-4">
            <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-surface-alt shrink-0">
              <ProductImage
                src={cat.image}
                alt={cat.name}
                fill
                sizes="56px"
              />
            </div>
            <div className="flex-1">
              <p className="font-semibold">{cat.name}</p>
              <p className="text-xs text-muted">{cat.productCount} ta mahsulot</p>
            </div>
            <button className="text-sm text-primary hover:text-primary-light transition-colors">Tahrirlash</button>
          </div>
        ))}
      </div>
    </div>
  );
}
