'use client';

import { useState } from 'react';
import { ProductFilters as Filters } from '@/types';
import { categories } from '@/lib/mock-data';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

interface ProductFiltersProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
}

const sortOptions = [
  { value: '', label: 'Mashhurlar' },
  { value: 'price-asc', label: 'Narx: Arzondan qimmatga' },
  { value: 'price-desc', label: 'Narx: Qimmatdan arzonga' },
  { value: 'rating', label: 'Eng yuqori baho' },
  { value: 'newest', label: 'Eng yangi' },
  { value: 'popular', label: 'Eng ommabop' },
];

const priceRanges = [
  { label: '$25 dan kam', min: 0, max: 25 },
  { label: '$25 - $50', min: 25, max: 50 },
  { label: '$50 - $100', min: 50, max: 100 },
  { label: '$100 - $200', min: 100, max: 200 },
  { label: '$200 dan yuqori', min: 200, max: Infinity },
];

const brands = ['GadgetFlow', 'ChronoSport', 'PhantomTech'];

export function ProductFiltersSidebar({ filters, onFiltersChange }: ProductFiltersProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const clearFilters = () => {
    onFiltersChange({});
  };

  const hasActiveFilters = filters.category || filters.minPrice || filters.maxPrice || filters.brand || filters.rating;

  return (
    <>
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border text-sm font-medium text-foreground hover:bg-surface-alt transition-colors"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
        </svg>
        Filtrlar{hasActiveFilters && ` (${1})`}
      </button>

      <div className={cn('space-y-6', mobileOpen ? 'fixed inset-0 z-50 bg-background p-6 overflow-y-auto lg:static lg:p-0' : 'hidden lg:block')}>
        <div className="flex items-center justify-between mb-4 lg:hidden">
          <h3 className="text-lg font-semibold">Filtrlar</h3>
          <button onClick={() => setMobileOpen(false)} className="p-2 text-muted hover:text-foreground">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-foreground mb-3">Saralash</h4>
          <div className="space-y-1">
            {sortOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => onFiltersChange({ ...filters, sortBy: option.value as Filters['sortBy'] })}
                className={cn(
                  'w-full text-left px-3 py-2 text-sm rounded-lg transition-colors',
                  filters.sortBy === option.value || (!filters.sortBy && !option.value)
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-muted hover:text-foreground hover:bg-surface-alt'
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-foreground mb-3">Kategoriya</h4>
          <div className="space-y-1">
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => onFiltersChange({ ...filters, category: filters.category === cat.slug ? undefined : cat.slug })}
                className={cn(
                  'w-full text-left px-3 py-2 text-sm rounded-lg transition-colors',
                  filters.category === cat.slug
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-muted hover:text-foreground hover:bg-surface-alt'
                )}
              >
                {cat.name} ({cat.productCount})
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-foreground mb-3">Narx oralig‘i</h4>
          <div className="space-y-1">
            {priceRanges.map((range) => {
              const isActive = filters.minPrice === range.min && filters.maxPrice === range.max;
              return (
                <button
                  key={range.label}
                  onClick={() =>
                    onFiltersChange({
                      ...filters,
                      minPrice: isActive ? undefined : range.min,
                      maxPrice: isActive ? undefined : range.max,
                    })
                  }
                  className={cn(
                    'w-full text-left px-3 py-2 text-sm rounded-lg transition-colors',
                    isActive
                      ? 'bg-primary/10 text-primary font-medium'
                      : 'text-muted hover:text-foreground hover:bg-surface-alt'
                  )}
                >
                  {range.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-foreground mb-3">Brend</h4>
          <div className="space-y-1">
            {brands.map((brand) => (
              <button
                key={brand}
                onClick={() => onFiltersChange({ ...filters, brand: filters.brand === brand ? undefined : brand })}
                className={cn(
                  'w-full text-left px-3 py-2 text-sm rounded-lg transition-colors',
                  filters.brand === brand
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-muted hover:text-foreground hover:bg-surface-alt'
                )}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-foreground mb-3">Baho</h4>
          <div className="space-y-1">
            {[4, 3, 2, 1].map((star) => (
              <button
                key={star}
                onClick={() => onFiltersChange({ ...filters, rating: filters.rating === star ? undefined : star })}
                className={cn(
                  'w-full text-left px-3 py-2 text-sm rounded-lg transition-colors',
                  filters.rating === star
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-muted hover:text-foreground hover:bg-surface-alt'
                )}
              >
                {star}+ yulduz
              </button>
            ))}
          </div>
        </div>

        {hasActiveFilters && (
          <Button variant="outline" size="sm" className="w-full" onClick={clearFilters}>
            Barcha filtrlarni tozalash
          </Button>
        )}
      </div>
    </>
  );
}
