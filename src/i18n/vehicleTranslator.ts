import { Language, UsedVehicle } from '../types';

const BRAND_TRANSLATIONS: Record<string, Record<Language, string>> = {
  'Chery (奇瑞)': {
    pt: 'Chery',
    es: 'Chery',
    zh: '奇瑞',
    en: 'Chery',
  },
  'Jetour (奇瑞捷途)': {
    pt: 'Jetour (Chery)',
    es: 'Jetour (Chery)',
    zh: '奇瑞捷途',
    en: 'Jetour (Chery)',
  },
  捷途: {
    pt: 'Jetour (Chery)',
    es: 'Jetour (Chery)',
    zh: '捷途',
    en: 'Jetour (Chery)',
  },
  奇瑞: {
    pt: 'Chery',
    es: 'Chery',
    zh: '奇瑞',
    en: 'Chery',
  },
  'Geely (吉利)': {
    pt: 'Geely',
    es: 'Geely',
    zh: '吉利',
    en: 'Geely',
  },
  'BYD (比亚迪)': {
    pt: 'BYD',
    es: 'BYD',
    zh: '比亚迪',
    en: 'BYD',
  },
  'Toyota (丰田)': {
    pt: 'Toyota',
    es: 'Toyota',
    zh: '丰田',
    en: 'Toyota',
  },
  丰田: {
    pt: 'Toyota',
    es: 'Toyota',
    zh: '丰田',
    en: 'Toyota',
  },
  BYD: {
    pt: 'BYD',
    es: 'BYD',
    zh: '比亚迪',
    en: 'BYD',
  },
  'Haval (哈弗)': {
    pt: 'Haval (GWM)',
    es: 'Haval (GWM)',
    zh: '哈弗',
    en: 'Haval (GWM)',
  },
  'Changan (长安)': {
    pt: 'Changan',
    es: 'Changan',
    zh: '长安',
    en: 'Changan',
  },
  'BMW (宝马)': {
    pt: 'BMW',
    es: 'BMW',
    zh: '宝马',
    en: 'BMW',
  },
  宝马: {
    pt: 'BMW',
    es: 'BMW',
    zh: '宝马',
    en: 'BMW',
  },
};

