export type Locale = 'mn' | 'en';

export const BRAND = {
  name: 'GREENO',
  fullName: 'Greeno - Health Food Cafe & Juice Bar',
  subtitle: 'Health Food Cafe & Cold-Pressed Juice Bar',
  country: 'Mongolia',
  phone: '8810-7957',
  email: 'greenoub12@gmail.com',
  website: 'https://greeno.mn',
  logoUrl: 'https://cdn.zochil.shop/e23b4db3-48fa-4c4f-89ce-d42efc0d6f9f.png',
  faviconUrl: 'https://cdn.zochil.shop/d2ed84e5-c74d-4981-b6b2-57cf0d4234d1_t500.jpg',
  banners: [
    'https://cdn.zochil.shop/3f1ee5a0-c9f7-469b-80cd-0a89e4be6ca0.jpg',
    'https://cdn.zochil.shop/f7261ca7-ac70-444a-a9b4-f733ef246e82.jpg',
    'https://cdn.zochil.shop/1186398c-ce7d-406e-8044-afa7fd8056ed.jpg',
    'https://cdn.zochil.shop/284ecfe9-48aa-4157-9f0e-3758ae24b440.jpg',
  ],
  tagline: {
    mn: '100% байгалийн гаралтай хүйтэн шахалтын жүүс, суперфүүд детокс хөтөлбөр & эрүүл хоолны кафе',
    en: '100% Natural Cold-Pressed Juices, Superfood Detox Programs & Health Food Cafe in Ulaanbaatar',
  },
  description: {
    mn: 'Greeno - Health Food Cafe & Juice Bar нь Улаанбаатар хотын төвд байрлах эрүүл хооллолт, хүйтэн шахалтын жүүс болон 3–6 өдрийн Detox-Life суперфүүд цэвэрлэх хөтөлбөрөөр дагнасан кафе юм. Бид өдөр бүр шинэхэн ногоо, жимсээр бэлтгэсэн шим тэжээлтэй жүүс, детокс багцыг шилэн саванд савлан хүргэж, шил буцаан авах байгальд ээлтэй соёлыг хэвшүүлж байна.',
    en: 'Greeno - Health Food Cafe & Juice Bar is Ulaanbaatar’s dedicated health food cafe and cold-pressed juice bar. We craft daily fresh 3 to 6-day Superfood Detox and Cold-Pressed Juice programs bottled in reusable glass with eco-friendly bottle return across the city.',
  },
  social: [
    {
      id: 'facebook',
      label: 'Facebook',
      handle: '@greeno.ub',
      href: 'https://www.facebook.com/greeno.ub',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@greeno.ub',
      href: 'https://www.instagram.com/greeno.ub/',
    },
  ],
  stores: [
    {
      code: 'GREENO-JUULCHIN',
      name: {
        mn: 'Жуулчны гудамж — Өглөөний гудамж салбар',
        en: 'Juulchny Street — Morning Street Flagship Cafe',
      },
      address: {
        mn: 'ЧД, 1-р хороо, "Жуулчны гудамж", М100-р байр (хуучнаар Гутлын 22), Талбайн баруун талын Өглөөний гудамж',
        en: 'Chingeltei District, 1st Khoroo, Juulchny Street, Bldg M100 (Morning Street, west of Sukhbaatar Square)',
      },
      hours: '08:30 – 20:00',
      phone: '8810-7957',
      coordinates: { lat: 47.9196183, lng: 106.9111347 },
    },
    {
      code: 'GREENO-ONLINE',
      name: {
        mn: 'Онлайн захиалга & Өглөөний хүргэлт',
        en: 'Online Store & Daily Fresh Delivery',
      },
      address: {
        mn: 'www.greeno.mn · УБ хотын СХД, СБД, БЗД, ХУД Зайсан хязгаарт өдөр бүр хүргэнэ',
        en: 'www.greeno.mn · Daily Ulaanbaatar delivery across SKD, SBD, BZD & HUD Zaisan',
      },
      hours: '24/7 онлайн · Хаяг солих 19:00 хүртэл',
      phone: '8810-7957',
      coordinates: { lat: 47.9196183, lng: 106.9111347 },
    },
  ],
  paymentNote: {
    mn: 'Интернет банк, мобайл банк болон QPay-ээр төлбөрөө хялбар төлнө. Дансаар шилжүүлэх бол гүйлгээний утгад өөрийн нэр, утасны дугаарыг заавал бичнэ үү.',
    en: 'Pay seamlessly via QPay or Mongolian mobile banking. For manual bank transfers, include your full name and phone number in the payment memo.',
  },
  bottleReturnNote: {
    mn: 'Байгальд ээлтэй шил буцаалт: Бид шилэн савыг буцаан авдаг тул та дараагийн өдрөөс эхлэн хүргэлтийн ажилтанд зөрүүлэн өгч байна уу.',
    en: 'Eco Glass Bottle Return: We collect and sanitize all glass bottles. Please hand back empty bottles to your courier on your next delivery day.',
  },
  broadcasts: [
    {
      id: 'detox-life',
      tag: { mn: 'DETOX-LIFE ХӨТӨЛБӨР', en: 'SUPERFOOD DETOX' },
      title: {
        mn: '3 & 5 өдрийн Superfood Detox — Биеэ хөнгөн, эрч хүчтэй болгоорой',
        en: '3 & 5-Day Superfood Detox — Cleanse, Reset & Recharge Naturally',
      },
      summary: {
        mn: 'Өдөр бүр шинэхэн бэлтгэсэн суперфүүд хольц, хүйтэн шахалтын ногоон жүүсээр биеийн хорт бодисыг гадагшлуулах цогц хөтөлбөр.',
        en: 'Freshly pressed organic greens and superfood blends designed to restore digestion, hydration, and daily energy.',
      },
      href: '/products?category=detox-life',
      external: false,
      cta: { mn: 'Детокс үзэх', en: 'Explore Detox' },
    },
    {
      id: 'juice-program',
      tag: { mn: 'ХҮЙТЭН ШАХАЛТ', en: 'COLD-PRESSED' },
      title: {
        mn: '3, 5, 6 өдрийн Жүүсний хөтөлбөр — Өглөө бүр шинэхэн хүргэлттэй',
        en: '3, 5 & 6-Day Cold-Pressed Juice Programs — Daily Morning Delivery',
      },
      summary: {
        mn: '5 болон 6 өдрийн жүүсний хөтөлбөр УБ хот даяар хүргэлттэй. 3 өдрийн багцыг Өглөөний гудамжны кафегаас шууд авна.',
        en: '5 and 6-day juice cleanses include scheduled Ulaanbaatar delivery. 3-day starter programs are ready for cafe pickup.',
      },
      href: '/products?category=juice-program',
      external: false,
      cta: { mn: 'Жүүс сонгох', en: 'Shop Juices' },
    },
    {
      id: 'instagram-greeno',
      tag: { mn: 'INSTAGRAM & FACEBOOK', en: 'COMMUNITY' },
      title: {
        mn: '@greeno.ub — Өдөр тутмын эрүүл цэс & шинэ жүүсний мэдээ',
        en: '@greeno.ub — Daily Healthy Menu, Smoothies & Cafe Updates',
      },
      summary: {
        mn: 'Өглөөний гудамжны кафегийн өдөр тутмын салад, смүүти боул болон детокс зөвлөгөөг албан ёсны Instagram хуудаснаас дагаарай.',
        en: 'Follow @greeno.ub on Instagram and Facebook for seasonal cafe specials, detox tips, and fresh cold-pressed releases.',
      },
      href: 'https://www.instagram.com/greeno.ub/',
      external: true,
      cta: { mn: 'Instagram дагах', en: 'Follow @greeno.ub' },
    },
  ],
} as const;
