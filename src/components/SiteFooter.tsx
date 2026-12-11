'use client';

import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail, Recycle, ExternalLink } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { useStore } from '@/context/StoreContext';

export function SiteFooter() {
  const { locale } = useStore();

  return (
    <footer className="mt-20 border-t border-[#234734] bg-[#132a1e] text-[#dcebe1]">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative h-11 w-11 overflow-hidden rounded-xl bg-white p-1">
              <Image
                src={BRAND.logoUrl}
                alt={BRAND.fullName}
                fill
                sizes="44px"
                className="object-contain p-0.5"
              />
            </div>
            <div>
              <div className="text-lg font-extrabold text-white">{BRAND.name}</div>
              <div className="text-xs text-[#9bc4aa]">Health Food Cafe &amp; Juice Bar</div>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-[#b9d4c2]">
            {BRAND.tagline[locale]}
          </p>
          <div className="flex items-start gap-2 rounded-xl border border-[#28533c] bg-[#193727] p-3 text-xs text-[#c7e4d0]">
            <Recycle className="mt-0.5 h-4 w-4 shrink-0 text-[#58c486]" />
            <span>{BRAND.bottleReturnNote[locale]}</span>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#7ee2a8]">
            {locale === 'mn' ? 'Цэс & Хөтөлбөр' : 'Catalog'}
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/products" className="hover:text-white">
                {locale === 'mn' ? 'Бүх хөтөлбөр' : 'All Programs'}
              </Link>
            </li>
            <li>
              <Link href="/products?category=detox-life" className="hover:text-white">
                DETOX-LIFE Superfood Detox
              </Link>
            </li>
            <li>
              <Link href="/products?category=juice-program" className="hover:text-white">
                {locale === 'mn' ? 'Хүйтэн шахалтын жүүсний хөтөлбөр' : 'Cold-Pressed Juice Programs'}
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white">
                {locale === 'mn' ? 'Хүргэлт & Төлбөрийн нөхцөл' : 'Delivery & Payment Policy'}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#7ee2a8]">
            {locale === 'mn' ? 'Кафегийн хаяг' : 'Flagship Cafe'}
          </h3>
          <div className="mt-4 space-y-3 text-sm text-[#c5decd]">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#58c486]" />
              <span>{BRAND.stores[0].address[locale]}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#58c486]" />
              <a href={`tel:${BRAND.phone.replace(/-/g, '')}`} className="hover:text-white">
                {BRAND.phone}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#58c486]" />
              <a href={`mailto:${BRAND.email}`} className="hover:text-white">
                {BRAND.email}
              </a>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#7ee2a8]">
            {locale === 'mn' ? 'Албан ёсны сувгууд' : 'Official Channels'}
          </h3>
          <div className="mt-4 space-y-2.5">
            {BRAND.social.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#28533c] bg-[#193727] px-3.5 py-2.5 text-sm font-medium text-white transition hover:border-[#58c486]"
              >
                <span>
                  {s.label} · <span className="text-[#9bc4aa]">{s.handle}</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-[#7ee2a8]" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-[#234734]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-[#8eb49d] sm:px-6">
          <span>© 2026 {BRAND.fullName}. All rights reserved.</span>
          <span>Powered by erxes 3.0 · QPay · Mongolian eBarimt</span>
        </div>
      </div>
    </footer>
  );
}