const MODEL_TRANSLATIONS: Record<string, Record<Language, string>> = {
  '奇瑞瑞虎7': {
    pt: 'Chery Tiggo 7',
    es: 'Chery Tiggo 7',
    zh: '奇瑞瑞虎7',
    en: 'Chery Tiggo 7',
  },
  '奇瑞瑞虎8': {
    pt: 'Chery Tiggo 8',
    es: 'Chery Tiggo 8',
    zh: '奇瑞瑞虎8',
    en: 'Chery Tiggo 8',
  },
  '奇瑞瑞虎5x': {
    pt: 'Chery Tiggo 5x',
    es: 'Chery Tiggo 5x',
    zh: '奇瑞瑞虎5x',
    en: 'Chery Tiggo 5x',
  },
  '奇瑞捷途旅行者': {
    pt: 'Jetour Traveler (T2)',
    es: 'Jetour Traveler (T2)',
    zh: '奇瑞捷途旅行者',
    en: 'Jetour Traveler (T2)',
  },
  '捷途大圣': {
    pt: 'Jetour Dashing',
    es: 'Jetour Dashing',
    zh: '捷途大圣',
    en: 'Jetour Dashing',
  },
  '捷途X70': {
    pt: 'Jetour X70',
    es: 'Jetour X70',
    zh: '捷途X70',
    en: 'Jetour X70',
  },
  卡罗拉: {
    pt: 'Toyota Corolla',
    es: 'Toyota Corolla',
    zh: '卡罗拉',
    en: 'Toyota Corolla',
  },
  '元Pro 401KM 尊贵型': {
    pt: 'BYD Yuan Pro 401KM Prestige',
    es: 'BYD Yuan Pro 401KM Prestige',
    zh: '元Pro 401KM 尊贵型',
    en: 'BYD Yuan Pro 401KM Prestige',
  },
  '宋Pro新能源 DM-i 51km 豪华型': {
    pt: 'BYD Song Pro DM-i 51km Luxury',
    es: 'BYD Song Pro DM-i 51km Luxury',
    zh: '宋Pro新能源 DM-i 51km 豪华型',
    en: 'BYD Song Pro DM-i 51km Luxury',
  },
  '元PLUS 冠军版 510KM 领先型': {
    pt: 'BYD Yuan Plus (Atto 3) 510KM',
    es: 'BYD Yuan Plus (Atto 3) 510KM',
    zh: '元PLUS 冠军版 510KM 领先型',
    en: 'BYD Yuan Plus (Atto 3) 510KM',
  },
  'C-HR 2.0L 精英版': {
    pt: 'Toyota C-HR 2.0L Elite',
    es: 'Toyota C-HR 2.0L Elite',
    zh: 'C-HR 2.0L 精英版',
    en: 'Toyota C-HR 2.0L Elite',
  },
  '锋兰达 2.0L 智能电混双擎 领先版': {
    pt: 'Toyota Frontlander (Corolla Cross) 2.0L HEV',
    es: 'Toyota Frontlander (Corolla Cross) 2.0L HEV',
    zh: '锋兰达 2.0L 智能电混双擎 领先版',
    en: 'Toyota Frontlander (Corolla Cross) 2.0L HEV',
  },
  '比亚迪宋PLUS': {
    pt: 'BYD Song Plus',
    es: 'BYD Song Plus',
    zh: '比亚迪宋PLUS',
    en: 'BYD Song Plus',
  },
  '比亚迪海豚': {
    pt: 'BYD Dolphin',
    es: 'BYD Dolphin',
    zh: '比亚迪海豚',
    en: 'BYD Dolphin',
  },
  '吉利星越L': {
    pt: 'Geely Monjaro',
    es: 'Geely Monjaro',
    zh: '吉利星越L',
    en: 'Geely Monjaro',
  },
  '哈弗H6': {
    pt: 'Haval H6',
    es: 'Haval H6',
    zh: '哈弗H6',
    en: 'Haval H6',
  },
  '宝马X3 xDrive25L 豪华套装': {
    pt: 'BMW X3 xDrive25L Luxury Package',
    es: 'BMW X3 xDrive25L Paquete Lujo',
    zh: '宝马X3 xDrive25L 豪华套装',
    en: 'BMW X3 xDrive25L Luxury Package',
  },
  '宝马X1 sDrive25Li M运动套装': {
    pt: 'BMW X1 sDrive25Li M Sport Package',
    es: 'BMW X1 sDrive25Li Paquete M Sport',
    zh: '宝马X1 sDrive25Li M运动套装',
    en: 'BMW X1 sDrive25Li M Sport Package',
  },
};

const POWERTRAIN_TRANSLATIONS: Record<UsedVehicle['powertrain'], Record<Language, string>> = {
  Gasolina: {
    pt: 'Gasolina',
    es: 'Gasolina',
    zh: '燃油',
    en: 'Gasoline',
  },
  Híbrido: {
    pt: 'Híbrido',
    es: 'Híbrido',
    zh: '混动',
    en: 'Hybrid',
  },
  Elétrico: {
    pt: 'Elétrico',
    es: 'Eléctrico',
    zh: '纯电',
    en: 'Electric',
  },
};

