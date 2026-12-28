import { RawPowertrainType, UsedVehicle } from '../types';

export const DRIVE_VEHICLE_IMAGES_FOLDER_ID = '18JvRZYeKeyPEsyMr7MUqNhdst9aS4FoF';

const SUV_IMAGE_CITY = '/src/assets/images/used_car_suv_metallic_1796287062645.jpg';
const SUV_IMAGE_ADVENTURE = '/src/assets/images/used_car_adventure_silver_1796287061931.jpg';

const publicWikiImageCache = new Map<string, string>();

/**
 * RFC-4180 compliant CSV parser supporting multi-line quoted cells.
 */
export function parseCsvMatrix(csvText: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  const text = csvText.replace(/^\uFEFF/, '');

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(field.trim());
        field = '';
      } else if (ch === '\r' && next === '\n') {
        row.push(field.trim());
        rows.push(row);
        row = [];
        field = '';
        i++;
      } else if (ch === '\n' || ch === '\r') {
        row.push(field.trim());
        rows.push(row);
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    rows.push(row);
  }

  return rows.filter((r) => r.some((cell) => cell.trim() !== ''));
}

function normalizeBrand(rawBrand: string, rawModel: string): string {
  const b = rawBrand.trim();
  const m = rawModel.trim();
  if (b === '奇瑞' && m.includes('捷途')) return 'Jetour (奇瑞捷途)';
  if (b === '奇瑞') return 'Chery (奇瑞)';
  if (b === '丰田' || b.toLowerCase() === 'toyota') return 'Toyota (丰田)';
  if (b === '日产' || b.toLowerCase() === 'nissan') return 'Nissan (日产)';
  if (b === '起亚' || b.toLowerCase() === 'kia') return 'Kia (起亚)';
  if (b === '现代' || b.toLowerCase() === 'hyundai') return 'Hyundai (现代)';
  if (b === '宝马' || b.toUpperCase() === 'BMW') return 'BMW (宝马)';
  if (b.toUpperCase() === 'BYD' || b === '比亚迪') return 'BYD (比亚迪)';
  if (b === '吉利' || b.toLowerCase() === 'geely') return 'Geely (吉利)';
  if (b === '哈弗' || b.toLowerCase() === 'haval') return 'Haval (哈弗)';
  if (b === '长安' || b.toLowerCase() === 'changan') return 'Changan (长安)';

  if (b) return b;
  if (m.includes('捷途')) return 'Jetour (奇瑞捷途)';
  if (m.includes('奇瑞') || m.toLowerCase().includes('chery')) return 'Chery (奇瑞)';
  if (m.includes('宝马') || m.toLowerCase().includes('bmw')) return 'BMW (宝马)';
  if (m.includes('卡罗拉') || m.includes('锋兰达') || m.toUpperCase().includes('C-HR')) {
    return 'Toyota (丰田)';
  }
  return 'JECA Select';
}

export function normalizeRawPowertrain(raw?: string, model?: string): RawPowertrainType {
  const v = (raw || '').trim().toLowerCase();
  const m = (model || '').trim().toLowerCase();

  if (v === 'reev' || v.includes('增程') || v.includes('e-power') || m.includes('e-power')) {
    return 'REEV';
  }
  if (v === 'phev' || v.includes('插电') || v.includes('dm-i') || m.includes('dm-i')) {
    return 'PHEV';
  }
  if (v === 'hev' || v.includes('双擎') || v.includes('电混') || m.includes('双擎') || m.includes('hev')) {
    return 'HEV';
  }
  if (
    v === 'bev' ||
    v.includes('纯电') ||
    v.includes('elétr') ||
    v.includes('electr') ||
    (v.includes('ev') && !v.includes('hev') && !v.includes('phev') && !v.includes('reev')) ||
    m.includes('元pro') ||
    m.includes('元plus') ||
    m.includes('ix1') ||
    m.includes('海豚')
  ) {
    return 'BEV';
  }
  return 'ICE';
}

