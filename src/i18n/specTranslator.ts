import { Language } from '../types';
import { SPEC_EXACT_CORE } from './specExactCore';
import { SPEC_EXACT_FEATURES } from './specExactFeatures';

const CATEGORY_MAP: Record<string, Record<Language, string>> = {
  基本参数: {
    zh: '基本参数',
    es: 'Datos Básicos',
    pt: 'Dados Básicos',
    en: 'Basic Parameters',
  },
  车身尺寸与空间: {
    zh: '车身尺寸与空间',
    es: 'Dimensiones y Espacio',
    pt: 'Dimensões e Espaço',
    en: 'Dimensions & Space',
  },
  动力系统: {
    zh: '动力系统',
    es: 'Tren Motriz',
    pt: 'Motorização',
    en: 'Powertrain',
  },
  底盘与制动: {
    zh: '底盘与制动',
    es: 'Chasis y Frenos',
    pt: 'Chassi e Freios',
    en: 'Chassis & Brakes',
  },
  主被动安全: {
    zh: '主被动安全',
    es: 'Seguridad Activa y Pasiva',
    pt: 'Segurança Ativa e Passiva',
    en: 'Active & Passive Safety',
  },
  辅助驾驶与泊车: {
    zh: '辅助驾驶与泊车',
    es: 'ADAS y Estacionamiento',
    pt: 'ADAS e Estacionamento',
    en: 'ADAS & Parking',
  },
  外部与灯光: {
    zh: '外部与灯光',
    es: 'Exterior e Iluminación',
    pt: 'Exterior e Iluminação',
    en: 'Exterior & Lighting',
  },
  内饰座椅与舒适: {
    zh: '内饰座椅与舒适',
    es: 'Interior, Asientos y Confort',
    pt: 'Interior, Bancos e Conforto',
    en: 'Interior, Seats & Comfort',
  },
};

