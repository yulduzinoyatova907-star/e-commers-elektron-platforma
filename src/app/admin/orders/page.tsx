'use client';

import { getStatusColor, formatPrice, formatDate } from '@/lib/utils';

const allOrders = [
  { id: 'ORD-001', customer: 'Sarah M.', items: 3, total: 89.99, status: 'delivered', date: '2026-01-15' },
  { id: 'ORD-002', customer: 'James K.', items: 2, total: 149.99, status: 'shipped', date: '2026-02-20' },
  { id: 'ORD-003', customer: 'Emily R.', items: 1, total: 49.99, status: 'processing', date: '2026-03-10' },
  { id: 'ORD-004', customer: 'Alice W.', items: 2, total: 79.99, status: 'pending', date: '2026-03-15' },
  { id: 'ORD-005', customer: 'Bob S.', items: 1, total: 129.99, status: 'cancelled', date: '2026-03-12' },
];

const statusLabels: Record<string, string> = {
  pending: 'Kutilmoqda', confirmed: 'Tasdiqlangan', processing: 'Ishlov berilmoqda',
  shipped: 'Yuborilgan', delivered: 'Yetkazilgan', cancelled: 'Bekor qilingan', returned: 'Qaytarilgan',
};

export default function AdminOrdersPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Buyurtmalar</h1>
      <div className="rounded-2xl bg-surface border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-alt">
                <th className="text-left p-4 font-medium text-muted">Buyurtma ID</th>
                <th className="text-left p-4 font-medium text-muted">Mijoz</th>
                <th className="text-left p-4 font-medium text-muted">Sana</th>
                <th className="text-left p-4 font-medium text-muted">Mahsulotlar</th>
                <th className="text-left p-4 font-medium text-muted">Jami</th>
                <th className="text-left p-4 font-medium text-muted">Holat</th>
                <th className="text-right p-4 font-medium text-muted">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {allOrders.map((order) => (
                <tr key={order.id} className="hover:bg-surface-alt/50 transition-colors">
                  <td className="p-4 font-medium">{order.id}</td>
                  <td className="p-4 text-muted">{order.customer}</td>
                  <td className="p-4 text-muted">{formatDate(order.date)}</td>
                  <td className="p-4">{order.items}</td>
                  <td className="p-4">{formatPrice(order.total)}</td>
                  <td className="p-4">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(order.status)}`}>
                      {statusLabels[order.status] || order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button className="text-primary hover:text-primary-light transition-colors text-sm">Ko'rish</button>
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