export function normalizePowertrain(
  raw?: string,
  rawPowertrain?: RawPowertrainType
): 'Gasolina' | 'Híbrido' | 'Elétrico' {
  if (rawPowertrain === 'BEV') return 'Elétrico';
  if (rawPowertrain === 'PHEV' || rawPowertrain === 'HEV' || rawPowertrain === 'REEV') {
    return 'Híbrido';
  }
  if (!raw) return 'Gasolina';
  const v = raw.trim().toLowerCase();
  if (
    v === 'bev' ||
    v.includes('电') ||
    (v.includes('ev') && !v.includes('hev') && !v.includes('phev') && !v.includes('reev')) ||
    v.includes('elétr') ||
    v.includes('electr')
  ) {
    return 'Elétrico';
  }
  if (
    v === 'phev' ||
    v === 'hev' ||
    v === 'reev' ||
    v.includes('混') ||
    v.includes('hyb') ||
    v.includes('híb') ||
    v.includes('dm-i') ||
    v.includes('e-power')
  ) {
    return 'Híbrido';
  }
  return 'Gasolina';
}

function inferDisplacementCc(
  rawDisp: string,
  rawModel: string,
  rawPowertrain: RawPowertrainType
): number {
  if (rawPowertrain === 'BEV') return 0;

  if (rawDisp) {
    const numMatch = rawDisp.replace(/,/g, '').match(/[\d.]+/);
    if (numMatch) {
      const val = parseFloat(numMatch[0]);
      if (Number.isFinite(val) && val > 0) {
        return val < 10 ? Math.round(val * 1000) : Math.round(val);
      }
    }
  }

  const m = rawModel.toLowerCase();
  const literMatch = m.match(/(\d\.\d)\s*[lt]?/);
  if (literMatch) {
    const liters = parseFloat(literMatch[1]);
    if (liters >= 0.8 && liters <= 6.5) {
      if (liters === 2.0 && (m.includes('c-hr') || m.includes('锋兰达') || m.includes('corolla'))) {
        return 1987;
      }
      if (liters === 2.0) return 1998;
      if (liters === 1.5) return 1498;
      return Math.round(liters * 1000);
    }
  }

  if (m.includes('旅行者') || m.includes('traveler') || m.includes('星越l')) return 1998;
  if (m.includes('x3') || m.includes('x1') || m.includes('25l')) return 1998;
  if (m.includes('瑞虎7') || m.includes('tiggo 7') || m.includes('宋pro')) return 1498;
  if (m.includes('瑞虎8') || m.includes('tiggo 8')) return 1598;
  if (m.includes('卡罗拉') || m.includes('corolla')) return 1490;
  if (m.includes('c-hr') || m.includes('锋兰达')) return 1987;

  return 1498;
}

function parseMileageKm(raw?: string): { mileageKm: number; mileageRecorded: boolean } {
  if (!raw || !raw.trim() || raw.trim() === '/' || raw.trim() === '—') {
    return { mileageKm: 0, mileageRecorded: false };
  }
  const text = raw.trim().toLowerCase();
  const numMatch = text.match(/[\d.]+/);
  if (!numMatch) return { mileageKm: 0, mileageRecorded: false };
  const val = parseFloat(numMatch[0]);
  if (!Number.isFinite(val)) return { mileageKm: 0, mileageRecorded: false };
  if (text.includes('万')) {
    return { mileageKm: Math.round(val * 10000), mileageRecorded: true };
  }
  return { mileageKm: Math.round(val), mileageRecorded: true };
}

function inferYearFromVinOrDate(rawYear?: string, vin?: string, assemblyDate?: string): number {
  if (rawYear) {
    const parsed = parseInt(rawYear.replace(/[^\d]/g, ''), 10);
    if (parsed >= 2000 && parsed <= 2030) return parsed;
  }
  if (vin && vin.length >= 10 && vin !== '/') {
    const code = vin[9].toUpperCase();
    const vinYearMap: Record<string, number> = {
      P: 2023,
      R: 2024,
      S: 2025,
      T: 2026,
      N: 2022,
      M: 2021,
    };
    if (vinYearMap[code]) return vinYearMap[code];
  }
  if (assemblyDate) {
    const m = assemblyDate.match(/(20\d{2})/);
    if (m) return parseInt(m[1], 10);
  }
  return 2025;
}

/**
 * Verified Wikimedia Commons public vehicle images matched by model & year.
 * Used when no matching serial-number subfolder photo is available in Google Drive.
 */