const COLOR_TRANSLATIONS: Record<string, Record<Language, string>> = {
  白色: { pt: 'Branco', es: 'Blanco', zh: '白色', en: 'White' },
  白: { pt: 'Branco', es: 'Blanco', zh: '白色', en: 'White' },
  white: { pt: 'Branco', es: 'Blanco', zh: '白色', en: 'White' },
  灰色: { pt: 'Cinza', es: 'Gris', zh: '灰色', en: 'Gray' },
  灰: { pt: 'Cinza', es: 'Gris', zh: '灰色', en: 'Gray' },
  gray: { pt: 'Cinza', es: 'Gris', zh: '灰色', en: 'Gray' },
  grey: { pt: 'Cinza', es: 'Gris', zh: '灰色', en: 'Gray' },
  银色: { pt: 'Prata', es: 'Plata', zh: '银色', en: 'Silver' },
  银: { pt: 'Prata', es: 'Plata', zh: '银色', en: 'Silver' },
  silver: { pt: 'Prata', es: 'Plata', zh: '银色', en: 'Silver' },
  黑色: { pt: 'Preto', es: 'Negro', zh: '黑色', en: 'Black' },
  黑: { pt: 'Preto', es: 'Negro', zh: '黑色', en: 'Black' },
  black: { pt: 'Preto', es: 'Negro', zh: '黑色', en: 'Black' },
  红色: { pt: 'Vermelho', es: 'Rojo', zh: '红色', en: 'Red' },
  红: { pt: 'Vermelho', es: 'Rojo', zh: '红色', en: 'Red' },
  red: { pt: 'Vermelho', es: 'Rojo', zh: '红色', en: 'Red' },
  蓝色: { pt: 'Azul', es: 'Azul', zh: '蓝色', en: 'Blue' },
  蓝: { pt: 'Azul', es: 'Azul', zh: '蓝色', en: 'Blue' },
  blue: { pt: 'Azul', es: 'Azul', zh: '蓝色', en: 'Blue' },
  绿色: { pt: 'Verde', es: 'Verde', zh: '绿色', en: 'Green' },
  green: { pt: 'Verde', es: 'Verde', zh: '绿色', en: 'Green' },
};

const EXACT_NOTES_TRANSLATIONS: Record<string, Record<Language, string>> = {
  无: {
    pt: 'Sem avarias registradas',
    es: 'Sin observaciones registradas',
    zh: '无异常',
    en: 'No defects recorded',
  },
  左前翼子板凹陷变形30cm: {
    pt: 'Para-lama dianteiro esquerdo com amassado e deformação (30 cm)',
    es: 'Guardabarros delantero izquierdo con abolladura y deformación (30 cm)',
    zh: '左前翼子板凹陷变形30cm',
    en: 'Left front fender dent & deformation (30 cm)',
  },
  前杠2处开裂: {
    pt: 'Para-choque dianteiro com 2 fissuras',
    es: 'Parachoques delantero con 2 grietas',
    zh: '前杠2处开裂',
    en: 'Front bumper with 2 cracks',
  },
  '右后门变形5cm\n前杠破损下护板破损40cm': {
    pt: 'Porta traseira direita deformada (5 cm)\nPara-choque dianteiro e protetor inferior danificados (40 cm)',
    es: 'Puerta trasera derecha deformada (5 cm)\nParachoques delantero y protector inferior dañados (40 cm)',
    zh: '右后门变形5cm\n前杠破损下护板破损40cm',
    en: 'Right rear door deformation (5 cm)\nFront bumper & lower skid plate damage (40 cm)',
  },
  前杠银色饰板损伤70cm: {
    pt: 'Friso prata do para-choque dianteiro danificado (70 cm)',
    es: 'Moldura plateada del parachoques delantero dañada (70 cm)',
    zh: '前杠银色饰板损伤70cm',
    en: 'Front bumper silver trim damage (70 cm)',
  },
  前杠饰板破损: {
    pt: 'Moldura do para-choque dianteiro danificada',
    es: 'Moldura del parachoques delantero dañada',
    zh: '前杠饰板破损',
    en: 'Front bumper trim damage',
  },
};

const DR_TRANSLATIONS: Record<string, Record<Language, string>> = {
  非事故车未触发减值: {
    pt: 'Veículo sem sinistro (sem depreciação)',
    es: 'Vehículo sin siniestros (sin depreciación)',
    zh: '非事故车未触发减值',
    en: 'Non-accident vehicle (no depreciation)',
  },
  无: {
    pt: 'Sem classificação D/R',
    es: 'Sin clasificación D/R',
    zh: '无',
    en: 'None',
  },
  '—': {
    pt: '—',
    es: '—',
    zh: '—',
    en: '—',
  },
};

