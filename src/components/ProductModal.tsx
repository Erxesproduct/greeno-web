'use client';

import { useState } from 'react';
import Image from 'next/image';
import { X, ShoppingBag, CheckCircle2, Truck, Store, Recycle, Plus, Minus } from 'lucide-react';
import { Product } from '@/data/catalog';
import { BRAND } from '@/data/brand';
import { useStore } from '@/context/StoreContext';
import { formatMNT } from '@/lib/erxes';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const { locale, addToCart } = useStore();
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const images = product.gallery.length > 0 ? product.gallery : [product.image];
  const activeImage = images[selectedImageIdx] ?? images[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d1f15]/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#d8e2d2] bg-white shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-[#132a1e] shadow-md hover:bg-[#ebf1e6]"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Gallery */}
        <div className="bg-[#f2f6ef] p-5">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-white">
            <Image
              src={activeImage}
              alt={product.name[locale]}
              fill
              sizes="(max-width: 768px) 100vw, 420px"
              className="object-cover"
            />
          </div>
          {images.length > 1 && (
            <div className="mt-3 grid grid-cols-5 gap-2">
              {images.map((url, idx) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`relative aspect-square overflow-hidden rounded-xl border-2 transition ${
                    idx === selectedImageIdx
                      ? 'border-[#2d7a4f] ring-2 ring-[#2d7a4f]/25'
                      : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <Image
                    src={url}
                    alt={`${product.name[locale]} ${idx + 1}`}
                    fill
                    sizes="72px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#132a1e] px-2.5 py-1 text-[11px] font-bold text-white">
              {product.durationDays} {locale === 'mn' ? 'ӨДРИЙН ХӨТӨЛБӨР' : 'DAY PROGRAM'}
            </span>
            {product.pickupOnly ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#fff3e4] px-2.5 py-1 text-[11px] font-bold text-[#a85e10]">
                <Store className="h-3 w-3" />
                {locale === 'mn' ? 'Заалаар авах' : 'Cafe Pickup Only'}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#e6f5ec] px-2.5 py-1 text-[11px] font-bold text-[#1f603c]">
                <Truck className="h-3 w-3" />
                {locale === 'mn' ? 'УБ хүргэлттэй' : 'UB Delivery Available'}
              </span>
            )}
          </div>

          <h2 className="mt-3 text-2xl font-extrabold leading-tight text-[#132a1e]">
            {product.name[locale]}
          </h2>
          <div className="mt-1 text-xs font-medium text-[#567462]">
            SKU: {product.sku} · {locale === 'mn' ? `Үлдэгдэл: ${product.stock}` : `Stock: ${product.stock}`}
          </div>

          <div className="mt-4 text-2xl font-extrabold text-[#2d7a4f]">
            {formatMNT(product.priceMnt)}
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[#375142]">
            {product.description[locale]}
          </p>

          <ul className="mt-4 space-y-2">
            {product.highlights[locale].map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs text-[#223d2f]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2d7a4f]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#f2f6ef] p-3 text-xs text-[#31503f]">
            <Recycle className="mt-0.5 h-4 w-4 shrink-0 text-[#2d7a4f]" />
            <span>{BRAND.bottleReturnNote[locale]}</span>
          </div>

          <div className="mt-auto flex items-center gap-3 pt-6">
            <div className="inline-flex items-center rounded-xl border border-[#d0dcc9] bg-[#f8faf7]">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-3 py-2.5 text-[#132a1e] hover:bg-[#e8f0e4]"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-8 text-center text-sm font-bold">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="px-3 py-2.5 text-[#132a1e] hover:bg-[#e8f0e4]"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                addToCart(product, qty);
                onClose();
              }}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#2d7a4f] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#215e3b]"
            >
              <ShoppingBag className="h-4 w-4" />
              {locale === 'mn' ? 'Сагсанд хийх' : 'Add to Cart'} ·{' '}
              {formatMNT(product.priceMnt * qty)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
