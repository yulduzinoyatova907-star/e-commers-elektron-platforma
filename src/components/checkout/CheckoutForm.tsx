'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useCartStore } from '@/store/cart-store';
import { useUIStore } from '@/store/ui-store';
import { ProductImage } from '@/components/shared/ProductImage';
import { formatPrice, getCartTotal, getShippingCost, getTax } from '@/lib/utils';

export function CheckoutForm() {
  const { items, clearCart } = useCartStore();
  const { addToast } = useUIStore();
  const [step, setStep] = useState<'shipping' | 'payment' | 'review'>('shipping');
  const stepLabels: Record<string, string> = { shipping: 'Yetkazib berish', payment: 'To‘lov', review: 'Tekshirish' };
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    zip: '',
    country: 'US',
  });

  const subtotal = getCartTotal(items);
  const shipping = getShippingCost(subtotal);
  const tax = getTax(subtotal);
  const total = subtotal + shipping + tax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = () => {
    addToast({ type: 'success', message: 'Buyurtma muvaffaqiyatli rasmiylashtirildi! 🎉' });
    clearCart();
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-2 mb-8">
        {['shipping', 'payment', 'review'].map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <button
              onClick={() => setStep(s as typeof step)}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                step === s
                  ? 'bg-primary text-white'
                  : ['shipping', 'payment'].includes(step) && ['shipping', 'payment'].indexOf(step) >= i
                  ? 'bg-primary/20 text-primary'
                  : 'bg-surface-alt text-muted'
              }`}
            >
              {i + 1}
            </button>
            <span className={`text-xs font-medium capitalize ${step === s ? 'text-foreground' : 'text-muted'}`}>
              {stepLabels[s]}
            </span>
            {i < 2 && <div className="w-8 h-px bg-border" />}
          </div>
        ))}
      </div>

      {step === 'shipping' && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Yetkazib berish manzili</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="To'liq ism"
              name="fullName"
              value={form.fullName}
              onChange={handleInputChange}
              placeholder="John Doe"
            />
            <Input
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleInputChange}
              placeholder="john@example.com"
            />
            <Input
              label="Telefon"
              name="phone"
              value={form.phone}
              onChange={handleInputChange}
              placeholder="+1 (555) 123-4567"
            />
            <Input
              label="Pochta indeksi"
              name="zip"
              value={form.zip}
              onChange={handleInputChange}
              placeholder="94025"
            />
          </div>
          <Input
            label="Ko'cha manzili"
            name="street"
            value={form.street}
            onChange={handleInputChange}
            placeholder="123 Tech Street"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Shahar"
              name="city"
              value={form.city}
              onChange={handleInputChange}
              placeholder="Silicon Valley"
            />
            <Input
              label="Viloyat"
              name="state"
              value={form.state}
              onChange={handleInputChange}
              placeholder="CA"
            />
          </div>
          <Button size="lg" className="w-full mt-4" onClick={() => setStep('payment')}>
            To'lovga o'tish
          </Button>
        </div>
      )}

      {step === 'payment' && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">To'lov usuli</h2>
          <div className="p-4 rounded-xl border border-border bg-surface-alt flex items-center gap-4">
            <div className="w-12 h-8 bg-foreground/10 rounded flex items-center justify-center text-xs font-bold">
              CC
            </div>
            <div>
              <p className="text-sm font-medium">Kredit karta</p>
              <p className="text-xs text-muted">Kartangiz orqali xavfsiz to'lang</p>
            </div>
          </div>
          <div className="space-y-4">
            <Input label="Karta raqami" placeholder="4242 4242 4242 4242" />
            <div className="grid grid-cols-2 gap-4">
              <Input label="Amal qilish muddati" placeholder="MM/YY" />
              <Input label="CVC" placeholder="123" />
            </div>
          </div>
          <Button size="lg" className="w-full mt-4" onClick={() => setStep('review')}>
            Buyurtmani tekshirish
          </Button>
        </div>
      )}

      {step === 'review' && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Buyurtmani tekshirish</h2>
          <div className="rounded-xl border border-border divide-y divide-border">
            {items.map((item) => (
              <div key={item.productId} className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 bg-surface-alt rounded-lg overflow-hidden">
                    <ProductImage
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="40px"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{item.name} x{item.quantity}</p>
                    {item.color && <p className="text-xs text-muted">{item.color}</p>}
                  </div>
                </div>
                <span className="text-sm font-semibold">{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-border p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted">Oraliq jami</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted">Yetkazib berish</span>
              <span>{shipping === 0 ? 'Bepul' : formatPrice(shipping)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted">Soliq</span>
              <span>{formatPrice(tax)}</span>
            </div>
            <div className="flex justify-between text-base font-bold pt-2 border-t border-border">
              <span>Jami</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>

          <Button size="lg" className="w-full" onClick={handlePlaceOrder}>
            Buyurtma berish - {formatPrice(total)}
          </Button>
        </div>
      )}
    </div>
  );
}
