export interface DeliveryZone {
  id: string;
  name: { mn: string; en: string };
  districts: { mn: string; en: string };
  eta: { mn: string; en: string };
  feeMnt: number;
  eligibleForFreeThreshold: boolean;
}

/** Greeno UB policy: free city delivery on 5-6 day programs / orders >= 300,000₮ */
export const FREE_DELIVERY_THRESHOLD_MNT = 300000;

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'ub-central',
    name: { mn: 'УБ төвийн бүс (А бүс)', en: 'Ulaanbaatar Central (Zone A)' },
    districts: {
      mn: 'ЧД, СБД, БГД болон хотын төвийн бүс',
      en: 'Chingeltei, Sukhbaatar, Bayangol & downtown Ulaanbaatar',
    },
    eta: {
      mn: 'Дараагийн өглөөний хүргэлт (SMS мэдэгдэлтэй)',
      en: 'Next-morning fresh delivery (SMS alert evening prior)',
    },
    feeMnt: 5000,
    eligibleForFreeThreshold: true,
  },
  {
    id: 'ub-outer',
    name: { mn: 'УБ захын бүс (Б бүс)', en: 'Ulaanbaatar Extended (Zone B)' },
    districts: {
      mn: 'Баруун: СХД · Зүүн: БЗД · Урд: ХУД Зайсан',
      en: 'West: SKD · East: BZD · South: HUD Zaisan',
    },
    eta: {
      mn: 'Дараагийн өглөөний хүргэлт (19:00 хүртэл хаяг солих)',
      en: 'Next-morning delivery (update address before 19:00)',
    },
    feeMnt: 8000,
    eligibleForFreeThreshold: true,
  },
  {
    id: 'cafe-pickup',
    name: { mn: 'Кафегаас заалаар авах', en: 'Greeno Cafe Pickup (Morning St.)' },
    districts: {
      mn: 'ЧД, 1-р хороо, Өглөөний гудамж (М100-р байр / Гутлын 22)',
      en: 'Morning Street (Juulchny St, Bldg M100, west of Sukhbaatar Sq.)',
    },
    eta: {
      mn: '08:30 – 20:00 цагийн хооронд бэлэн',
      en: 'Ready daily 08:30 – 20:00',
    },
    feeMnt: 0,
    eligibleForFreeThreshold: true,
  },
];

export function calculateDeliveryFee(zoneId: string, subtotalMnt: number): number {
  const zone = DELIVERY_ZONES.find((item) => item.id === zoneId) ?? DELIVERY_ZONES[0];
  if (zone.feeMnt === 0) return 0;
  if (zone.eligibleForFreeThreshold && subtotalMnt >= FREE_DELIVERY_THRESHOLD_MNT) {
    return 0;
  }
  return zone.feeMnt;
}

export type OrderStatusKey =
  | 'new'
  | 'paid'
  | 'pressing'
  | 'out_for_delivery'
  | 'delivered';

export interface OrderStatusDefinition {
  key: OrderStatusKey;
  label: { mn: string; en: string };
  description: { mn: string; en: string };
}

export const ORDER_STATUSES: OrderStatusDefinition[] = [
  {
    key: 'new',
    label: { mn: 'Захиалга үүссэн', en: 'Order Placed' },
    description: {
      mn: 'Таны захиалга erxes системд бүртгэгдлээ',
      en: 'Order registered in erxes 3.0',
    },
  },
  {
    key: 'paid',
    label: { mn: 'QPay баталгаажсан', en: 'QPay Confirmed' },
    description: {
      mn: 'Төлбөр амжилттай баталгаажиж eBarimt үүслээ',
      en: 'Payment confirmed & eBarimt receipt issued',
    },
  },
  {
    key: 'pressing',
    label: { mn: 'Шинэхэн шахаж байна', en: 'Cold-Pressing Fresh' },
    description: {
      mn: 'Greeno гал тогоонд шинэхэн шахаж шилэн саванд савлаж байна',
      en: 'Freshly cold-pressed & bottled in sanitized glass',
    },
  },
  {
    key: 'out_for_delivery',
    label: { mn: 'Хүргэлтэд гарсан', en: 'Out for Delivery' },
    description: {
      mn: 'Хүргэлтийн ажилтан замдаа гарлаа (хоосон шилээ бэлдээрэй)',
      en: 'Courier is en route (please have return bottles ready)',
    },
  },
  {
    key: 'delivered',
    label: { mn: 'Хүргэгдсэн', en: 'Delivered' },
    description: {
      mn: 'Хэрэглэгчид амжилттай хүлээлгэн өглөө',
      en: 'Successfully delivered to customer',
    },
  },
];
