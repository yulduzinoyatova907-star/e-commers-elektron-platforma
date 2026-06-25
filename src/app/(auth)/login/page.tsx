'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { FadeIn } from '@/components/animations/FadeIn';
import { ROUTES } from '@/constants';

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1500);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <FadeIn>
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold">Xush kelibsiz</h1>
            <p className="text-muted mt-2">Hisobingizga kiring</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Email" type="email" placeholder="you@example.com" id="email" />
            <Input label="Parol" type="password" placeholder="••••••••" id="password" />
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-muted cursor-pointer">
                <input type="checkbox" className="rounded border-border" />
                Meni eslab qol
              </label>
              <Link href="#" className="text-primary hover:text-primary-light transition-colors">
                Parolni unutdingizmi?
              </Link>
            </div>
            <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
              Kirish
            </Button>
          </form>
          <p className="text-center text-sm text-muted mt-6">
            Hisobingiz yo'qmi?{' '}
            <Link href={ROUTES.REGISTER} className="text-primary hover:text-primary-light font-medium transition-colors">
              Ro'yxatdan o'tish
            </Link>
          </p>
        </div>
      </FadeIn>
    </div>
  );
}
