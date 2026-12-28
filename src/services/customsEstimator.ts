import { Language, RawPowertrainType, UsedVehicle } from '../types';

export type CountryCode =
  | 'MX'
  | 'GT'
  | 'CR'
  | 'PA'
  | 'HN'
  | 'SV'
  | 'NI'
  | 'BZ'
  | 'CO'
  | 'CL'
  | 'PE'
  | 'EC'
  | 'AR'
  | 'BR'
  | 'UY'
  | 'DO'
  | 'OTHER';

export interface VehicleLandedEstimate {
  countryCode: CountryCode;
  fobUsd: number;
  freightUsd: number;
  cifUsd: number;
  importDutyUsd: number;
  exciseTaxUsd: number;
  vatUsd: number;
  portAndBrokerUsd: number;
  totalCustomsTaxesUsd: number;
  totalLandedUsd: number;
  effectiveMultiplierPct: number;
  displacementLabel: string;
}

interface CountryTaxRule {
  freightUsd: number;
  portAndBrokerUsd: number;
  vatRate: Record<RawPowertrainType, number>;
  dutyRate: (powertrain: RawPowertrainType, cc: number) => number;
  exciseRate: (powertrain: RawPowertrainType, cc: number) => number;
  note: Record<Language, string>;
}

export function resolveCountryCode(countryLabel: string): CountryCode {
  const s = countryLabel.toLowerCase();
  if (s.includes('méx') || s.includes('mex') || s.includes('墨西哥')) return 'MX';
  if (s.includes('guatemala') || s.includes('危地马拉')) return 'GT';
  if (s.includes('costa rica') || s.includes('哥斯达黎加')) return 'CR';
  if (s.includes('panam') || s.includes('巴拿马')) return 'PA';
  if (s.includes('honduras') || s.includes('洪都拉斯')) return 'HN';
  if (s.includes('salvador') || s.includes('萨尔瓦多')) return 'SV';
  if (s.includes('nicar') || s.includes('尼加拉瓜')) return 'NI';
  if (s.includes('belic') || s.includes('beliz') || s.includes('伯利兹')) return 'BZ';
  if (s.includes('colomb') || s.includes('哥伦比亚')) return 'CO';
  if (s.includes('chile') || s.includes('智利')) return 'CL';
  if (s.includes('perú') || s.includes('peru') || s.includes('秘鲁')) return 'PE';
  if (s.includes('ecuad') || s.includes('equad') || s.includes('厄瓜多尔')) return 'EC';
  if (s.includes('argent') || s.includes('阿根廷')) return 'AR';
  if (s.includes('bras') || s.includes('braz') || s.includes('巴西')) return 'BR';
  if (s.includes('urug') || s.includes('乌拉圭')) return 'UY';
  if (s.includes('dominic') || s.includes('多米尼加')) return 'DO';
  return 'OTHER';
}

