import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const DRIVE_ROOT_FOLDER_ID = '18JvRZYeKeyPEsyMr7MUqNhdst9aS4FoF';
const KEY_FEATURES_SHEET_ID =
  process.env.KEY_FEATURES_SHEET_ID?.trim() || '1GTFzN7M4OMPAYlJG0lKuDZyWkfNpyP2k8Knn84IPYYQ';

const CACHE_ROOT = path.join(ROOT_DIR, 'public', 'drive-cache');
const IMAGES_DIR = path.join(CACHE_ROOT, 'images');
const SPECS_DIR = path.join(CACHE_ROOT, 'specs');
const MANIFEST_PATH = path.join(CACHE_ROOT, 'manifest.json');
const SEED_TS_PATH = path.join(ROOT_DIR, 'src', 'data', 'driveCacheSeed.ts');
const KEY_FEATURES_CACHE_PATH = path.join(CACHE_ROOT, 'key-features.csv');

interface DriveFolderEntry {
  id: string;
  href: string;
  title: string;
}

interface SpecItem {
  label: string;
  value: string;
  note: string;
}

interface SpecCategoryGroup {
  category: string;
  items: SpecItem[];
}

interface ParsedModelSpecSheet {
  modelId: string;
  title: string;
  sheetId: string;
  sheetUrl: string;
  verifiedAt: string;
  sources: string;
  metadata: Array<{ label: string; value: string }>;
  categories: SpecCategoryGroup[];
}

interface CachedImageMeta {
  modelId: string;
  fileId: string;
  fileName: string;
  ext: string;
  contentType: string;
  hash: string;
  size: number;
  staticUrl: string;
  directFallbackUrl: string;
  updatedAt: string;
}

interface CachedSpecMeta {
  modelId: string;
  sheetId: string;
  title: string;
  sheetUrl: string;
  contentHash: string;
  staticUrl: string;
  categoriesCount: number;
  itemsCount: number;
  verifiedAt: string;
  updatedAt: string;
}

interface DriveCacheManifest {
  version: number;
  savedAt: number;
  lastRefreshedAt: string;
  rootFolderId: string;
  keyFeaturesSheetId: string;
  keyFeaturesHash: string;
  images: Record<string, CachedImageMeta>;
  specs: Record<string, CachedSpecMeta>;
}

function sha1(input: Buffer | string): string {
  return crypto.createHash('sha1').update(input).digest('hex');
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function parseEmbeddedDriveEntries(html: string): DriveFolderEntry[] {
  const re =
    /id="entry-([^"]+)"[\s\S]*?<a[^>]*href="([^"]+)"[\s\S]*?<div class="flip-entry-title">([^<]+)<\/div>/g;
  const entries: DriveFolderEntry[] = [];
  let match: RegExpExecArray | null;
  while ((match = re.exec(html)) !== null) {
    entries.push({
      id: decodeHtmlEntities(match[1].trim()),
      href: decodeHtmlEntities(match[2].trim()),
      title: decodeHtmlEntities(match[3].trim()),
    });
  }
  return entries;
}

function parseCsvMatrix(csvText: string): string[][] {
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
    } else if (ch === '"') {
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
  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    rows.push(row);
  }
  return rows.filter((r) => r.some((cell) => cell.trim() !== ''));
}

