'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowLeft,
  ArrowRight,
  Truck,
  Store,
  CheckCircle2,
  Recycle,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { BRAND } from '@/data/brand';
import { formatMNT } from '@/lib/erxes';
import {
  DELIVERY_ZONES,
  FREE_DELIVERY_THRESHOLD_MNT,
  OrderStatusKey,
  calculateDeliveryFee,
} from '@/data/delivery';
import {
  EBarimtReceipt,
  EBarimtSelection,
  buildEBarimtReceipt,
  isValidMongolianTin,
} from '@/lib/ebarimt';
import { EBarimtSelector } from '@/components/EBarimtSelector';
import { EBarimtReceiptCard } from '@/components/EBarimtReceiptCard';
import { QPayPanel } from '@/components/QPayPanel';
import { OrderStatusTracker } from '@/components/OrderStatusTracker';

type CheckoutStep = 'cart' | 'details' | 'payment' | 'receipt';

interface CompletedOrder {
  orderNumber: string;
  customerName: string;
  phone: string;
  zoneId: string;
  address: string;
  qpayInvoiceId: string;
  receipt: EBarimtReceipt;
  status: OrderStatusKey;
}

const STEP_ORDER: CheckoutStep[] = ['cart', 'details', 'payment', 'receipt'];

export function CartCheckoutDrawer() {
  const {
    locale,
    cart,
    cartCount,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartSubtotalMnt,
    hasPickupOnlyItem,
    isCartOpen,
    closeCart,
  } = useStore();

  const [step, setStep] = useState<CheckoutStep>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [zoneId, setZoneId] = useState<string>(DELIVERY_ZONES[0].id);
  const [address, setAddress] = useState('');
  const [ebarimt, setEBarimt] = useState<EBarimtSelection>({
    type: 'individual',
    orgTin: '',
    orgName: '',
  });
  const [draftOrderNumber, setDraftOrderNumber] = useState<string>('GR-20261211-1001');
  const [completedOrder, setCompletedOrder] = useState<CompletedOrder | null>(null);

  if (!isCartOpen) return null;

  const effectiveZoneId = hasPickupOnlyItem ? 'cafe-pickup' : zoneId;
  const deliveryFee = calculateDeliveryFee(effectiveZoneId, cartSubtotalMnt);
  const grandTotal = cartSubtotalMnt + deliveryFee;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD_MNT - cartSubtotalMnt);
  const freeProgressPct = Math.min(
    100,
    Math.round((cartSubtotalMnt / FREE_DELIVERY_THRESHOLD_MNT) * 100),
  );
  const isPickup = effectiveZoneId === 'cafe-pickup';
  const activeStepIdx = STEP_ORDER.indexOf(step);

  const canProceedToPayment =
    customerName.trim().length >= 2 &&
    phone.trim().length >= 8 &&
    (isPickup || address.trim().length >= 5) &&
    (ebarimt.type === 'individual' || isValidMongolianTin(ebarimt.orgTin));

  const startPaymentStep = () => {
    const suffix = String(Math.floor(1000 + Math.random() * 9000));
    setDraftOrderNumber(`GR-20261211-${suffix}`);
    setStep('payment');
  };

  const handleConfirmQPay = (invoiceId: string) => {
    const receipt = buildEBarimtReceipt({
      orderNumber: draftOrderNumber,
      selection: ebarimt,
      subtotalMnt: cartSubtotalMnt,
      deliveryFeeMnt: deliveryFee,
    });
    setCompletedOrder({
      orderNumber: draftOrderNumber,
      customerName: customerName.trim(),
      phone: phone.trim(),
      zoneId: effectiveZoneId,
      address: isPickup
        ? locale === 'mn'
          ? 'Өглөөний гудамж (М100) кафегаас авах'
          : 'Greeno Morning Street Cafe Pickup'
        : address.trim(),
      qpayInvoiceId: invoiceId,
      receipt,
      status: 'paid',
    });
    clearCart();
    setStep('receipt');
  };

  const handleClose = () => {
    if (step === 'receipt') {
      setStep('cart');
      setCompletedOrder(null);
    }
    closeCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0d1f15]/60 backdrop-blur-sm"
      onClick={handleClose}
    >
      <aside
        className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#d8e2d2] bg-[#132a1e] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#7ee2a8]" />
            <div>
              <h2 className="text-base font-extrabold">
                {step === 'cart' && (locale === 'mn' ? `Миний сагс (${cartCount})` : `Your Basket (${cartCount})`)}
                {step === 'details' && (locale === 'mn' ? 'Хүргэлт & eBarimt' : 'Delivery & eBarimt')}
                {step === 'payment' && (locale === 'mn' ? 'QPay төлбөр' : 'QPay Checkout')}
                {step === 'receipt' && (locale === 'mn' ? 'Захиалга баталгаажлаа' : 'Order Confirmed')}
              </h2>
              <p className="text-[11px] text-[#9bc4aa]">Greeno · erxes 3.0 Checkout</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="rounded-full p-2 text-[#b9d4c2] hover:bg-white/10 hover:text-white"
            aria-label="Close basket"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Stepper */}
        <div className="grid grid-cols-4 gap-1 border-b border-[#e2ebdd] bg-[#f6f8f4] px-5 py-2.5 text-[11px] font-bold">
          {[
            { key: 'cart', mn: '1. Сагс', en: '1. Cart' },
            { key: 'details', mn: '2. Хүргэлт', en: '2. Details' },
            { key: 'payment', mn: '3. QPay', en: '3. QPay' },
            { key: 'receipt', mn: '4. Баримт', en: '4. Receipt' },
          ].map((s, idx) => (
            <div
              key={s.key}
              className={`rounded-lg px-2 py-1 text-center ${
                idx === activeStepIdx
                  ? 'bg-[#2d7a4f] text-white'
                  : idx < activeStepIdx
                    ? 'bg-[#dceddf] text-[#1f603c]'
                    : 'text-[#6c8575]'
              }`}
            >
              {locale === 'mn' ? s.mn : s.en}
            </div>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {step === 'cart' && (
            <div className="space-y-4">
              {cart.length === 0 ? (
                <div className="py-16 text-center">
                  <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ebf1e6] text-[#2d7a4f]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <p className="mt-4 text-base font-extrabold text-[#132a1e]">
                    {locale === 'mn' ? 'Таны сагс хоосон байна' : 'Your basket is empty'}
                  </p>
                  <p className="mt-1 text-xs text-[#557461]">
                    {locale === 'mn'
                      ? 'Detox-Life болон хүйтэн шахалтын жүүсний хөтөлбөрүүдээс сонгоорой.'
                      : 'Explore our Detox-Life and cold-pressed juice programs.'}
                  </p>
                  <Link
                    href="/products"
                    onClick={handleClose}
                    className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#2d7a4f] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#215e3b]"
                  >
                    {locale === 'mn' ? 'Хөтөлбөр үзэх' : 'Browse Programs'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <>
                  {/* Free delivery progress */}
                  {!hasPickupOnlyItem && (
                    <div className="rounded-2xl border border-[#d8e2d2] bg-[#f4f8f2] p-3.5">
                      <div className="flex items-center justify-between text-xs font-bold text-[#132a1e]">
                        <span className="inline-flex items-center gap-1.5">
                          <Truck className="h-4 w-4 text-[#2d7a4f]" />
                          {remainingForFree === 0
                            ? locale === 'mn'
                              ? 'УБ хот дотор ҮНЭГҮЙ хүргэлттэй!'
                              : 'Unlocked FREE Ulaanbaatar delivery!'
                            : locale === 'mn'
                              ? `Үнэгүй хүргэлтэд ${formatMNT(remainingForFree)} дутуу`
                              : `Add ${formatMNT(remainingForFree)} for FREE UB delivery`}
                        </span>
                        <span className="text-[#2d7a4f]">{freeProgressPct}%</span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#dce7d4]">
                        <div
                          className="h-full rounded-full bg-[#2d7a4f] transition-all"
                          style={{ width: `${freeProgressPct}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {hasPickupOnlyItem && (
                    <div className="flex items-start gap-2 rounded-2xl border border-[#f2d7b5] bg-[#fff8ef] p-3.5 text-xs text-[#8a4d0c]">
                      <Store className="mt-0.5 h-4 w-4 shrink-0 text-[#c77216]" />
                      <span>
                        {locale === 'mn'
                          ? 'Таны сагсанд заалаар авах (3 өдрийн) хөтөлбөр орсон тул Өглөөний гудамжны Greeno кафегаас авах горим автоматаар сонгогдоно.'
                          : 'Your basket includes a 3-day cafe pickup-only program, so Morning Street Cafe pickup (0₮) will be applied.'}
                      </span>
                    </div>
                  )}

                  <ul className="space-y-3">
                    {cart.map(({ product, quantity }) => (
                      <li
                        key={product.id}
                        className="flex gap-3 rounded-2xl border border-[#dce6d7] bg-white p-3"
                      >
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#ebf1e6]">
                          <Image
                            src={product.image}
                            alt={product.name[locale]}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-bold leading-snug text-[#132a1e]">
                              {product.name[locale]}
                            </h3>
                            <button
                              type="button"
                              onClick={() => removeFromCart(product.id)}
                              className="text-[#7c9484] hover:text-red-600"
                              aria-label="Remove item"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="mt-0.5 text-xs font-bold text-[#2d7a4f]">
                            {formatMNT(product.priceMnt)}
                          </div>
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="inline-flex items-center rounded-lg border border-[#d0dcc9] bg-[#f8faf7]">
                              <button
                                type="button"
                                onClick={() => updateQuantity(product.id, quantity - 1)}
                                className="px-2 py-1 text-[#132a1e] hover:bg-[#e5efe0]"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="min-w-7 text-center text-xs font-bold">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(product.id, quantity + 1)}
                                className="px-2 py-1 text-[#132a1e] hover:bg-[#e5efe0]"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <span className="text-sm font-extrabold text-[#132a1e]">
                              {formatMNT(product.priceMnt * quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          )}

          {step === 'details' && (
            <div className="space-y-4">
              <div className="space-y-3 rounded-2xl border border-[#d8e2d2] bg-[#f8faf7] p-4">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#132a1e]">
                  {locale === 'mn' ? 'Захиалагчийн мэдээлэл' : 'Customer Details'}
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[11px] font-bold text-[#2f4d3c]">
                      {locale === 'mn' ? 'Нэр *' : 'Full Name *'}
                    </label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={locale === 'mn' ? 'Б. Болор' : 'Bolor B.'}
                      className="w-full rounded-xl border border-[#cfdcca] bg-white px-3 py-2 text-sm text-[#132a1e] outline-none focus:border-[#2d7a4f]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-bold text-[#2f4d3c]">
                      {locale === 'mn' ? 'Утасны дугаар *' : 'Phone Number *'}
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="88107957"
                      className="w-full rounded-xl border border-[#cfdcca] bg-white px-3 py-2 text-sm text-[#132a1e] outline-none focus:border-[#2d7a4f]"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery zone */}
              <div className="space-y-2.5 rounded-2xl border border-[#d8e2d2] bg-[#f8faf7] p-4">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#132a1e]">
                  {locale === 'mn' ? 'Хүргэлтийн бүс / Салбар' : 'Delivery Zone / Pickup'}
                </div>
                <div className="space-y-2">
                  {DELIVERY_ZONES.map((z) => {
                    const disabled = hasPickupOnlyItem && z.id !== 'cafe-pickup';
                    const fee = calculateDeliveryFee(z.id, cartSubtotalMnt);
                    const active = effectiveZoneId === z.id;
                    return (
                      <button
                        key={z.id}
                        type="button"
                        disabled={disabled}
                        onClick={() => setZoneId(z.id)}
                        className={`w-full rounded-xl border p-3 text-left transition ${
                          active
                            ? 'border-[#2d7a4f] bg-[#e9f5ee]'
                            : 'border-[#d0dcc9] bg-white hover:bg-[#f2f6ef]'
                        } ${disabled ? 'cursor-not-allowed opacity-45' : ''}`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-extrabold text-[#132a1e]">
                            {z.name[locale]}
                          </span>
                          <span className="text-xs font-extrabold text-[#2d7a4f]">
                            {fee === 0
                              ? locale === 'mn'
                                ? 'ҮНЭГҮЙ'
                                : 'FREE'
                              : formatMNT(fee)}
                          </span>
                        </div>
                        <div className="mt-0.5 text-[11px] text-[#4a6555]">
                          {z.districts[locale]}
                        </div>
                        <div className="mt-0.5 text-[10px] font-semibold text-[#5b7a67]">
                          {z.eta[locale]}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {!isPickup && (
                  <div className="pt-2">
                    <label className="mb-1 block text-[11px] font-bold text-[#2f4d3c]">
                      {locale === 'mn' ? 'Дэлгэрэнгүй хаяг *' : 'Delivery Address *'}
                    </label>
                    <textarea
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={
                        locale === 'mn'
                          ? 'Дүүрэг, хороо, байр, орц, давхар, тоот...'
                          : 'District, khoroo, building, entrance, apartment...'
                      }
                      className="w-full rounded-xl border border-[#cfdcca] bg-white px-3 py-2 text-sm text-[#132a1e] outline-none focus:border-[#2d7a4f]"
                    />
                  </div>
                )}
              </div>

              <EBarimtSelector locale={locale} value={ebarimt} onChange={setEBarimt} />
            </div>
          )}

          {step === 'payment' && (
            <QPayPanel
              locale={locale}
              orderNumber={draftOrderNumber}
              amountMnt={grandTotal}
              onPaymentConfirmed={handleConfirmQPay}
            />
          )}

          {step === 'receipt' && completedOrder && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-[#b9dfc7] bg-[#edf8f1] p-4 text-center">
                <CheckCircle2 className="mx-auto h-9 w-9 text-[#2d7a4f]" />
                <h3 className="mt-2 text-lg font-extrabold text-[#132a1e]">
                  {locale === 'mn' ? 'Захиалга амжилттай баталгаажлаа!' : 'Order Confirmed!'}
                </h3>
                <p className="mt-1 text-xs text-[#3b5c49]">
                  {completedOrder.customerName} · {completedOrder.phone} · {completedOrder.address}
                </p>
              </div>

              <EBarimtReceiptCard
                locale={locale}
                orderNumber={completedOrder.orderNumber}
                receipt={completedOrder.receipt}
              />

              <OrderStatusTracker
                locale={locale}
                currentStatus={completedOrder.status}
                onAdvanceStatus={(next) =>
                  setCompletedOrder((prev) => (prev ? { ...prev, status: next } : prev))
                }
              />

              <div className="flex items-start gap-2 rounded-xl bg-[#f4f8f2] p-3 text-xs text-[#3b5948]">
                <Recycle className="mt-0.5 h-4 w-4 shrink-0 text-[#2d7a4f]" />
                <span>{BRAND.bottleReturnNote[locale]}</span>
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        {step === 'cart' && cart.length > 0 && (
          <div className="border-t border-[#d8e2d2] bg-[#f8faf7] p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-[#4a6555]">
                {locale === 'mn' ? 'Нийт дүн' : 'Subtotal'}
              </span>
              <span className="text-xl font-extrabold text-[#132a1e]">
                {formatMNT(cartSubtotalMnt)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setStep('details')}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#2d7a4f] py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#215e3b]"
            >
              {locale === 'mn' ? 'Хүргэлт & eBarimt сонгох' : 'Continue to Delivery & eBarimt'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {step === 'details' && (
          <div className="border-t border-[#d8e2d2] bg-[#f8faf7] p-5">
            <div className="mb-3 space-y-1 text-xs text-[#4a6555]">
              <div className="flex justify-between">
                <span>{locale === 'mn' ? 'Барааны дүн' : 'Subtotal'}</span>
                <span className="font-bold text-[#132a1e]">{formatMNT(cartSubtotalMnt)}</span>
              </div>
              <div className="flex justify-between">
                <span>{locale === 'mn' ? 'Хүргэлт' : 'Delivery'}</span>
                <span className="font-bold text-[#2d7a4f]">
                  {deliveryFee === 0
                    ? locale === 'mn'
                      ? 'ҮНЭГҮЙ'
                      : 'FREE'
                    : formatMNT(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between pt-1 text-sm font-extrabold text-[#132a1e]">
                <span>{locale === 'mn' ? 'Нийт төлөх' : 'Total'}</span>
                <span>{formatMNT(grandTotal)}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="inline-flex items-center gap-1 rounded-xl border border-[#cfdcca] bg-white px-4 py-3 text-xs font-bold text-[#132a1e] hover:bg-[#edf3ea]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                {locale === 'mn' ? 'Буцах' : 'Back'}
              </button>
              <button
                type="button"
                disabled={!canProceedToPayment}
                onClick={startPaymentStep}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#2d7a4f] py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#215e3b] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {locale === 'mn' ? 'QPay төлбөр рүү шилжих' : 'Proceed to QPay'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {step === 'payment' && (
          <div className="border-t border-[#d8e2d2] bg-[#f8faf7] p-4">
            <button
              type="button"
              onClick={() => setStep('details')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3f594a] hover:text-[#132a1e]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {locale === 'mn' ? 'Хүргэлт / eBarimt засах' : 'Edit Delivery & eBarimt'}
            </button>
          </div>
        )}

        {step === 'receipt' && (
          <div className="border-t border-[#d8e2d2] bg-[#f8faf7] p-5">
            <button
              type="button"
              onClick={handleClose}
              className="w-full rounded-xl bg-[#132a1e] py-3 text-sm font-bold text-white hover:bg-[#1f4430]"
            >
              {locale === 'mn' ? 'Дэлгүүр рүү буцах' : 'Continue Shopping'}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