export function getPublicVehicleImageByYearModel(
  year: number,
  brand: string,
  model: string,
  explicitImg?: string
): { primary: string; fallback: string } {
  if (explicitImg && (explicitImg.startsWith('http') || explicitImg.startsWith('/'))) {
    return { primary: explicitImg, fallback: SUV_IMAGE_CITY };
  }

  const m = model.toLowerCase();
  const b = brand.toLowerCase();

  if (m.includes('旅行者') || m.includes('traveler') || m.includes('t2')) {
    return {
      primary: 'https://commons.wikimedia.org/wiki/Special:FilePath/Jetour_Traveller_001.jpg?width=900',
      fallback: SUV_IMAGE_ADVENTURE,
    };
  }
  if (m.includes('瑞虎7') || m.includes('tiggo 7')) {
    return {
      primary: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chery_Tiggo_7_II_014.jpg?width=900',
      fallback: SUV_IMAGE_CITY,
    };
  }
  if (m.includes('卡罗拉') || m.includes('corolla') && !m.includes('cross') && !m.includes('锋兰达')) {
    return {
      primary:
        'https://commons.wikimedia.org/wiki/Special:FilePath/Toyota_Corolla_(E210)_sedan_IMG_3379.jpg?width=900',
      fallback: SUV_IMAGE_CITY,
    };
  }
  if (m.includes('元pro') || m.includes('yuan pro')) {
    return {
      primary:
        'https://commons.wikimedia.org/wiki/Special:FilePath/2021_BYD_Yuan_Pro_(facelift,_front).jpg?width=900',
      fallback: SUV_IMAGE_CITY,
    };
  }
  if (m.includes('宋pro') || m.includes('song pro')) {
    return {
      primary:
        'https://commons.wikimedia.org/wiki/Special:FilePath/2022_BYD_Song_Pro_DM-i_(front).jpg?width=900',
      fallback: SUV_IMAGE_CITY,
    };
  }
  if (m.includes('元plus') || m.includes('yuan plus') || m.includes('atto 3')) {
    return {
      primary: 'https://commons.wikimedia.org/wiki/Special:FilePath/BYD_Atto_3.jpg?width=900',
      fallback: SUV_IMAGE_CITY,
    };
  }
  if (m.includes('c-hr') || m.includes('chr')) {
    return {
      primary: 'https://commons.wikimedia.org/wiki/Special:FilePath/Toyota_C-HR_LX_2022.jpg?width=900',
      fallback: SUV_IMAGE_CITY,
    };
  }
  if (m.includes('锋兰达') || m.includes('frontlander') || m.includes('corolla cross')) {
    return {
      primary:
        'https://commons.wikimedia.org/wiki/Special:FilePath/Toyota_Corolla_Cross_1.8_HEV_2022.jpg?width=900',
      fallback: SUV_IMAGE_CITY,
    };
  }
  if (m.includes('x3')) {
    return {
      primary: 'https://commons.wikimedia.org/wiki/Special:FilePath/BMW_G01_FL_1X7A6701.jpg?width=900',
      fallback: SUV_IMAGE_CITY,
    };
  }
  if (m.includes('x1')) {
    return {
      primary:
        'https://commons.wikimedia.org/wiki/Special:FilePath/BMW_X1_sDrive18i_xLine_(U11)_IMG_7913.jpg?width=900',
      fallback: SUV_IMAGE_CITY,
    };
  }

  // Dynamic query key fallback for unknown models
  const queryKey = `${year}-${b}-${m}`;
  if (publicWikiImageCache.has(queryKey)) {
    return { primary: publicWikiImageCache.get(queryKey)!, fallback: SUV_IMAGE_CITY };
  }

  return { primary: SUV_IMAGE_CITY, fallback: SUV_IMAGE_CITY };
}

/**
 * Searches Wikimedia Commons public media API for a model+year not in the static table.
 */
