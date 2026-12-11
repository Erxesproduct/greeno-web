export type CategorySlug = 'all' | 'detox-life' | 'juice-program';

export interface Category {
  slug: CategorySlug;
  zochilId?: number;
  name: { mn: string; en: string };
  description: { mn: string; en: string };
  image: string;
}

export interface Product {
  id: string;
  zochilId: number;
  sku: string;
  name: { mn: string; en: string };
  category: Exclude<CategorySlug, 'all'>;
  durationDays: 3 | 5 | 6;
  priceMnt: number;
  stock: number;
  featured: boolean;
  pickupOnly: boolean;
  image: string;
  gallery: string[];
  shortNote: { mn: string; en: string };
  description: { mn: string; en: string };
  highlights: { mn: string[]; en: string[] };
}

export const CATEGORIES: Category[] = [
  {
    slug: 'all',
    name: { mn: 'Бүх хөтөлбөр', en: 'All Programs' },
    description: {
      mn: 'Greeno-ийн бүх хүйтэн шахалтын жүүс болон суперфүүд детокс хөтөлбөрүүд',
      en: 'All Greeno cold-pressed juice and superfood detox programs',
    },
    image: 'https://cdn.zochil.shop/3f1ee5a0-c9f7-469b-80cd-0a89e4be6ca0.jpg',
  },
  {
    slug: 'detox-life',
    zochilId: 45358,
    name: { mn: 'DETOX-LIFE ХӨТӨЛБӨР', en: 'Detox-Life Superfood Programs' },
    description: {
      mn: '3 болон 5 өдрийн суперфүүд цэвэрлэх хөтөлбөр — хоол боловсруулах систем, эрч хүчийг дэмжинэ',
      en: '3 & 5-day superfood cleanse programs to reset digestion and restore vitality',
    },
    image: 'https://cdn.zochil.shop/04bb6a7d-c4e6-4bb9-b1a3-745735658abd.jpg',
  },
  {
    slug: 'juice-program',
    zochilId: 97071,
    name: { mn: 'ЖҮҮСНИЙ ХӨТӨЛБӨР', en: 'Cold-Pressed Juice Programs' },
    description: {
      mn: '3, 5, 6 өдрийн 100% байгалийн хүйтэн шахалтын ногоо, жимсний жүүсний багцууд',
      en: '3, 5 & 6-day 100% natural cold-pressed fruit & vegetable juice cleanses',
    },
    image: 'https://cdn.zochil.shop/acfce01d-2c88-4fbc-bb54-a1bb8e1b5ace.jpg',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'gr-juice-3day',
    zochilId: 644354,
    sku: 'GR-JC-3D',
    name: {
      mn: '3 ӨДРИЙН ЖҮҮСНИЙ ХӨТӨЛБӨР',
      en: '3-Day Cold-Pressed Juice Program',
    },
    category: 'juice-program',
    durationDays: 3,
    priceMnt: 207000,
    stock: 98,
    featured: true,
    pickupOnly: true,
    image: 'https://cdn.zochil.shop/e7cf88c4-df36-4efa-a12b-5a05b211e727.jpg',
    gallery: [
      'https://cdn.zochil.shop/e7cf88c4-df36-4efa-a12b-5a05b211e727.jpg',
      'https://cdn.zochil.shop/c1d5dc01-8bcb-4f88-a210-ac3aed60ac32.jpg',
      'https://cdn.zochil.shop/b216b15d-90c6-426e-bf0b-ba5533218672.jpg',
      'https://cdn.zochil.shop/9983829a-83e6-42fe-9325-d25a91bbef17.jpg',
      'https://cdn.zochil.shop/e6c61f1a-28fa-4541-8fcf-cbfdb698b3ef.jpg',
    ],
    shortNote: {
      mn: 'Заалаар авах · Хүргэлт байхгүй',
      en: 'Cafe pickup only · No delivery',
    },
    description: {
      mn: 'Өдөр бүр шинэхэн шахсан 100% байгалийн ногоо, жимсний 3 өдрийн жүүсний хөтөлбөр. Анх удаа детокс туршиж буй болон богино хугацаанд биеэ хөнгөрүүлэх хүсэлтэй хүмүүст тохиромжтой. Өглөөний гудамжны Greeno кафегаас заалаар авна.',
      en: 'A 3-day cold-pressed juice reset crafted daily from 100% fresh vegetables and fruits. Ideal for first-time cleansers looking for a light, energizing reset. Available for pickup at our Morning Street cafe.',
    },
    highlights: {
      mn: [
        '3 өдрийн бүрэн хүйтэн шахалтын жүүсний багц',
        'Элсэн чихэр, нөөшлөгч бодис нэмээгүй 100% байгалийн найрлага',
        'Шилэн савлагаатай — шилийг кафе дээр буцаан өгнө',
        'Заалаар авах: ЧД, 1-р хороо, Өглөөний гудамж (М100)',
      ],
      en: [
        'Full 3-day cold-pressed fruit & vegetable juice set',
        '100% natural, zero added sugar, zero preservatives',
        'Eco-friendly reusable glass bottles',
        'Pickup at Greeno Cafe, Morning Street (Juulchny St, Bldg M100)',
      ],
    },
  },
  {
    id: 'gr-juice-5day',
    zochilId: 261984,
    sku: 'GR-JC-5D',
    name: {
      mn: '5 ӨДРИЙН ЖҮҮСНИЙ ХӨТӨЛБӨР',
      en: '5-Day Cold-Pressed Juice Program',
    },
    category: 'juice-program',
    durationDays: 5,
    priceMnt: 345000,
    stock: 44,
    featured: true,
    pickupOnly: false,
    image: 'https://cdn.zochil.shop/acfce01d-2c88-4fbc-bb54-a1bb8e1b5ace.jpg',
    gallery: [
      'https://cdn.zochil.shop/acfce01d-2c88-4fbc-bb54-a1bb8e1b5ace.jpg',
      'https://cdn.zochil.shop/e34e6152-241b-4e61-b172-2ea6cee62939.jpg',
      'https://cdn.zochil.shop/c075d5fc-019e-4e59-8023-0bf24e92e4d3.jpg',
      'https://cdn.zochil.shop/0a5c591e-0994-45d2-8bcf-1c31a9c1167b.jpg',
      'https://cdn.zochil.shop/2bc41d6b-9a51-482e-a50d-0734ad006467.jpg',
    ],
    shortNote: {
      mn: 'УБ хот даяар өглөөний хүргэлттэй · Хамгийн эрэлттэй',
      en: 'Ulaanbaatar morning delivery included · Bestseller',
    },
    description: {
      mn: 'Ажлын 5 өдрийн турш бие организмыг гүн цэвэрлэж, витамин эрдсээр хангах 5 өдрийн хүйтэн шахалтын жүүсний хөтөлбөр. Улаанбаатар хотын хүргэлтийн бүсүүдэд өдөр бүр шинэхэн хүргэгдэнэ.',
      en: 'Our signature 5-day weekday cold-pressed juice cleanse for deep cellular nourishment and hydration. Freshly pressed and delivered across Ulaanbaatar delivery zones.',
    },
    highlights: {
      mn: [
        '5 өдрийн цогц хүйтэн шахалтын жүүсний хөтөлбөр',
        'УБ хотын хүргэлтийн бүсүүдэд өглөөний хүргэлттэй (300,000₮+ үнэгүй)',
        'Хүргэлтийн өмнөх өдөр жолоочийн мэдээлэл SMS-ээр очно',
        'Дараагийн хүргэлтээр хоосон шилэн савыг буцаан авна',
      ],
      en: [
        'Complete 5-day cold-pressed juice cleanse schedule',
        'Free Ulaanbaatar delivery on orders ≥ 300,000₮',
        'SMS notification with courier details the evening before',
        'Eco glass bottle return collected on your next delivery',
      ],
    },
  },
  {
    id: 'gr-detox-3day',
    zochilId: 250852,
    sku: 'GR-DX-3D',
    name: {
      mn: '3 DAY SUPERFOOD DETOX',
      en: '3-Day Superfood Detox Program',
    },
    category: 'detox-life',
    durationDays: 3,
    priceMnt: 195000,
    stock: 46,
    featured: true,
    pickupOnly: true,
    image: 'https://cdn.zochil.shop/ef9fe48c-cb39-40a4-8e0f-d1ab84e5b1e7.jpg',
    gallery: [
      'https://cdn.zochil.shop/ef9fe48c-cb39-40a4-8e0f-d1ab84e5b1e7.jpg',
      'https://cdn.zochil.shop/c116bbbe-e1e9-4918-acba-a8438da48c2c.jpg',
      'https://cdn.zochil.shop/aba32a45-c513-4b32-88b7-ccf7d4ce04dd.jpg',
      'https://cdn.zochil.shop/f31bf299-8106-4b60-b726-2f7e6e8162d1.jpg',
    ],
    shortNote: {
      mn: 'Талбайн баруун талын Өглөөний гудамжнаас заалаар авах · Хүргэлтгүй',
      en: 'Morning Street cafe pickup only · No delivery',
    },
    description: {
      mn: 'Спирулина, чиа үр, шинэ ногоон навчит ургамал болон суперфүүд орцтой 3 өдрийн Detox-Life хөтөлбөр. Талбайн баруун талын Өглөөний гудамжны Greeno кафегаас заалаар авна (Утас: 8810-7957).',
      en: 'A nutrient-dense 3-day Superfood Detox featuring leafy greens, chia, spirulina, and botanical blends. Pick up fresh at Greeno Health Food Cafe & Juice Bar on Morning Street (west of Sukhbaatar Square).',
    },
    highlights: {
      mn: [
        'Суперфүүд орцтой 3 өдрийн Detox-Life цэвэрлэгээ',
        'Бодисын солилцоо болон дархлааг байгалийн аргаар дэмжинэ',
        'Заалаар авах: Өглөөний гудамж, Greeno Cafe (Утас: 8810-7957)',
        'Шилэн савлагаатай — байгальд ээлтэй дахин ашиглалт',
      ],
      en: [
        '3-day Detox-Life cleanse infused with organic superfoods',
        'Supports metabolism, digestion, and natural immunity',
        'Cafe pickup at Morning Street (Tel: 8810-7957)',
        'Bottled in reusable, eco-friendly glass',
      ],
    },
  },
  {
    id: 'gr-detox-5day-classic',
    zochilId: 139911,
    sku: 'GR-DX-5D-A',
    name: {
      mn: '5-DAY SUPERFOOD DETOX (Classic)',
      en: '5-Day Superfood Detox (Classic)',
    },
    category: 'detox-life',
    durationDays: 5,
    priceMnt: 325000,
    stock: 93,
    featured: true,
    pickupOnly: false,
    image: 'https://cdn.zochil.shop/04bb6a7d-c4e6-4bb9-b1a3-745735658abd.jpg',
    gallery: [
      'https://cdn.zochil.shop/04bb6a7d-c4e6-4bb9-b1a3-745735658abd.jpg',
      'https://cdn.zochil.shop/255e92ab-3e23-4dc4-95e7-cd2d4b0ab217.jpg',
      'https://cdn.zochil.shop/a9b89e24-95a9-4366-a125-a618dd7973f6.jpg',
      'https://cdn.zochil.shop/354b530d-ac5e-444c-a77f-b3e3439b19d3.jpg',
    ],
    shortNote: {
      mn: 'УБ хот даяар үнэгүй хүргэлттэй · 5 өдрийн бүрэн детокс',
      en: 'Free UB delivery included · Full 5-day superfood cleanse',
    },
    description: {
      mn: '5 хоногийн турш өдөр бүр шинэхэн суперфүүд жүүс, ургамлын гаралтай тэжээллэг ундаагаар биеэ бүрэн шинэчлэх Detox-Life үндсэн хөтөлбөр. Улаанбаатар хотын бүсүүдэд хүргэлттэй.',
      en: 'Our flagship 5-day Superfood Detox program combining cold-pressed greens, roots, and plant superfoods for a complete 5-day wellness reset with Ulaanbaatar delivery.',
    },
    highlights: {
      mn: [
        '5 өдрийн Detox-Life суперфүүд бүрэн хөтөлбөр',
        '300,000₮-с дээш тул УБ хотын хүргэлт ҮНЭГҮЙ',
        'Хаяг өөрчлөх бол тухайн өдрийн 19:00 цагаас өмнө мэдэгдэнэ',
        'Шилэн сав буцаан авах эко системтэй',
      ],
      en: [
        'Complete 5-day Detox-Life superfood cleanse program',
        'Qualifies for FREE Ulaanbaatar city delivery',
        'Address updates accepted before 19:00 for next-day drop-off',
        'Includes eco glass bottle return exchange',
      ],
    },
  },
  {
    id: 'gr-juice-6day',
    zochilId: 334907,
    sku: 'GR-JC-6D',
    name: {
      mn: '6 ӨДРИЙН ЖҮҮСНИЙ ХӨТӨЛБӨР',
      en: '6-Day Cold-Pressed Juice Program',
    },
    category: 'juice-program',
    durationDays: 6,
    priceMnt: 414000,
    stock: 10,
    featured: false,
    pickupOnly: false,
    image: 'https://cdn.zochil.shop/6231cb11-8b14-472c-bb01-06a1e00db98b.jpg',
    gallery: [
      'https://cdn.zochil.shop/6231cb11-8b14-472c-bb01-06a1e00db98b.jpg',
      'https://cdn.zochil.shop/3f1ee5a0-c9f7-469b-80cd-0a89e4be6ca0.jpg',
    ],
    shortNote: {
      mn: 'УБ хот даяар үнэгүй хүргэлттэй · 6 өдрийн эрчимт хөтөлбөр',
      en: 'Free UB delivery · Intensive 6-day juice cleanse',
    },
    description: {
      mn: 'Гүн цэвэрлэгээ болон урт хугацааны үр дүнд чиглэсэн 6 өдрийн хүйтэн шахалтын жүүсний эрчимт хөтөлбөр. Өдөр бүр шинэхэн шахаж, шилэн саванд савлан УБ хот даяар хүргэнэ.',
      en: 'Our most intensive 6-day cold-pressed juice program for sustained digestive rest, skin clarity, and natural energy. Freshly pressed daily and delivered in reusable glass bottles.',
    },
    highlights: {
      mn: [
        '6 өдрийн эрчимт хүйтэн шахалтын жүүсний хөтөлбөр',
        'УБ хотын хүргэлтийн бүх бүсэд ҮНЭГҮЙ хүргэнэ',
        'Өдөр бүр шинэхэн ногоо, жимсээр хүйтэн шахалтаар бэлтгэнэ',
        'Хязгаарлагдмал тоогоор захиалга авна',
      ],
      en: [
        'Intensive 6-day cold-pressed juice cleanse',
        'FREE delivery across Ulaanbaatar delivery zones',
        'Freshly cold-pressed daily from whole produce',
        'Limited daily batch availability',
      ],
    },
  },
  {
    id: 'gr-detox-5day-renew',
    zochilId: 250838,
    sku: 'GR-DX-5D-B',
    name: {
      mn: '5-DAY SUPERFOOD DETOX (Renew багц)',
      en: '5-Day Superfood Detox (Renew Edition)',
    },
    category: 'detox-life',
    durationDays: 5,
    priceMnt: 325000,
    stock: 48,
    featured: false,
    pickupOnly: false,
    image: 'https://cdn.zochil.shop/9659804b-5554-4b4f-89c3-704e016bb450.jpg',
    gallery: [
      'https://cdn.zochil.shop/9659804b-5554-4b4f-89c3-704e016bb450.jpg',
      'https://cdn.zochil.shop/274bbe24-a642-406a-a984-9e04bc35a525.jpg',
      'https://cdn.zochil.shop/2a18d8d6-1883-4fce-8c96-dd4b88d2c143.jpg',
      'https://cdn.zochil.shop/1ffc1bae-f42e-4425-96e6-e80cc2ecfb49.jpg',
    ],
    shortNote: {
      mn: 'УБ хот даяар үнэгүй хүргэлттэй · Өглөөний шинэхэн хүргэлт',
      en: 'Free UB delivery · Daily fresh superfood cleanse',
    },
    description: {
      mn: 'Антиоксидант, шим тэжээлээр баялаг 5 өдрийн Superfood Detox Renew багц. Өдөр бүр тэнцвэртэй найрлагаар бэлтгэн шилэн саванд савлаж, УБ хотын хаягаар хүргэнэ.',
      en: 'Antioxidant-rich 5-day Superfood Detox Renew set designed for balanced daily nutrition and gentle cleansing, delivered fresh across Ulaanbaatar.',
    },
    highlights: {
      mn: [
        '5 өдрийн Superfood Detox Renew тусгай багц',
        'УБ хотын хүргэлтийн бүсэд ҮНЭГҮЙ хүргэлттэй',
        'Өмнөх өдөр хүргэлтийн мэдээлэл SMS-ээр очно',
        'Шил буцаалтын байгальд ээлтэй үйлчилгээтэй',
      ],
      en: [
        '5-day Superfood Detox Renew curated batch',
        'Qualifies for FREE Ulaanbaatar delivery',
        'Pre-delivery SMS confirmation with courier contact',
        'Reusable glass bottle return program',
      ],
    },
  },
];
