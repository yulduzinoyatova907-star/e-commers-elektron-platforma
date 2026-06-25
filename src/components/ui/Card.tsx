'use client';

import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glass?: boolean;
}

export function Card({ children, className, hover = false, glass = false }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-border bg-surface p-6 transition-all duration-300',
        hover && 'hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-0.5',
        glass && 'glass-card',
        className
      )}
    >
      {children}
    </div>
  );
}
