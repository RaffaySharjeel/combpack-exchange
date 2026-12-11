import { Language } from '../types';

export const ZONE_DELIVERY_FEES: Record<string, number> = {
  'Korangi Industrial Area': 1500,
  'SITE Area': 1200,
  'Landhi Industrial Zone': 1800,
  'Federal B Industrial Area': 1200,
  'Port Qasim': 2400,
  'Bin Qasim Industrial Park': 2500,
};

export function getZoneDeliveryFee(pickupArea: string): number {
  return ZONE_DELIVERY_FEES[pickupArea] ?? 1500;
}

export const COPY: Record<
  Language,
  {
    navCatalog: string;
    navPricing: string;
    navInquiries: string;
    listOffCuts: string;
    heroKicker: string;
    heroHeadline: string;
    heroSub: string;
    browseCta: string;
    listCta: string;
    metricDiverted: string;
    metricSavings: string;
    metricBatches: string;
    catalogTitle: string;
    inspectBtn: string;
    inquiriesTitle: string;
    inquiriesSub: string;
    paymentMethodLabel: string;
    deliveryOptionLabel: string;
  }
> = {
  en: {
    navCatalog: 'Surplus Catalog',
    navPricing: 'Pricing Spread',
    navInquiries: 'Inquiries Log',
    listOffCuts: '+ List Off-Cuts',
    heroKicker:
      'Karachi Corrugated Surplus Network · Korangi, SITE, Landhi & Port Qasim',
    heroHeadline:
      'Factory surplus corrugated board, priced between scrap and mill rate.',
    heroSub:
      'Karachi carton plants recover real margin above raddi rates on unused sheets, kraft roll ends, and die-cut trimmings. E-commerce sellers and workshops save up to 47% below virgin sheet prices with direct pickup or Karachi delivery.',
    browseCta: 'Browse Surplus Batches',
    listCta: 'List Factory Off-Cuts',
    metricDiverted: 'Diverted from Scrap',
    metricSavings: 'Avg. Buyer Savings',
    metricBatches: 'Active Batches',
    catalogTitle: 'Available Surplus Batches',
    inspectBtn: 'Inspect Specs & Request Batch',
    inquiriesTitle: 'Inquiries Log',
    inquiriesSub:
      'Live pickup & delivery requests submitted by Karachi workshops, D2C brands, and print converters.',
    paymentMethodLabel: 'Payment Method',
    deliveryOptionLabel: 'Delivery / Pickup Option',
  },
  ur: {
    navCatalog: 'سرپلس کیٹلاگ',
    navPricing: 'قیمتوں کا فرق',
    navInquiries: 'انکوائری لاگ',
    listOffCuts: '+ مال لسٹ کریں',
    heroKicker:
      'کراچی کارٹن سرپلس نیٹ ورک · کورنگی، سائٹ، لانڈھی اور پورٹ قاسم',
    heroHeadline:
      'فیکٹری کا فاضل کارٹن اور کرافٹ مال، ردی سے اوپر اور نئے بورڈ سے کم قیمت پر۔',
    heroSub:
      'کراچی کی کارٹن فیکٹریاں بچے ہوئے گتے کی شیٹس، کرافٹ رول اینڈز اور کٹنگز کو ردی کے بجائے بہتر قیمت پر فروخت کرتی ہیں۔ چھوٹے کاروبار اور ای کامرس سیلرز 47% تک بچت کے ساتھ پک اپ یا کراچی ڈیلیوری حاصل کر سکتے ہیں۔',
    browseCta: 'سرپلس مال دیکھیں',
    listCta: 'فیکٹری مال لسٹ کریں',
    metricDiverted: 'ردی سے بچایا گیا مال',
    metricSavings: 'اوسط خریدار بچت',
    metricBatches: 'دستیاب بیچز',
    catalogTitle: 'دستیاب سرپلس بیچز',
    inspectBtn: 'تفصیلات دیکھیں اور آرڈر کریں',
    inquiriesTitle: 'آرڈر اور انکوائری لاگ',
    inquiriesSub:
      'کراچی کے ورکشاپس اور کاروباروں کی جانب سے بھیجی گئی پک اپ اور ڈیلیوری درخواستیں۔',
    paymentMethodLabel: 'ادائیگی کا طریقہ',
    deliveryOptionLabel: 'پک اپ یا ڈیلیوری کا انتخاب',
  },
};
