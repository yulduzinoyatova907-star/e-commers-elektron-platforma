'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants';

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <div className="text-8xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
        404
      </div>
      <h1 className="text-2xl font-semibold mt-4">Sahifa topilmadi</h1>
      <p className="text-muted mt-2 max-w-md">
        Siz qidirayotgan sahifa mavjud emas yoki boshqa joyga ko'chirilgan.
      </p>
      <Link href={ROUTES.HOME} className="mt-6">
        <Button>Bosh sahifaga</Button>
      </Link>
    </div>
  );
}