function parseSpecSheetCsv(
  modelId: string,
  ref: { sheetId: string; title: string; sheetUrl: string },
  csvText: string
): ParsedModelSpecSheet {
  const rows = parseCsvMatrix(csvText);
  const headerIdx = rows.findIndex((r) => r[0] === '分类' || r[0].toLowerCase() === 'category');

  const metadata: Array<{ label: string; value: string }> = [];
  let title = ref.title;
  let verifiedAt = '';
  let sources = '';

  const metaEnd = headerIdx > 0 ? headerIdx : Math.min(rows.length, 5);
  for (let i = 0; i < metaEnd; i++) {
    const r = rows[i];
    if (i === 0 && r[0]) {
      title = r[1] ? `${r[0]} · ${r[1]}` : r[0];
    }
    for (let c = 0; c < r.length - 1; c += 2) {
      const k = (r[c] || '').trim();
      const v = (r[c + 1] || '').trim();
      if (!k || !v) continue;
      if (k.includes('核查时间') || k.toLowerCase().includes('verified')) {
        verifiedAt = v;
      } else if (k.includes('可信信息来源') || k.includes('来源') || k.toLowerCase().includes('source')) {
        sources = v;
      } else if (i > 0) {
        metadata.push({ label: k, value: v });
      }
    }
  }

  const categories: SpecCategoryGroup[] = [];
  const categoryIndex = new Map<string, SpecCategoryGroup>();
  if (headerIdx >= 0) {
    for (let i = headerIdx + 1; i < rows.length; i++) {
      const r = rows[i];
      const cat = (r[0] || '').trim();
      const label = (r[1] || '').trim();
      const value = (r[2] || '').trim();
      const note = (r[3] || '').trim();
      if (!cat || (!label && !value)) continue;
      let group = categoryIndex.get(cat);
      if (!group) {
        group = { category: cat, items: [] };
        categoryIndex.set(cat, group);
        categories.push(group);
      }
      group.items.push({ label, value, note });
    }
  }

  return {
    modelId,
    title,
    sheetId: ref.sheetId,
    sheetUrl: ref.sheetUrl,
    verifiedAt,
    sources,
    metadata,
    categories,
  };
}

function extFromContentType(ct: string): string {
  if (ct.includes('png')) return 'png';
  if (ct.includes('webp')) return 'webp';
  if (ct.includes('avif')) return 'avif';
  if (ct.includes('gif')) return 'gif';
  return 'jpg';
}

function looksLikeImageBuffer(buf: Buffer): boolean {
  if (buf.length < 256) return false;
  const head = buf.subarray(0, 32).toString('utf8').trimStart().toLowerCase();
  return !head.startsWith('<!doctype') && !head.startsWith('<html') && !head.startsWith('<?xml');
}

