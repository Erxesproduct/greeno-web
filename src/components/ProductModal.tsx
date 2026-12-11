'use client';

import { useState } from 'react';
import { X, ShoppingBag, CheckCircle2, Plus, Minus } from 'lucide-react';
import { Product, getDiscountPercent } from '@/data/catalog';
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
  const discount = getDiscountPercent(product);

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
          className="absolute right-4 top-4 z-10 cursor-pointer rounded-full bg-white/90 p-2 text-[#132a1e] shadow-md hover:bg-[#ebf1e6]"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="bg-[#f2f6ef] p-5">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeImage}
              alt={product.name[locale]}
              className="h-full w-full object-cover"
            />
            {discount && (
              <span className="absolute left-3 top-3 rounded-full bg-[#e08a2b] px-3 py-1 text-xs font-extrabold text-white">
                -{discount}%
              </span>
            )}
          </div>
          {images.length > 1 && (
            <div className="mt-3 grid grid-cols-5 gap-2">
              {images.map((url, idx) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`relative aspect-square cursor-pointer overflow-hidden rounded-xl border-2 transition ${
                    idx === selectedImageIdx
                      ? 'border-[#2d7a4f] ring-2 ring-[#2d7a4f]/25'
                      : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={url}
                    alt={`${product.name[locale]} ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col p-6">
          <h2 className="text-2xl font-extrabold leading-tight text-[#132a1e]">
            {product.name[locale]}
          </h2>

          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="text-2xl font-extrabold text-[#2d7a4f]">
              {formatMNT(product.priceMnt)}
            </span>
            {product.originalPriceMnt && (
              <span className="text-sm text-slate-400 line-through">
                {formatMNT(product.originalPriceMnt)}
              </span>
            )}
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

          <div className="mt-auto flex items-center gap-3 pt-6">
            <div className="inline-flex items-center rounded-xl border border-[#d0dcc9] bg-[#f8faf7]">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="cursor-pointer px-3 py-2.5 text-[#132a1e] hover:bg-[#e8f0e4]"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-8 text-center text-sm font-bold">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="cursor-pointer px-3 py-2.5 text-[#132a1e] hover:bg-[#e8f0e4]"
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
              className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2d7a4f] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#215e3b]"
            >
              <ShoppingBag className="h-4 w-4" />
              {locale === 'mn' ? 'Сагслах' : 'Add to Cart'} ·{' '}
              {formatMNT(product.priceMnt * qty)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
