'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '@/store/cart-store';
import { useWishlistStore } from '@/store/wishlist-store';
import { useUIStore } from '@/store/ui-store';
import { useThemeStore } from '@/store/theme-store';
import { ProductImage } from '@/components/shared/ProductImage';
import { SearchBar } from './SearchBar';
import { cn } from '@/lib/utils';
import { categories, products } from '@/lib/mock-data';
import { mainNavLinks, ROUTES, siteConfig } from '@/constants';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [megaMenu, setMegaMenu] = useState<string | null>(null);
  const { items } = useCartStore();
  const { items: wishlistItems } = useWishlistStore();
  const { setCartOpen, searchOpen, setSearchOpen, mobileMenuOpen, setMobileMenuOpen } = useUIStore();
  const { theme, toggleTheme } = useThemeStore();

  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', () => {
      setScrolled(window.scrollY > 20);
    });
  }

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-background/80 backdrop-blur-xl border-b border-border shadow-sm'
            : 'bg-transparent'
        )}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center gap-8">
              <Link
                href={ROUTES.HOME}
                className="text-xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent"
              >
                {siteConfig.name}
              </Link>

              <div className="hidden lg:flex items-center gap-1">
                {mainNavLinks.map((link) => (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => link.children && setMegaMenu(link.href)}
                    onMouseLeave={() => setMegaMenu(null)}
                  >
                    <Link
                      href={link.href}
                      className="px-3 py-2 text-sm font-medium text-muted hover:text-foreground rounded-lg hover:bg-surface-alt transition-colors"
                    >
                      {link.label}
                    </Link>
                    {link.children && megaMenu === link.href && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        className="absolute top-full left-0 mt-2 w-[520px] glass rounded-2xl p-5 shadow-xl border border-border grid grid-cols-2 gap-4"
                      >
                        {link.children.filter(c => c.href !== '/products').map((child) => {
                          const categorySlug = child.href.split('=')[1];
                          const cat = categories.find(c => c.slug === categorySlug);
                          const catProducts = categorySlug ? products.filter(p => p.category.slug === categorySlug) : [];
                          const previewProduct = catProducts[0];
                          return (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="group flex items-center gap-3 px-3 py-2.5 text-sm text-muted hover:text-foreground hover:bg-surface-alt rounded-xl transition-colors"
                            >
                              {cat && (
                                <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-surface-alt shrink-0">
                                  <ProductImage
                                    src={previewProduct?.images[0] || cat.image}
                                    alt={child.label}
                                    fill
                                    sizes="40px"
                                  />
                                </div>
                              )}
                              <div>
                                <span className="font-medium group-hover:text-primary transition-colors">{child.label}</span>
                                {cat && (
                                  <p className="text-xs text-muted">{cat.productCount} products</p>
                                )}
                              </div>
                            </Link>
                          );
                        })}
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 text-muted hover:text-foreground hover:bg-surface-alt rounded-xl transition-colors"
                aria-label="Qidirish"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              <button
                onClick={toggleTheme}
                className="p-2 text-muted hover:text-foreground hover:bg-surface-alt rounded-xl transition-colors"
                aria-label="Mavzuni almashtirish"
              >
                {theme === 'dark' ? (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                )}
              </button>

              <Link
                href={ROUTES.WISHLIST}
                className="relative p-2 text-muted hover:text-foreground hover:bg-surface-alt rounded-xl transition-colors"
                aria-label="Istalganlar"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {wishlistItems.length}
                  </span>
                )}
              </Link>

              <button
                onClick={() => setCartOpen(true)}
                className="relative p-2 text-muted hover:text-foreground hover:bg-surface-alt rounded-xl transition-colors"
                aria-label="Savat"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {items.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {items.reduce((sum, i) => sum + i.quantity, 0)}
                  </span>
                )}
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-muted hover:text-foreground rounded-xl transition-colors"
                aria-label="Menyu"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="absolute right-0 top-0 bottom-0 w-72 bg-background p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col gap-2 mt-12">
                {mainNavLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="px-4 py-3 text-sm font-medium text-foreground hover:bg-surface-alt rounded-xl transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <hr className="my-2 border-border" />
                <Link
                  href={ROUTES.PROFILE}
                  className="px-4 py-3 text-sm font-medium text-foreground hover:bg-surface-alt rounded-xl transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Profil
                </Link>
                <Link
                  href={ROUTES.ORDERS}
                  className="px-4 py-3 text-sm font-medium text-foreground hover:bg-surface-alt rounded-xl transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Buyurtmalar
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {searchOpen && <SearchBar onClose={() => setSearchOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
