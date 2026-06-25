'use client';

import Link from 'next/link';
import { footerLinks, siteConfig } from '@/constants';

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-xl font-bold bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
              {siteConfig.name}
            </Link>
            <p className="mt-3 text-sm text-muted max-w-xs">
              Zamonaviy hayot tarzi uchun mo'ljallangan premium mobil aksessuarlar. Sifat va innovatsiya uyg'unligi.
            </p>
            <div className="flex items-center gap-3 mt-4">
              {['instagram', 'twitter', 'facebook', 'youtube'].map((social) => (
                <a
                  key={social}
                  href={siteConfig.social[social as keyof typeof siteConfig.social]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center rounded-xl bg-surface-alt text-muted hover:text-foreground hover:bg-border transition-colors"
                >
                  <span className="text-xs font-medium">{social.charAt(0).toUpperCase()}</span>
                </a>
              ))}
            </div>
          </div>

          {Object.values(footerLinks).map((section) => (
            <div key={section.label}>
              <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">
                {section.label}
              </h3>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} {siteConfig.name}. Barcha huquqlar himoyalangan.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-xs text-muted hover:text-foreground transition-colors">
              Maxfiylik siyosati
            </Link>
            <Link href="#" className="text-xs text-muted hover:text-foreground transition-colors">
              Xizmat ko‘rsatish shartlari
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