async function fetchWithRetry(url: string, timeoutMs = 12000, retries = 2): Promise<Response> {
  let lastErr: unknown;
  for (let i = 0; i <= retries; i++) {
    try {
      const res = await fetch(url, {
        redirect: 'follow',
        signal: AbortSignal.timeout(timeoutMs),
        headers: { 'User-Agent': 'JECA-AUTO-CacheSync/1.0', 'Cache-Control': 'no-cache' },
      });
      if (res.ok) return res;
      if (res.status !== 429 && res.status !== 408 && res.status < 500) return res;
    } catch (err) {
      lastErr = err;
    }
    if (i < retries) {
      await new Promise((r) => setTimeout(r, 400 * Math.pow(2, i)));
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error(`Failed to fetch ${url}`);
}

async function downloadDriveImage(fileId: string): Promise<{ buffer: Buffer; contentType: string } | null> {
  const candidates = [
    `https://lh3.googleusercontent.com/d/${encodeURIComponent(fileId)}=w1000-rj`,
    `https://lh3.googleusercontent.com/d/${encodeURIComponent(fileId)}=w1000`,
    `https://drive.google.com/thumbnail?id=${encodeURIComponent(fileId)}&sz=w1000`,
    `https://drive.usercontent.google.com/download?id=${encodeURIComponent(fileId)}&export=view`,
    `https://drive.google.com/uc?export=view&id=${encodeURIComponent(fileId)}`,
  ];
  for (const url of candidates) {
    try {
      const res = await fetchWithRetry(url, 12000, 1);
      if (!res.ok) continue;
      const ct = (res.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
      if (!ct.startsWith('image/')) continue;
      const buffer = Buffer.from(await res.arrayBuffer());
      if (!looksLikeImageBuffer(buffer)) continue;
      return { buffer, contentType: ct };
    } catch {
      // try next
    }
  }
  return null;
}

async function downloadSheetCsv(sheetId: string): Promise<string | null> {
  const encoded = encodeURIComponent(sheetId);
  const candidates = [
    `https://docs.google.com/spreadsheets/d/${encoded}/export?format=csv`,
    `https://docs.google.com/spreadsheets/d/${encoded}/gviz/tq?tqx=out:csv`,
  ];
  for (const url of candidates) {
    try {
      const res = await fetchWithRetry(url, 12000, 2);
      if (!res.ok) continue;
      const text = await res.text();
      if (text.trim() && !/^\s*<!doctype|^\s*<html/i.test(text)) return text;
    } catch {
      // try next
    }
  }
  return null;
}

async function mapWithConcurrency<T>(items: T[], limit: number, fn: (item: T) => Promise<void>) {
  let idx = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (idx < items.length) {
      const current = idx++;
      await fn(items[current]);
    }
  });
  await Promise.all(workers);
}

function writeSeedTypeScriptModule(manifest: DriveCacheManifest) {
  const imageEntries = Object.keys(manifest.images)
    .sort()
    .map((modelId) => {
      const img = manifest.images[modelId];
      return `  ${JSON.stringify(modelId)}: { fileId: ${JSON.stringify(img.fileId)}, staticUrl: ${JSON.stringify(
        img.staticUrl
      )}, directFallbackUrl: ${JSON.stringify(img.directFallbackUrl)}, hash: ${JSON.stringify(
        img.hash.slice(0, 12)
      )} },`;
    })
    .join('\n');

  const specEntries = Object.keys(manifest.specs)
    .sort()
    .map((modelId) => {
      const sp = manifest.specs[modelId];
      return `  ${JSON.stringify(modelId)}: { sheetId: ${JSON.stringify(sp.sheetId)}, staticUrl: ${JSON.stringify(
        sp.staticUrl
      )}, contentHash: ${JSON.stringify(sp.contentHash.slice(0, 12))}, verifiedAt: ${JSON.stringify(
        sp.verifiedAt
      )} },`;
    })
    .join('\n');

  const content = `// Auto-generated by scripts/sync-drive-cache.ts — do not edit by hand.
// Pre-cached verified assets bundled inside /public/drive-cache/ for instant, offline-safe production display.

export interface BundledDriveImageEntry {
  fileId: string;
  staticUrl: string;
  directFallbackUrl: string;
  hash: string;
}

export interface BundledDriveSpecEntry {
  sheetId: string;
  staticUrl: string;
  contentHash: string;
  verifiedAt: string;
}

export const BUNDLED_DRIVE_CACHE_VERSION = ${manifest.version};
export const BUNDLED_DRIVE_CACHE_UPDATED_AT = ${JSON.stringify(manifest.lastRefreshedAt)};

export const BUNDLED_DRIVE_IMAGES: Record<string, BundledDriveImageEntry> = {
${imageEntries}
};

export const BUNDLED_DRIVE_SPECS: Record<string, BundledDriveSpecEntry> = {
${specEntries}
};
`;

  fs.mkdirSync(path.dirname(SEED_TS_PATH), { recursive: true });
  fs.writeFileSync(SEED_TS_PATH, content, 'utf8');
}

async function main() {
  const forceAll = process.argv.includes('--force');
  fs.mkdirSync(IMAGES_DIR, { recursive: true });
  fs.mkdirSync(SPECS_DIR, { recursive: true });

  let prev: DriveCacheManifest | null = null;
  if (fs.existsSync(MANIFEST_PATH)) {
    try {
      prev = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8')) as DriveCacheManifest;
    } catch {
      prev = null;
    }
  }

  const manifest: DriveCacheManifest = {
    version: (prev?.version ?? 0) + 1,
    savedAt: Date.now(),
    lastRefreshedAt: new Date().toISOString(),
    rootFolderId: DRIVE_ROOT_FOLDER_ID,
    keyFeaturesSheetId: KEY_FEATURES_SHEET_ID,
    keyFeaturesHash: prev?.keyFeaturesHash ?? '',
    images: { ...(prev?.images ?? {}) },
    specs: { ...(prev?.specs ?? {}) },
  };

  let imagesUpdated = 0;
  let imagesUnchanged = 0;
  let imagesFailed = 0;
  let specsUpdated = 0;
  let specsUnchanged = 0;
  let specsFailed = 0;
  let keyFeaturesUpdated = false;

  console.log(`Scanning Google Drive root folder ${DRIVE_ROOT_FOLDER_ID}...`);
  const rootRes = await fetchWithRetry(
    `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(DRIVE_ROOT_FOLDER_ID)}#list`
  );
  if (!rootRes.ok) {
    throw new Error(`Root folder scan returned HTTP ${rootRes.status}`);
  }
  const rootEntries = parseEmbeddedDriveEntries(await rootRes.text());
  const subfolders = rootEntries
    .filter((entry) => entry.href.includes('/folders/') && /^[A-Za-z0-9_-]{3,}$/.test(entry.title))
    .sort((a, b) => a.title.localeCompare(b.title));

  console.log(`Found ${subfolders.length} model subfolders.`);

  // Sync Key Features sheet conditionally
  const kfCsv = await downloadSheetCsv(KEY_FEATURES_SHEET_ID);
  if (kfCsv) {
    const kfHash = sha1(kfCsv);
    if (forceAll || kfHash !== prev?.keyFeaturesHash || !fs.existsSync(KEY_FEATURES_CACHE_PATH)) {
      fs.writeFileSync(KEY_FEATURES_CACHE_PATH, kfCsv, 'utf8');
      manifest.keyFeaturesHash = kfHash;
      keyFeaturesUpdated = true;
      console.log(`Key Features CSV updated (sha=${kfHash.slice(0, 10)})`);
    } else {
      console.log(`Key Features CSV unchanged (sha=${kfHash.slice(0, 10)})`);
    }
  } else {
    console.warn('Warning: could not fetch Key Features CSV; keeping existing cache.');
  }

  await mapWithConcurrency(subfolders, 5, async (folder) => {
    const modelId = folder.title;
    const subRes = await fetchWithRetry(
      `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(folder.id)}#list`
    );
    if (!subRes.ok) {
      console.error(`Subfolder ${modelId} failed: HTTP ${subRes.status}`);
      imagesFailed++;
      specsFailed++;
      return;
    }
    const subEntries = parseEmbeddedDriveEntries(await subRes.text());

    // 1. Image check & conditional download
    const imageFiles = subEntries
      .filter(
        (f) =>
          /\.(jpe?g|png|webp|avif|gif)$/i.test(f.title) &&
          !f.href.includes('/folders/') &&
          !f.href.includes('docs.google.com/spreadsheets')
      )
      .sort((a, b) => a.title.localeCompare(b.title));

    if (imageFiles[0]?.id) {
      const fid = imageFiles[0].id;
      const prevImg = prev?.images[modelId];
      const existingFilePath = prevImg ? path.join(ROOT_DIR, 'public', prevImg.staticUrl.replace(/^\/+/, '')) : '';
      const hasValidLocal = Boolean(prevImg && existingFilePath && fs.existsSync(existingFilePath));

      if (!forceAll && hasValidLocal && prevImg!.fileId === fid) {
        imagesUnchanged++;
      } else {
        const downloaded = await downloadDriveImage(fid);
        if (downloaded) {
          const hash = sha1(downloaded.buffer);
          const ext = extFromContentType(downloaded.contentType);
          const fileName = `${modelId}.${ext}`;
          const targetPath = path.join(IMAGES_DIR, fileName);

          if (!forceAll && hasValidLocal && prevImg!.hash === hash && prevImg!.ext === ext) {
            manifest.images[modelId] = { ...prevImg!, fileId: fid };
            imagesUnchanged++;
          } else {
            fs.writeFileSync(targetPath, downloaded.buffer);
            manifest.images[modelId] = {
              modelId,
              fileId: fid,
              fileName: imageFiles[0].title,
              ext,
              contentType: downloaded.contentType,
              hash,
              size: downloaded.buffer.length,
              staticUrl: `/drive-cache/images/${fileName}`,
              directFallbackUrl: `https://drive.google.com/thumbnail?id=${encodeURIComponent(fid)}&sz=w1000`,
              updatedAt: new Date().toISOString(),
            };
            imagesUpdated++;
            console.log(`  [IMG UPDATED] ${modelId} (${downloaded.buffer.length}B, sha=${hash.slice(0, 10)})`);
          }
        } else {
          imagesFailed++;
          console.error(`  [IMG FAILED] ${modelId} (fileId=${fid})`);
        }
      }
    } else {
      imagesFailed++;
      console.error(`  [IMG MISSING] ${modelId}`);
    }

    // 2. Spec sheet check & conditional download
    const sheetFile =
      subEntries.find(
        (f) => f.href.includes('docs.google.com/spreadsheets') && /配置|spec/i.test(f.title)
      ) || subEntries.find((f) => f.href.includes('docs.google.com/spreadsheets'));

    if (sheetFile?.id) {
      const ref = {
        sheetId: sheetFile.id,
        title: sheetFile.title,
        sheetUrl: `https://docs.google.com/spreadsheets/d/${sheetFile.id}/edit`,
      };
      const csvText = await downloadSheetCsv(sheetFile.id);
      if (csvText) {
        const parsed = parseSpecSheetCsv(modelId, ref, csvText);
        if (parsed.categories.length > 0) {
          const contentHash = sha1(
            JSON.stringify({
              title: parsed.title,
              verifiedAt: parsed.verifiedAt,
              sources: parsed.sources,
              metadata: parsed.metadata,
              categories: parsed.categories,
            })
          );
          const prevSpec = prev?.specs[modelId];
          const specFilePath = path.join(SPECS_DIR, `${modelId}.json`);
          const hasLocalSpec = fs.existsSync(specFilePath);

          if (!forceAll && hasLocalSpec && prevSpec?.sheetId === sheetFile.id && prevSpec.contentHash === contentHash) {
            specsUnchanged++;
          } else {
            const payload = {
              fetchedAt: Date.now(),
              contentHash,
              data: parsed,
            };
            fs.writeFileSync(specFilePath, JSON.stringify(payload), 'utf8');
            const itemsCount = parsed.categories.reduce((acc, c) => acc + c.items.length, 0);
            manifest.specs[modelId] = {
              modelId,
              sheetId: sheetFile.id,
              title: parsed.title,
              sheetUrl: ref.sheetUrl,
              contentHash,
              staticUrl: `/drive-cache/specs/${modelId}.json`,
              categoriesCount: parsed.categories.length,
              itemsCount,
              verifiedAt: parsed.verifiedAt,
              updatedAt: new Date().toISOString(),
            };
            specsUpdated++;
            console.log(`  [SPEC UPDATED] ${modelId} (${parsed.categories.length} cats, ${itemsCount} items, sha=${contentHash.slice(0, 10)})`);
          }
        } else {
          specsFailed++;
          console.error(`  [SPEC EMPTY] ${modelId} (sheetId=${sheetFile.id})`);
        }
      } else {
        specsFailed++;
        console.error(`  [SPEC FAILED] ${modelId} (sheetId=${sheetFile.id})`);
      }
    } else {
      specsFailed++;
      console.error(`  [SPEC MISSING] ${modelId}`);
    }
  });

  const anythingChanged = imagesUpdated > 0 || specsUpdated > 0 || keyFeaturesUpdated || !prev;
  if (anythingChanged || !prev) {
    fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), 'utf8');
    writeSeedTypeScriptModule(manifest);
  } else {
    manifest.version = prev.version;
    manifest.lastRefreshedAt = prev.lastRefreshedAt;
    console.log('No asset changes detected; cache manifest left untouched.');
  }

  console.log(
    `\nSync Summary: images(updated=${imagesUpdated}, unchanged=${imagesUnchanged}, failed=${imagesFailed}) | specs(updated=${specsUpdated}, unchanged=${specsUnchanged}, failed=${specsFailed}) | keyFeaturesUpdated=${keyFeaturesUpdated}`
  );
  if (imagesFailed > 0 || specsFailed > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('Drive cache sync error:', err);
  process.exit(1);
});
