'use client';

import Link from 'next/link';
import { FadeIn } from '@/components/animations/FadeIn';
import { Button } from '@/components/ui/Button';
import { ProductImage } from '@/components/shared/ProductImage';
import { products } from '@/lib/mock-data';
import { ROUTES } from '@/constants';
import { formatPrice } from '@/lib/utils';

const stats = [
  { label: 'Jami mahsulotlar', value: '128', change: '+12%', positive: true },
  { label: 'Jami buyurtmalar', value: '1,432', change: '+8%', positive: true },
  { label: 'Daromad', value: '$48,290', change: '+15%', positive: true },
  { label: 'Faol foydalanuvchilar', value: '3,421', change: '+5%', positive: true },
];

const statusLabels: Record<string, string> = {
  pending: 'Kutilmoqda', confirmed: 'Tasdiqlangan', processing: 'Ishlov berilmoqda',
  shipped: 'Yuborilgan', delivered: 'Yetkazilgan', cancelled: 'Bekor qilingan', returned: 'Qaytarilgan',
};

const recentOrders = [
  {
    id: 'ORD-004', customer: 'Alice W.', items: 2, total: 79.99, status: 'pending',
    products: [products[0], products[2]],
  },
  {
    id: 'ORD-005', customer: 'Bob S.', items: 1, total: 149.99, status: 'processing',
    products: [products[3]],
  },
  {
    id: 'ORD-006', customer: 'Carol D.', items: 3, total: 124.99, status: 'shipped',
    products: [products[5], products[7], products[8]],
  },
  {
    id: 'ORD-007', customer: 'Dave M.', items: 2, total: 109.98, status: 'delivered',
    products: [products[11], products[14]],
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <FadeIn>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Admin paneli</h1>
            <p className="text-muted mt-1">Do'koningizni boshqaring</p>
          </div>
          <Link href={ROUTES.ADMIN_PRODUCTS}>
            <Button>Mahsulot qo'shish</Button>
          </Link>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="p-5 rounded-2xl bg-surface border border-border">
            <p className="text-sm text-muted">{stat.label}</p>
            <p className="text-2xl font-bold mt-1">{stat.value}</p>
            <p className={`text-xs mt-1 ${stat.positive ? 'text-green-600 dark:text-green-400' : 'text-red-500'}`}>
              {stat.change} o'tgan oyga nisbatan
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="rounded-2xl bg-surface border border-border overflow-hidden">
          <div className="p-5 border-b border-border">
            <h2 className="text-lg font-semibold">Eng yaxshi mahsulotlar</h2>
          </div>
          <div className="p-5">
            <div className="space-y-4">
              {products.slice(0, 5).map((product) => (
                <div key={product.id} className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-surface-alt shrink-0">
                    <ProductImage
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      sizes="48px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{product.name}</p>
                    <p className="text-xs text-muted">{product.category.name}</p>
                  </div>
                  <p className="text-sm font-semibold">{formatPrice(product.price)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-surface border border-border overflow-hidden">
          <div className="p-5 border-b border-border">
            <h2 className="text-lg font-semibold">Oxirgi buyurtmalar</h2>
          </div>
          <div className="divide-y divide-border">
            {recentOrders.map((order) => (
              <div key={order.id} className="p-4 sm:px-5">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-sm font-medium">{order.id} - {order.customer}</p>
                    <p className="text-xs text-muted">{order.items} ta mahsulot · ${order.total.toFixed(2)}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium capitalize ${
                    order.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                    order.status === 'processing' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' :
                    order.status === 'shipped' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400' :
                    'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                  }`}>
                    {statusLabels[order.status] || order.status}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {order.products.map((p) => (
                    <div key={p.id} className="relative w-8 h-8 rounded-lg overflow-hidden bg-surface-alt">
                      <ProductImage
                        src={p.images[0]}
                        alt={p.name}
                        fill
                        sizes="32px"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