export async function lookupPublicVehicleImageFromCommons(
  year: number,
  brand: string,
  model: string
): Promise<string | null> {
  const cleanBrand = brand.replace(/\s*\([\u4e00-\u9fff]+\)/g, '').trim();
  const cleanModel = model.replace(/[\u4e00-\u9fff]+/g, '').trim();
  const searchTerm = `${year} ${cleanBrand} ${cleanModel}`.trim();
  if (!searchTerm || searchTerm.length < 4) return null;

  const cacheKey = `${year}-${brand}-${model}`.toLowerCase();
  if (publicWikiImageCache.has(cacheKey)) return publicWikiImageCache.get(cacheKey)!;

  try {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(
      `${searchTerm} jpg`
    )}&gsrlimit=2&prop=imageinfo&iiprop=url&iiurlwidth=900&format=json&origin=*`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    const pages = data?.query?.pages;
    if (!pages) return null;
    const firstPage = Object.values(pages)[0] as {
      imageinfo?: Array<{ thumburl?: string; url?: string }>;
    };
    const imgUrl = firstPage?.imageinfo?.[0]?.thumburl || firstPage?.imageinfo?.[0]?.url;
    if (imgUrl) {
      publicWikiImageCache.set(cacheKey, imgUrl);
      return imgUrl;
    }
  } catch {
    // Ignore external lookup failures gracefully
  }
  return null;
}

export function clearVehicleMediaCaches(): void {
  publicWikiImageCache.clear();
}

export interface ResolvedDriveImagesResult {
  images: Record<string, string>;
  directUrls: Record<string, string>;
}

/**
 * Matches model IDs or vehicle serial numbers against subfolders inside public Google Drive folder
 * `18JvRZYeKeyPEsyMr7MUqNhdst9aS4FoF` via the server proxy (/api/drive-images) without requiring visitor login.
 */
export async function resolveDriveFolderAssetsByKeys(
  keys: string[],
  forceRefresh = false
): Promise<ResolvedDriveImagesResult> {
  if (forceRefresh) {
    clearVehicleMediaCaches();
  }

  const keySet = new Set(keys.map((k) => k.trim()).filter(Boolean));
  if (keySet.size === 0) return { images: {}, directUrls: {} };

  const endpoint = forceRefresh ? '/api/drive-images?refresh=1' : '/api/drive-images';

  for (let attempt = 0; attempt < 2; attempt++) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 12000);
    try {
      const res = await fetch(endpoint, { cache: 'no-store', signal: controller.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as {
        images?: Record<string, string>;
        directUrls?: Record<string, string>;
      };
      const folderImages = data.images ?? {};
      const folderDirect = data.directUrls ?? {};
      const images: Record<string, string> = {};
      const directUrls: Record<string, string> = {};
      for (const key of keySet) {
        if (folderImages[key]) images[key] = folderImages[key];
        if (folderDirect[key]) directUrls[key] = folderDirect[key];
      }
      return { images, directUrls };
    } catch {
      if (attempt === 0) {
        await new Promise((r) => window.setTimeout(r, 400));
      }
    } finally {
      window.clearTimeout(timer);
    }
  }

  return { images: {}, directUrls: {} };
}

export async function resolveDriveFolderImagesByKeys(
  keys: string[],
  forceRefresh = false
): Promise<Record<string, string>> {
  const result = await resolveDriveFolderAssetsByKeys(keys, forceRefresh);
  return result.images;
}

export async function resolveDriveFolderImagesBySerial(
  vehicles: UsedVehicle[],
  forceRefresh = false
): Promise<Record<string, string>> {
  return resolveDriveFolderImagesByKeys(
    vehicles.map((v) => v.serialNumber),
    forceRefresh
  );
}

export function mapMatrixToVehicles(matrix: string[][]): UsedVehicle[] {
  if (matrix.length < 2) return [];
  const headers = matrix[0].map((h) => h.replace(/\s+/g, ' ').trim());

  const findCol = (keywords: string[]) =>
    headers.findIndex((h) => keywords.some((kw) => h.toLowerCase().includes(kw.toLowerCase())));

  const idxModelId = findCol(['车型id', 'modelid', 'model id', 'model_id']);
  const idxSerial = findCol(['序列号', 'serial', 'série', 'serie', '编号']);
  const idxPlate = findCol(['车牌', 'plate', 'placa', 'matrícula']);
  const idxVin = findCol(['车架号', 'vin', 'chassi']);
  const idxBrand = findCol(['品牌', 'brand', 'marca']);
  const idxModel = findCol(['车型', 'model', 'modelo']);
  const idxPowertrain = findCol(['动总', '动力', 'powertrain', 'fuel', 'motor']);
  const idxDisplacement = findCol(['排量', 'displacement', 'cilindrada', 'cc', 'engine']);
  const idxYear = findCol(['年款', '年份', 'year', 'ano', 'año']);
  const idxMileage = findCol(['里程', 'mileage', 'km', 'quilometr']);
  const idxDate = findCol(['集结日期', 'date', 'fecha', 'data']);
  const idxColor = findCol(['颜色', 'color', 'cor']);
  const idxCatalytic = findCol(['三元催化', 'catalytic']);
  const idxExterior = findCol(['外观内饰', 'inspection', 'check', 'avaria']);
  const idxDeduction = findCol(['减值金额', 'deduction']);
  const idxSettled = findCol(['结清', 'settled']);
  const idxPcUrl = findCol(['电脑版', 'pc']);
  const idxMobileUrl = findCol(['手机版', 'mobile']);
  const idxGrade = findCol(['检测评级', '检测等级', '车况等级', 'grade', 'classifica', 'grado']);
  const idxBuyback = findCol(['回购标准', 'buyback']);
  const idxDr = findCol(['d、r', 'd/r', '分类']);
  const idxPrice = findCol(['结算价格', 'fob', 'price', 'preço', 'precio']);
  const idxImage = findCol(['图片', 'image', 'foto', 'photo']);

  const vehicles: UsedVehicle[] = [];

  for (let i = 1; i < matrix.length; i++) {
    const row = matrix[i];
    if (!row || row.every((c) => !c.trim())) continue;

    const get = (idx: number) => (idx >= 0 && idx < row.length ? row[idx].trim() : '');
    const rawModel = get(idxModel);
    if (!rawModel) continue;

    const serialNumber = get(idxSerial) || `20261001${String(i).padStart(3, '0')}`;
    const rawVin = get(idxVin);
    const vin = rawVin && rawVin !== '/' ? rawVin : '—';
    const plate = get(idxPlate) || '—';
    const brand = normalizeBrand(get(idxBrand), rawModel);
    const assemblyDate = get(idxDate) || '—';
    const year = inferYearFromVinOrDate(get(idxYear), vin, assemblyDate);
    const { mileageKm, mileageRecorded } = parseMileageKm(get(idxMileage));
    const rawPowertrain = normalizeRawPowertrain(get(idxPowertrain), rawModel);
    const displacementCc = inferDisplacementCc(get(idxDisplacement), rawModel, rawPowertrain);

    const rawPrice = get(idxPrice).replace(/[^\d.]/g, '');
    const fobPriceRmb = rawPrice ? Math.round(parseFloat(rawPrice)) : 0;

    const rawDeduction = get(idxDeduction)
      .split(/\s+/)
      .reduce((acc, num) => acc + (parseFloat(num.replace(/[^\d.]/g, '')) || 0), 0);

    const { primary, fallback } = getPublicVehicleImageByYearModel(
      year,
      brand,
      rawModel,
      get(idxImage)
    );

    const explicitModelId = get(idxModelId) || undefined;
    vehicles.push({
      id: `${serialNumber}-${i}`,
      modelId: explicitModelId,
      serialNumber,
      plate,
      vin,
      brand,
      model: rawModel,
      powertrain: normalizePowertrain(get(idxPowertrain), rawPowertrain),
      rawPowertrain,
      displacementCc,
      year,
      mileageKm,
      mileageRecorded,
      grade: get(idxGrade) || 'S',
      color: get(idxColor) || 'Prata / Branco',
      assemblyDate,
      catalyticStatus: get(idxCatalytic) || '正常',
      inspectionNotes: get(idxExterior) || '无',
      deductionAmount: rawDeduction,
      deductionSettled: get(idxSettled) || '0',
      chaboshiPcUrl: get(idxPcUrl),
      chaboshiMobileUrl: get(idxMobileUrl),
      buybackEligible: get(idxBuyback) || '是',
      drClassification: get(idxDr) || '无',
      fobPriceRmb,
      imageUrl: primary,
      fallbackImageUrl: fallback,
    });
  }

  return vehicles;
}
