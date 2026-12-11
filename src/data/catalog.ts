export type CategorySlug =
  | 'all'
  | 'detox-life'
  | 'juice-program'
  | 'cold-pressed'
  | 'smoothies'
  | 'healthy-food';

export interface Category {
  slug: Exclude<CategorySlug, 'all'>;
  name: { mn: string; en: string };
  image: string;
}

export interface Product {
  id: string;
  zochilId?: number;
  sku: string;
  name: { mn: string; en: string };
  category: Exclude<CategorySlug, 'all'>;
  durationDays?: number;
  priceMnt: number;
  originalPriceMnt?: number;
  stock: number;
  featured: boolean;
  pickupOnly: boolean;
  image: string;
  gallery: string[];
  description: { mn: string; en: string };
  highlights: { mn: string[]; en: string[] };
}

export function getDiscountPercent(product: Product): number | null {
  if (!product.originalPriceMnt || product.originalPriceMnt <= product.priceMnt) {
    return null;
  }
  return Math.round(
    ((product.originalPriceMnt - product.priceMnt) / product.originalPriceMnt) * 100,
  );
}

export const CATEGORIES: Category[] = [
  {
    slug: 'detox-life',
    name: { mn: 'Detox-Life', en: 'Detox-Life' },
    image: 'https://cdn.zochil.shop/04bb6a7d-c4e6-4bb9-b1a3-745735658abd.jpg',
  },
  {
    slug: 'juice-program',
    name: { mn: 'Жүүсний хөтөлбөр', en: 'Juice Programs' },
    image: 'https://cdn.zochil.shop/acfce01d-2c88-4fbc-bb54-a1bb8e1b5ace.jpg',
  },
  {
    slug: 'cold-pressed',
    name: { mn: 'Хүйтэн шахалт', en: 'Cold-Pressed' },
    image: 'https://cdn.zochil.shop/e7cf88c4-df36-4efa-a12b-5a05b211e727.jpg',
  },
  {
    slug: 'smoothies',
    name: { mn: 'Смүүти & Шот', en: 'Smoothies & Shots' },
    image: 'https://cdn.zochil.shop/c116bbbe-e1e9-4918-acba-a8438da48c2c.jpg',
  },
  {
    slug: 'healthy-food',
    name: { mn: 'Эрүүл хоол', en: 'Healthy Cafe' },
    image: 'https://cdn.zochil.shop/284ecfe9-48aa-4157-9f0e-3758ae24b440.jpg',
  },
];

