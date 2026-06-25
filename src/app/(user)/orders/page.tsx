'use client';

import { FadeIn } from '@/components/animations/FadeIn';
import { Button } from '@/components/ui/Button';
import { formatPrice, formatDate, getStatusColor } from '@/lib/utils';
import Link from 'next/link';
import { ROUTES } from '@/constants';

const mockOrders = [
  { id: 'ORD-001', date: '2026-01-15', status: 'delivered', total: 89.99, items: 3 },
  { id: 'ORD-002', date: '2026-02-20', status: 'shipped', total: 149.99, items: 2 },
  { id: 'ORD-003', date: '2026-03-10', status: 'processing', total: 49.99, items: 1 },
];

const statusLabels: Record<string, string> = {
  pending: 'Kutilmoqda', confirmed: 'Tasdiqlangan', processing: 'Ishlov berilmoqda',
  shipped: 'Yuborilgan', delivered: 'Yetkazilgan', cancelled: 'Bekor qilingan', returned: 'Qaytarilgan',
};

export default function OrdersPage() {
  if (mockOrders.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col items-center justify-center text-center">
          <h1 className="text-2xl font-bold mb-2">Hali buyurtmalar yo'q</h1>
          <p className="text-muted mb-6">Birinchi buyurtmangizni bugun joylashtiring</p>
          <Link href={ROUTES.PRODUCTS}>
            <Button>Xaridni boshlash</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <FadeIn>
        <h1 className="text-3xl font-bold mb-8">Mening buyurtmalarim</h1>
      </FadeIn>
      <div className="space-y-4">
        {mockOrders.map((order) => (
          <div
            key={order.id}
            className="p-5 rounded-2xl bg-surface border border-border hover:border-primary/20 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-sm font-semibold">{order.id}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getStatusColor(order.status)}`}>
                    {statusLabels[order.status] || order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                </div>
                <p className="text-xs text-muted">{formatDate(order.date)} da joylashtirilgan</p>
                <p className="text-sm text-muted mt-1">{order.items} ta mahsulot</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold">{formatPrice(order.total)}</p>
                <button className="text-xs text-primary hover:text-primary-light transition-colors mt-1">
                  Batafsil
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
