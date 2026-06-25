'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { FadeIn } from '@/components/animations/FadeIn';
import { ROUTES } from '@/constants';

export default function RegisterPage() {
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
            <h1 className="text-3xl font-bold">Hisob yaratish</h1>
            <p className="text-muted mt-2">Eksklyuziv aksiyalarga qo'shiling</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input label="Ism" placeholder="John" id="firstName" />
              <Input label="Familiya" placeholder="Doe" id="lastName" />
            </div>
            <Input label="Email" type="email" placeholder="you@example.com" id="email" />
            <Input label="Telefon" type="tel" placeholder="+1 (555) 123-4567" id="phone" />
            <Input label="Parol" type="password" placeholder="••••••••" id="password" />
            <Input label="Parolni tasdiqlash" type="password" placeholder="••••••••" id="confirmPassword" />
            <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
              Hisob yaratish
            </Button>
          </form>
          <p className="text-center text-sm text-muted mt-6">
            Hisobingiz bormi?{' '}
            <Link href={ROUTES.LOGIN} className="text-primary hover:text-primary-light font-medium transition-colors">
              Kirish
            </Link>
          </p>
        </div>
      </FadeIn>
    </div>
  );
}