const LABEL_MAP: Record<string, Record<Language, string>> = {
  车型版型: { zh: '车型版型', es: 'Versión / Trim', pt: 'Versão / Acabamento', en: 'Trim / Variant' },
  生产厂商: { zh: '生产厂商', es: 'Fabricante', pt: 'Fabricante', en: 'Manufacturer' },
  车型级别: { zh: '车型级别', es: 'Segmento', pt: 'Segmento', en: 'Vehicle Class' },
  能源类型: { zh: '能源类型', es: 'Propulsión', pt: 'Propulsão', en: 'Energy Type' },
  环保标准: { zh: '环保标准', es: 'Norma Emisiones', pt: 'Norma Emissões', en: 'Emission Standard' },
  '国内指导价（参考）': {
    zh: '国内指导价（参考）',
    es: 'MSRP China (Ref.)',
    pt: 'MSRP China (Ref.)',
    en: 'China MSRP (Ref.)',
  },
  车身结构与座位数: {
    zh: '车身结构与座位数',
    es: 'Carrocería y Plazas',
    pt: 'Carroceria e Lugares',
    en: 'Body & Seating',
  },
  '长 × 宽 × 高 (mm)': {
    zh: '长 × 宽 × 高 (mm)',
    es: 'Largo × Ancho × Alto (mm)',
    pt: 'Comp. × Larg. × Alt. (mm)',
    en: 'L × W × H (mm)',
  },
  '轴距 (mm)': { zh: '轴距 (mm)', es: 'Distancia entre Ejes (mm)', pt: 'Entre-eixos (mm)', en: 'Wheelbase (mm)' },
  '整备质量 (kg)': { zh: '整备质量 (kg)', es: 'Peso en Vacío (kg)', pt: 'Peso em Ordem de Marcha (kg)', en: 'Curb Weight (kg)' },
  '油箱 / 行李厢容积': {
    zh: '油箱 / 行李厢容积',
    es: 'Tanque / Maletero',
    pt: 'Tanque / Porta-malas',
    en: 'Fuel Tank / Cargo Volume',
  },
  '发动机 / 电机配置': {
    zh: '发动机 / 电机配置',
    es: 'Motor / Motor Eléctrico',
    pt: 'Motor / Motor Elétrico',
    en: 'Engine / Motor',
  },
  '最大功率 / 马力': {
    zh: '最大功率 / 马力',
    es: 'Potencia Máxima',
    pt: 'Potência Máxima',
    en: 'Max Output',
  },
  最大扭矩: { zh: '最大扭矩', es: 'Par Máximo', pt: 'Torque Máximo', en: 'Max Torque' },
  变速箱类型: { zh: '变速箱类型', es: 'Transmisión', pt: 'Transmissão', en: 'Transmission' },
  电池容量与纯电续航: {
    zh: '电池容量与纯电续航',
    es: 'Batería y Autonomía EV',
    pt: 'Bateria e Autonomia EV',
    en: 'Battery & EV Range',
  },
  '官方综合油耗 / 电耗': {
    zh: '官方综合油耗 / 电耗',
    es: 'Consumo Combinado',
    pt: 'Consumo Combinado',
    en: 'Official Consumption',
  },
  '燃油标号 / 补能方式': {
    zh: '燃油标号 / 补能方式',
    es: 'Combustible / Recarga',
    pt: 'Combustível / Recarga',
    en: 'Fuel Grade / Charging',
  },
  驱动方式: { zh: '驱动方式', es: 'Tracción', pt: 'Tração', en: 'Drivetrain' },
  '前 / 后悬架类型': {
    zh: '前 / 后悬架类型',
    es: 'Suspensión Del. / Tras.',
    pt: 'Suspensão Diant. / Tras.',
    en: 'Front / Rear Suspension',
  },
  制动器与驻车类型: {
    zh: '制动器与驻车类型',
    es: 'Frenos y EPB',
    pt: 'Freios e EPB',
    en: 'Brakes & Parking Brake',
  },
  轮胎规格: { zh: '轮胎规格', es: 'Neumáticos / Rines', pt: 'Pneus / Rodas', en: 'Tires & Wheels' },
  安全气囊配置: { zh: '安全气囊配置', es: 'Bolsas de Aire', pt: 'Airbags', en: 'Airbags' },
  主动安全与稳定系统: {
    zh: '主动安全与稳定系统',
    es: 'Seguridad Activa y ESC',
    pt: 'Segurança Ativa e ESC',
    en: 'Active Safety & Stability',
  },
  辅助驾驶等级与系统: {
    zh: '辅助驾驶等级与系统',
    es: 'Nivel ADAS / Sistema',
    pt: 'Nível ADAS / Sistema',
    en: 'ADAS Level & Suite',
  },
  巡航系统: { zh: '巡航系统', es: 'Control Crucero', pt: 'Piloto Automático', en: 'Cruise Control' },
  泊车雷达: { zh: '泊车雷达', es: 'Sensores Estac.', pt: 'Sensores Estac.', en: 'Parking Sensors' },
  驾驶辅助影像: { zh: '驾驶辅助影像', es: 'Cámaras de Asistencia', pt: 'Câmeras de Assistência', en: 'Driver Assist Cameras' },
  天窗类型: { zh: '天窗类型', es: 'Techo Solar', pt: 'Teto Solar', en: 'Sunroof' },
  尾门与行李架: { zh: '尾门与行李架', es: 'Portón y Barras', pt: 'Porta-malas e Rack', en: 'Tailgate & Roof Rails' },
  '无钥匙进入 / 启动': {
    zh: '无钥匙进入 / 启动',
    es: 'Acceso sin Llave / Arranque',
    pt: 'Chave Presencial / Partida',
    en: 'Keyless Entry / Start',
  },
  灯光配置: { zh: '灯光配置', es: 'Iluminación Exterior', pt: 'Iluminação Externa', en: 'Lighting' },
  外后视镜功能: { zh: '外后视镜功能', es: 'Espejos Laterales', pt: 'Retrovisores Externos', en: 'Side Mirrors' },
  方向盘配置: { zh: '方向盘配置', es: 'Volante', pt: 'Volante', en: 'Steering Wheel' },
  仪表与中控屏幕: { zh: '仪表与中控屏幕', es: 'Cuadro y Pantalla', pt: 'Painel e Central', en: 'Cluster & Screen' },
  车机与手机互联: { zh: '车机与手机互联', es: 'Infoentretenimiento', pt: 'Conectividade', en: 'Infotainment & Sync' },
  '座椅材质与调节/舒适': {
    zh: '座椅材质与调节/舒适',
    es: 'Asientos y Confort',
    pt: 'Bancos e Conforto',
    en: 'Seats & Comfort',
  },
  空调系统: { zh: '空调系统', es: 'Climatización', pt: 'Ar-Condicionado', en: 'Climate Control' },
  音响与特色配置: {
    zh: '音响与特色配置',
    es: 'Audio y Destacados',
    pt: 'Som e Destaques',
    en: 'Audio & Highlights',
  },
};

