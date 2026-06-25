'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { ProductCard } from '@/components/product/ProductCard';
import { ProductImage } from '@/components/shared/ProductImage';
import { FadeIn } from '@/components/animations/FadeIn';
import { featuredProducts, categories, flashSaleProducts } from '@/lib/mock-data';
import { ROUTES, siteConfig } from '@/constants';
import { formatDiscount } from '@/lib/utils';

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '0.5s' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-background/20" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeIn direction="left">
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 backdrop-blur-sm text-primary text-sm font-medium border border-primary/30"
                >
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  Yangi kolleksiya 2026
                </motion.div>
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight">
                  Premium Mobil{' '}
                  <span className="bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
                    Accessories
                  </span>
                </h1>
                <p className="text-lg text-muted max-w-lg leading-relaxed">
                  {siteConfig.tagline}. Zamonaviy uslub, mustahkamlik va yuqori samaradorlik uchun yaratilgan eng zamonaviy aksessuarlarni kashf eting.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href={ROUTES.PRODUCTS}>
                    <Button size="lg" rightIcon={
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    }>
                      Xarid qilish
                    </Button>
                  </Link>
                  <Link href={ROUTES.FLASH_SALE}>
                    <Button variant="outline" size="lg">
                      Flash savdo
                    </Button>
                  </Link>
                </div>
                <div className="flex items-center gap-8 pt-4">
                  {[
                    { label: 'Mahsulotlar', value: '200+' },
                    { label: 'Mamnun mijozlar', value: '50K+' },
                    { label: '5-yulduzli sharhlar', value: '10K+' },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                      <p className="text-xs text-muted">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.2}>
              <div className="relative aspect-square max-w-lg mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl animate-float blur-2xl" />
                <div className="relative w-full h-full rounded-3xl overflow-hidden border border-border/50 shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&q=80"
                    alt="Premium tech devices"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-surface/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold">Kategoriyalar bo'yicha xarid</h2>
              <p className="text-muted mt-2">Aynan kerakli narsani toping</p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat, i) => (
              <FadeIn key={cat.id} delay={i * 0.05}>
                <Link
                  href={`${ROUTES.PRODUCTS}?category=${cat.slug}`}
                  className="group relative block h-48 rounded-2xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-300"
                >
                  <ProductImage
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    zoomOnHover
                    containerClassName="group"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="font-semibold text-foreground text-lg group-hover:text-primary transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-muted mt-1">{cat.productCount} ta mahsulot</p>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold">Tanlangan mahsulotlar</h2>
                <p className="text-muted mt-2">Siz uchun maxsus tanlanganlar</p>
              </div>
              <Link href={ROUTES.PRODUCTS}>
                <Button variant="ghost" rightIcon={
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                }>
                  Hammasini ko'rish
                </Button>
              </Link>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 4).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Flash Sale Banner */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-border min-h-[400px]">
            <Image
              src="https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=1920&q=80"
              alt="Flash sale"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/60 to-background/30" />
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
            <div className="relative z-10 p-8 sm:p-12 lg:p-16 max-w-xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent text-sm font-medium mb-4 backdrop-blur-sm border border-accent/30">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                Vaqt cheklangan taklif
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">Flash savdo</h2>
              <p className="text-muted mt-3 text-lg leading-relaxed">
                Premium aksessuarlarga 33% gacha chegirma. Bu imkoniyatni boy bermang!
              </p>
              <div className="flex flex-wrap gap-3 mt-6">
                {flashSaleProducts.slice(0, 3).map((p) => (
                  <Link
                    key={p.id}
                    href={ROUTES.PRODUCT_DETAIL(p.id)}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface/80 backdrop-blur-sm border border-border text-sm hover:bg-surface transition-colors"
                  >
                    <span className="text-muted">{p.name}</span>
                    <span className="text-accent font-bold">{formatDiscount(p.discount!)} CHEGIRMA</span>
                  </Link>
                ))}
              </div>
              <Link href={ROUTES.FLASH_SALE} className="mt-8 inline-block">
                <Button size="lg">Barcha aksiyalar</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Flash Sale Products Grid */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {flashSaleProducts.slice(0, 4).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banners */}
      <section className="py-20 bg-gradient-to-r from-primary/5 to-accent/5 dark:from-primary/10 dark:to-accent/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="relative overflow-hidden rounded-2xl border border-border h-64 group">
              <Image
                src="data:image/jpeg;base64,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"
                alt="Wireless charging"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent" />
              <div className="relative z-10 p-8 flex flex-col justify-center h-full">
                <h3 className="text-2xl font-bold text-foreground">Simsiz zaryadlash</h3>
                <p className="text-muted mt-1">Kabellardan xalos bo'ling</p>
                <Link href={`${ROUTES.PRODUCTS}?category=chargers`} className="mt-4">
                  <Button variant="outline" size="sm">Ko'rish</Button>
                </Link>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-border h-64 group">
              <Image
                src="data:image/jpeg;base64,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"
                alt="Gaming accessories"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent" />
              <div className="relative z-10 p-8 flex flex-col justify-center h-full">
                <h3 className="text-2xl font-bold text-foreground">Gaming jihozlari</h3>
                <p className="text-muted mt-1">O'yin tizimingizni yangilang</p>
                <Link href={`${ROUTES.PRODUCTS}?category=gaming`} className="mt-4">
                  <Button variant="outline" size="sm">Ko'rish</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold">Mijozlarimiz nima deydi</h2>
              <p className="text-muted mt-2">Minglab mamnun mijozlarga qo'shiling</p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Sarah M.', role: 'Tasdiqlangan xaridor', text: 'Ajoyib sifat! Telefon qoplamasi juda yuqori sifatli va MagSafe moslamasi mukammal.', rating: 5 },
              { name: 'James K.', role: 'Tasdiqlangan xaridor', text: 'GaN zaryadlovchi bu haqiqiy kashfiyot. MacBook-ni to\'liq tezlikda zaryad qiladi va cho\'ntakka sig\'adi.', rating: 5 },
              { name: 'Emily R.', role: 'Tasdiqlangan xaridor', text: 'Ajoyib xizmat va tez yetkazib berish. Quloqchinlar avvalgi brandimdan ancha yaxshi ovoz beradi.', rating: 5 },
            ].map((review) => (
              <div key={review.name} className="p-6 rounded-2xl bg-surface border border-border">
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-muted leading-relaxed">&ldquo;{review.text}&rdquo;</p>
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-sm font-semibold">{review.name}</p>
                  <p className="text-xs text-muted">{review.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
