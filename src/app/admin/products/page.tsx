'use client';

import { Button } from '@/components/ui/Button';
import { ProductImage } from '@/components/shared/ProductImage';
import { products } from '@/lib/mock-data';
import { formatPrice } from '@/lib/utils';

export default function AdminProductsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Mahsulotlar</h1>
        <Button>Mahsulot qo'shish</Button>
      </div>
      <div className="rounded-2xl bg-surface border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-alt">
                <th className="text-left p-4 font-medium text-muted">Mahsulot</th>
                <th className="text-left p-4 font-medium text-muted">Kategoriya</th>
                <th className="text-left p-4 font-medium text-muted">Narx</th>
                <th className="text-left p-4 font-medium text-muted">Omborda</th>
                <th className="text-left p-4 font-medium text-muted">Baho</th>
                <th className="text-right p-4 font-medium text-muted">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {products.slice(0, 8).map((product) => (
                <tr key={product.id} className="hover:bg-surface-alt/50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-surface-alt shrink-0">
                        <ProductImage
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          sizes="40px"
                        />
                      </div>
                      <span className="font-medium truncate max-w-[200px]">{product.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-muted">{product.category.name}</td>
                  <td className="p-4">{formatPrice(product.price)}</td>
                  <td className="p-4">
                    <span className={product.inStock ? 'text-green-600 dark:text-green-400' : 'text-red-500'}>
                      {product.inStock ? `${product.stockCount} ta mavjud` : 'Tugagan'}
                    </span>
                  </td>
                  <td className="p-4">{product.rating}</td>
                  <td className="p-4 text-right">
                    <button className="text-primary hover:text-primary-light transition-colors text-sm">Tahrirlash</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
