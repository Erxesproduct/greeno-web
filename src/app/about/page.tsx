'use client';

import Image from 'next/image';
import { MapPin, Phone, Mail, Clock, Recycle, CreditCard, Truck, ExternalLink } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { useStore } from '@/context/StoreContext';

export default function AboutPage() {
  const { locale } = useStore();

  return (
    <div className="mx-auto max-w-[1440px] space-y-10 px-4 py-10 sm:px-6">
      <section className="grid gap-8 rounded-3xl border border-[#d8e2d2] bg-white p-7 shadow-sm lg:grid-cols-12 lg:items-center lg:p-10">
        <div className="space-y-4 lg:col-span-7">
          <span className="inline-block rounded-full bg-[#ebf1e6] px-3.5 py-1 text-xs font-bold text-[#2d7a4f]">
            GREENO · HEALTH FOOD CAFE &amp; JUICE BAR
          </span>
          <h1 className="text-3xl font-extrabold text-[#132a1e] sm:text-4xl">
            {locale === 'mn'
              ? 'Өдөр бүр шинэхэн эрүүл хүнс & хүйтэн шахалтын жүүс'
              : 'Daily Fresh Health Food & Cold-Pressed Juice Cafe'}
          </h1>
          <p className="text-sm leading-relaxed text-[#3f594a] sm:text-base">
            {BRAND.description[locale]}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            {BRAND.social.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#c9d9c1] bg-[#f6f8f4] px-4 py-2 text-xs font-bold text-[#132a1e] hover:bg-[#e5efe0]"
              >
                {s.label} ({s.handle})
                <ExternalLink className="h-3.5 w-3.5 text-[#2d7a4f]" />
              </a>
            ))}
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#ebf1e6] lg:col-span-5">
          <Image
            src={BRAND.banners[3]}
            alt={BRAND.fullName}
            fill
            sizes="(max-width: 1024px) 100vw, 520px"
            className="object-cover"
          />
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        {BRAND.stores.map((store) => (
          <div
            key={store.code}
            className="rounded-3xl border border-[#d8e2d2] bg-white p-6 shadow-sm"
          >
            <div className="text-xs font-bold uppercase tracking-wider text-[#2d7a4f]">
              {store.code}
            </div>
            <h2 className="mt-1 text-xl font-extrabold text-[#132a1e]">
              {store.name[locale]}
            </h2>
            <div className="mt-4 space-y-2.5 text-sm text-[#3f594a]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2d7a4f]" />
                <span>{store.address[locale]}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#2d7a4f]" />
                <span>{store.hours}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#2d7a4f]" />
                <span>{store.phone}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#2d7a4f]" />
                <span>{BRAND.email}</span>
              </p>
            </div>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl border border-[#d8e2d2] bg-white p-6 shadow-sm">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#e6f5ec] text-[#2d7a4f]">
            <Truck className="h-5 w-5" />
          </div>
          <h3 className="mt-3 text-lg font-extrabold text-[#132a1e]">
            {locale === 'mn' ? 'Хүргэлтийн журам' : 'Delivery Policy'}
          </h3>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#435e4e]">
            <li>• {locale === 'mn' ? 'Баруун: СХД · Хойд: СБД · Зүүн: БЗД · Урд: ХУД Зайсан' : 'Coverage: SKD (West), SBD (North), BZD (East), HUD Zaisan (South)'}</li>
            <li>• {locale === 'mn' ? 'Хүргэлтийн өмнөх өдөр жолоочийн мэдээлэл SMS-ээр очно.' : 'Courier phone and delivery details are sent by SMS the day before.'}</li>
            <li>• {locale === 'mn' ? 'Хаяг солигдвол тухайн өдрийн 19:00 цагаас өмнө мэдэгдэнэ үү.' : 'Report address changes before 19:00 for next-day delivery.'}</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-[#d8e2d2] bg-white p-6 shadow-sm">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff3e4] text-[#c77216]">
            <Recycle className="h-5 w-5" />
          </div>
          <h3 className="mt-3 text-lg font-extrabold text-[#132a1e]">
            {locale === 'mn' ? 'Шил буцаалтын бодлого' : 'Glass Bottle Return'}
          </h3>
          <p className="mt-3 text-xs leading-relaxed text-[#435e4e]">
            {BRAND.bottleReturnNote[locale]}
          </p>
        </div>

        <div className="rounded-3xl border border-[#d8e2d2] bg-white p-6 shadow-sm">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f0ff] text-[#244e99]">
            <CreditCard className="h-5 w-5" />
          </div>
          <h3 className="mt-3 text-lg font-extrabold text-[#132a1e]">
            {locale === 'mn' ? 'Төлбөрийн нөхцөл' : 'Payment Policy'}
          </h3>
          <p className="mt-3 text-xs leading-relaxed text-[#435e4e]">
            {BRAND.paymentNote[locale]}
          </p>
        </div>
      </section>
    </div>
  );
}
