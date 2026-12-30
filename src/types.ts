export type PageRoute = 'home' | 'used-cars' | 'auto-parts' | 'motorcycles';

export type Language = 'pt' | 'es' | 'zh' | 'en';

export type PowertrainCategory = 'Gasolina' | 'Híbrido' | 'Elétrico';
export type RawPowertrainType = 'ICE' | 'BEV' | 'PHEV' | 'HEV' | 'REEV';

export interface UsedVehicle {
  id: string;
  modelId?: string;
  serialNumber: string;
  plate: string;
  vin: string;
  brand: string;
  model: string;
  powertrain: PowertrainCategory;
  rawPowertrain: RawPowertrainType;
  displacementCc: number;
  year: number;
  mileageKm: number;
  mileageRecorded: boolean;
  mileageLabel?: string;
  vinType?: string;
  saleStatus?: string;
  grade: string;
  color: string;
  assemblyDate: string;
  catalyticStatus: string;
  inspectionNotes: string;
  deductionAmount: number;
  deductionSettled: string;
  chaboshiPcUrl: string;
  chaboshiMobileUrl: string;
  buybackEligible: string;
  drClassification: string;
  fobPriceRmb: number;
  imageUrl: string;
  fallbackImageUrl: string;
}

export interface ModelKeyFeatures {
  modelId: string;
  summary: string;
  comfort: string[];
  performance: string[];
  safetyTech: string[];
  updatedAt?: string;
}

export interface VehicleModel {
  id: string;
  brandZh: string;
  brandKey: string;
  brandDisplay: string;
  modelZh: string;
  modelEn: string;
  trimDetail: string;
  rawPowertrain: RawPowertrainType;
  powertrain: PowertrainCategory;
  displacementCc: number;
  yearRange: string;
  mileageRange: string;
  purchasePriceRmb: number;
  fobRefRmb: number;
  fobRefUsd: number;
  imageUrl: string;
  fallbackImageUrl: string;
  keyFeatures: ModelKeyFeatures;
}

export type PriceRangeId = 'all' | 'under12k' | '12kto20k' | '20kto35k' | 'over35k';

export interface SpecItem {
  label: string;
  value: string;
  note: string;
}

export interface SpecCategoryGroup {
  category: string;
  items: SpecItem[];
}

export interface ModelSpecSheet {
  modelId: string;
  title: string;
  sheetId: string;
  sheetUrl: string;
  verifiedAt: string;
  sources: string;
  metadata: Array<{ label: string; value: string }>;
  categories: SpecCategoryGroup[];
}

export type PartCategoryId = 'filters' | 'ignition' | 'chassis' | 'wipers' | 'brakes';
export type PartGradeTier = 'OEM' | 'OES' | 'Aftermarket';

export interface AutoPartCategoryItem {
  id: PartCategoryId;
  grade: PartGradeTier;
}

export interface InquiryContext {
  subject: string;
  category: 'used-cars' | 'auto-parts' | 'motorcycles' | 'general';
}

export interface PreOrderVehiclePayload {
  serialNumber: string;
  vin: string;
  brand: string;
  model: string;
  year: number;
  color: string;
  powertrain: string;
  rawPowertrain: RawPowertrainType;
  displacementCc: number;
  grade: string;
  fobUsd: number;
  fobRmb: number;
  estimatedFreightUsd: number;
  estimatedCustomsTaxesUsd: number;
  estimatedLandedUsd: number;
}

export interface PreOrderRequestPayload {
  contactName: string;
  companyName: string;
  phone: string;
  email: string;
  country: string;
  shippingAddress: string;
  notes: string;
  language: Language;
  vehicles: PreOrderVehiclePayload[];
  totalFobUsd: number;
  totalEstimatedLandedUsd: number;
}

export interface PreOrderResponsePayload {
  ok: boolean;
  orderId: string;
  deliveredViaServer: boolean;
  recipientEmail: string;
  mailtoUrl: string;
  emailBodyText: string;
}
