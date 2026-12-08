import { initializeApp, getApps } from 'firebase/app';
import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import { DriveFileSummary, RawPowertrainType, UsedVehicle } from '../types';

export const DRIVE_VEHICLE_IMAGES_FOLDER_ID = '1VlllJkazIP5idFTVTZsHqHYjoLUjDNy9';

const SUV_IMAGE_CITY = '/src/assets/images/used_car_suv_metallic_1796287062645.jpg';
const SUV_IMAGE_ADVENTURE = '/src/assets/images/used_car_adventure_silver_1796287061931.jpg';

const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);

export const SCOPES = [
  'https://www.googleapis.com/auth/drive.readonly',
  'https://www.googleapis.com/auth/spreadsheets.readonly',
];

const provider = new GoogleAuthProvider();
SCOPES.forEach((scope) => provider.addScope(scope));

let isSigningIn = false;
let cachedAccessToken: string | null = null;
const driveBlobUrlCache = new Map<string, string>();
const publicWikiImageCache = new Map<string, string>();

export const initAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(auth, (user: User | null) => {
    if (user && cachedAccessToken) {
      onAuthSuccess?.(user, cachedAccessToken);
    } else if (!isSigningIn) {
      if (!user) {
        cachedAccessToken = null;
      }
      onAuthFailure?.();
    }
  });
};

export const googleSignIn = async (): Promise<{ user: User; accessToken: string } | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Failed to acquire Google Workspace access token');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
};

export const getAccessToken = (): string | null => cachedAccessToken;

export const logoutGoogle = async () => {
  await auth.signOut();
  cachedAccessToken = null;
};

export async function listDriveSpreadsheets(accessToken: string): Promise<DriveFileSummary[]> {
  const query = encodeURIComponent(
    "trashed = false and (mimeType = 'application/vnd.google-apps.spreadsheet' or mimeType = 'text/csv')"
  );
  const fields = encodeURIComponent('files(id,name,mimeType,modifiedTime)');
  const url = `https://www.googleapis.com/drive/v3/files?q=${query}&fields=${fields}&orderBy=modifiedTime desc&pageSize=30`;

  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!response.ok) {
    throw new Error(`Drive API error (${response.status})`);
  }

  const data = await response.json();
  return (data.files ?? []) as DriveFileSummary[];
}

export function extractSpreadsheetId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  const match = trimmed.match(/\/d\/([a-zA-Z0-9-_]+)/);
  if (match?.[1]) return match[1];
  if (/^[a-zA-Z0-9-_]{20,}$/.test(trimmed)) return trimmed;
  return null;
}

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
  if (b.toUpperCase() === 'BYD' || b === '比亚迪') return 'BYD (比亚迪)';
  if (b === '吉利' || b.toLowerCase() === 'geely') return 'Geely (吉利)';
  if (b === '哈弗' || b.toLowerCase() === 'haval') return 'Haval (哈弗)';
  if (b === '长安' || b.toLowerCase() === 'changan') return 'Changan (长安)';

  if (b) return b;
  if (m.includes('捷途')) return 'Jetour (奇瑞捷途)';
  if (m.includes('奇瑞') || m.toLowerCase().includes('chery')) return 'Chery (奇瑞)';
  if (m.includes('卡罗拉') || m.includes('锋兰达') || m.toUpperCase().includes('C-HR')) {
    return 'Toyota (丰田)';
  }
  return 'JECA Select';
}

function normalizeRawPowertrain(raw?: string, model?: string): RawPowertrainType {
  const v = (raw || '').trim().toLowerCase();
  const m = (model || '').trim().toLowerCase();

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
    (v.includes('ev') && !v.includes('hev') && !v.includes('phev')) ||
    m.includes('元pro') ||
    m.includes('元plus') ||
    m.includes('海豚')
  ) {
    return 'BEV';
  }
  return 'ICE';
}

