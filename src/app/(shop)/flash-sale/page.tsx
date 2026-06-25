'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { ProductGrid } from '@/components/product/ProductGrid';
import { FadeIn } from '@/components/animations/FadeIn';
import { flashSaleProducts } from '@/lib/mock-data';

export default function FlashSalePage() {
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 59, seconds: 59 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <FadeIn>
        <div className="relative overflow-hidden rounded-3xl border border-border mb-8 min-h-[320px]">
          <Image
            src="https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=1920&q=80"
            alt="Flash sale banner"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-background/30" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full blur-3xl" />
          <div className="relative z-10 p-8 sm:p-12 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/20 backdrop-blur-sm text-red-500 text-sm font-medium mb-4 border border-red-500/30">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              Vaqt cheklangan
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold">Flash savdo</h1>
            <p className="text-muted mt-2 max-w-lg mx-auto">
              Premium aksessuarlarga katta chegirmalar. Shoshiling, bu imkoniyatni qo'ldan boy bermang!
            </p>
            <div className="flex items-center justify-center gap-4 mt-6">
              {Object.entries(timeLeft).map(([unit, value]) => {
                const unitMap: Record<string, string> = { hours: 'soat', minutes: 'daqiqa', seconds: 'soniya' };
                return (
                <div key={unit} className="text-center">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-background/80 backdrop-blur-sm rounded-2xl border border-border flex items-center justify-center">
                    <span className="text-2xl sm:text-3xl font-bold">
                      {String(value).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="text-xs text-muted mt-1 capitalize">{unitMap[unit] || unit}</p>
                </div>
                );
              })}
            </div>
          </div>
        </div>
      </FadeIn>

      <h2 className="text-2xl font-bold mb-6">Siz uchun aksiyalar</h2>
      <ProductGrid products={flashSaleProducts} />
    </div>
  );
}