const CATALYTIC_TRANSLATIONS: Record<string, Record<Language, string>> = {
  正常: {
    pt: 'Normal (Verificado)',
    es: 'Normal (Verificado)',
    zh: '正常',
    en: 'Normal (Verified)',
  },
  异常: {
    pt: 'Anomalia detectada',
    es: 'Anomalía detectada',
    zh: '异常',
    en: 'Anomaly detected',
  },
};

const TERM_REPLACEMENTS: { zh: string; pt: string; es: string; en: string }[] = [
  { zh: '左前翼子板', pt: 'para-lama dianteiro esquerdo ', es: 'guardabarros delantero izquierdo ', en: 'left front fender ' },
  { zh: '右前翼子板', pt: 'para-lama dianteiro direito ', es: 'guardabarros delantero derecho ', en: 'right front fender ' },
  { zh: '左后翼子板', pt: 'para-lama traseiro esquerdo ', es: 'guardabarros trasero izquierdo ', en: 'left rear fender ' },
  { zh: '右后翼子板', pt: 'para-lama traseiro direito ', es: 'guardabarros trasero derecho ', en: 'right rear fender ' },
  { zh: '左前门', pt: 'porta dianteira esquerda ', es: 'puerta delantera izquierda ', en: 'left front door ' },
  { zh: '右前门', pt: 'porta dianteira direita ', es: 'puerta delantera derecha ', en: 'right front door ' },
  { zh: '左后门', pt: 'porta traseira esquerda ', es: 'puerta trasera izquierda ', en: 'left rear door ' },
  { zh: '右后门', pt: 'porta traseira direita ', es: 'puerta trasera derecha ', en: 'right rear door ' },
  { zh: '前杠', pt: 'para-choque dianteiro ', es: 'parachoques delantero ', en: 'front bumper ' },
  { zh: '后杠', pt: 'para-choque traseiro ', es: 'parachoques trasero ', en: 'rear bumper ' },
  { zh: '下护板', pt: 'protetor inferior ', es: 'protector inferior ', en: 'lower skid plate ' },
  { zh: '银色饰板', pt: 'friso prata ', es: 'moldura plateada ', en: 'silver trim ' },
  { zh: '饰板', pt: 'moldura ', es: 'moldura ', en: 'trim ' },
  { zh: '机盖', pt: 'capô ', es: 'capó ', en: 'hood ' },
  { zh: '车顶', pt: 'teto ', es: 'techo ', en: 'roof ' },
  { zh: '尾门', pt: 'tampa traseira ', es: 'portón trasero ', en: 'tailgate ' },
  { zh: '凹陷变形', pt: 'com amassado e deformação ', es: 'con abolladura y deformación ', en: 'dent & deformation ' },
  { zh: '凹陷', pt: 'amassado ', es: 'abolladura ', en: 'dent ' },
  { zh: '变形', pt: 'deformação ', es: 'deformación ', en: 'deformation ' },
  { zh: '开裂', pt: 'fissura ', es: 'grieta ', en: 'crack ' },
  { zh: '破损', pt: 'danificado ', es: 'dañado ', en: 'damaged ' },
  { zh: '损伤', pt: 'dano ', es: 'daño ', en: 'damage ' },
  { zh: '划痕', pt: 'arranhão ', es: 'rayón ', en: 'scratch ' },
  { zh: '喷漆', pt: 'repintura ', es: 'repintado ', en: 'repainted ' },
  { zh: '更换', pt: 'substituído ', es: 'reemplazado ', en: 'replaced ' },
  { zh: '处', pt: ' pontos ', es: ' puntos ', en: ' spots ' },
];

export function translateBrand(brand: string, lang: Language): string {
  const exact = BRAND_TRANSLATIONS[brand];
  if (exact) return exact[lang];

  if (lang === 'zh') return brand;
  // Strip parenthetical Chinese suffix if synced dynamically from Drive
  return brand.replace(/\s*\([\u4e00-\u9fff]+\)/g, '').trim();
}

