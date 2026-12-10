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
  estimatedTotalPkr: number;
  estimatedSavingsPkr: number;
  note: string;
  status: 'Pending Pickup' | 'Factory Reviewing';
  submittedAt: string;
}
