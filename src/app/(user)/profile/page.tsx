'use client';

import { FadeIn } from '@/components/animations/FadeIn';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default function ProfilePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <FadeIn>
        <h1 className="text-3xl font-bold mb-8">Mening profilim</h1>
      </FadeIn>
      <div className="space-y-8">
        <div className="p-6 rounded-2xl bg-surface border border-border">
          <h2 className="text-lg font-semibold mb-4">Shaxsiy ma'lumotlar</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Ism" defaultValue="John" id="firstName" />
            <Input label="Familiya" defaultValue="Doe" id="lastName" />
            <Input label="Email" type="email" defaultValue="john@example.com" id="email" />
            <Input label="Telefon" type="tel" defaultValue="+1 (555) 123-4567" id="phone" />
          </div>
          <Button className="mt-4">O'zgarishlarni saqlash</Button>
        </div>

        <div className="p-6 rounded-2xl bg-surface border border-border">
          <h2 className="text-lg font-semibold mb-4">Yetkazib berish manzillari</h2>
          <div className="p-4 rounded-xl bg-surface-alt border border-border">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold">Uy</p>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-primary/10 text-primary font-medium">Asosiy</span>
                </div>
                <p className="text-sm text-muted mt-1">John Doe</p>
                <p className="text-sm text-muted">123 Tech Street, Silicon Valley, CA 94025</p>
              </div>
              <button className="text-sm text-primary hover:text-primary-light transition-colors">Tahrirlash</button>
            </div>
          </div>
          <Button variant="outline" size="sm" className="mt-4">Yangi manzil qo'shish</Button>
        </div>
      </div>
    </div>
  );
}