export const PRODUCTS: Product[] = [
  // --- Official greeno.mn Juice Programs ---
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
    originalPriceMnt: 395000,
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
    description: {
      mn: 'Ажлын 5 өдрийн турш бие организмыг гүн цэвэрлэж, витамин эрдсээр хангах хүйтэн шахалтын жүүсний хөтөлбөр. УБ хот даяар үнэгүй хүргэлттэй.',
      en: 'Our signature 5-day cold-pressed juice cleanse for deep nourishment and hydration, with free Ulaanbaatar delivery.',
    },
    highlights: {
      mn: [
        '5 өдрийн хүйтэн шахалтын бүрэн багц',
        'УБ хот даяар ҮНЭГҮЙ хүргэлттэй',
        'Шилэн сав буцаан авах эко үйлчилгээтэй',
      ],
      en: [
        'Complete 5-day cold-pressed juice schedule',
        'Free Ulaanbaatar delivery included',
        'Reusable glass bottle return exchange',
      ],
    },
  },
  {
    id: 'gr-detox-5day-classic',
    zochilId: 139911,
    sku: 'GR-DX-5D-A',
    name: {
      mn: '5-DAY SUPERFOOD DETOX',
      en: '5-Day Superfood Detox (Classic)',
    },
    category: 'detox-life',
    durationDays: 5,
    priceMnt: 325000,
    originalPriceMnt: 380000,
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
    description: {
      mn: '5 хоногийн турш өдөр бүр шинэхэн суперфүүд жүүс, ургамлын гаралтай тэжээллэг ундаагаар биеэ шинэчлэх Detox-Life үндсэн хөтөлбөр.',
      en: 'Flagship 5-day Superfood Detox combining cold-pressed greens, roots, and plant superfoods with free UB delivery.',
    },
    highlights: {
      mn: [
        '5 өдрийн Detox-Life суперфүүд бүрэн хөтөлбөр',
        'УБ хотын хүргэлт ҮНЭГҮЙ',
        '19:00 цагаас өмнө хаяг солих боломжтой',
      ],
      en: [
        'Complete 5-day Detox-Life superfood cleanse',
        'Free Ulaanbaatar city delivery',
        'Flexible address updates before 19:00',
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
    originalPriceMnt: 480000,
    stock: 10,
    featured: true,
    pickupOnly: false,
    image: 'https://cdn.zochil.shop/6231cb11-8b14-472c-bb01-06a1e00db98b.jpg',
    gallery: [
      'https://cdn.zochil.shop/6231cb11-8b14-472c-bb01-06a1e00db98b.jpg',
      'https://cdn.zochil.shop/3f1ee5a0-c9f7-469b-80cd-0a89e4be6ca0.jpg',
    ],
    description: {
      mn: 'Гүн цэвэрлэгээ болон урт хугацааны үр дүнд чиглэсэн 6 өдрийн хүйтэн шахалтын жүүсний эрчимт хөтөлбөр.',
      en: 'Intensive 6-day cold-pressed juice program for sustained digestive rest, skin clarity, and natural energy.',
    },
    highlights: {
      mn: [
        '6 өдрийн эрчимт хүйтэн шахалтын хөтөлбөр',
        'УБ хотын бүх бүсэд ҮНЭГҮЙ хүргэлттэй',
        'Өдөр бүр шинэхэн ногоо, жимсээр шахагдана',
      ],
      en: [
        'Intensive 6-day cold-pressed juice cleanse',
        'Free delivery across all UB zones',
        'Freshly pressed daily from whole produce',
      ],
    },
  },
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
    description: {
      mn: 'Анх удаа детокс туршиж буй хүмүүст тохиромжтой 3 өдрийн 100% байгалийн жүүсний хөтөлбөр. Өглөөний гудамжны кафегаас заалаар авна.',
      en: 'A 3-day cold-pressed juice reset ideal for first-time cleansers. Available for pickup at our Morning Street cafe.',
    },
    highlights: {
      mn: [
        '3 өдрийн бүрэн хүйтэн шахалтын жүүсний багц',
        'Элсэн чихэр, нөөшлөгч бодисгүй',
        'Заалаар авах: Өглөөний гудамж, Greeno Cafe',
      ],
      en: [
        'Full 3-day cold-pressed fruit & vegetable set',
        'Zero added sugar or preservatives',
        'Pickup at Greeno Cafe, Morning Street',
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
    originalPriceMnt: 230000,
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
    description: {
      mn: 'Спирулина, чиа үр, шинэ ногоон навчит ургамалтай 3 өдрийн Detox-Life хөтөлбөр. Өглөөний гудамжны кафегаас заалаар авна.',
      en: 'Nutrient-dense 3-day Superfood Detox with leafy greens, chia, and spirulina. Pickup at Morning Street cafe.',
    },
    highlights: {
      mn: [
        'Суперфүүд орцтой 3 өдрийн Detox-Life цэвэрлэгээ',
        'Дархлаа болон бодисын солилцоог дэмжинэ',
        'Заалаар авах: Өглөөний гудамж, М100',
      ],
      en: [
        '3-day Detox-Life cleanse with organic superfoods',
        'Supports metabolism and natural immunity',
        'Cafe pickup at Morning Street (Bldg M100)',
      ],
    },
  },
  {
    id: 'gr-detox-5day-renew',
    zochilId: 250838,
    sku: 'GR-DX-5D-B',
    name: {
      mn: '5-DAY SUPERFOOD DETOX (Renew)',
      en: '5-Day Superfood Detox (Renew)',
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
    description: {
      mn: 'Антиоксидант, шим тэжээлээр баялаг 5 өдрийн Superfood Detox Renew тусгай багц.',
      en: 'Antioxidant-rich 5-day Superfood Detox Renew set delivered fresh across Ulaanbaatar.',
    },
    highlights: {
      mn: [
        '5 өдрийн Superfood Detox Renew багц',
        'УБ хотын хүргэлт ҮНЭГҮЙ',
        'Шил буцаалтын эко үйлчилгээтэй',
      ],
      en: [
        '5-day Superfood Detox Renew batch',
        'Free Ulaanbaatar delivery',
        'Reusable glass bottle return',
      ],
    },
  },
  {
    id: 'gr-detox-6day',
    sku: 'GR-DX-6D',
    name: {
      mn: '6 DAY SUPERFOOD DETOX',
      en: '6-Day Superfood Detox Program',
    },
    category: 'detox-life',
    durationDays: 6,
    priceMnt: 390000,
    originalPriceMnt: 450000,
    stock: 24,
    featured: false,
    pickupOnly: false,
    image: 'https://cdn.zochil.shop/255e92ab-3e23-4dc4-95e7-cd2d4b0ab217.jpg',
    gallery: [
      'https://cdn.zochil.shop/255e92ab-3e23-4dc4-95e7-cd2d4b0ab217.jpg',
      'https://cdn.zochil.shop/a9b89e24-95a9-4366-a125-a618dd7973f6.jpg',
    ],
    description: {
      mn: 'greeno.mn Detox-Life ангиллын 6 өдрийн суперфүүд эрчимт цэвэрлэх хөтөлбөр. УБ хот даяар үнэгүй хүргэнэ.',
      en: '6-day intensive Superfood Detox program from Greeno Detox-Life with free Ulaanbaatar delivery.',
    },
    highlights: {
      mn: [
        '6 өдрийн Detox-Life суперфүүд хөтөлбөр',
        'УБ хот даяар ҮНЭГҮЙ хүргэлттэй',
        'Өглөө бүр шинэхэн шахаж хүргэнэ',
      ],
      en: [
        '6-day Detox-Life superfood cleanse',
        'Free Ulaanbaatar delivery included',
        'Pressed fresh every morning',
      ],
    },
  },
  {
    id: 'gr-detox-7day',
    sku: 'GR-DX-7D',
    name: {
      mn: '7 DAY SUPERFOOD DETOX',
      en: '7-Day Superfood Detox Program',
    },
    category: 'detox-life',
    durationDays: 7,
    priceMnt: 445000,
    originalPriceMnt: 520000,
    stock: 18,
    featured: true,
    pickupOnly: false,
    image: 'https://cdn.zochil.shop/a9b89e24-95a9-4366-a125-a618dd7973f6.jpg',
    gallery: [
      'https://cdn.zochil.shop/a9b89e24-95a9-4366-a125-a618dd7973f6.jpg',
      'https://cdn.zochil.shop/354b530d-ac5e-444c-a77f-b3e3439b19d3.jpg',
    ],
    description: {
      mn: 'Долоо хоногийн бүрэн шинэчлэлтэд зориулсан 7 өдрийн Detox-Life суперфүүд хөтөлбөр. УБ хот даяар үнэгүй хүргэлттэй.',
      en: 'Full 7-day Detox-Life superfood transformation program with free Ulaanbaatar daily delivery.',
    },
    highlights: {
      mn: [
        '7 өдрийн бүрэн Detox-Life хөтөлбөр',
        'УБ хот даяар ҮНЭГҮЙ хүргэлттэй',
        'Өмнөх өдөр SMS-ээр хүргэлтийн мэдээлэл очно',
      ],
      en: [
        'Full 7-day Detox-Life cleanse schedule',
        'Free Ulaanbaatar delivery',
        'Pre-delivery SMS confirmation',
      ],
    },
  },

  // --- Cold-Pressed Single Juices & Packs ---
  {
    id: 'gr-cp-green-glow',
    sku: 'GR-CP-01',
    name: {
      mn: 'Green Glow Хүйтэн Шахалт (6 шил)',
      en: 'Green Glow Cold-Pressed 6-Pack',
    },
    category: 'cold-pressed',
    priceMnt: 69000,
    originalPriceMnt: 84000,
    stock: 60,
    featured: false,
    pickupOnly: false,
    image: 'https://cdn.zochil.shop/c1d5dc01-8bcb-4f88-a210-ac3aed60ac32.jpg',
    gallery: [
      'https://cdn.zochil.shop/c1d5dc01-8bcb-4f88-a210-ac3aed60ac32.jpg',
      'https://cdn.zochil.shop/b216b15d-90c6-426e-bf0b-ba5533218672.jpg',
    ],
    description: {
      mn: 'Бууцай, селдерей, ногоон алим, өргөст хэмх, нимбэгтэй 6 шилэн савтай 1 өдрийн хүйтэн шахалтын багц.',
      en: '1-day 6-bottle cold-pressed green pack with spinach, celery, green apple, cucumber, and lemon.',
    },
    highlights: {
      mn: ['6 x 330мл шилэн савлагаа', 'Элсэн чихэргүй 100% ногоо, жимс'],
      en: ['6 x 330ml reusable glass bottles', '100% pure produce, no sugar'],
    },
  },
  {
    id: 'gr-cp-citrus-boost',
    sku: 'GR-CP-02',
    name: {
      mn: 'Citrus Immunity Pack (6 шил)',
      en: 'Citrus Immunity Cold-Pressed 6-Pack',
    },
    category: 'cold-pressed',
    priceMnt: 69000,
    stock: 52,
    featured: false,
    pickupOnly: false,
    image: 'https://cdn.zochil.shop/e34e6152-241b-4e61-b172-2ea6cee62939.jpg',
    gallery: [
      'https://cdn.zochil.shop/e34e6152-241b-4e61-b172-2ea6cee62939.jpg',
      'https://cdn.zochil.shop/c075d5fc-019e-4e59-8023-0bf24e92e4d3.jpg',
    ],
    description: {
      mn: 'Жүрж, лууван, цагаан гаа, куркуматай дархлаа дэмжих 6 шилэн савтай хүйтэн шахалтын багц.',
      en: 'Vitamin C immunity 6-pack crafted with orange, carrot, ginger, and turmeric.',
    },
    highlights: {
      mn: ['Витамин C-ээр баялаг', 'Өдөр бүр шинэхэн шахагдана'],
      en: ['Rich in natural Vitamin C', 'Cold-pressed fresh every morning'],
    },
  },
  {
    id: 'gr-cp-ruby-roots',
    sku: 'GR-CP-03',
    name: {
      mn: 'Ruby Beetroot & Berry (6 шил)',
      en: 'Ruby Beetroot & Berry 6-Pack',
    },
    category: 'cold-pressed',
    priceMnt: 72000,
    originalPriceMnt: 86000,
    stock: 38,
    featured: false,
    pickupOnly: false,
    image: 'https://cdn.zochil.shop/0a5c591e-0994-45d2-8bcf-1c31a9c1167b.jpg',
    gallery: [
      'https://cdn.zochil.shop/0a5c591e-0994-45d2-8bcf-1c31a9c1167b.jpg',
      'https://cdn.zochil.shop/2bc41d6b-9a51-482e-a50d-0734ad006467.jpg',
    ],
    description: {
      mn: 'Улаан манжин, жимсгэнэ, алим, цагаан гаатай цус төлжүүлэх антиоксидант 6 шилний багц.',
      en: 'Antioxidant beetroot, berry, apple, and ginger cold-pressed 6-pack.',
    },
    highlights: {
      mn: ['Антиоксидант өндөр агууламжтай', 'Байгалийн цэвэр амт'],
      en: ['High in natural antioxidants', 'Pure cold-pressed flavor'],
    },
  },

  // --- Smoothies & Superfood Shots ---
  {
    id: 'gr-sm-spirulina-bowl',
    sku: 'GR-SM-01',
    name: {
      mn: 'Spirulina & Chia Superfood Pack',
      en: 'Spirulina & Chia Superfood Pack',
    },
    category: 'smoothies',
    priceMnt: 58000,
    originalPriceMnt: 68000,
    stock: 40,
    featured: false,
    pickupOnly: false,
    image: 'https://cdn.zochil.shop/c116bbbe-e1e9-4918-acba-a8438da48c2c.jpg',
    gallery: [
      'https://cdn.zochil.shop/c116bbbe-e1e9-4918-acba-a8438da48c2c.jpg',
      'https://cdn.zochil.shop/aba32a45-c513-4b32-88b7-ccf7d4ce04dd.jpg',
    ],
    description: {
      mn: 'Спирулина, чиа үр, бүйлсний сүү болон гадилтай 4 шилэн савтай суперфүүд смүүти багц.',
      en: '4-bottle superfood smoothie pack with organic spirulina, chia seeds, almond milk, and banana.',
    },
    highlights: {
      mn: ['Ургамлын гаралтай уураг', 'Өглөөний төгс сонголт'],
      en: ['Plant-based protein boost', 'Ideal healthy breakfast'],
    },
  },
  {
    id: 'gr-sm-ginger-shots',
    sku: 'GR-SM-02',
    name: {
      mn: 'Ginger Turmeric Immunity Shots (10 ш)',
      en: 'Ginger Turmeric Immunity Shots (10-Pack)',
    },
    category: 'smoothies',
    priceMnt: 45000,
    stock: 75,
    featured: false,
    pickupOnly: false,
    image: 'https://cdn.zochil.shop/f31bf299-8106-4b60-b726-2f7e6e8162d1.jpg',
    gallery: [
      'https://cdn.zochil.shop/f31bf299-8106-4b60-b726-2f7e6e8162d1.jpg',
      'https://cdn.zochil.shop/9983829a-83e6-42fe-9325-d25a91bbef17.jpg',
    ],
    description: {
      mn: 'Өглөө бүр дархлаа сэргээх цагаан гаа, куркума, нимбэг, хар перецтэй 10 ш өтгөрүүлсэн шот.',
      en: '10 daily wellness shots pressed from fresh ginger, turmeric root, lemon, and black pepper.',
    },
    highlights: {
      mn: ['10 x 60мл дархлааны шот', 'Хүйтний улиралд хамгийн тохиромжтой'],
      en: ['10 x 60ml daily immunity shots', 'Ideal for Ulaanbaatar winter'],
    },
  },
  {
    id: 'gr-sm-berry-protein',
    sku: 'GR-SM-03',
    name: {
      mn: 'Berry & Almond Protein Smoothie (4 ш)',
      en: 'Berry & Almond Protein Smoothie 4-Pack',
    },
    category: 'smoothies',
    priceMnt: 62000,
    stock: 35,
    featured: false,
    pickupOnly: false,
    image: 'https://cdn.zochil.shop/274bbe24-a642-406a-a984-9e04bc35a525.jpg',
    gallery: [
      'https://cdn.zochil.shop/274bbe24-a642-406a-a984-9e04bc35a525.jpg',
      'https://cdn.zochil.shop/2a18d8d6-1883-4fce-8c96-dd4b88d2c143.jpg',
    ],
    description: {
      mn: 'Нэрс, бөөрөлзгөнө, бүйлсний сүү, ургамлын уурагтай 4 шилний смүүти багц.',
      en: '4-bottle berry & almond plant-protein smoothie pack crafted fresh daily.',
    },
    highlights: {
      mn: ['Дасгалын дараах төгс нөхөн сэргээлт', 'Элсэн чихэр нэмээгүй'],
      en: ['Post-workout plant recovery', 'No added refined sugar'],
    },
  },

  // --- Healthy Cafe Food ---
  {
    id: 'gr-fd-avocado-bowl',
    sku: 'GR-FD-01',
    name: {
      mn: 'Greeno Quinoa & Avocado Power Bowl',
      en: 'Greeno Quinoa & Avocado Power Bowl',
    },
    category: 'healthy-food',
    priceMnt: 28000,
    originalPriceMnt: 33000,
    stock: 40,
    featured: false,
    pickupOnly: false,
    image: 'https://cdn.zochil.shop/f7261ca7-ac70-444a-a9b4-f733ef246e82.jpg',
    gallery: [
      'https://cdn.zochil.shop/f7261ca7-ac70-444a-a9b4-f733ef246e82.jpg',
      'https://cdn.zochil.shop/1186398c-ce7d-406e-8044-afa7fd8056ed.jpg',
    ],
    description: {
      mn: 'Киноа, авокадо, шарсан амтат төмс, шинэ ногоон салад, тахини соустай тэнцвэртэй эрүүл боул.',
      en: 'Balanced cafe power bowl with quinoa, avocado, roasted sweet potato, greens, and lemon-tahini dressing.',
    },
    highlights: {
      mn: ['Өглөөний гудамжны кафегийн онцлох хоол', 'Шинэ ногоо, ургамлын гаралтай'],
      en: ['Morning Street Cafe signature bowl', 'Fresh, wholesome plant ingredients'],
    },
  },
  {
    id: 'gr-fd-cafe-combo',
    sku: 'GR-FD-02',
    name: {
      mn: 'Healthy Lunch Combo (Salad + Juice)',
      en: 'Healthy Lunch Combo (Salad + Cold-Pressed Juice)',
    },
    category: 'healthy-food',
    priceMnt: 36000,
    originalPriceMnt: 44000,
    stock: 50,
    featured: false,
    pickupOnly: false,
    image: 'https://cdn.zochil.shop/284ecfe9-48aa-4157-9f0e-3758ae24b440.jpg',
    gallery: [
      'https://cdn.zochil.shop/284ecfe9-48aa-4157-9f0e-3758ae24b440.jpg',
      'https://cdn.zochil.shop/3f1ee5a0-c9f7-469b-80cd-0a89e4be6ca0.jpg',
    ],
    description: {
      mn: 'Өдрийн эрүүл хоолны салад болон 1 ширхэг 330мл хүйтэн шахалтын жүүсний хэмнэлттэй багц.',
      en: 'Fresh cafe superfood salad paired with one 330ml cold-pressed juice of the day.',
    },
    highlights: {
      mn: ['Өдрийн хоол + Хүйтэн шахалтын жүүс', '18% хэмнэлттэй комбо'],
      en: ['Fresh cafe salad + cold-pressed juice', '18% combo savings'],
    },
  },
];
