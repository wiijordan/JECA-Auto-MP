export type PageRoute = 'home' | 'used-cars' | 'auto-parts' | 'motorcycles';

export type Language = 'pt' | 'es' | 'zh' | 'en';

export type PowertrainCategory = 'Gasolina' | 'Híbrido' | 'Elétrico';
export type RawPowertrainType = 'ICE' | 'BEV' | 'PHEV' | 'HEV';

export interface UsedVehicle {
  id: string;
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

export interface DriveFileSummary {
  id: string;
  name: string;
  mimeType: string;
  modifiedTime?: string;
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
