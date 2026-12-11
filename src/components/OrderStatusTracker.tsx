'use client';

import { CheckCircle2, Circle } from 'lucide-react';
import { Locale } from '@/data/brand';
import { ORDER_STATUSES, OrderStatusKey } from '@/data/delivery';

interface OrderStatusTrackerProps {
  locale: Locale;
  currentStatus: OrderStatusKey;
  onAdvanceStatus?: (next: OrderStatusKey) => void;
}

export function OrderStatusTracker({
  locale,
  currentStatus,
  onAdvanceStatus,
}: OrderStatusTrackerProps) {
  const currentIndex = ORDER_STATUSES.findIndex((s) => s.key === currentStatus);
  const nextStatus =
    currentIndex >= 0 && currentIndex < ORDER_STATUSES.length - 1
      ? ORDER_STATUSES[currentIndex + 1]
      : null;

  return (
    <div className="rounded-2xl border border-[#d8e2d2] bg-[#f8faf7] p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#132a1e]">
          {locale === 'mn' ? 'Захиалгын төлөв' : 'Order Status'}
        </span>
        {nextStatus && onAdvanceStatus && (
          <button
            type="button"
            onClick={() => onAdvanceStatus(nextStatus.key)}
            className="rounded-full bg-[#e6f5ec] px-2.5 py-1 text-[11px] font-bold text-[#1f603c] hover:bg-[#d2ecdc]"
          >
            {locale === 'mn'
              ? `Дараагийн шат: ${nextStatus.label.mn} →`
              : `Simulate: ${nextStatus.label.en} →`}
          </button>
        )}
      </div>

      <ol className="mt-3 space-y-2.5">
        {ORDER_STATUSES.map((st, idx) => {
          const done = idx <= currentIndex;
          return (
            <li key={st.key} className="flex items-start gap-2.5">
              {done ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2d7a4f]" />
              ) : (
                <Circle className="mt-0.5 h-4 w-4 shrink-0 text-[#b7c8b5]" />
              )}
              <div>
                <div
                  className={`text-xs font-bold ${
                    done ? 'text-[#132a1e]' : 'text-[#6c8575]'
                  }`}
                >
                  {st.label[locale]}
                </div>
                <div className="text-[11px] text-[#557461]">{st.description[locale]}</div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
