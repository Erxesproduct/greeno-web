'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink, ShoppingBag, Radio, Sparkles } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { CATEGORIES, PRODUCTS, Product, getDiscountPercent } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ProductCard';
import { ProductModal } from '@/components/ProductModal';
import { formatMNT } from '@/lib/erxes';

const SPOTLIGHT_IDS = ['gr-juice-5day', 'gr-detox-5day-classic', 'gr-detox-7day'];

export default function HomePage() {
  const { locale, addToCart } = useStore();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  const spotlightProducts = SPOTLIGHT_IDS.map(
    (id) => PRODUCTS.find((p) => p.id === id) ?? PRODUCTS[0],
  );
  const heroProduct = spotlightProducts[spotlightIndex];
  const heroDiscount = getDiscountPercent(heroProduct);

  const discountedProducts = PRODUCTS.filter(
    (p) => p.originalPriceMnt && p.originalPriceMnt > p.priceMnt,
  ).slice(0, 10);

  return (
    <div>
      {/* Rich Hero Spotlight Bento */}
      <section className="mx-auto max-w-[1560px] px-4 pt-6 pb-8 sm:px-8 lg:px-10">
        <div className="gr-hero-surface relative overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl shadow-[#132a1e]/20">
          <div className="gr-hero-grid pointer-events-none absolute inset-0" />

          <div className="relative grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
            {/* Left Copy + Stats */}
            <div className="animate-gr-fade space-y-6 text-white lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-[#a9f0c5] backdrop-blur-xs">
                <Sparkles className="h-3.5 w-3.5 text-[#f3b566]" />
                Greeno · Health Food Cafe &amp; Juice Bar
              </span>

              <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl lg:leading-[1.08]">
                {locale === 'mn' ? (
                  <>
                    Өдөр бүр шинэхэн{' '}
                    <span className="text-[#7ee2a8]">хүйтэн шахалт</span> &amp;{' '}
                    <span className="text-[#f3b566]">суперфүүд детокс.</span>
                  </>
                ) : (
                  <>
                    Daily fresh{' '}
                    <span className="text-[#7ee2a8]">cold-pressed juices</span> &amp;{' '}
                    <span className="text-[#f3b566]">superfood detox.</span>
                  </>
                )}
              </h1>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2d7a4f] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#2d7a4f]/30 transition hover:bg-[#389460]"
                >
                  {locale === 'mn' ? 'Бүх бүтээгдэхүүн' : 'Shop All Products'}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/products?sale=true"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition hover:bg-white hover:text-[#132a1e]"
                >
                  {locale === 'mn' ? 'Хямдралтай бараа' : 'Discounted Items'}
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 backdrop-blur-xs">
                  <p className="text-xl font-extrabold text-white">{PRODUCTS.length}+</p>
                  <p className="text-[11px] text-[#c3ddd0]">
                    {locale === 'mn' ? 'Детокс & жүүс' : 'Detox & juices'}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 backdrop-blur-xs">
                  <p className="text-xl font-extrabold text-[#f3b566]">-18%</p>
                  <p className="text-[11px] text-[#c3ddd0]">
                    {locale === 'mn' ? 'Хүртэл хямдрал' : 'Max savings'}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 backdrop-blur-xs">
                  <p className="text-xl font-extrabold text-[#7ee2a8]">100%</p>
                  <p className="text-[11px] text-[#c3ddd0]">
                    {locale === 'mn' ? 'Байгалийн орц' : 'Natural produce'}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Interactive Spotlight Bento */}
            <div className="grid grid-cols-12 gap-3 lg:col-span-6">
              <div className="relative col-span-12 aspect-[4/4.2] overflow-hidden rounded-3xl bg-white shadow-xl sm:col-span-8">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={heroProduct.image}
                  alt={heroProduct.name[locale]}
                  className="h-full w-full object-cover transition duration-500"
                />
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3.5">
                  <span className="rounded-full bg-[#132a1e]/90 px-3 py-1 text-xs font-bold text-white backdrop-blur-xs">
                    GREENO
                  </span>
                  {heroDiscount && (
                    <span className="rounded-full bg-[#e08a2b] px-3 py-1 text-xs font-extrabold text-white shadow-sm">
                      -{heroDiscount}%
                    </span>
                  )}
                </div>

                <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-[#132a1e]/90 p-3.5 text-white backdrop-blur-md">
                  <p className="line-clamp-1 text-sm font-extrabold">
                    {heroProduct.name[locale]}
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-extrabold text-white">
                        {formatMNT(heroProduct.priceMnt)}
                      </span>
                      {heroProduct.originalPriceMnt && (
                        <span className="text-xs text-[#b8d4c4] line-through">
                          {formatMNT(heroProduct.originalPriceMnt)}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => addToCart(heroProduct)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#2d7a4f] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#389460]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      {locale === 'mn' ? 'Сагслах' : 'Add'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="col-span-12 grid grid-cols-3 gap-3 sm:col-span-4 sm:grid-cols-1">
                {spotlightProducts.map((item, idx) => {
                  const active = idx === spotlightIndex;
                  const disc = getDiscountPercent(item);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSpotlightIndex(idx)}
                      className={`group relative aspect-square cursor-pointer overflow-hidden rounded-2xl border-2 bg-white text-left transition sm:aspect-auto sm:h-full ${
                        active
                          ? 'border-[#7ee2a8] ring-2 ring-[#7ee2a8]/40'
                          : 'border-white/20 opacity-85 hover:opacity-100'
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.name[locale]}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#132a1e]/90 via-[#132a1e]/55 to-transparent p-2">
                        <p className="truncate text-[11px] font-bold text-white">
                          {item.name[locale]}
                        </p>
                        <p className="text-[10px] font-bold text-[#a9f0c5]">
                          {formatMNT(item.priceMnt)}
                          {disc ? ` · -${disc}%` : ''}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Category Shortcuts */}
      <section className="mx-auto max-w-[1560px] px-4 py-8 sm:px-8 lg:px-10">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-extrabold text-[#132a1e]">
            {locale === 'mn' ? 'Ангилал' : 'Categories'}
          </h2>
          <Link
            href="/products"
            className="text-sm font-bold text-[#2d7a4f] hover:text-[#132a1e]"
          >
            {locale === 'mn'
              ? `Бүх ${PRODUCTS.length} бүтээгдэхүүн →`
              : `All ${PRODUCTS.length} items →`}
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.category === cat.slug).length;
            return (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className="group overflow-hidden rounded-2xl border border-[#d8e2d2] bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-[#2d7a4f] hover:shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#ebf1e6]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cat.image}
                    alt={cat.name[locale]}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-3 text-center">
                  <p className="truncate text-sm font-extrabold text-[#132a1e] group-hover:text-[#2d7a4f]">
                    {cat.name[locale]}
                  </p>
                  <p className="text-xs text-[#648270]">{count}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Discounted Items Band */}
      <section className="gr-band-sage border-y border-[#d8e2d2] py-12">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-10">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#e08a2b]">
                {locale === 'mn' ? 'Онцгой хямдрал' : 'Special Offers'}
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#132a1e]">
                {locale === 'mn' ? 'Хямдралтай бүтээгдэхүүн' : 'Discounted Items'}
              </h2>
            </div>
            <Link
              href="/products?sale=true"
              className="text-sm font-bold text-[#132a1e] hover:text-[#2d7a4f]"
            >
              {locale === 'mn' ? 'Бүгдийг үзэх →' : 'View all deals →'}
            </Link>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
            {discountedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setSelectedProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Broadcast Band */}
      <section className="mx-auto max-w-[1560px] px-4 py-12 sm:px-8 lg:px-10">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2d7a4f]">
          <Radio className="h-4 w-4 text-[#e08a2b]" />
          {locale === 'mn' ? 'Зар & Мэдээлэл' : 'Broadcast'}
        </div>
        <h2 className="mt-1 text-2xl font-extrabold text-[#132a1e]">
          {locale === 'mn' ? 'Greeno Мэдээ & Урамшуулал' : 'Greeno News & Promos'}
        </h2>

        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {BRAND.broadcasts.map((item) => (
            <div
              key={item.id}
              className="flex flex-col rounded-2xl border border-[#d8e2d2] bg-white p-6 shadow-xs transition hover:border-[#2d7a4f] hover:shadow-md"
            >
              <span className="w-fit rounded-full bg-[#ebf1e6] px-3 py-1 text-[11px] font-extrabold text-[#1f603c]">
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