export function translateModel(model: string, lang: Language): string {
  const normalized = model.trim();
  const exact = MODEL_TRANSLATIONS[normalized];
  if (exact) return exact[lang];

  if (lang === 'zh') return normalized;

  // Dynamic partial translation for common prefixes/models synced from Google Sheets
  const out = normalized
    .replace(/奇瑞/g, 'Chery ')
    .replace(/捷途/g, 'Jetour ')
    .replace(/旅行者/g, 'Traveler')
    .replace(/瑞虎/g, 'Tiggo ')
    .replace(/丰田/g, 'Toyota ')
    .replace(/卡罗拉/g, 'Corolla ')
    .replace(/锋兰达/g, 'Frontlander ')
    .replace(/比亚迪/g, 'BYD ')
    .replace(/宋/g, 'Song ')
    .replace(/元/g, 'Yuan ')
    .replace(/新能源/g, '')
    .replace(/智能电混双擎/g, 'HEV')
    .replace(/冠军版/g, 'Champion')
    .replace(/尊贵型/g, 'Prestige')
    .replace(/豪华型/g, 'Luxury')
    .replace(/领先型/g, 'Plus')
    .replace(/领先版/g, 'Plus')
    .replace(/精英版/g, 'Elite')
    .replace(/吉利/g, 'Geely ')
    .replace(/哈弗/g, 'Haval ')
    .replace(/长安/g, 'Changan ')
    .replace(/宝马/g, 'BMW ')
    .replace(/豪华套装/g, 'Luxury')
    .replace(/M运动套装/g, 'M Sport')
    .replace(/\s+/g, ' ')
    .trim();

  return out;
}

export function translatePowertrain(powertrain: UsedVehicle['powertrain'], lang: Language): string {
  return POWERTRAIN_TRANSLATIONS[powertrain]?.[lang] ?? powertrain;
}

export function translateColor(color: string, lang: Language): string {
  const key = color.trim().toLowerCase();
  return COLOR_TRANSLATIONS[key]?.[lang] ?? COLOR_TRANSLATIONS[color.trim()]?.[lang] ?? color;
}

export function translateCatalyticStatus(status: string, lang: Language): string {
  const trimmed = status.trim();
  return CATALYTIC_TRANSLATIONS[trimmed]?.[lang] ?? trimmed;
}

export function translateDrClassification(dr: string, lang: Language): string {
  const trimmed = dr.trim();
  return DR_TRANSLATIONS[trimmed]?.[lang] ?? trimmed;
}

export function translateInspectionNotes(notes: string, lang: Language): string {
  const trimmed = notes.trim();
  if (!trimmed) {
    return EXACT_NOTES_TRANSLATIONS['无'][lang];
  }
  const normalizedKey = trimmed.replace(/\r\n/g, '\n');
  if (EXACT_NOTES_TRANSLATIONS[normalizedKey]) {
    return EXACT_NOTES_TRANSLATIONS[normalizedKey][lang];
  }

  if (lang === 'zh') return normalizedKey;

  // Term-by-term fallback for arbitrary Drive spreadsheet rows
  let result = normalizedKey;
  for (const term of TERM_REPLACEMENTS) {
    if (result.includes(term.zh)) {
      result = result.split(term.zh).join(term[lang]);
    }
  }
  return result.replace(/[ \t]+/g, ' ').trim();
}

export function translateMileageLabel(
  mileageLabel: string | undefined,
  mileageKm: number,
  mileageRecorded: boolean,
  lang: Language
): string {
  const raw = (mileageLabel || '').trim();
  if (raw) {
    if (
      (raw.includes('3-6') && raw.includes('万')) ||
      /30[.,]000\s*[–-]\s*60[.,]000/.test(raw)
    ) {
      if (lang === 'zh') return '3–6 万公里';
      if (lang === 'es' || lang === 'pt') return '30.000–60.000 km';
      return '30,000–60,000 km';
    }
    if (lang === 'es' || lang === 'pt') {
      return raw.replace(/(\d),(\d{3})/g, '$1.$2');
    }
    return raw;
  }
  if (!mileageRecorded || mileageKm <= 0) return '—';
  const sep = lang === 'es' || lang === 'pt' ? 'de-DE' : 'en-US';
  return `${mileageKm.toLocaleString(sep)} km`;
}

