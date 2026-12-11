export type BatchCategory =
  | 'Corrugated Sheets'
  | 'Kraft Roll Ends'
  | 'Die-Cut Trimmings'
  | 'Carton Blanks';

export type BatchCondition =
  | 'Mint Surplus'
  | 'Edge-Trimmed'
  | 'Print Misrun'
  | 'Roll End';

export type SortOption =
  | 'savings-desc'
  | 'price-asc'
  | 'weight-desc'
  | 'newest';

export interface MaterialBatch {
  id: string;
  title: string;
  category: BatchCategory;
  condition: BatchCondition;
  lengthIn: number;
  widthIn: number;
  weightKg: number;
  pricePerKgPkr: number;
  newBoardPricePerKgPkr: number;
  scrapRatePerKgPkr: number;
  savingsPercent: number;
  pickupArea: string;
  factoryName: string;
  fluteSpec: string;
  gsmSpec: string;
  burstStrength: string;
  reuseIdeas: string[];
  notes: string;
  imageUrl?: string;
  createdAt: string;
}

export type Language = 'en' | 'ur';

export type PaymentMethod = 'Cash on Delivery (COD)' | 'Bank Transfer / Raast';

export type DeliveryOption = 'Self-Pickup (Gate)' | 'Karachi Van Delivery';

export interface BatchInquiry {
  id: string;
  batchId: string;
  batchTitle: string;
  pickupArea: string;
  buyerName: string;
  businessName: string;
  phone: string;
  requestedKg: number;
  pricePerKgPkr: number;
  deliveryOption: DeliveryOption;
  deliveryFeePkr: number;
  paymentMethod: PaymentMethod;
  estimatedTotalPkr: number;
  estimatedSavingsPkr: number;
  note: string;
  status: 'Pending Pickup' | 'Factory Reviewing';
  submittedAt: string;
}
