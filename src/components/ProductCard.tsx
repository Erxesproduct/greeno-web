'use client';

import { ShoppingBag, Eye } from 'lucide-react';
import { Product, getDiscountPercent } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { formatMNT } from '@/lib/erxes';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { locale, addToCart } = useStore();
  const discount = getDiscountPercent(product);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#d8e2d2] bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-md">
      <div
        onClick={() => onQuickView(product)}
        className="relative aspect-[4/3.6] cursor-pointer overflow-hidden bg-[#ebf1e6]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name[locale]}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />

        {discount && (
          <span className="absolute left-3 top-3 rounded-full bg-[#e08a2b] px-2.5 py-0.5 text-[11px] font-extrabold text-white shadow-xs">
            -{discount}%
          </span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="absolute right-3 top-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#132a1e] shadow-xs transition hover:bg-[#132a1e] hover:text-white"
          aria-label={locale === 'mn' ? 'Дэлгэрэнгүй' : 'Quick view'}
        >
          <Eye className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3
          onClick={() => onQuickView(product)}
          className="line-clamp-2 cursor-pointer text-sm font-bold text-[#132a1e] group-hover:text-[#2d7a4f]"
        >
          {product.name[locale]}
        </h3>

        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <div>
            <p className="text-base font-extrabold text-[#132a1e]">
              {formatMNT(product.priceMnt)}
            </p>
            {product.originalPriceMnt && (
              <p className="text-xs text-slate-400 line-through">
                {formatMNT(product.originalPriceMnt)}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#132a1e] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#2d7a4f]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            {locale === 'mn' ? 'Сагслах' : 'Add'}
          </button>
        </div>
      </div>
    </article>
  );
}