function normalizePowertrain(
  raw?: string,
  rawPowertrain?: RawPowertrainType
): 'Gasolina' | 'Híbrido' | 'Elétrico' {
  if (rawPowertrain === 'BEV') return 'Elétrico';
  if (rawPowertrain === 'PHEV' || rawPowertrain === 'HEV') return 'Híbrido';
  if (!raw) return 'Gasolina';
  const v = raw.trim().toLowerCase();
  if (
    v === 'bev' ||
    v.includes('电') ||
    (v.includes('ev') && !v.includes('hev') && !v.includes('phev')) ||
    v.includes('elétr') ||
    v.includes('electr')
  ) {
    return 'Elétrico';
  }
  if (
    v === 'phev' ||
    v === 'hev' ||
    v.includes('混') ||
    v.includes('hyb') ||
    v.includes('híb') ||
    v.includes('dm-i')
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
  for (const url of driveBlobUrlCache.values()) {
    if (url.startsWith('blob:')) {
      URL.revokeObjectURL(url);
    }
  }
  driveBlobUrlCache.clear();
  publicWikiImageCache.clear();
}

/**
 * Matches vehicle serial numbers against subfolders inside Google Drive folder `1VlllJkazIP5idFTVTZsHqHYjoLUjDNy9`
 * and selects the first image inside each matched subfolder.
 */
export async function resolveDriveFolderImagesBySerial(
  vehicles: UsedVehicle[],
  accessToken?: string | null,
  forceRefresh = false
): Promise<Record<string, string>> {
  if (forceRefresh) {
    clearVehicleMediaCaches();
  }

  const serialSet = new Set(vehicles.map((v) => v.serialNumber.trim()).filter(Boolean));
  if (serialSet.size === 0) return {};

  const authHeaders: Record<string, string> = accessToken
    ? { Authorization: `Bearer ${accessToken}` }
    : {};
  const apiKeyParam = accessToken ? '' : `&key=${encodeURIComponent(firebaseConfig.apiKey)}`;

  try {
    const folderQuery = encodeURIComponent(
      `'${DRIVE_VEHICLE_IMAGES_FOLDER_ID}' in parents and mimeType = 'application/vnd.google-apps.folder' and trashed = false`
    );
    const foldersUrl = `https://www.googleapis.com/drive/v3/files?q=${folderQuery}&fields=files(id,name)&pageSize=100${apiKeyParam}`;
    const foldersRes = await fetch(foldersUrl, { headers: authHeaders, cache: 'no-store' });
    if (!foldersRes.ok) return {};

    const foldersData = await foldersRes.json();
    const subfolders = (foldersData.files ?? []) as Array<{ id: string; name: string }>;
    const matchedFolders = subfolders.filter((f) => serialSet.has(f.name.trim()));
    if (matchedFolders.length === 0) return {};

    const serialToImageUrl: Record<string, string> = {};

    await Promise.all(
      matchedFolders.map(async (folder) => {
        const serial = folder.name.trim();
        try {
          const imgQuery = encodeURIComponent(
            `'${folder.id}' in parents and mimeType contains 'image/' and trashed = false`
          );
          const imgUrl = `https://www.googleapis.com/drive/v3/files?q=${imgQuery}&orderBy=name&pageSize=1&fields=files(id,name,thumbnailLink)${apiKeyParam}`;
          const imgRes = await fetch(imgUrl, { headers: authHeaders, cache: 'no-store' });
          if (!imgRes.ok) return;

          const imgData = await imgRes.json();
          const firstImg = (imgData.files ?? [])[0] as
            | { id: string; name: string; thumbnailLink?: string }
            | undefined;
          if (!firstImg?.id) return;

          if (accessToken) {
            if (!forceRefresh && driveBlobUrlCache.has(firstImg.id)) {
              serialToImageUrl[serial] = driveBlobUrlCache.get(firstImg.id)!;
              return;
            }
            const mediaRes = await fetch(
              `https://www.googleapis.com/drive/v3/files/${firstImg.id}?alt=media`,
              { headers: authHeaders, cache: 'no-store' }
            );
            if (mediaRes.ok) {
              const blob = await mediaRes.blob();
              const objUrl = URL.createObjectURL(blob);
              driveBlobUrlCache.set(firstImg.id, objUrl);
              serialToImageUrl[serial] = objUrl;
              return;
            }
          }

          serialToImageUrl[serial] =
            firstImg.thumbnailLink?.replace(/=s\d+$/, '=s1000') ||
            `https://lh3.googleusercontent.com/d/${firstImg.id}=w1000`;
        } catch {
          // Keep fallback public image for this serial if subfolder read fails
        }
      })
    );

    return serialToImageUrl;
  } catch {
    return {};
  }
}

export function mapMatrixToVehicles(matrix: string[][]): UsedVehicle[] {
  if (matrix.length < 2) return [];
  const headers = matrix[0].map((h) => h.replace(/\s+/g, ' ').trim());

  const findCol = (keywords: string[]) =>
    headers.findIndex((h) => keywords.some((kw) => h.toLowerCase().includes(kw.toLowerCase())));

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

    vehicles.push({
      id: `${serialNumber}-${i}`,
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

export async function fetchVehiclesFromDriveFile(
  fileId: string,
  mimeType: string,
  accessToken: string
): Promise<UsedVehicle[]> {
  if (mimeType === 'text/csv') {
    const res = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: 'no-store',
    });
    if (!res.ok) throw new Error(`Drive file download error (${res.status})`);
    const csvText = await res.text();
    return mapMatrixToVehicles(parseCsvMatrix(csvText));
  }

  const metaRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${fileId}?fields=sheets.properties.title`,
    { headers: { Authorization: `Bearer ${accessToken}` }, cache: 'no-store' }
  );
  if (!metaRes.ok) throw new Error(`Sheets metadata error (${metaRes.status})`);
  const metaJson = await metaRes.json();
  const firstSheetTitle: string | undefined = metaJson?.sheets?.[0]?.properties?.title;
  if (!firstSheetTitle) throw new Error('No tabs found in spreadsheet');

  const valuesRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${fileId}/values/${encodeURIComponent(firstSheetTitle)}`,
    { headers: { Authorization: `Bearer ${accessToken}` }, cache: 'no-store' }
  );
  if (!valuesRes.ok) throw new Error(`Sheets values error (${valuesRes.status})`);
  const valuesJson = await valuesRes.json();
  const matrix = (valuesJson.values ?? []) as string[][];
  return mapMatrixToVehicles(matrix);
}
