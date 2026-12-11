'use client';

import { Receipt, User, Building2 } from 'lucide-react';
import { Locale } from '@/data/brand';
import { EBarimtSelection, isValidMongolianTin } from '@/lib/ebarimt';

interface EBarimtSelectorProps {
  locale: Locale;
  value: EBarimtSelection;
  onChange: (next: EBarimtSelection) => void;
}

export function EBarimtSelector({ locale, value, onChange }: EBarimtSelectorProps) {
  const tinValid =
    value.type === 'individual' ||
    value.orgTin.length === 0 ||
    isValidMongolianTin(value.orgTin);

  return (
    <div className="space-y-3 rounded-2xl border border-[#d8e2d2] bg-[#f8faf7] p-4">
      <div className="flex items-center gap-2">
        <Receipt className="h-4 w-4 text-[#2d7a4f]" />
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#132a1e]">
          {locale === 'mn' ? 'eBarimt (НӨАТ-ын баримт)' : 'eBarimt Tax Receipt'}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onChange({ ...value, type: 'individual' })}
          className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
            value.type === 'individual'
              ? 'border-[#2d7a4f] bg-[#132a1e] text-white'
              : 'border-[#d0dcc9] bg-white text-[#2f4d3c] hover:bg-[#edf3ea]'
          }`}
        >
          <User className="h-3.5 w-3.5" />
          {locale === 'mn' ? 'Хувь хүн' : 'Individual'}
        </button>

        <button
          type="button"
          onClick={() => onChange({ ...value, type: 'organization' })}
          className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
            value.type === 'organization'
              ? 'border-[#2d7a4f] bg-[#132a1e] text-white'
              : 'border-[#d0dcc9] bg-white text-[#2f4d3c] hover:bg-[#edf3ea]'
          }`}
        >
          <Building2 className="h-3.5 w-3.5" />
          {locale === 'mn' ? 'Байгууллага' : 'Organization'}
        </button>
      </div>

      {value.type === 'organization' && (
        <div className="space-y-2.5 pt-1">
          <div>
            <label className="mb-1 block text-[11px] font-bold text-[#2f4d3c]">
              {locale === 'mn' ? 'Байгууллагын регистр (7 орон)' : 'Company TIN (7 digits)'}
            </label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={7}
              value={value.orgTin}
              onChange={(e) =>
                onChange({
                  ...value,
                  orgTin: e.target.value.replace(/\D/g, '').slice(0, 7),
                })
              }
              placeholder="5012345"
              className={`w-full rounded-xl border bg-white px-3 py-2 text-sm text-[#132a1e] outline-none ${
                tinValid
                  ? 'border-[#cfdcca] focus:border-[#2d7a4f]'
                  : 'border-red-400 focus:border-red-500'
              }`}
            />
            {!tinValid && (
              <p className="mt-1 text-[11px] font-medium text-red-600">
                {locale === 'mn'
                  ? 'Байгууллагын регистр яг 7 оронтой тоо байна.'
                  : 'Mongolian organization TIN must be exactly 7 digits.'}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-bold text-[#2f4d3c]">
              {locale === 'mn' ? 'Байгууллагын нэр (заавал биш)' : 'Organization Name (optional)'}
            </label>
            <input
              type="text"
              value={value.orgName}
              onChange={(e) => onChange({ ...value, orgName: e.target.value })}
              placeholder={locale === 'mn' ? 'Жишээ: Грийно ХХК' : 'e.g. Greeno LLC'}
              className="w-full rounded-xl border border-[#cfdcca] bg-white px-3 py-2 text-sm text-[#132a1e] outline-none focus:border-[#2d7a4f]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
