'use client';

import { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, CategorySlug, PRODUCTS, Product } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ProductCard';
import { ProductModal } from '@/components/ProductModal';

function ProductsCatalogContent() {
  const { locale } = useStore();
  const searchParams = useSearchParams();
  const initialCat = (searchParams.get('category') as CategorySlug) || 'all';

  const [category, setCategory] = useState<CategorySlug>(
    CATEGORIES.some((c) => c.slug === initialCat) ? initialCat : 'all',
  );
  const [fulfillment, setFulfillment] = useState<'all' | 'delivery' | 'pickup'>('all');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (fulfillment === 'delivery' && p.pickupOnly) return false;
      if (fulfillment === 'pickup' && !p.pickupOnly) return false;
      if (q) {
        const hay = `${p.name.mn} ${p.name.en} ${p.sku} ${p.description.mn} ${p.description.en}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceMnt - b.priceMnt;
      if (sortBy === 'price-desc') return b.priceMnt - a.priceMnt;
      return Number(b.featured) - Number(a.featured);
    });
  }, [category, fulfillment, query, sortBy]);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6">
      <div className="rounded-3xl border border-[#d8e2d2] bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-bold uppercase tracking-wider text-[#2d7a4f]">
          GREENO CATALOG · GREENO.MN
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-[#132a1e]">
          {locale === 'mn' ? 'Детокс & Жүүсний хөтөлбөрүүд' : 'Detox & Cold-Pressed Juice Programs'}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#4a6555]">
          {locale === 'mn'
            ? '3, 5, 6 өдрийн Detox-Life суперфүүд болон хүйтэн шахалтын жүүсний багцууд. 5–6 өдрийн хөтөлбөр УБ хотод үнэгүй хүргэлттэй.'
            : 'Browse 3, 5, and 6-day Detox-Life superfood and cold-pressed juice programs. 5–6 day plans qualify for free Ulaanbaatar delivery.'}
        </p>

        {/* Controls */}
        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setCategory(cat.slug)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  category === cat.slug
                    ? 'bg-[#132a1e] text-white'
                    : 'bg-[#ebf1e6] text-[#1d3f2d] hover:bg-[#dce7d4]'
                }`}
              >
                {cat.name[locale]}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:w-64 sm:flex-none">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5c7a68]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={locale === 'mn' ? 'Хөтөлбөр хайх...' : 'Search programs...'}
                className="w-full rounded-xl border border-[#cfdcca] bg-[#f8faf7] py-2 pl-9 pr-3 text-sm text-[#132a1e] outline-none focus:border-[#2d7a4f]"
              />
            </div>

            <div className="inline-flex items-center gap-1 rounded-xl border border-[#cfdcca] bg-[#f8faf7] p-1 text-xs font-semibold">
              {(['all', 'delivery', 'pickup'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setFulfillment(mode)}
                  className={`rounded-lg px-2.5 py-1.5 transition ${
                    fulfillment === mode
                      ? 'bg-[#2d7a4f] text-white'
                      : 'text-[#31503f] hover:bg-[#e7efe2]'
                  }`}
                >
                  {mode === 'all'
                    ? locale === 'mn'
                      ? 'Бүгд'
                      : 'All'
                    : mode === 'delivery'
                      ? locale === 'mn'
                        ? 'Хүргэлттэй'
                        : 'Delivery'
                      : locale === 'mn'
                        ? 'Заалаар'
                        : 'Pickup'}
                </button>
              ))}
            </div>

            <label className="inline-flex items-center gap-1.5 rounded-xl border border-[#cfdcca] bg-[#f8faf7] px-3 py-2 text-xs font-semibold text-[#132a1e]">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#2d7a4f]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="bg-transparent outline-none"
              >
                <option value="featured">
                  {locale === 'mn' ? 'Онцлох' : 'Featured'}
                </option>
                <option value="price-asc">
                  {locale === 'mn' ? 'Үнэ өсөхөөр' : 'Price: Low to High'}
                </option>
                <option value="price-desc">
                  {locale === 'mn' ? 'Үнэ буурахаар' : 'Price: High to Low'}
                </option>
              </select>
            </label>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-[#d8e2d2] bg-white p-12 text-center">
          <p className="text-base font-bold text-[#132a1e]">
            {locale === 'mn' ? 'Тохирох хөтөлбөр олдсонгүй.' : 'No matching programs found.'}
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setSelectedProduct}
            />
          ))}
        </div>
      )}

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-4 py-16 text-center text-sm text-[#4a6555]">
          Loading Greeno catalog...
        </div>
      }
    >
      <ProductsCatalogContent />
    </Suspense>
  );
}