const EXACT_SPEC_MAP: Record<string, [string, string, string]> = {
  ...SPEC_EXACT_CORE,
  ...SPEC_EXACT_FEATURES,
};

// Safe ordered fallback phrases for any future newly added Google Sheet values
const FALLBACK_PHRASES: Array<[string, string, string, string]> = [
  ['不可开启一体式超大全景天窗', 'Techo panorámico fijo amplio', 'Teto panorâmico fixo amplo', 'Fixed oversized panoramic roof'],
  ['分段式可开启全景天窗', 'Techo panorámico practicable', 'Teto panorâmico retrátil', 'Openable panoramic sunroof'],
  ['可开启全景天窗', 'Techo panorámico practicable', 'Teto panorâmico retrátil', 'Openable panoramic sunroof'],
  ['全景天窗', 'Techo panorámico', 'Teto panorâmico', 'Panoramic sunroof'],
  ['无天窗', 'Sin techo solar', 'Sem teto solar', 'No sunroof'],
  ['电动天窗', 'Techo solar eléctrico', 'Teto solar elétrico', 'Power sunroof'],
  ['感应式电动后备厢', 'Portón eléc. manos libres', 'Porta-malas elétr. sensor', 'Hands-free power liftgate'],
  ['电动后备厢', 'Portón eléctrico', 'Porta-malas elétrico', 'Power tailgate'],
  ['电动尾门', 'Portón eléctrico', 'Porta-malas elétrico', 'Power liftgate'],
  ['手动尾门', 'Portón manual', 'Porta-malas manual', 'Manual liftgate'],
  ['车顶行李架', 'barras de techo', 'rack de teto', 'roof rails'],
  ['前麦弗逊式独立 / 后多连杆式独立', 'MacPherson del. / Multibrazo tras.', 'MacPherson diant. / Multi-link tras.', 'MacPherson F / Multi-link R'],
  ['前通风盘 / 后通风盘', 'Discos vent. del./tras.', 'Discos vent. diant./tras.', 'Vent. discs F/R'],
  ['前通风盘 / 后实心盘', 'Discos vent./sólidos', 'Discos vent./sólidos', 'Vent. F / solid R discs'],
  ['前通风盘 / 后盘式', 'Discos vent./disco', 'Discos vent./disco', 'Vent. F / disc R'],
  ['电子驻车 + AutoHold', 'EPB + AutoHold', 'EPB + AutoHold', 'EPB + AutoHold'],
  ['电子驻车', 'EPB', 'EPB', 'EPB'],
  ['陡坡缓降', 'HDC', 'HDC', 'HDC'],
  ['上坡辅助', 'HSA', 'HSA', 'HSA'],
  ['胎压显示', 'TPMS', 'TPMS', 'TPMS'],
  ['胎压报警', 'TPMS', 'TPMS', 'TPMS'],
  ['主动刹车', 'AEB', 'AEB', 'AEB'],
  ['车道偏离预警', 'LDW', 'LDW', 'LDW'],
  ['车道保持', 'LKA', 'LKA', 'LKA'],
  ['前方碰撞预警', 'FCW', 'FCW', 'FCW'],
  ['盲区监测', 'BSM', 'BSM', 'BSM'],
  ['全速自适应巡航', 'ACC full-speed', 'ACC full-speed', 'Full-speed ACC'],
  ['全速域自适应巡航', 'ACC full-speed', 'ACC full-speed', 'Full-speed ACC'],
  ['定速巡航', 'Control crucero', 'Piloto automático', 'Cruise control'],
  ['360° 全景影像', 'Cámara 360°', 'Câmera 360°', '360° camera'],
  ['透明底盘', 'chasis transparente', 'chassi transparente', 'transparent chassis'],
  ['倒车影像', 'Cámara de reversa', 'Câmera de ré', 'Rearview camera'],
  ['后驻车雷达', 'Sensores traseros', 'Sensores traseiros', 'Rear parking sensors'],
  ['自适应 LED 远近光大灯', 'Faros LED adaptativos', 'Faróis LED adaptativos', 'Adaptive LED headlights'],
  ['LED 远近光大灯', 'Faros LED', 'Faróis LED', 'LED headlights'],
  ['自动头灯', 'encendido auto', 'acendimento auto', 'auto headlights'],
  ['自适应远近光', 'AHB', 'AHB', 'auto high-beam'],
  ['铝合金轮毂', 'aleación', 'liga leve', 'alloy'],
  ['纯电动', 'Eléctrico', 'Elétrico', 'BEV'],
  ['插电式混合动力', 'Híbrido enchufable (PHEV)', 'Híbrido plug-in (PHEV)', 'Plug-in Hybrid (PHEV)'],
  ['油电混合动力', 'Híbrido (HEV)', 'Híbrido (HEV)', 'Full Hybrid (HEV)'],
  ['自然吸气', 'atmosférico', 'aspirado', 'naturally aspirated'],
  ['涡轮增压', 'turbo', 'turbo', 'turbocharged'],
  ['双区自动恒温空调', 'Bizona auto', 'Dual-zone auto', 'Dual-zone auto climate'],
  ['三区自动独立空调', 'Trizona auto', 'Tri-zone auto', 'Tri-zone auto climate'],
  ['四区自动独立空调', '4 zonas auto', '4 zonas auto', '4-zone auto climate'],
  ['后排独立空调出风口', 'salidas tras. ind.', 'saídas tras. ind.', 'ind. rear vents'],
  ['后排出风口', 'salidas tras.', 'saídas tras.', 'rear vents'],
  ['PM2.5 过滤', 'filtro PM2.5', 'filtro PM2.5', 'PM2.5 filter'],
  ['扬声器', 'altavoces', 'alto-falantes', 'speakers'],
  ['手机无线充电', 'carga inalámbrica', 'indução', 'wireless charging'],
  ['蓝牙', 'Bluetooth', 'Bluetooth', 'Bluetooth'],
  ['在线导航', 'navegación', 'navegação', 'navigation'],
  ['语音控制', 'voz', 'voz', 'voice control'],
  ['汽油', 'gasolina', 'gasolina', 'gasoline'],
  ['分钟', ' min', ' min', ' min'],
  ['约', '~', '~', '~'],
];

