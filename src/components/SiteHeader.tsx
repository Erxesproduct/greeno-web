'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Phone, Globe, Leaf } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { useStore } from '@/context/StoreContext';

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, toggleLocale, cartCount, openCart } = useStore();

  const navItems = [
    { href: '/', label: locale === 'mn' ? 'Нүүр' : 'Home' },
    { href: '/products', label: locale === 'mn' ? 'Хөтөлбөрүүд' : 'Programs' },
    {
      href: '/products?category=detox-life',
      label: locale === 'mn' ? 'Detox-Life' : 'Detox-Life',
    },
    {
      href: '/products?category=juice-program',
      label: locale === 'mn' ? 'Жүүсний хөтөлбөр' : 'Juice Bar',
    },
    { href: '/about', label: locale === 'mn' ? 'Бидний тухай' : 'About & Cafe' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#d8e2d2] bg-[#f6f8f4]/90 backdrop-blur-md">
      <div className="bg-[#132a1e] text-[#e7f2ea]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-xs sm:px-6">
          <div className="flex items-center gap-2">
            <Leaf className="h-3.5 w-3.5 text-[#58c486]" />
            <span>
              {locale === 'mn'
                ? 'Өглөөний гудамж (М100) · 300,000₮+ захиалга УБ хот дотор ҮНЭГҮЙ хүргэлттэй'
                : 'Morning Street Cafe (M100) · Free UB delivery on orders ≥ 300,000₮'}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${BRAND.phone.replace(/-/g, '')}`}
              className="inline-flex items-center gap-1 font-medium text-white hover:text-[#7ee2a8]"
            >
              <Phone className="h-3 w-3" />
              {BRAND.phone}
            </a>
            <a
              href={BRAND.social[1].href}
              target="_blank"
              rel="noreferrer"
              className="hidden text-[#b7d6c2] hover:text-white sm:inline"
            >
              IG @greeno.ub
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-[#d8e2d2] bg-white p-1 shadow-sm">
            <Image
              src={BRAND.logoUrl}
              alt={BRAND.fullName}
              fill
              sizes="40px"
              className="object-contain p-0.5"
            />
          </div>
          <div>
            <div className="text-lg font-extrabold tracking-tight text-[#132a1e]">
              {BRAND.name}
            </div>
            <div className="text-[11px] font-medium text-[#4a6856]">
              Health Food Cafe &amp; Juice Bar
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href.split('?')[0] && !item.href.includes('?');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-[#132a1e] text-white'
                    : 'text-[#214231] hover:bg-[#e5efe0]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#c9d9c1] bg-white px-3 py-2 text-xs font-bold text-[#132a1e] transition hover:bg-[#ebf1e6]"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 text-[#2d7a4f]" />
            {locale === 'mn' ? 'EN' : 'MN'}
          </button>

          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex items-center gap-2 rounded-full bg-[#2d7a4f] px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-[#215e3b]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">
              {locale === 'mn' ? 'Сагс' : 'Cart'}
            </span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-xs font-extrabold text-[#132a1e]">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile navigation strip */}
      <div className="flex gap-1 overflow-x-auto border-t border-[#e1eadc] px-4 py-2 lg:hidden">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#132a1e] ring-1 ring-[#d8e2d2]"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </header>
  );
}
