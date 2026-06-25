import { NavLink } from '@/types';

export const mainNavLinks: NavLink[] = [
  { label: 'Bosh sahifa', href: '/' },
  {
    label: 'Mahsulotlar',
    href: '/products',
    children: [
      { label: 'Barcha mahsulotlar', href: '/products' },
      { label: 'Telefon qoplamalari', href: '/products?category=phone-cases' },
      { label: 'Zaryadlovchilar', href: '/products?category=chargers' },
      { label: 'Power banklar', href: '/products?category=power-banks' },
      { label: 'Quloqchinlar', href: '/products?category=earbuds' },
      { label: 'Smart soatlar', href: '/products?category=smart-watches' },
      { label: 'Kabellar', href: '/products?category=cables' },
      { label: 'Gaming aksessuarlari', href: '/products?category=gaming' },
      { label: 'Mobil gadjetlar', href: '/products?category=gadgets' },
    ],
  },
  { label: 'Kategoriyalar', href: '/categories' },
  { label: 'Flash savdo', href: '/flash-sale' },
];

export const userNavLinks: NavLink[] = [
  { label: 'Profil', href: '/profile' },
  { label: 'Buyurtmalar', href: '/orders' },
  { label: 'Istalganlar', href: '/wishlist' },
];

export const adminNavLinks: NavLink[] = [
  { label: 'Boshqaruv paneli', href: '/admin' },
  { label: 'Mahsulotlar', href: '/admin/products' },
  { label: 'Buyurtmalar', href: '/admin/orders' },
  { label: 'Kategoriyalar', href: '/admin/categories' },
];

export const footerLinks = {
  shop: {
    label: 'Do‘kon',
    links: [
      { label: 'Barcha mahsulotlar', href: '/products' },
      { label: 'Telefon qoplamalari', href: '/products?category=phone-cases' },
      { label: 'Zaryadlovchilar', href: '/products?category=chargers' },
      { label: 'Power banklar', href: '/products?category=power-banks' },
      { label: 'Quloqchinlar', href: '/products?category=earbuds' },
      { label: 'Flash savdo', href: '/flash-sale' },
    ],
  },
  support: {
    label: 'Yordam',
    links: [
      { label: 'Biz bilan bog‘lanish', href: '#' },
      { label: 'Ko‘p so‘raladigan savollar', href: '#' },
      { label: 'Yetkazib berish haqida', href: '#' },
      { label: 'Qaytarish', href: '#' },
      { label: 'O‘lchamlar jadvali', href: '#' },
    ],
  },
  company: {
    label: 'Kompaniya',
    links: [
      { label: 'Biz haqimizda', href: '#' },
      { label: 'Ish o‘rinlari', href: '#' },
      { label: 'Matbuot', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Shartlar va Maxfiylik', href: '#' },
    ],
  },
};
