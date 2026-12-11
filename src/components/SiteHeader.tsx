'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Globe, Home } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { formatMNT } from '@/lib/erxes';
import { useStore } from '@/context/StoreContext';

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, toggleLocale, cartCount, cartSubtotalMnt, openCart } = useStore();

  const navItems = [
    { href: '/', label: locale === 'mn' ? 'Нүүр' : 'Home', isHome: true },
    { href: '/products', label: locale === 'mn' ? 'Бүтээгдэхүүн' : 'Products' },
    {
      href: '/products?category=detox-life',
      label: 'Detox-Life',
    },
    {
      href: '/products?category=juice-program',
      label: locale === 'mn' ? 'Жүүс' : 'Juices',
    },
    {
      href: '/products?category=smoothies',
      label: locale === 'mn' ? 'Смүүти' : 'Smoothies',
    },
    {
      href: '/products?sale=true',
      label: locale === 'mn' ? 'Хямдрал' : 'Deals',
    },
    { href: '/about', label: locale === 'mn' ? 'Бидний тухай' : 'About Us' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#d8e2d2] bg-[#f6f8f4]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1560px] items-center justify-between gap-4 px-4 py-3 sm:px-8 lg:px-10">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BRAND.logoUrl}
            alt={BRAND.fullName}
            className="h-10 w-10 rounded-xl border border-[#d8e2d2] bg-white object-contain p-0.5"
          />
          <span className="text-lg font-extrabold tracking-tight text-[#132a1e]">
            {BRAND.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : item.href === '/products'
                  ? pathname === '/products'
                  : pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                  active
                    ? 'bg-[#132a1e] text-white'
                    : 'text-[#132a1e] hover:bg-[#e5efe0]'
                }`}
              >
                {item.isHome && <Home className="h-3.5 w-3.5" />}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#c9d9c1] bg-white px-3 py-2 text-xs font-bold text-[#132a1e] transition hover:bg-[#ebf1e6]"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 text-[#2d7a4f]" />
            {locale === 'mn' ? 'EN' : 'MN'}
          </button>

          <button
            type="button"
            onClick={openCart}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#2d7a4f] px-4 py-2 text-sm font-bold text-white shadow-xs transition hover:bg-[#215e3b]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">
              {cartCount > 0 ? formatMNT(cartSubtotalMnt) : locale === 'mn' ? 'Сагс' : 'Cart'}
            </span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-xs font-extrabold text-[#132a1e]">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile shortcut strip */}
      <div className="flex gap-1.5 overflow-x-auto border-t border-[#e2ebdd] px-4 py-2 lg:hidden">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#132a1e] ring-1 ring-[#d8e2d2]"
          >
            {item.isHome && <Home className="h-3 w-3" />}
            {item.label}
          </Link>
        ))}
      </div>
    </header>
  );
}
