import { Language, ModelKeyFeatures, RawPowertrainType } from '../types';
import { FEATURES_BMW_BYD_CHERY } from './modelFeaturesBmwBydChery';
import { FEATURES_JP_KR, LocalizedKeyFeatures } from './modelFeaturesJpKr';

const CURATED_MODEL_FEATURES: Record<
  string,
  { es: LocalizedKeyFeatures; pt: LocalizedKeyFeatures; en: LocalizedKeyFeatures }
> = {
  ...FEATURES_JP_KR,
  ...FEATURES_BMW_BYD_CHERY,
};

export interface BrandDefinition {
  key: string;
  label: string;
  logoPath: string;
  names: Record<Language, string>;
}

export const BRAND_DEFINITIONS: BrandDefinition[] = [
  {
    key: 'toyota',
    label: 'Toyota',
    logoPath: '/assets/brands/toyota.svg',
    names: { es: 'Toyota', pt: 'Toyota', zh: '丰田 Toyota', en: 'Toyota' },
  },
  {
    key: 'nissan',
    label: 'Nissan',
    logoPath: '/assets/brands/nissan.svg',
    names: { es: 'Nissan', pt: 'Nissan', zh: '日产 Nissan', en: 'Nissan' },
  },
  {
    key: 'kia',
    label: 'Kia',
    logoPath: '/assets/brands/kia.svg',
    names: { es: 'Kia', pt: 'Kia', zh: '起亚 Kia', en: 'Kia' },
  },
  {
    key: 'hyundai',
    label: 'Hyundai',
    logoPath: '/assets/brands/hyundai.svg',
    names: { es: 'Hyundai', pt: 'Hyundai', zh: '现代 Hyundai', en: 'Hyundai' },
  },
  {
    key: 'bmw',
    label: 'BMW',
    logoPath: '/assets/brands/bmw.svg',
    names: { es: 'BMW', pt: 'BMW', zh: '宝马 BMW', en: 'BMW' },
  },
  {
    key: 'byd',
    label: 'BYD',
    logoPath: '/assets/brands/byd.svg',
    names: { es: 'BYD', pt: 'BYD', zh: '比亚迪 BYD', en: 'BYD' },
  },
  {
    key: 'chery',
    label: 'Chery',
    logoPath: '/assets/brands/chery.svg',
    names: { es: 'Chery', pt: 'Chery', zh: '奇瑞 Chery', en: 'Chery' },
  },
];

const BRAND_KEY_MAP = new Map<string, BrandDefinition>(
  BRAND_DEFINITIONS.map((b) => [b.key, b])
);

export function resolveBrandKey(rawBrand: string): string {
  const s = rawBrand.trim().toLowerCase();
  if (s.includes('丰田') || s.includes('toyota')) return 'toyota';
  if (s.includes('日产') || s.includes('nissan')) return 'nissan';
  if (s.includes('起亚') || s.includes('kia')) return 'kia';
  if (s.includes('现代') || s.includes('hyundai')) return 'hyundai';
  if (s.includes('宝马') || s.includes('bmw')) return 'bmw';
  if (s.includes('byd') || s.includes('比亚迪')) return 'byd';
  if (s.includes('奇瑞') || s.includes('chery') || s.includes('捷途') || s.includes('jetour')) return 'chery';
  return s.replace(/\s+/g, '-');
}

export function getBrandMeta(brandKey: string): BrandDefinition | undefined {
  return BRAND_KEY_MAP.get(brandKey);
}

export function formatRawPowertrainLabel(pt: RawPowertrainType, lang: Language): string {
  const map: Record<RawPowertrainType, Record<Language, string>> = {
    ICE: {
      es: 'ICE · Gasolina',
      pt: 'ICE · Gasolina',
      zh: 'ICE · 燃油',
      en: 'ICE · Gasoline',
    },
    HEV: {
      es: 'HEV · Híbrido',
      pt: 'HEV · Híbrido',
      zh: 'HEV · 油电混动',
      en: 'HEV · Hybrid',
    },
    PHEV: {
      es: 'PHEV · Enchufable',
      pt: 'PHEV · Plug-in',
      zh: 'PHEV · 插电混动',
      en: 'PHEV · Plug-in',
    },
    REEV: {
      es: 'REEV · e-POWER',
      pt: 'REEV · e-POWER',
      zh: 'REEV · 增程/电驱',
      en: 'REEV · e-POWER',
    },
    BEV: {
      es: 'BEV · Eléctrico',
      pt: 'BEV · Elétrico',
      zh: 'BEV · 纯电动',
      en: 'BEV · Electric',
    },
  };
  return map[pt]?.[lang] ?? pt;
}