export function translateSpecCategory(cat: string, lang: Language): string {
  const key = cat.trim();
  return CATEGORY_MAP[key]?.[lang] ?? key;
}

export function translateSpecLabel(label: string, lang: Language): string {
  const key = label.trim();
  return LABEL_MAP[key]?.[lang] ?? key;
}

export function translateSpecValue(value: string, lang: Language): string {
  const raw = value.trim();
  if (!raw || lang === 'zh') return raw;

  const langIdx = lang === 'es' ? 0 : lang === 'pt' ? 1 : 2;

  // Tier 1: Exact curated automotive dictionary (zero artifacts, OEM terminology)
  const exact = EXACT_SPEC_MAP[raw];
  if (exact) return exact[langIdx];

  // Tier 2: Deterministic numeric / structured templates
  // e.g. "WLTC 综合油耗 6.36 L/100km"
  let m = raw.match(/^WLTC\s*综合油耗\s*([\d.–-]+)\s*L\/100km(?:（馈电约\s*([\d.–-]+)\s*L\/100km）)?$/);
  if (m) {
    const base = `WLTC ${m[1]} L/100 km`;
    if (m[2]) {
      return lang === 'es'
        ? `${base} (sin carga: ~${m[2]} L)`
        : lang === 'pt'
          ? `${base} (bateria vazia: ~${m[2]} L)`
          : `${base} (depleted: ~${m[2]} L)`;
    }
    return base;
  }

  // e.g. "WLTC 亏电油耗 4.95 L/100km（NEDC 3.9 L/100km）"
  m = raw.match(/^WLTC\s*亏电油耗\s*([\d.]+)\s*L\/100km(?:（NEDC\s*([\d.]+)\s*L\/100km）)?$/);
  if (m) {
    const prefix = lang === 'es' ? 'WLTC sin carga' : lang === 'pt' ? 'WLTC bat. vazia' : 'WLTC depleted';
    return m[2] ? `${prefix} ${m[1]} L/100 km (NEDC ${m[2]})` : `${prefix} ${m[1]} L/100 km`;
  }

  // e.g. "百公里电耗 12.2 kWh/100km"
  m = raw.match(/^百公里电耗\s*([\d.]+)\s*kWh\/100km$/);
  if (m) {
    return `${m[1]} kWh/100 km`;
  }

  // e.g. "11.98 万元"
  m = raw.match(/^(\d+(?:\.\d+)?)\s*万元$/);
  if (m) {
    const num = Math.round(parseFloat(m[1]) * 10000);
    return `¥${num.toLocaleString()} RMB`;
  }

  // e.g. "油箱 54L / 行李厢 583L" or "油箱 51L / 行李厢 340–1100L"
  m = raw.match(/^油箱\s*(\d+)\s*L\s*\/\s*行李厢\s*([\d–-]+)\s*L$/);
  if (m) {
    return lang === 'es'
      ? `Tanque ${m[1]} L / Maletero ${m[2]} L`
      : lang === 'pt'
        ? `Tanque ${m[1]} L / Porta-malas ${m[2]} L`
        : `Tank ${m[1]} L / Cargo ${m[2]} L`;
  }

  // e.g. "行李厢 434–1338L"
  m = raw.match(/^行李厢\s*([\d–-]+)\s*L$/);
  if (m) {
    return lang === 'es'
      ? `Maletero ${m[1]} L`
      : lang === 'pt'
        ? `Porta-malas ${m[1]} L`
        : `Cargo ${m[1]} L`;
  }

  // Tier 3: Safe ordered fallback rules for future Google Sheet additions
  let out = raw;
  out = out.replace(/(\d+(?:\.\d+)?)\s*万元/g, (_, numStr) => {
    const num = Math.round(parseFloat(numStr) * 10000);
    return `¥${num.toLocaleString()} RMB`;
  });
  out = out.replace(
    /(\d+)\s*门\s*(\d+)\s*座/g,
    (_, doors, seats) =>
      lang === 'es'
        ? `${doors} puertas / ${seats} plazas`
        : lang === 'pt'
          ? `${doors} portas / ${seats} lugares`
          : `${doors}-door / ${seats}-seat`
  );
  out = out.replace(/(\d+)\s*英寸/g, '$1"');
  out = out.replace(/模拟\s*(\d+)\s*挡/g, (_, n) =>
    lang === 'es' ? `${n} vel. sim.` : lang === 'pt' ? `${n} marchas sim.` : `${n}-speed sim.`
  );
  out = out.replace(/\b(L[1-4])\s*级\b/g, '$1');
  out = out.replace(/(\d{4})款/g, '$1');
  out = out.replace(/0–100\s*km\/h\s*加速\s*/g, '0–100: ');
  out = out.replace(/^无(?=\s|$|\(|（|，|,|；|;)/, () =>
    lang === 'es' ? 'No' : lang === 'pt' ? 'Não' : 'None'
  );

  for (const row of FALLBACK_PHRASES) {
    const zh = row[0];
    if (out.includes(zh)) {
      out = out.split(zh).join(row[langIdx + 1]);
    }
  }

  return out
    .replace(/，/g, ', ')
    .replace(/、/g, ', ')
    .replace(/。/g, '')
    .replace(/（/g, ' (')
    .replace(/）/g, ') ')
    .replace(/：/g, ': ')
    .replace(/；/g, '; ')
    .replace(/\s+\)/g, ')')
    .replace(/\(\s+/g, '(')
    .replace(/\s+,/g, ',')
    .replace(/[ \t]+/g, ' ')
    .trim();
}
