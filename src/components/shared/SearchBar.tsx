'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ProductImage } from '@/components/shared/ProductImage';
import { getFilteredProducts } from '@/lib/mock-data';
import { formatPrice } from '@/lib/utils';
import { ROUTES, siteConfig } from '@/constants';

interface SearchBarProps {
  onClose: () => void;
}

export function SearchBar({ onClose }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const results = query ? getFilteredProducts({ search: query }).slice(0, 5) : [];

  useEffect(() => {
    inputRef.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -20, opacity: 0 }}
        className="bg-background border-b border-border"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-w-3xl mx-auto px-4 py-6">
          <div className="relative">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`${siteConfig.name} dan qidirish...`}
              className="w-full pl-12 pr-12 py-4 text-lg bg-surface rounded-2xl border border-border text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            />
            <button
              onClick={onClose}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-foreground rounded-lg hover:bg-surface-alt"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {results.length > 0 && (
            <div className="mt-4 space-y-2">
              {results.map((product) => (
                <Link
                  key={product.id}
                  href={ROUTES.PRODUCT_DETAIL(product.id)}
                  onClick={onClose}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-surface-alt transition-colors"
                >
                  <div className="relative w-12 h-12 bg-surface-alt rounded-lg overflow-hidden shrink-0">
                    <ProductImage
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      sizes="48px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{product.name}</p>
                    <p className="text-xs text-muted">{product.category.name}</p>
                  </div>
                  <span className="text-sm font-semibold text-foreground">{formatPrice(product.price)}</span>
                </Link>
              ))}
              <Link
                href={`${ROUTES.SEARCH}?q=${encodeURIComponent(query)}`}
                onClick={onClose}
                className="block text-center py-3 text-sm font-medium text-primary hover:text-primary-light transition-colors"
              >
                Barcha natijalarni ko‘rish
              </Link>
            </div>
          )}

          {query && results.length === 0 && (
            <p className="mt-4 text-center text-sm text-muted">&ldquo;{query}&rdquo; bo‘yicha mahsulot topilmadi</p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