export function translateYearRange(raw: string, lang: Language): string {
  const trimmed = raw.trim();
  if (trimmed === '1-3年' || trimmed === '1–3年') {
    if (lang === 'zh') return '1–3 年';
    if (lang === 'es') return '1–3 años';
    if (lang === 'pt') return '1–3 anos';
    return '1–3 years';
  }
  return trimmed
    .replace(/(\d+)\s*-\s*(\d+)\s*年/, (_, a, b) =>
      lang === 'zh' ? `${a}–${b} 年` : lang === 'en' ? `${a}–${b} yrs` : `${a}–${b} años`
    )
    .replace(/年/g, lang === 'zh' ? ' 年' : '');
}

export function translateMileageRange(raw: string, lang: Language): string {
  const trimmed = raw.trim();
  if (trimmed.includes('60000') || trimmed.includes('60,000')) {
    if (lang === 'zh') return '< 60,000 公里';
    if (lang === 'es') return '< 60.000 km';
    if (lang === 'pt') return '< 60.000 km';
    return '< 60,000 km';
  }
  return trimmed.replace(/小于\s*/g, '< ').replace(/Km/gi, 'km');
}

export function translateModelTitle(modelZh: string, modelEn: string, lang: Language): string {
  if (lang === 'zh') {
    return modelEn && modelEn.toLowerCase() !== modelZh.toLowerCase()
      ? `${modelZh} (${modelEn})`
      : modelZh;
  }
  return modelEn || modelZh;
}

export function translateTrimDetail(rawTrim: string, lang: Language): string {
  const s = rawTrim.trim();
  if (!s || lang === 'zh') return s;

  const isEs = lang === 'es';
  const isPt = lang === 'pt';

  return s
    .replace(/(\d{4})款/g, '$1')
    .replace(/宝马/g, 'BMW ')
    .replace(/RAV4荣放/g, 'RAV4')
    .replace(/威兰达新能源/g, 'Wildlander (RAV4 PHEV)')
    .replace(/威兰达/g, 'Wildlander')
    .replace(/汉兰达/g, 'Highlander')
    .replace(/锋兰达/g, 'Frontlander')
    .replace(/卡罗拉锐放/g, 'Corolla Cross')
    .replace(/普拉多/g, 'Prado')
    .replace(/劲客/g, 'Kicks')
    .replace(/逍客/g, 'Qashqai')
    .replace(/奇骏/g, 'X-Trail')
    .replace(/狮铂拓界/g, 'Sportage')
    .replace(/途胜L/g, 'Tucson L')
    .replace(/途胜/g, 'Tucson')
    .replace(/胜达/g, 'Santa Fe')
    .replace(/捷途旅行者/g, 'Jetour Traveler (T2)')
    .replace(/发现畅行版/g, 'Discovery Edition')
    .replace(/卡罗拉/g, 'Corolla')
    .replace(/先锋PLUS版/g, 'Pioneer Plus')
    .replace(/元Pro/g, 'Yuan Pro')
    .replace(/宋Pro新能源/g, 'Song Pro')
    .replace(/宋PLUS新能源/g, 'Song Plus')
    .replace(/元PLUS/g, 'Yuan Plus')
    .replace(/瑞虎8 PRO/g, 'Tiggo 8 Pro')
    .replace(/瑞虎8/g, 'Tiggo 8')
    .replace(/瑞虎7PLUS/g, 'Tiggo 7 Plus')
    .replace(/瑞虎7/g, 'Tiggo 7')
    .replace(/瑞虎5x/g, 'Tiggo 5x')
    .replace(/智能电混双擎/g, 'HEV')
    .replace(/双擎/g, 'HEV')
    .replace(/超混双电机四驱/g, 'AWD Dual-Motor')
    .replace(/两驱都市版/g, '2WD Urban')
    .replace(/四驱激擎版/g, 'AWD Performance')
    .replace(/两驱尊贵版/g, '2WD Prestige')
    .replace(/四驱尊贵版/g, 'AWD Prestige')
    .replace(/两驱领先版/g, '2WD Plus')
    .replace(/两驱豪华版/g, '2WD Luxury')
    .replace(/两驱巅峰版/g, '2WD Flagship')
    .replace(/尊享型M运动套装/g, 'Prestige M Sport')
    .replace(/M运动套装/g, 'M Sport')
    .replace(/荣耀版/g, 'Honor Edition')
    .replace(/冠军版/g, 'Champion Edition')
    .replace(/卓越版/g, 'Excellence')
    .replace(/超能版/g, 'Super Power')
    .replace(/超能豪华/g, 'Luxury')
    .replace(/探索家Pro/g, 'Explorer Pro')
    .replace(/旅行家/g, 'Traveler')
    .replace(/全能TX版/g, 'TX Edition')
    .replace(/高性能版/g, 'Performance')
    .replace(/劲情版/g, '')
    .replace(/淋漓「劲」致/g, '')
    .replace(/经典/g, 'Classic')
    .replace(/荣誉/g, 'Honor')
    .replace(/智享版/g, 'Smart Edition')
    .replace(/智远版/g, 'Pro')
    .replace(/精英版/g, 'Elite')
    .replace(/先锋版/g, 'Pioneer')
    .replace(/领先版|领先型/g, 'Plus')
    .replace(/超越型/g, 'Beyond')
    .replace(/尊贵型|尊贵版/g, 'Prestige')
    .replace(/豪华型|豪华版/g, 'Luxury')
    .replace(/自动两驱/g, 'AT 2WD ')
    .replace(/两驱/g, '2WD ')
    .replace(/四驱/g, 'AWD ')
    .replace(/自动/g, 'AT ')
    .replace(/7座/g, isEs ? '7 Plazas' : isPt ? '7 Lugares' : '7-Seat')
    .replace(/新能源/g, '')
    .replace(/BMW\s+X/g, 'BMW X')
    .replace(/BMW\s+iX/g, 'BMW iX')
    .replace(/xDrive\s+30Li/gi, 'xDrive30Li')
    .replace(/\s+/g, ' ')
    .trim();
}

