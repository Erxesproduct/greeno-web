'use client';

import { useMemo, useState } from 'react';
import { QrCode, Smartphone, CheckCircle2, ShieldCheck, Info } from 'lucide-react';
import { Locale, BRAND } from '@/data/brand';
import { formatMNT } from '@/lib/erxes';
import { createQPayInvoice } from '@/lib/qpay';

interface QPayPanelProps {
  locale: Locale;
  orderNumber: string;
  amountMnt: number;
  onPaymentConfirmed: (invoiceId: string) => void;
}

function DeterministicQrGrid({ seed }: { seed: string }) {
  const cells = useMemo(() => {
    const size = 15;
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
    }
    const grid: boolean[] = [];
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const isFinder =
          (r < 4 && c < 4) ||
          (r < 4 && c >= size - 4) ||
          (r >= size - 4 && c < 4);
        if (isFinder) {
          const inner =
            (r >= 1 && r <= 2 && c >= 1 && c <= 2) ||
            (r >= 1 && r <= 2 && c >= size - 3 && c <= size - 2) ||
            (r >= size - 3 && r <= size - 2 && c >= 1 && c <= 2);
          grid.push(!inner);
        } else {
          const v = (hash ^ ((r + 3) * 197 + (c + 7) * 353)) >>> 0;
          grid.push(v % 2 === 0);
        }
      }
    }
    return grid;
  }, [seed]);

  return (
    <div
      className="grid h-44 w-44 grid-cols-15 gap-[1.5px] rounded-xl border border-[#d8e2d2] bg-white p-2.5 shadow-inner"
      aria-label="QPay QR Code"
    >
      {cells.map((filled, idx) => (
        <span
          key={idx}
          className={filled ? 'rounded-[1px] bg-[#132a1e]' : 'bg-transparent'}
        />
      ))}
    </div>
  );
}

export function QPayPanel({
  locale,
  orderNumber,
  amountMnt,
  onPaymentConfirmed,
}: QPayPanelProps) {
  const invoice = useMemo(
    () => createQPayInvoice({ orderNumber, amountMnt }),
    [orderNumber, amountMnt],
  );
  const [selectedBank, setSelectedBank] = useState<string>('khan');
  const [confirming, setConfirming] = useState(false);

  const handleConfirm = () => {
    setConfirming(true);
    setTimeout(() => {
      onPaymentConfirmed(invoice.invoiceId);
    }, 350);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[#d8e2d2] bg-[#f8faf7] p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <QrCode className="h-5 w-5 text-[#2d7a4f]" />
            <div>
              <div className="text-sm font-extrabold text-[#132a1e]">
                QPay {locale === 'mn' ? 'Төлбөрийн нэхэмжлэх' : 'Payment Invoice'}
              </div>
              <div className="text-[11px] text-[#557461]">{invoice.invoiceId}</div>
            </div>
          </div>
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
              invoice.mode === 'live'
                ? 'bg-[#e6f5ec] text-[#1f603c]'
                : 'bg-[#fff3e4] text-[#a85e10]'
            }`}
          >
            {invoice.mode === 'live'
              ? locale === 'mn'
                ? 'erxes Live QPay'
                : 'erxes Live QPay'
              : locale === 'mn'
                ? 'Sandbox горим'
                : 'Sandbox Preview'}
          </span>
        </div>

        <div className="mt-4 flex flex-col items-center gap-3">
          <DeterministicQrGrid seed={invoice.qrPayload} />
          <div className="text-center">
            <div className="text-xs text-[#4a6555]">
              {locale === 'mn' ? 'Төлөх нийт дүн' : 'Total Amount Due'}
            </div>
            <div className="text-2xl font-extrabold text-[#132a1e]">
              {formatMNT(invoice.amountMnt)}
            </div>
            <div className="mt-0.5 text-[11px] text-[#5c7a68]">
              {locale === 'mn'
                ? `Хүчинтэй хугацаа: ${invoice.expiresAt} хүртэл`
                : `Valid until ${invoice.expiresAt}`}
            </div>
          </div>
        </div>
      </div>

      {/* Bank apps */}
      <div>
        <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[#132a1e]">
          <Smartphone className="h-3.5 w-3.5 text-[#2d7a4f]" />
          {locale === 'mn' ? 'Банкны апп сонгох (QPay)' : 'Pay with Bank App (QPay)'}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {invoice.bankApps.map((bank) => (
            <button
              key={bank.id}
              type="button"
              onClick={() => setSelectedBank(bank.id)}
              className={`rounded-xl border px-3 py-2 text-left text-xs font-bold transition ${
                selectedBank === bank.id
                  ? 'border-[#2d7a4f] bg-[#e9f5ee] text-[#132a1e]'
                  : 'border-[#d8e2d2] bg-white text-[#3b5747] hover:bg-[#f4f8f2]'
              }`}
            >
              {locale === 'mn' ? bank.shortName : bank.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-start gap-2 rounded-xl border border-[#dce6d7] bg-[#f4f8f2] p-3 text-[11px] leading-relaxed text-[#3d5a4a]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2d7a4f]" />
        <span>{BRAND.paymentNote[locale]}</span>
      </div>

      <button
        type="button"
        disabled={confirming}
        onClick={handleConfirm}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2d7a4f] px-4 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#215e3b] disabled:opacity-60"
      >
        <CheckCircle2 className="h-4 w-4" />
        {confirming
          ? locale === 'mn'
            ? 'Төлбөр шалгаж байна...'
            : 'Verifying Payment...'
          : locale === 'mn'
            ? 'Төлбөр шалгах & eBarimt үүсгэх'
            : 'Confirm QPay Payment & Issue eBarimt'}
      </button>

      <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#5c7a68]">
        <ShieldCheck className="h-3.5 w-3.5 text-[#2d7a4f]" />
        <span>
          {locale === 'mn'
            ? 'erxes 3.0 QPay интеграцтай · Аюулгүй төлбөр'
            : 'Secured via erxes 3.0 QPay integration'}
        </span>
      </div>
    </div>
  );
}