const COUNTRY_RULES: Record<CountryCode, CountryTaxRule> = {
  MX: {
    freightUsd: 1550,
    portAndBrokerUsd: 520,
    vatRate: { BEV: 0.16, PHEV: 0.16, HEV: 0.16, REEV: 0.16, ICE: 0.16 },
    dutyRate: (pt, cc) => {
      if (pt === 'BEV') return 0.35;
      if (pt === 'PHEV' || pt === 'HEV' || pt === 'REEV') return 0.4;
      return cc > 1600 ? 0.5 : 0.45;
    },
    exciseRate: (pt, cc) => {
      if (pt === 'BEV') return 0;
      if (pt === 'PHEV' || pt === 'HEV' || pt === 'REEV') return 0.02;
      return cc > 1800 ? 0.05 : 0.025;
    },
    note: {
      es: 'México: Arancel general no-TLC según origen/motriz + ISAN por cilindrada + IVA 16%.',
      pt: 'México: Tarifa geral extra-TLC por motorização + ISAN por cilindrada + IVA 16%.',
      zh: '墨西哥：按非自贸区源地及动总适用进口关税 + 排量附加税 (ISAN) + 16% 增值税。',
      en: 'Mexico: Non-FTA import tariff by powertrain + displacement ISAN + 16% VAT.',
    },
  },
  GT: {
    freightUsd: 1600,
    portAndBrokerUsd: 460,
    vatRate: { BEV: 0.12, PHEV: 0.12, HEV: 0.12, REEV: 0.12, ICE: 0.12 },
    dutyRate: (pt, cc) => {
      if (pt === 'BEV') return 0.0;
      if (pt === 'PHEV' || pt === 'HEV' || pt === 'REEV') return 0.05;
      return cc > 1800 ? 0.2 : 0.15;
    },
    exciseRate: (pt, cc) => {
      if (pt === 'BEV') return 0.0;
      if (pt === 'PHEV') return 0.05;
      if (pt === 'HEV' || pt === 'REEV') return 0.07;
      return cc > 1800 ? 0.15 : 0.1;
    },
    note: {
      es: 'Guatemala: BEV con incentivo DAI 0% (Ley Movilidad Eléctrica); ICE DAI 15-20% + IPRIMA + IVA 12%.',
      pt: 'Guatemala: BEV com incentivo DAI 0%; ICE DAI 15-20% por cilindrada + IPRIMA + IVA 12%.',
      zh: '危地马拉：纯电车享受 0% 关税激励；燃油车按排量计征 15-20% 关税 + 首登税 (IPRIMA) + 12% IVA。',
      en: 'Guatemala: 0% DAI incentive for BEVs; ICE 15-20% DAI by displacement + IPRIMA + 12% VAT.',
    },
  },
  CR: {
    freightUsd: 1650,
    portAndBrokerUsd: 520,
    vatRate: { BEV: 0.04, PHEV: 0.13, HEV: 0.13, REEV: 0.13, ICE: 0.13 },
    dutyRate: (pt, cc) => {
      if (pt === 'BEV') return 0.0;
      if (pt === 'PHEV') return 0.03;
      if (pt === 'HEV' || pt === 'REEV') return 0.05;
      return cc > 1800 ? 0.12 : 0.1;
    },
    exciseRate: (pt, cc) => {
      if (pt === 'BEV') return 0.02;
      if (pt === 'PHEV') return 0.1;
      if (pt === 'HEV' || pt === 'REEV') return 0.15;
      if (cc > 2000) return 0.36;
      if (cc > 1600) return 0.28;
      return 0.2;
    },
    note: {
      es: 'Costa Rica: Incentivos verdes para BEV/PHEV (Ley 9518); ICE aplica DAI + Selectivo de Consumo por cc + IVA 13%.',
      pt: 'Costa Rica: Incentivos verdes para BEV/PHEV; ICE aplica DAI + Seletivo por cilindrada + IVA 13%.',
      zh: '哥斯达黎加：纯电/插混享绿色减免（第 9518 号法）；燃油车按排量梯级征收选择性消费税 + 13% IVA。',
      en: 'Costa Rica: Green tax exemptions for BEV/PHEV; ICE taxed progressively by cc + 13% VAT.',
    },
  },
  PA: {
    freightUsd: 1550,
    portAndBrokerUsd: 450,
    vatRate: { BEV: 0.0, PHEV: 0.07, HEV: 0.07, REEV: 0.07, ICE: 0.07 },
    dutyRate: (pt, cc) => {
      if (pt === 'BEV') return 0.0;
      if (pt === 'PHEV') return 0.05;
      if (pt === 'HEV' || pt === 'REEV') return 0.08;
      return cc > 1800 ? 0.2 : 0.15;
    },
    exciseRate: (pt, cc) => {
      if (pt === 'BEV') return 0.0;
      if (pt === 'PHEV' || pt === 'HEV' || pt === 'REEV') return 0.0;
      return cc > 1800 ? 0.05 : 0.02;
    },
    note: {
      es: 'Panamá: Ley 295 exime 0% arancel e ITBMS en eléctricos; ICE 15-20% arancel según cilindrada + ITBMS 7%.',
      pt: 'Panamá: Lei 295 isenta 0% tarifa e ITBMS para elétricos; ICE 15-20% tarifa + ITBMS 7%.',
      zh: '巴拿马：第 295 号法案免除纯电车进口关税及 ITBMS；燃油车按排量适用 15-20% 关税 + 7% ITBMS。',
      en: 'Panama: Law 295 grants 0% duty & VAT exemption for BEVs; ICE 15-20% duty + 7% ITBMS.',
    },
  },
  HN: {
    freightUsd: 1650,
    portAndBrokerUsd: 480,
    vatRate: { BEV: 0.0, PHEV: 0.15, HEV: 0.15, REEV: 0.15, ICE: 0.15 },
    dutyRate: (pt, cc) => {
      if (pt === 'BEV') return 0.0;
      if (pt === 'PHEV' || pt === 'HEV' || pt === 'REEV') return 0.08;
      return cc > 1800 ? 0.15 : 0.1;
    },
    exciseRate: (pt, cc) => {
      if (pt === 'BEV') return 0.0;
      if (pt === 'PHEV' || pt === 'HEV' || pt === 'REEV') return 0.05;
      return cc > 1800 ? 0.15 : 0.1;
    },
    note: {
      es: 'Honduras: Exención ecológica BEV; ICE aplica DAI 10-15% + Ecotasa/Selectivo por cc + ISV 15%.',
      pt: 'Honduras: Isenção ecológica BEV; ICE aplica DAI 10-15% + Seletivo por cc + ISV 15%.',
      zh: '洪都拉斯：纯电车享受环保免税；燃油车计征 10-15% 关税 + 排量环境附加税 + 15% 销售税。',
      en: 'Honduras: Eco exemption for BEVs; ICE 10-15% DAI + displacement eco-tax + 15% ISV.',
    },
  },
  SV: {
    freightUsd: 1620,
    portAndBrokerUsd: 460,
    vatRate: { BEV: 0.0, PHEV: 0.13, HEV: 0.13, REEV: 0.13, ICE: 0.13 },
    dutyRate: (pt, cc) => {
      if (pt === 'BEV') return 0.0;
      if (pt === 'PHEV' || pt === 'HEV' || pt === 'REEV') return 0.05;
      return cc > 1800 ? 0.25 : 0.2;
    },
    exciseRate: (pt, cc) => {
      if (pt === 'BEV') return 0.0;
      if (pt === 'PHEV' || pt === 'HEV' || pt === 'REEV') return 0.02;
      return cc > 1800 ? 0.05 : 0.03;
    },
    note: {
      es: 'El Salvador: Incentivos Ley Fomento Vehículos Eléctricos (BEV 0% DAI/IVA); ICE DAI 20-25% + IVA 13%.',
      pt: 'El Salvador: Incentivos para BEV (0% DAI/IVA); ICE DAI 20-25% + IVA 13%.',
      zh: '萨尔瓦多：纯电车免关税与增值税；燃油车按排量适用 20-25% DAI 关税 + 13% IVA。',
      en: 'El Salvador: BEV 0% duty/VAT incentives; ICE 20-25% DAI + 13% VAT.',
    },
  },
  NI: {
    freightUsd: 1650,
    portAndBrokerUsd: 480,
    vatRate: { BEV: 0.0, PHEV: 0.15, HEV: 0.15, REEV: 0.15, ICE: 0.15 },
    dutyRate: (pt, cc) => {
      if (pt === 'BEV') return 0.0;
      if (pt === 'PHEV' || pt === 'HEV' || pt === 'REEV') return 0.05;
      return cc > 1800 ? 0.15 : 0.1;
    },
    exciseRate: (pt, cc) => {
      if (pt === 'BEV') return 0.0;
      if (pt === 'PHEV' || pt === 'HEV' || pt === 'REEV') return 0.08;
      return cc > 1800 ? 0.25 : 0.15;
    },
    note: {
      es: 'Nicaragua: Exoneración arancelaria/IVA para BEV; ICE aplica DAI + ISC por cilindrada (15-25%) + IVA 15%.',
      pt: 'Nicarágua: Isenção para BEV; ICE aplica DAI + ISC por cilindrada (15-25%) + IVA 15%.',
      zh: '尼加拉瓜：纯电车免除关税及 IVA；燃油车按排量计征 15-25% 消费税 (ISC) + 15% IVA。',
      en: 'Nicaragua: BEV duty/VAT exemptions; ICE DAI + 15-25% ISC by cc + 15% VAT.',
    },
  },
  BZ: {
    freightUsd: 1700,
    portAndBrokerUsd: 490,
    vatRate: { BEV: 0.125, PHEV: 0.125, HEV: 0.125, REEV: 0.125, ICE: 0.125 },
    dutyRate: (pt, cc) => {
      if (pt === 'BEV') return 0.1;
      if (pt === 'PHEV' || pt === 'HEV' || pt === 'REEV') return 0.2;
      return cc > 1800 ? 0.45 : 0.35;
    },
    exciseRate: (pt, cc) => {
      if (pt === 'BEV') return 0.02;
      return cc > 1800 ? 0.05 : 0.03;
    },
    note: {
      es: 'Belice: Arancel por cilindrada y motriz (BEV 10%, ICE 35-45%) + GST 12.5% + tasa ambiental.',
      pt: 'Belize: Tarifa por cilindrada e motorização (BEV 10%, ICE 35-45%) + GST 12,5%.',
      zh: '伯利兹：按排量及动力类型适用分级关税（纯电 10%、燃油 35-45%）+ 12.5% GST。',
      en: 'Belize: Displacement-tiered import duty (10% BEV, 35-45% ICE) + 12.5% GST.',
    },
  },
  CO: {
    freightUsd: 1600,
    portAndBrokerUsd: 520,
    vatRate: { BEV: 0.05, PHEV: 0.05, HEV: 0.19, REEV: 0.05, ICE: 0.19 },
    dutyRate: (pt, cc) => {
      if (pt === 'BEV') return 0.05;
      if (pt === 'PHEV' || pt === 'REEV') return 0.08;
      if (pt === 'HEV') return 0.1;
      return cc > 1800 ? 0.35 : 0.35;
    },
    exciseRate: (pt, cc) => {
      if (pt === 'BEV' || pt === 'PHEV' || pt === 'REEV') return 0.0;
      if (pt === 'HEV') return 0.08;
      return cc > 1800 ? 0.16 : 0.08;
    },
    note: {
      es: 'Colombia: BEV 5% / PHEV 8% con IVA 5%; ICE 35% arancel + Impoconsumo 8-16% por cilindrada/valor + IVA 19%.',
      pt: 'Colômbia: BEV 5% / PHEV 8% com IVA 5%; ICE 35% tarifa + Impoconsumo 8-16% + IVA 19%.',
      zh: '哥伦比亚：纯电 5% / 插混 8% 关税且享 5% 低 IVA；燃油车 35% 关税 + 8-16% 消费税 + 19% IVA。',
      en: 'Colombia: Preferential 5% BEV / 8% PHEV tariff + 5% VAT; ICE 35% duty + 8-16% excise + 19% VAT.',
    },
  },
  CL: {
    freightUsd: 1550,
    portAndBrokerUsd: 440,
    vatRate: { BEV: 0.19, PHEV: 0.19, HEV: 0.19, REEV: 0.19, ICE: 0.19 },
    dutyRate: () => 0.0,
    exciseRate: (pt, cc) => {
      if (pt === 'BEV') return 0.0;
      if (pt === 'PHEV' || pt === 'HEV' || pt === 'REEV') return 0.015;
      return cc > 1800 ? 0.045 : 0.025;
    },
    note: {
      es: 'Chile: Arancel 0% bajo TLC China-Chile (certificado origen) + Impuesto Verde según emisiones + IVA 19%.',
      pt: 'Chile: Tarifa 0% pelo TLC China-Chile + Imposto Verde por emissões + IVA 19%.',
      zh: '智利：凭中国—智利自贸区原产地证享 0% 关税 + 碳排放绿色税 + 19% IVA。',
      en: 'Chile: 0% tariff under China-Chile FTA (with CO) + CO2 green tax + 19% VAT.',
    },
  },
  PE: {
    freightUsd: 1500,
    portAndBrokerUsd: 450,
    vatRate: { BEV: 0.18, PHEV: 0.18, HEV: 0.18, REEV: 0.18, ICE: 0.18 },
    dutyRate: () => 0.06,
    exciseRate: (pt, cc) => {
      if (pt === 'BEV' || pt === 'PHEV' || pt === 'HEV' || pt === 'REEV') return 0.0;
      return cc > 1800 ? 0.12 : 0.08;
    },
    note: {
      es: 'Perú: Arancel Ad Valorem 6%; BEV/HEV exonerados de ISC; ICE aplica ISC por cilindrada + IGV 18%.',
      pt: 'Peru: Tarifa Ad Valorem 6%; BEV/HEV isentos de ISC; ICE aplica ISC por cilindrada + IGV 18%.',
      zh: '秘鲁：6% 进口关税，纯电及混动免消费税 (ISC)；燃油车按排量计征 ISC + 18% IGV。',
      en: 'Peru: 6% Ad Valorem duty; 0% ISC for BEV/HEV; ICE taxed by displacement + 18% IGV.',
    },
  },
  EC: {
    freightUsd: 1600,
    portAndBrokerUsd: 490,
    vatRate: { BEV: 0.0, PHEV: 0.15, HEV: 0.15, REEV: 0.15, ICE: 0.15 },
    dutyRate: (pt, cc) => {
      if (pt === 'BEV') return 0.0;
      if (pt === 'PHEV' || pt === 'HEV' || pt === 'REEV') return 0.1;
      return cc > 1800 ? 0.35 : 0.3;
    },
    exciseRate: (pt, cc) => {
      if (pt === 'BEV') return 0.0;
      if (pt === 'PHEV' || pt === 'HEV' || pt === 'REEV') return 0.05;
      return cc > 1800 ? 0.18 : 0.12;
    },
    note: {
      es: 'Ecuador: BEV 0% arancel e IVA 0%; híbridos reducidos; ICE 30-35% arancel + ICE por cilindrada + IVA 15%.',
      pt: 'Equador: BEV 0% tarifa e IVA 0%; híbridos reduzidos; ICE 30-35% tarifa + ICE por cc + IVA 15%.',
      zh: '厄瓜多尔：纯电车 0% 关税及 0% IVA；混动减征；燃油车 30-35% 关税 + 排量消费税 + 15% IVA。',
      en: 'Ecuador: 0% duty/VAT for BEVs; ICE 30-35% duty + displacement ICE excise + 15% VAT.',
    },
  },
  AR: {
    freightUsd: 1850,
    portAndBrokerUsd: 580,
    vatRate: { BEV: 0.21, PHEV: 0.21, HEV: 0.21, REEV: 0.21, ICE: 0.21 },
    dutyRate: (pt) => {
      if (pt === 'BEV' || pt === 'PHEV' || pt === 'HEV' || pt === 'REEV') return 0.16;
      return 0.35;
    },
    exciseRate: (pt, cc) => {
      if (pt === 'BEV') return 0.04;
      if (pt === 'PHEV' || pt === 'HEV' || pt === 'REEV') return 0.06;
      return cc > 1800 ? 0.12 : 0.08;
    },
    note: {
      es: 'Argentina: Arancel AEC 35% (reducciones por cupo eléctrico/híbrido) + tasa estadística + IVA 21%.',
      pt: 'Argentina: Tarifa AEC 35% (cotas reduzidas para elétricos/híbridos) + taxa estatística + IVA 21%.',
      zh: '阿根廷：通用对外关税 35%（新能源配额享减免）+ 统计税 + 21% IVA。',
      en: 'Argentina: 35% AEC duty (reduced quota for EV/Hybrid) + statistical fee + 21% VAT.',
    },
  },
  BR: {
    freightUsd: 1850,
    portAndBrokerUsd: 620,
    vatRate: { BEV: 0.18, PHEV: 0.18, HEV: 0.18, REEV: 0.18, ICE: 0.18 },
    dutyRate: () => 0.35,
    exciseRate: (pt, cc) => {
      if (pt === 'BEV') return 0.18;
      if (pt === 'PHEV' || pt === 'HEV' || pt === 'REEV') return 0.21;
      return cc > 1800 ? 0.26 : 0.22;
    },
    note: {
      es: 'Brasil: Arancel uniforme 35% (Mover 2026) + IPI por cilindrada/eficiencia + PIS/COFINS + ICMS (~18%).',
      pt: 'Brasil: Alíquota uniforme de 35% (Mover 2026) + IPI por cilindrada/motriz + PIS/COFINS + ICMS (~18%).',
      zh: '巴西：2026年7月起全动力统一 35% 进口关税 + 按排量/动总计征 IPI + PIS/COFINS + 约 18% ICMS。',
      en: 'Brazil: Uniform 35% import tariff (Mover 2026) + engine/efficiency IPI + PIS/COFINS + ~18% ICMS.',
    },
  },
  UY: {
    freightUsd: 1850,
    portAndBrokerUsd: 540,
    vatRate: { BEV: 0.22, PHEV: 0.22, HEV: 0.22, REEV: 0.22, ICE: 0.22 },
    dutyRate: (pt) => {
      if (pt === 'BEV') return 0.0;
      if (pt === 'PHEV' || pt === 'HEV' || pt === 'REEV') return 0.12;
      return 0.23;
    },
    exciseRate: (pt, cc) => {
      if (pt === 'BEV') return 0.0;
      if (pt === 'PHEV' || pt === 'HEV' || pt === 'REEV') return 0.05;
      return cc > 1800 ? 0.25 : 0.2;
    },
    note: {
      es: 'Uruguay: BEV 0% arancel e IMESI 0%; ICE aplica 23% arancel + IMESI por cilindrada + IVA 22%.',
      pt: 'Uruguai: BEV 0% tarifa e IMESI 0%; ICE aplica 23% tarifa + IMESI por cilindrada + IVA 22%.',
      zh: '乌拉圭：纯电车 0% 关税及 0% 特别税 (IMESI)；燃油车 23% 关税 + 按排量 IMESI + 22% IVA。',
      en: 'Uruguay: 0% tariff & IMESI for BEVs; ICE 23% duty + IMESI by displacement + 22% VAT.',
    },
  },
  DO: {
    freightUsd: 1800,
    portAndBrokerUsd: 520,
    vatRate: { BEV: 0.09, PHEV: 0.18, HEV: 0.18, REEV: 0.18, ICE: 0.18 },
    dutyRate: (pt) => {
      if (pt === 'BEV') return 0.1;
      if (pt === 'PHEV' || pt === 'HEV' || pt === 'REEV') return 0.12;
      return 0.2;
    },
    exciseRate: (pt, cc) => {
      if (pt === 'BEV') return 0.06;
      if (pt === 'PHEV' || pt === 'HEV' || pt === 'REEV') return 0.1;
      return cc > 1800 ? 0.17 : 0.14;
    },
    note: {
      es: 'Rep. Dominicana: Ley 103-13 reduce 50% arancel/ITBIS para BEV; ICE 20% arancel + primera placa + ITBIS 18%.',
      pt: 'Rep. Dominicana: Lei 103-13 reduz 50% tarifa/ITBIS para BEV; ICE 20% tarifa + placa + ITBIS 18%.',
      zh: '多米尼加：第 103-13 号法案给予纯电车关税及 ITBIS 减半优惠；燃油车 20% 关税 + 首登税 + 18% ITBIS。',
      en: 'Dominican Rep.: Law 103-13 halves BEV duty/ITBIS; ICE 20% duty + registration fee + 18% ITBIS.',
    },
  },
  OTHER: {
    freightUsd: 1650,
    portAndBrokerUsd: 500,
    vatRate: { BEV: 0.12, PHEV: 0.15, HEV: 0.15, REEV: 0.15, ICE: 0.15 },
    dutyRate: (pt, cc) => {
      if (pt === 'BEV') return 0.08;
      if (pt === 'PHEV' || pt === 'HEV' || pt === 'REEV') return 0.12;
      return cc > 1800 ? 0.25 : 0.2;
    },
    exciseRate: (pt, cc) => {
      if (pt === 'BEV') return 0.0;
      return cc > 1800 ? 0.12 : 0.08;
    },
    note: {
      es: 'Estimación regional estándar por cilindrada y motriz; confirme el régimen aduanero específico de su puerto.',
      pt: 'Estimativa regional padrão por cilindrada e motriz; confirme o regime aduaneiro do seu porto.',
      zh: '按标准拉美及中美洲关税与排量区间估算；具体清关税率以目的港海关实际核定为准。',
      en: 'Standard regional estimate by displacement and powertrain; verify specific local port tariffs.',
    },
  },
};

