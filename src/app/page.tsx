'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Leaf,
  Droplets,
  Recycle,
  MapPin,
  Clock,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { BRAND } from '@/data/brand';
import { CATEGORIES, PRODUCTS, Product } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ProductCard';
import { ProductModal } from '@/components/ProductModal';

export default function HomePage() {
  const { locale } = useStore();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const featuredProducts = PRODUCTS.filter((p) => p.featured);
  const displayCategories = CATEGORIES.filter((c) => c.slug !== 'all');

  return (
    <div className="space-y-16 pb-10">
      {/* Hero Bento Showcase */}
      <section className="mx-auto max-w-[1440px] px-4 pt-6 sm:px-6">
        <div className="gr-hero-surface relative overflow-hidden rounded-3xl border border-[#234734] text-white shadow-xl">
          <div className="gr-hero-grid pointer-events-none absolute inset-0" />
          <div className="relative grid gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:p-12">
            <div className="space-y-6 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#3a7554] bg-[#193b29]/90 px-3.5 py-1.5 text-xs font-bold text-[#9df0be]">
                <Sparkles className="h-3.5 w-3.5" />
                {locale === 'mn'
                  ? 'Улаанбаатарын анхдагч хүйтэн шахалтын жүүс & детокс кафе'
                  : 'Ulaanbaatar’s Cold-Pressed Juice & Superfood Detox Cafe'}
              </div>

              <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                {locale === 'mn' ? (
                  <>
                    Байгалийн цэвэр эрч хүч —{' '}
                    <span className="text-[#7ee2a8]">Detox-Life</span> &amp;{' '}
                    <span className="text-[#f3b566]">Хүйтэн шахалтын жүүс</span>
                  </>
                ) : (
                  <>
                    Pure Plant Vitality —{' '}
                    <span className="text-[#7ee2a8]">Superfood Detox</span> &amp;{' '}
                    <span className="text-[#f3b566]">Cold-Pressed Juices</span>
                  </>
                )}
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-[#cce2d3] sm:text-base">
                {BRAND.description[locale]}
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2d7a4f] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#389460]"
                >
                  {locale === 'mn' ? 'Хөтөлбөр сонгох' : 'Explore Programs'}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-[#4a7f61] bg-[#163626]/80 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#1f4833]"
                >
                  <MapPin className="h-4 w-4 text-[#7ee2a8]" />
                  {locale === 'mn' ? 'Өглөөний гудамж кафе' : 'Visit Morning St. Cafe'}
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="rounded-2xl border border-[#2c5940] bg-[#153123]/80 p-3.5">
                  <div className="text-xl font-extrabold text-[#7ee2a8]">100%</div>
                  <div className="mt-0.5 text-xs text-[#b9d4c2]">
                    {locale === 'mn' ? 'Байгалийн шинэ орц' : 'Natural Cold-Pressed'}
                  </div>
                </div>
                <div className="rounded-2xl border border-[#2c5940] bg-[#153123]/80 p-3.5">
                  <div className="text-xl font-extrabold text-[#f3b566]">3–6</div>
                  <div className="mt-0.5 text-xs text-[#b9d4c2]">
                    {locale === 'mn' ? 'Өдрийн детокс хөтөлбөр' : 'Day Cleanse Plans'}
                  </div>
                </div>
                <div className="rounded-2xl border border-[#2c5940] bg-[#153123]/80 p-3.5">
                  <div className="text-xl font-extrabold text-white">QPay</div>
                  <div className="mt-0.5 text-xs text-[#b9d4c2]">
                    {locale === 'mn' ? 'Шууд eBarimt-тэй' : 'Instant eBarimt'}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Bento Collage using real greeno.mn banners */}
            <div className="grid grid-cols-2 gap-3 lg:col-span-6">
              <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-2xl border border-white/15 bg-[#193b29]">
                <Image
                  src={BRAND.banners[0]}
                  alt="Greeno Cold-Pressed Juice & Detox"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 640px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 bg-[#193b29]">
                <Image
                  src={BRAND.banners[1]}
                  alt="Greeno Superfood Detox"
                  fill
                  sizes="(max-width: 1024px) 50vw, 310px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 bg-[#193b29]">
                <Image
                  src={BRAND.banners[2]}
                  alt="Greeno Health Food Cafe"
                  fill
                  sizes="(max-width: 1024px) 50vw, 310px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Spotlight */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#2d7a4f]">
              {locale === 'mn' ? 'АНГИЛАЛ' : 'PROGRAM CATEGORIES'}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#132a1e] sm:text-3xl">
              {locale === 'mn'
                ? 'Өөрт тохирох эрүүл хөтөлбөрөө сонгоорой'
                : 'Choose Your Cleanse & Juice Program'}
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2d7a4f] hover:underline"
          >
            {locale === 'mn' ? 'Бүх бүтээгдэхүүн үзэх' : 'View Full Catalog'}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {displayCategories.map((cat) => {
            const count = PRODUCTS.filter((p) => p.category === cat.slug).length;
            return (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className="group relative flex min-h-[220px] overflow-hidden rounded-3xl border border-[#d8e2d2] bg-[#132a1e] p-6 text-white shadow-sm transition hover:shadow-xl"
              >
                <Image
                  src={cat.image}
                  alt={cat.name[locale]}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover opacity-55 transition duration-500 group-hover:scale-105 group-hover:opacity-65"
                />
                <div className="relative z-10 mt-auto flex w-full items-end justify-between gap-4">
                  <div className="max-w-md">
                    <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur-sm">
                      {count} {locale === 'mn' ? 'хөтөлбөр' : 'programs'}
                    </span>
                    <h3 className="mt-2 text-2xl font-extrabold">{cat.name[locale]}</h3>
                    <p className="mt-1 text-sm text-[#e4f2e8]">{cat.description[locale]}</p>
                  </div>
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#132a1e] transition group-hover:bg-[#7ee2a8]">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Programs */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#2d7a4f]">
              {locale === 'mn' ? 'ОНЦЛОХ БАГЦУУД' : 'FEATURED PROGRAMS'}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#132a1e] sm:text-3xl">
              {locale === 'mn' ? 'Хамгийн эрэлттэй детокс & жүүс' : 'Bestselling Detox & Juice Sets'}
            </h2>
          </div>
          <Link
            href="/products"
            className="rounded-full border border-[#c9d9c1] bg-white px-4 py-2 text-xs font-bold text-[#132a1e] transition hover:bg-[#ebf1e6]"
          >
            {locale === 'mn' ? `Нийт ${PRODUCTS.length} хөтөлбөр →` : `All ${PRODUCTS.length} Programs →`}
          </Link>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setSelectedProduct}
            />
          ))}
        </div>
      </section>

      {/* Greeno Promise Band */}
      <section className="gr-band-sage border-y border-[#d8e2d2] py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#d8e2d2] bg-white p-6 shadow-sm">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#e6f5ec] text-[#2d7a4f]">
                <Droplets className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-[#132a1e]">
                {locale === 'mn' ? 'Өдөр бүр шинэхэн хүйтэн шахалт' : 'Pressed Fresh Every Morning'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#486353]">
                {locale === 'mn'
                  ? 'Ногоо, жимсний витамин, ферментийг алдагдуулахгүйгээр хүйтэн шахалтын технологиор өдөр бүр шинээр бэлтгэнэ.'
                  : 'Cold-pressed daily to preserve live enzymes, vitamins, and phytonutrients with zero added sugar.'}
              </p>
            </div>

            <div className="rounded-2xl border border-[#d8e2d2] bg-white p-6 shadow-sm">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff3e4] text-[#c77216]">
                <Recycle className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-[#132a1e]">
                {locale === 'mn' ? 'Шилэн сав буцаан авах эко соёл' : 'Eco Glass Bottle Return'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#486353]">
                {BRAND.bottleReturnNote[locale]}
              </p>
            </div>

            <div className="rounded-2xl border border-[#d8e2d2] bg-white p-6 shadow-sm">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f0ff] text-[#244e99]">
                <Clock className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-[#132a1e]">
                {locale === 'mn' ? 'УБ хотын төлөвлөгөөт хүргэлт' : 'Scheduled UB Delivery'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#486353]">
                {locale === 'mn'
                  ? 'СХД, СБД, БЗД, ХУД Зайсан чиглэлд хүргэнэ. Хаяг өөрчлөх бол тухайн өдрийн 19:00 цагаас өмнө мэдэгдээрэй.'
                  : 'Serving SKD, SBD, BZD, and HUD Zaisan. Notify us before 19:00 for next-day delivery address updates.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Broadcasts & Official Channels */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2d7a4f]">
          <Leaf className="h-4 w-4" />
          {locale === 'mn' ? 'МЭДЭЭЛЭЛ & АЛБАН ЁСНЫ СУВГУУД' : 'UPDATES & CHANNELS'}
        </div>
        <div className="mt-4 grid gap-5 lg:grid-cols-3">
          {BRAND.broadcasts.map((item) => (
            <div
              key={item.id}
              className="flex flex-col rounded-2xl border border-[#d8e2d2] bg-white p-6 shadow-sm"
            >
              <span className="w-fit rounded-full bg-[#ebf1e6] px-3 py-1 text-[11px] font-bold text-[#1f603c]">
                {item.tag[locale]}
              </span>
              <h3 className="mt-3 text-lg font-extrabold text-[#132a1e]">
                {item.title[locale]}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4a6555]">
                {item.summary[locale]}
              </p>
              {item.external ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#2d7a4f] hover:underline"
                >
                  {item.cta[locale]}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <Link
                  href={item.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#2d7a4f] hover:underline"
                >
                  {item.cta[locale]}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
