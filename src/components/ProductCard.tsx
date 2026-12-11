'use client';

import Image from 'next/image';
import { ShoppingBag, Eye, Truck, Store } from 'lucide-react';
import { Product } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { formatMNT } from '@/lib/erxes';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { locale, addToCart } = useStore();

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#d8e2d2] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div
        onClick={() => onQuickView(product)}
        className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#ebf1e6]"
      >
        <Image
          src={product.image}
          alt={product.name[locale]}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-[#132a1e]/90 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
            {product.durationDays} {locale === 'mn' ? 'ӨДӨР' : 'DAYS'}
          </span>
          {product.pickupOnly ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#e08a2b] px-2.5 py-1 text-[11px] font-bold text-white">
              <Store className="h-3 w-3" />
              {locale === 'mn' ? 'Заалаар авах' : 'Cafe Pickup'}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#2d7a4f] px-2.5 py-1 text-[11px] font-bold text-white">
              <Truck className="h-3 w-3" />
              {locale === 'mn' ? 'Хүргэлттэй' : 'Delivery'}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[#132a1e] opacity-0 shadow-sm transition group-hover:opacity-100"
        >
          <Eye className="h-3.5 w-3.5" />
          {locale === 'mn' ? 'Дэлгэрэнгүй' : 'Details'}
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wide text-[#4f725d]">
          <span>
            {product.category === 'detox-life' ? 'Detox-Life' : locale === 'mn' ? 'Жүүсний хөтөлбөр' : 'Juice Program'}
          </span>
          <span>SKU: {product.sku}</span>
        </div>

        <h3
          onClick={() => onQuickView(product)}
          className="mt-1.5 cursor-pointer text-base font-extrabold leading-snug text-[#132a1e] group-hover:text-[#2d7a4f]"
        >
          {product.name[locale]}
        </h3>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#4f6758]">
          {product.shortNote[locale]}
        </p>

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div>
            <div className="text-lg font-extrabold text-[#132a1e]">
              {formatMNT(product.priceMnt)}
            </div>
            <div className="text-[11px] text-[#557461]">
              {locale === 'mn' ? `Үлдэгдэл: ${product.stock} багц` : `In stock: ${product.stock}`}
            </div>
          </div>

          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#2d7a4f] px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-[#215e3b]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            {locale === 'mn' ? 'Сагслах' : 'Add'}
          </button>
        </div>
      </div>
    </article>
  );
}
