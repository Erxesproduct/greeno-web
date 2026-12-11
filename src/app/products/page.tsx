'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, Tag } from 'lucide-react';
import { CATEGORIES, CategorySlug, PRODUCTS, Product } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ProductCard';
import { ProductModal } from '@/components/ProductModal';

function ProductsCatalogContent() {
  const { locale } = useStore();
  const searchParams = useSearchParams();
  const paramCat = (searchParams.get('category') as CategorySlug) || 'all';
  const paramSale = searchParams.get('sale') === 'true';

  const [category, setCategory] = useState<CategorySlug>(
    paramCat === 'all' || CATEGORIES.some((c) => c.slug === paramCat) ? paramCat : 'all',
  );
  const [onlyDeals, setOnlyDeals] = useState<boolean>(paramSale);
  const [query, setQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    setCategory(
      paramCat === 'all' || CATEGORIES.some((c) => c.slug === paramCat) ? paramCat : 'all',
    );
    setOnlyDeals(paramSale);
  }, [paramCat, paramSale]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (onlyDeals && !(p.originalPriceMnt && p.originalPriceMnt > p.priceMnt)) return false;
      if (q) {
        const hay = `${p.name.mn} ${p.name.en} ${p.description.mn} ${p.description.en}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [category, onlyDeals, query]);

  return (
    <div className="mx-auto max-w-[1560px] px-4 py-8 sm:px-8 lg:px-10">
      <div className="flex flex-col gap-4 rounded-3xl border border-[#d8e2d2] bg-white p-6 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-[#132a1e] sm:text-3xl">
            {onlyDeals
              ? locale === 'mn'
                ? 'Хямдралтай бүтээгдэхүүн'
                : 'Discounted Items'
              : locale === 'mn'
                ? 'Бүх бүтээгдэхүүн'
                : 'All Products'}
          </h1>
          <p className="mt-1 text-xs text-[#567462]">
            {filtered.length} {locale === 'mn' ? 'бүтээгдэхүүн' : 'items'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:w-64 sm:flex-none">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5c7a68]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={locale === 'mn' ? 'Хайх...' : 'Search...'}
              className="w-full rounded-full border border-[#cfdcca] bg-[#f8faf7] py-2 pl-9 pr-4 text-sm text-[#132a1e] outline-none focus:border-[#2d7a4f]"
            />
          </div>

          <button
            type="button"
            onClick={() => setOnlyDeals((prev) => !prev)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
              onlyDeals
                ? 'bg-[#e08a2b] text-white'
                : 'border border-[#cfdcca] bg-[#f8faf7] text-[#132a1e] hover:bg-[#ebf1e6]'
            }`}
          >
            <Tag className="h-3.5 w-3.5" />
            {locale === 'mn' ? 'Хямдралтай' : 'Deals'}
          </button>
        </div>
      </div>

      {/* Category filter bar */}
      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCategory('all')}
          className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
            category === 'all'
              ? 'bg-[#132a1e] text-white'
              : 'bg-white text-[#132a1e] ring-1 ring-[#d8e2d2] hover:bg-[#ebf1e6]'
          }`}
        >
          {locale === 'mn' ? 'Бүгд' : 'All'}
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => setCategory(cat.slug)}
            className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
              category === cat.slug
                ? 'bg-[#132a1e] text-white'
                : 'bg-white text-[#132a1e] ring-1 ring-[#d8e2d2] hover:bg-[#ebf1e6]'
            }`}
          >
            {cat.name[locale]}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-[#d8e2d2] bg-white p-12 text-center">
          <p className="text-base font-bold text-[#132a1e]">
            {locale === 'mn' ? 'Тохирох бүтээгдэхүүн олдсонгүй.' : 'No matching items found.'}
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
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
        <div className="mx-auto max-w-[1560px] px-4 py-16 text-center text-sm text-[#4a6555]">
          Loading...
        </div>
      }
    >
      <ProductsCatalogContent />
    </Suspense>
  );
}