const FEATURE_TERM_MAP: Array<{ zh: string; es: string; pt: string; en: string }> = [
  { zh: '车身', es: 'Dimensiones', pt: 'Dimensões', en: 'Dimensions' },
  { zh: '轴距', es: 'entre ejes', pt: 'entre-eixos', en: 'wheelbase' },
  { zh: '整备质量约', es: 'peso en orden de marcha ~', pt: 'peso em ordem de marcha ~', en: 'curb weight ~' },
  { zh: '5 座实用布局', es: '5 plazas prácticas', pt: '5 lugares práticos', en: '5-seat practical layout' },
  { zh: '5 座空间充裕', es: '5 plazas espaciosas', pt: '5 lugares espaçosos', en: 'spacious 5-seat cabin' },
  { zh: '5 座大空间', es: '5 plazas amplias', pt: '5 lugares amplos', en: 'roomy 5-seat layout' },
  { zh: '5 座布局', es: '5 plazas', pt: '5 lugares', en: '5-seat layout' },
  { zh: '2+3+2 七座布局', es: '7 plazas (2+3+2)', pt: '7 lugares (2+3+2)', en: '7-seat (2+3+2) layout' },
  { zh: '7 座灵活布局', es: '7 plazas flexibles', pt: '7 lugares flexíveis', en: 'flexible 7-seat layout' },
  { zh: '7 座实用布局', es: '7 plazas prácticas', pt: '7 lugares práticos', en: 'practical 7-seat layout' },
  { zh: '2+2+2 独立六座布局', es: '6 plazas independientes (2+2+2)', pt: '6 lugares independentes (2+2+2)', en: '6-seat captain layout (2+2+2)' },
  { zh: '可选 5 座 / 6 座（2+2+2）', es: 'configurable 5 / 6 plazas (2+2+2)', pt: '5 / 6 lugares (2+2+2)', en: '5 / 6-seat (2+2+2) option' },
  { zh: '后排独立空调出风口，提升后排温控效率', es: 'Salidas de A/C traseras independientes', pt: 'Saídas de A/C traseiras independentes', en: 'Rear A/C vents for cabin comfort' },
  { zh: '三区独立自动恒温空调', es: 'Climatizador automático trizona', pt: 'Ar-condicionado automático tri-zone', en: 'Tri-zone automatic climate control' },
  { zh: '三区独立自动空调', es: 'Climatizador automático trizona', pt: 'Ar-condicionado automático tri-zone', en: 'Tri-zone automatic climate control' },
  { zh: '四区自动空调', es: 'Climatizador automático de 4 zonas', pt: 'Ar-condicionado automático 4 zonas', en: '4-zone automatic climate control' },
  { zh: '双区自动空调', es: 'Climatizador automático bizona', pt: 'Ar-condicionado automático dual-zone', en: 'Dual-zone automatic climate control' },
  { zh: '双温区自动空调（后排出风口）', es: 'Climatizador bizona con salidas traseras', pt: 'Ar dual-zone com saídas traseiras', en: 'Dual-zone A/C with rear vents' },
  { zh: '后排空调出风口', es: 'salidas de A/C traseras', pt: 'saídas de A/C traseiras', en: 'rear A/C vents' },
  { zh: '标配高效热泵空调，降低冬季制热能耗', es: 'Bomba de calor de alta eficiencia', pt: 'Bomba de calor de alta eficiência', en: 'High-efficiency heat pump A/C' },
  { zh: '分段式可开启全景天窗', es: 'techo panorámico practicable', pt: 'teto solar panorâmico retrátil', en: 'openable panoramic sunroof' },
  { zh: '可开启全景天窗', es: 'techo panorámico practicable', pt: 'teto solar panorâmico retrátil', en: 'openable panoramic sunroof' },
  { zh: 'EYE-MAX 全景天窗', es: 'techo panorámico EYE-MAX', pt: 'teto panorâmico EYE-MAX', en: 'EYE-MAX panoramic sunroof' },
  { zh: '全景玻璃天窗', es: 'techo panorámico de cristal', pt: 'teto panorâmico em vidro', en: 'panoramic glass roof' },
  { zh: '全景天窗', es: 'techo panorámico', pt: 'teto panorâmico', en: 'panoramic sunroof' },
  { zh: '电动天窗', es: 'techo solar eléctrico', pt: 'teto solar elétrico', en: 'power sunroof' },
  { zh: '感应式电动尾门（带记忆）', es: 'portón trasero eléctrico manos libres con memoria', pt: 'porta-malas elétrico com sensor e memória', en: 'hands-free power liftgate with memory' },
  { zh: '感应式电动尾门', es: 'portón trasero eléctrico manos libres', pt: 'porta-malas elétrico com sensor', en: 'hands-free power liftgate' },
  { zh: '感应式电动后备厢', es: 'portón trasero eléctrico manos libres', pt: 'porta-malas elétrico com sensor', en: 'hands-free power tailgate' },
  { zh: '感应电动尾门', es: 'portón trasero eléctrico manos libres', pt: 'porta-malas elétrico com sensor', en: 'hands-free power liftgate' },
  { zh: '电动后备厢', es: 'portón trasero eléctrico', pt: 'porta-malas elétrico', en: 'power tailgate' },
  { zh: '电动尾门', es: 'portón trasero eléctrico', pt: 'porta-malas elétrico', en: 'power tailgate' },
  { zh: '真皮/仿皮混搭座椅，前排标配加热 + 通风', es: 'Asientos de cuero con calefacción y ventilación delantera', pt: 'Bancos em couro com aquecimento e ventilação dianteiros', en: 'Leather seats with front heating & ventilation' },
  { zh: '前排加热 + 通风', es: 'asientos delanteros calefactados y ventilados', pt: 'bancos dianteiros aquecidos e ventilados', en: 'front heated & ventilated seats' },
  { zh: '前排座椅加热 + 通风', es: 'asientos delanteros calefactados y ventilados', pt: 'bancos dianteiros aquecidos e ventilados', en: 'front heated & ventilated seats' },
  { zh: '前排座椅加热', es: 'asientos delanteros calefactados', pt: 'bancos dianteiros aquecidos', en: 'front heated seats' },
  { zh: '全车座椅加热 + 方向盘加热', es: 'todos los asientos y volante calefactados', pt: 'todos os bancos e volante aquecidos', en: 'all-row heated seats & heated steering wheel' },
  { zh: '真皮座椅', es: 'asientos de cuero', pt: 'bancos de couro', en: 'leather seats' },
  { zh: '耐磨织物座椅', es: 'asientos de tela resistente', pt: 'bancos de tecido resistente', en: 'durable cloth seats' },
  { zh: '织物座椅', es: 'asientos de tela', pt: 'bancos de tecido', en: 'cloth seats' },
  { zh: '皮质座椅', es: 'asientos de cuero sintético', pt: 'bancos em couro sintético', en: 'leatherette seats' },
  { zh: '主副驾电动调节', es: 'ajuste eléctrico delantero', pt: 'ajuste elétrico dianteiro', en: 'power front seats' },
  { zh: '主驾电动调节', es: 'asiento conductor eléctrico', pt: 'banco motorista elétrico', en: 'power driver seat' },
  { zh: '主驾驶支持电动调节', es: 'asiento conductor eléctrico', pt: 'banco motorista elétrico', en: 'power driver seat' },
  { zh: '主驾驶座椅电动调节', es: 'asiento conductor eléctrico', pt: 'banco motorista elétrico', en: 'power driver seat' },
  { zh: '12 扬声器哈曼卡顿音响', es: 'Audio Harman Kardon de 12 altavoces', pt: 'Som Harman Kardon 12 alto-falantes', en: '12-speaker Harman Kardon audio' },
  { zh: 'SONY 定制音响', es: 'Audio premium SONY', pt: 'Som premium SONY', en: 'SONY premium audio' },
  { zh: '9 扬声器音响', es: 'Audio de 9 altavoces', pt: 'Som 9 alto-falantes', en: '9-speaker audio' },
  { zh: '10 扬声器音响', es: 'Audio de 10 altavoces', pt: 'Som 10 alto-falantes', en: '10-speaker audio' },
  { zh: '标配电吸门', es: 'puertas de cierre suave (soft-close)', pt: 'portas com fechamento suave (soft-close)', en: 'soft-close doors' },
  { zh: '无钥匙进入 / 一键启动', es: 'acceso sin llave y botón de encendido', pt: 'acesso sem chave e partida por botão', en: 'keyless entry & push start' },
  { zh: '无钥匙进入 + 一键启动', es: 'acceso sin llave y botón de encendido', pt: 'acesso sem chave e partida por botão', en: 'keyless entry & push start' },
  { zh: '无钥匙进入', es: 'acceso sin llave', pt: 'acesso sem chave', en: 'keyless entry' },
  { zh: '手机无线充电', es: 'carga inalámbrica', pt: 'carregador por indução', en: 'wireless phone charger' },
  { zh: '多色氛围灯', es: 'iluminación ambiental multicolor', pt: 'iluminação ambiente multicolorida', en: 'multi-color ambient lighting' },
  { zh: '后排隐私玻璃', es: 'cristales traseros tintados', pt: 'vidros traseiros de privacidade', en: 'rear privacy glass' },
  { zh: '车顶行李架', es: 'barras de techo', pt: 'rack de teto', en: 'roof rails' },
  { zh: '支持 V2L 外部放电', es: 'función V2L de descarga externa', pt: 'função V2L de descarga externa', en: 'V2L external power discharge' },
  { zh: '支持 3.3kW VTOL 对外放电', es: 'descarga externa VTOL de 3.3 kW', pt: 'descarga externa VTOL 3,3 kW', en: '3.3 kW VTOL external discharge' },
  { zh: '支持 VTOL 外放电', es: 'descarga externa VTOL', pt: 'descarga externa VTOL', en: 'VTOL external discharge' },
  { zh: '模拟 10 挡 CVT 变速箱', es: 'Transmisión CVT (10 vel. simuladas)', pt: 'Câmbio CVT (10 marchas simuladas)', en: '10-speed simulated CVT' },
  { zh: '模拟 9 挡 CVT 变速箱', es: 'Transmisión CVT (9 vel. simuladas)', pt: 'Câmbio CVT (9 marchas simuladas)', en: '9-speed simulated CVT' },
  { zh: '模拟 7 挡 CVT 变速箱', es: 'Transmisión CVT (7 vel. simuladas)', pt: 'Câmbio CVT (7 marchas simuladas)', en: '7-speed simulated CVT' },
  { zh: '模拟 6 挡 CVT 变速箱', es: 'Transmisión CVT (6 vel. simuladas)', pt: 'Câmbio CVT (6 marchas simuladas)', en: '6-speed simulated CVT' },
  { zh: 'E-CVT 电子无级变速箱', es: 'Transmisión e-CVT', pt: 'Câmbio e-CVT', en: 'e-CVT transmission' },
  { zh: '8AT 手自一体变速箱', es: 'Automática de 8 velocidades (8AT)', pt: 'Automática de 8 marchas (8AT)', en: '8-speed automatic (8AT)' },
  { zh: '7 速湿式双离合变速箱', es: 'Doble embrague húmedo de 7 vel. (7DCT)', pt: 'Dupla embreagem banhada 7 vel. (7DCT)', en: '7-speed wet DCT' },
  { zh: '8 挡湿式双离合（DCT）', es: 'Doble embrague húmedo de 8 vel. (8DCT)', pt: 'Dupla embreagem banhada 8 vel. (8DCT)', en: '8-speed wet DCT' },
  { zh: '前置前驱布局', es: 'tracción delantera (FWD)', pt: 'tração dianteira (FWD)', en: 'FWD layout' },
  { zh: '前置前驱', es: 'tracción delantera (FWD)', pt: 'tração dianteira (FWD)', en: 'FWD' },
  { zh: 'BMW xDrive 智能全轮驱动系统', es: 'tracción integral BMW xDrive (AWD)', pt: 'tração integral BMW xDrive (AWD)', en: 'BMW xDrive AWD' },
  { zh: 'E-FOUR 电子四驱', es: 'tracción total electrónica E-FOUR', pt: 'tração integral E-FOUR', en: 'E-FOUR electronic AWD' },
  { zh: 'e-4ORCE 电子四驱', es: 'tracción total electrónica e-4ORCE', pt: 'tração integral e-4ORCE', en: 'e-4ORCE electronic AWD' },
  { zh: '全时四驱 + 托森 LSD 可锁止中央差速器', es: 'AWD permanente + diferencial central Torsen LSD', pt: 'AWD permanente + diferencial Torsen LSD', en: 'Full-time 4WD + Torsen locking center diff' },
  { zh: '非承载式大梁车身', es: 'chasis de largueros (body-on-frame)', pt: 'chassi sobre longarinas', en: 'body-on-frame chassis' },
  { zh: 'WLTC 综合油耗约', es: 'Consumo WLTC ~', pt: 'Consumo WLTC ~', en: 'WLTC fuel economy ~' },
  { zh: 'WLTC 综合油耗', es: 'Consumo WLTC', pt: 'Consumo WLTC', en: 'WLTC fuel economy' },
  { zh: 'WLTC 油耗', es: 'Consumo WLTC', pt: 'Consumo WLTC', en: 'WLTC economy' },
  { zh: 'NEDC 馈电油耗低至', es: 'Consumo NEDC (batería baja)', pt: 'Consumo NEDC (modo híbrido)', en: 'NEDC hybrid-mode consumption' },
  { zh: 'WLTC 纯电续航约', es: 'Autonomía eléctrica WLTC ~', pt: 'Autonomia elétrica WLTC ~', en: 'WLTC EV range ~' },
  { zh: 'CLTC 纯电续航里程约', es: 'Autonomía eléctrica CLTC ~', pt: 'Autonomia elétrica CLTC ~', en: 'CLTC EV range ~' },
  { zh: 'CLTC 纯电续航', es: 'Autonomía eléctrica CLTC', pt: 'Autonomia elétrica CLTC', en: 'CLTC EV range' },
  { zh: '满油满电综合续航超', es: 'Autonomía combinada >', pt: 'Autonomia combinada >', en: 'Combined range >' },
  { zh: '磷酸铁锂刀片电池', es: 'Batería Blade LFP de alta seguridad', pt: 'Bateria Blade LFP', en: 'LFP Blade battery' },
  { zh: '三元锂动力电池', es: 'Batería de iones de litio NMC', pt: 'Bateria de íons de lítio NMC', en: 'NMC lithium battery' },
  { zh: '支持直流快充：30%–80% 约 0.5 小时', es: 'Carga rápida DC: 30%–80% en ~30 min', pt: 'Recarga rápida DC: 30%–80% em ~30 min', en: 'DC fast charge: 30%–80% in ~30 min' },
  { zh: '直流快充：30%–80% 约 0.5 小时', es: 'Carga rápida DC: 30%–80% en ~30 min', pt: 'Recarga rápida DC: 30%–80% em ~30 min', en: 'DC fast charge: 30%–80% in ~30 min' },
  { zh: '综合功率', es: 'Potencia combinada', pt: 'Potência combinada', en: 'Combined output' },
  { zh: '综合扭矩', es: 'Torque combinado', pt: 'Torque combinado', en: 'Combined torque' },
  { zh: '总功率', es: 'Potencia total', pt: 'Potência total', en: 'Total output' },
  { zh: '四缸涡轮增压', es: '4 cil. turbo', pt: '4 cil. turbo', en: '4-cyl turbo' },
  { zh: '四缸自吸', es: '4 cil. atmosférico', pt: '4 cil. aspirado', en: '4-cyl naturally aspirated' },
  { zh: '直列四缸自吸', es: '4 cil. en línea atmosférico', pt: '4 cil. em linha aspirado', en: 'inline-4 naturally aspirated' },
  { zh: '自吸', es: 'atmosférico', pt: 'aspirado', en: 'NA' },
  { zh: '油箱容积', es: 'Tanque de combustible', pt: 'Tanque', en: 'Fuel tank' },
  { zh: '360° 全景影像 + 透明底盘（540° 视野）', es: 'Cámara 360° + chasis transparente (540°)', pt: 'Câmera 360° + chassi transparente (540°)', en: '360° camera + transparent chassis (540°)' },
  { zh: '360° 全景影像', es: 'Cámara 360°', pt: 'Câmera 360°', en: '360° panoramic camera' },
  { zh: '倒车影像', es: 'Cámara de reversa', pt: 'Câmera de ré', en: 'Rearview camera' },
  { zh: '自动泊车入位 + 循迹倒车', es: 'Estacionamiento automático + asistente reversa', pt: 'Estacionamento automático + reversa guiada', en: 'Auto parking + reversing assistant' },
  { zh: '自动泊车入位', es: 'estacionamiento automático', pt: 'estacionamento automático', en: 'auto parking assist' },
  { zh: '标配 7 安全气囊（含主驾膝部气囊 + 前后一体式侧气帘）', es: '7 airbags de serie (rodilla + cortina lateral)', pt: '7 airbags de série (joelho + cortina)', en: '7 standard airbags (incl. knee & curtain)' },
  { zh: '标配 7 安全气囊（含主驾膝部气囊 + 前后侧气帘）', es: '7 airbags de serie (rodilla + cortina lateral)', pt: '7 airbags de série (joelho + cortina)', en: '7 standard airbags (incl. knee & curtain)' },
  { zh: 'TSS 3.0 L2 级智驾', es: 'Toyota Safety Sense 3.0 (Nivel L2)', pt: 'Toyota Safety Sense 3.0 (Nível L2)', en: 'TSS 3.0 Level 2 ADAS' },
  { zh: 'TSS 智行安全 L2 级', es: 'Toyota Safety Sense (Nivel L2)', pt: 'Toyota Safety Sense (Nível L2)', en: 'TSS Level 2 ADAS' },
  { zh: 'ProPILOT 超智驾（L2 级）', es: 'Nissan ProPILOT (Nivel L2)', pt: 'Nissan ProPILOT (Nível L2)', en: 'Nissan ProPILOT (L2 ADAS)' },
  { zh: 'L2 级智能驾驶辅助系统', es: 'Asistencia a la conducción Nivel L2', pt: 'Assistência à condução Nível L2', en: 'Level 2 ADAS suite' },
  { zh: 'L2 级智驾', es: 'ADAS Nivel L2', pt: 'ADAS Nível L2', en: 'L2 ADAS' },
  { zh: '全速域 ACC', es: 'ACC rango completo', pt: 'ACC full-speed', en: 'full-speed ACC' },
  { zh: '全速 ACC', es: 'ACC rango completo', pt: 'ACC full-speed', en: 'full-speed ACC' },
  { zh: '全速 DRCC', es: 'DRCC rango completo', pt: 'DRCC full-speed', en: 'full-speed DRCC' },
  { zh: '主动刹车', es: 'frenado autónomo', pt: 'frenagem autônoma', en: 'AEB' },
  { zh: '车道保持', es: 'mantenimiento de carril', pt: 'permanência em faixa', en: 'lane keeping' },
  { zh: '车道居中', es: 'centrado de carril', pt: 'centralização de faixa', en: 'lane centering' },
  { zh: '车道偏离预警', es: 'alerta salida de carril', pt: 'alerta de faixa', en: 'LDW' },
  { zh: '并线辅助', es: 'alerta punto ciego', pt: 'alerta ponto cego', en: 'BSM' },
  { zh: '倒车车侧预警', es: 'alerta tráfico cruzado', pt: 'alerta tráfego cruzado', en: 'RCTA' },
  { zh: '道路标识识别', es: 'reconocimiento señales', pt: 'leitura de placas', en: 'RSA' },
  { zh: '胎压监测', es: 'TPMS', pt: 'TPMS', en: 'TPMS' },
  { zh: '胎压数值显示', es: 'TPMS digital', pt: 'TPMS digital', en: 'digital TPMS' },
  { zh: 'LED 远近光大灯', es: 'Faros LED', pt: 'Faróis LED', en: 'LED headlights' },
  { zh: 'LED 前大灯', es: 'Faros LED', pt: 'Faróis LED', en: 'LED headlights' },
  { zh: '矩阵式 LED 前大灯', es: 'Faros Matrix LED', pt: 'Faróis Matrix LED', en: 'Matrix LED headlights' },
  { zh: '定速巡航', es: 'Control crucero', pt: 'Piloto automático', en: 'Cruise control' },
  { zh: '前后驻车雷达', es: 'Sensores delanteros/traseros', pt: 'Sensores dianteiros/traseiros', en: 'Front & rear parking sensors' },
  { zh: '后驻车雷达', es: 'Sensores traseros', pt: 'Sensores traseiros', en: 'Rear parking sensors' },
  { zh: '英寸', es: '"', pt: '"', en: '"' },
  { zh: '中控大屏', es: 'pantalla central', pt: 'central multimídia', en: 'center display' },
  { zh: '中控触控屏', es: 'pantalla táctil', pt: 'tela sensível ao toque', en: 'touchscreen' },
  { zh: '中控屏', es: 'pantalla central', pt: 'tela central', en: 'center screen' },
  { zh: '曲面双联屏', es: 'pantalla curva dual', pt: 'tela curva dupla', en: 'curved dual display' },
  { zh: '双联屏', es: 'pantalla dual', pt: 'tela dupla', en: 'dual display' },
  { zh: '全液晶仪表', es: 'cuadro digital', pt: 'painel digital', en: 'digital cluster' },
  { zh: '液晶仪表', es: 'cuadro digital', pt: 'painel digital', en: 'digital cluster' },
  { zh: '高通骁龙 8155 车机芯片', es: 'Chip Snapdragon 8155', pt: 'Chip Snapdragon 8155', en: 'Snapdragon 8155 chip' },
];