export function formatDisplacementLabel(
  rawPowertrain: RawPowertrainType,
  displacementCc: number
): string {
  if (rawPowertrain === 'BEV' || displacementCc <= 0) {
    return 'BEV (0 cc)';
  }
  const liters = (displacementCc / 1000).toFixed(1);
  return `${liters}L (${displacementCc.toLocaleString()} cc)`;
}

export function estimateVehicleLandedCost(
  vehicle: Pick<UsedVehicle, 'rawPowertrain' | 'displacementCc'>,
  fobUsd: number,
  countryLabel: string
): VehicleLandedEstimate {
  const countryCode = resolveCountryCode(countryLabel);
  const rule = COUNTRY_RULES[countryCode];
  const pt = vehicle.rawPowertrain || 'ICE';
  const cc = vehicle.displacementCc ?? 1498;

  const cifUsd = fobUsd + rule.freightUsd;
  const dutyRate = rule.dutyRate(pt, cc);
  const exciseRate = rule.exciseRate(pt, cc);
  const vatRate = rule.vatRate[pt];

  const importDutyUsd = Math.round(cifUsd * dutyRate);
  const exciseTaxUsd = Math.round((cifUsd + importDutyUsd) * exciseRate);
  const vatUsd = Math.round((cifUsd + importDutyUsd + exciseTaxUsd) * vatRate);
  const portAndBrokerUsd = rule.portAndBrokerUsd;

  const totalCustomsTaxesUsd = importDutyUsd + exciseTaxUsd + vatUsd;
  const totalLandedUsd = cifUsd + totalCustomsTaxesUsd + portAndBrokerUsd;
  const effectiveMultiplierPct =
    fobUsd > 0 ? Math.round(((totalLandedUsd - fobUsd) / fobUsd) * 100) : 0;

  return {
    countryCode,
    fobUsd,
    freightUsd: rule.freightUsd,
    cifUsd,
    importDutyUsd,
    exciseTaxUsd,
    vatUsd,
    portAndBrokerUsd,
    totalCustomsTaxesUsd,
    totalLandedUsd,
    effectiveMultiplierPct,
    displacementLabel: formatDisplacementBadgeText(pt, cc),
  };
}

function formatDisplacementBadgeText(pt: RawPowertrainType, cc: number): string {
  if (pt === 'BEV' || cc <= 0) return '0 cc (BEV)';
  return `${(cc / 1000).toFixed(1)}L`;
}

export function getCountryCustomsPolicyNote(countryLabel: string, language: Language): string {
  const code = resolveCountryCode(countryLabel);
  return COUNTRY_RULES[code].note[language];
}