export function translateFeatureLine(line: string, lang: Language): string {
  const cleaned = line.replace(/^\d+[.、]\s*/, '').trim();
  if (!cleaned || lang === 'zh') return cleaned;

  let out = cleaned;
  for (const item of FEATURE_TERM_MAP) {
    if (out.includes(item.zh)) {
      out = out.split(item.zh).join(item[lang]);
    }
  }

  // Tidy punctuation/spacing and remove untranslated stray Chinese filler where English/numeric specs already read cleanly
  out = out
    .replace(/，/g, ', ')
    .replace(/。/g, '.')
    .replace(/：/g, ': ')
    .replace(/（/g, ' (')
    .replace(/）/g, ') ')
    .replace(/；/g, '; ')
    .replace(/\s+\./g, '.')
    .replace(/\s+,/g, ',')
    .replace(/\(\s+/g, '(')
    .replace(/\s+\)/g, ')')
    .replace(/[ \t]+/g, ' ')
    .trim();

  // If line still contains significant Chinese text outside zh mode, keep technical specs clean
  if (/[\u4e00-\u9fff]{3,}/.test(out)) {
    const specs = out.match(/[A-Za-z0-9.+×°%–/-]+(?:\s*(?:kW|Ps|N·m|Nm|mm|cm|kg|km|L|T|AT|CVT|DCT|DHT|AWD|FWD|2WD|PHEV|HEV|BEV|EV|L2|ACC|TSS|LED|OTA|V2L|VTOL|CarPlay|HiCar|Android Auto|Harman Kardon|SONY|8155|TPMS|BSM|RCTA|PCS|LDW|RSA|kWh|s|h|"))?/gi);
    const cleanedLine = out
      .replace(/[\u4e00-\u9fff]+/g, ' ')
      .replace(/\s*([,:;+()/-])\s*/g, ' $1 ')
      .replace(/\(\s*\)/g, '')
      .replace(/([,:;/])\s*([,:;/])+/g, '$1 ')
      .replace(/^\s*[,:;+/\-]+\s*/, '')
      .replace(/\s*[,:;+/\-]+\s*$/, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (cleanedLine.length >= 6) return cleanedLine;
    if (specs && specs.length > 0) return specs.join(' · ');
  }

  return out;
}

export function translateModelSummary(summary: string, lang: Language, model: {
  modelEn: string;
  rawPowertrain: RawPowertrainType;
  displacementCc: number;
  trimDetail: string;
}): string {
  if (lang === 'zh') return summary;

  const dispStr =
    model.rawPowertrain === 'BEV' || model.displacementCc <= 0
      ? 'BEV'
      : `${(model.displacementCc / 1000).toFixed(1)}L`;

  const translatedTrim = translateTrimDetail(model.trimDetail, lang);
  const translated = translateFeatureLine(summary, lang);
  const hasLeftoverCjk = /[\u4e00-\u9fff]/.test(translated);

  if (hasLeftoverCjk || translated.length < 18) {
    if (lang === 'es') {
      return `${translatedTrim} · Configuración ${model.rawPowertrain} (${dispStr}). Versión de referencia para exportación B2B a Latinoamérica y Centroamérica.`;
    }
    if (lang === 'pt') {
      return `${translatedTrim} · Configuração ${model.rawPowertrain} (${dispStr}). Versão de referência para exportação B2B para a América Latina.`;
    }
    return `${translatedTrim} · ${model.rawPowertrain} (${dispStr}) reference specification for B2B export.`;
  }

  return translated;
}

/**
 * Returns complete, professional automotive translations of a model's Key Features.
 * Uses curated human-grade translations for all catalog model IDs in ES/PT/EN,
 * preserves the live Chinese source verbatim for ZH, and falls back gracefully
 * to the term-mapping translator for any newly added future model IDs.
 */
export function getLocalizedKeyFeatures(
  keyFeatures: ModelKeyFeatures,
  lang: Language,
  modelMeta: {
    id: string;
    modelEn: string;
    rawPowertrain: RawPowertrainType;
    displacementCc: number;
    trimDetail: string;
  }
): LocalizedKeyFeatures {
  if (lang === 'zh') {
    return {
      summary: keyFeatures.summary,
      comfort: keyFeatures.comfort,
      performance: keyFeatures.performance,
      safetyTech: keyFeatures.safetyTech,
    };
  }

  const curated = CURATED_MODEL_FEATURES[modelMeta.id]?.[lang];
  if (curated) {
    return curated;
  }

  return {
    summary: keyFeatures.summary
      ? translateModelSummary(keyFeatures.summary, lang, modelMeta)
      : '',
    comfort: keyFeatures.comfort
      .map((line) => translateFeatureLine(line, lang))
      .filter(Boolean),
    performance: keyFeatures.performance
      .map((line) => translateFeatureLine(line, lang))
      .filter(Boolean),
    safetyTech: keyFeatures.safetyTech
      .map((line) => translateFeatureLine(line, lang))
      .filter(Boolean),
  };
}

