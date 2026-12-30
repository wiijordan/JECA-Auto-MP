import 'dotenv/config';
import crypto from 'crypto';
import express from 'express';
import fs from 'fs';
import nodemailer from 'nodemailer';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface PreOrderVehicle {
  serialNumber: string;
  vin: string;
  brand: string;
  model: string;
  year: number;
  color: string;
  powertrain: string;
  rawPowertrain?: string;
  displacementCc?: number;
  grade: string;
  fobUsd: number;
  fobRmb: number;
  estimatedFreightUsd?: number;
  estimatedCustomsTaxesUsd?: number;
  estimatedLandedUsd?: number;
}

interface PreOrderBody {
  contactName: string;
  companyName?: string;
  phone: string;
  email: string;
  country: string;
  shippingAddress: string;
  notes?: string;
  language?: string;
  vehicles: PreOrderVehicle[];
  totalFobUsd: number;
  totalEstimatedLandedUsd?: number;
}

const RECIPIENT_EMAIL = 'General@jecaauto.com';
const preOrderHistory: Array<PreOrderBody & { orderId: string; createdAt: string }> = [];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatVehicleSpecLabel(v: PreOrderVehicle): string {
  const pt = v.rawPowertrain || v.powertrain || 'ICE';
  if (typeof v.displacementCc === 'number' && v.displacementCc > 0) {
    return `${pt} ${(v.displacementCc / 1000).toFixed(1)}L (${v.displacementCc}cc)`;
  }
  return pt === 'BEV' ? 'BEV (0 cc)' : pt;
}

function buildOrderEmailContent(orderId: string, payload: PreOrderBody) {
  const hasLandedEstimate =
    typeof payload.totalEstimatedLandedUsd === 'number' && payload.totalEstimatedLandedUsd > 0;

  const lines = [
    `JECA AUTO B2B Pre-Order Confirmation`,
    `Order ID: ${orderId}`,
    `Date: ${new Date().toISOString()}`,
    ``,
    `--- Customer & Delivery Details ---`,
    `Contact Name: ${payload.contactName}`,
    `Company: ${payload.companyName || '—'}`,
    `Phone / WhatsApp: ${payload.phone}`,
    `Email: ${payload.email}`,
    `Destination Country: ${payload.country}`,
    `Shipping Address / Port: ${payload.shippingAddress}`,
    `Notes: ${payload.notes || 'None'}`,
    ``,
    `--- Selected Vehicles (${payload.vehicles.length}) ---`,
    ...payload.vehicles.map((v, idx) => {
      const landedPart =
        typeof v.estimatedLandedUsd === 'number' && v.estimatedLandedUsd > 0
          ? ` | Est. Post-Clearance (${payload.country}): $${v.estimatedLandedUsd.toLocaleString()} USD`
          : '';
      return `${idx + 1}. [${v.serialNumber}] ${v.year} ${v.brand} ${v.model} | Color: ${v.color} | Spec: ${formatVehicleSpecLabel(v)} | Grade: ${v.grade} | VIN: ${v.vin} | FOB: $${v.fobUsd.toLocaleString()} USD${landedPart}`;
    }),
    ``,
    `Total Estimated FOB: $${payload.totalFobUsd.toLocaleString()} USD`,
    ...(hasLandedEstimate
      ? [
          `Total Estimated Post-Clearance (${payload.country}): $${payload.totalEstimatedLandedUsd!.toLocaleString()} USD`,
        ]
      : []),
  ];

  const text = lines.join('\n');

  const rowsHtml = payload.vehicles
    .map(
      (v, idx) => `
      <tr>
        <td style="padding:8px;border-bottom:1px solid #e4e4e7;">${idx + 1}</td>
        <td style="padding:8px;border-bottom:1px solid #e4e4e7;font-family:monospace;">${escapeHtml(v.serialNumber)}</td>
        <td style="padding:8px;border-bottom:1px solid #e4e4e7;">${v.year} ${escapeHtml(v.brand)} ${escapeHtml(v.model)}</td>
        <td style="padding:8px;border-bottom:1px solid #e4e4e7;font-family:monospace;">${escapeHtml(formatVehicleSpecLabel(v))}</td>
        <td style="padding:8px;border-bottom:1px solid #e4e4e7;font-family:monospace;">${escapeHtml(v.vin)}</td>
        <td style="padding:8px;border-bottom:1px solid #e4e4e7;">${escapeHtml(v.grade)}</td>
        <td style="padding:8px;border-bottom:1px solid #e4e4e7;text-align:right;font-family:monospace;">$${v.fobUsd.toLocaleString()} USD</td>
        <td style="padding:8px;border-bottom:1px solid #e4e4e7;text-align:right;font-family:monospace;">${
          typeof v.estimatedLandedUsd === 'number' && v.estimatedLandedUsd > 0
            ? `$${v.estimatedLandedUsd.toLocaleString()} USD`
            : '—'
        }</td>
      </tr>`
    )
    .join('');

  const html = `
    <div style="font-family:system-ui,-apple-system,sans-serif;color:#18181b;max-width:820px;margin:0 auto;">
      <h2 style="margin-bottom:4px;">JECA AUTO — Used Vehicle Pre-Order (${escapeHtml(orderId)})</h2>
      <p style="color:#52525b;margin-top:0;">Submitted via JECA AUTO B2B Portal</p>
      <hr style="border:none;border-top:1px solid #e4e4e7;margin:16px 0;" />
      <p><strong>Contact:</strong> ${escapeHtml(payload.contactName)} (${escapeHtml(payload.companyName || '—')})</p>
      <p><strong>Phone / WhatsApp:</strong> ${escapeHtml(payload.phone)} | <strong>Email:</strong> ${escapeHtml(payload.email)}</p>
      <p><strong>Destination:</strong> ${escapeHtml(payload.country)} — ${escapeHtml(payload.shippingAddress)}</p>
      <p><strong>Notes:</strong> ${escapeHtml(payload.notes || 'None')}</p>
      <table style="width:100%;border-collapse:collapse;margin-top:16px;font-size:13px;">
        <thead>
          <tr style="background:#f4f4f5;text-align:left;">
            <th style="padding:8px;">#</th>
            <th style="padding:8px;">Serial</th>
            <th style="padding:8px;">Vehicle</th>
            <th style="padding:8px;">Powertrain / Disp.</th>
            <th style="padding:8px;">VIN</th>
            <th style="padding:8px;">Grade</th>
            <th style="padding:8px;text-align:right;">FOB (USD)</th>
            <th style="padding:8px;text-align:right;">Est. Landed (${escapeHtml(payload.country)})</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      <p style="text-align:right;font-size:15px;font-weight:600;margin-top:16px;margin-bottom:4px;">
        Total FOB: $${payload.totalFobUsd.toLocaleString()} USD
      </p>
      ${
        hasLandedEstimate
          ? `<p style="text-align:right;font-size:16px;font-weight:700;margin-top:0;">
              Total Est. Post-Clearance (${escapeHtml(payload.country)}): $${payload.totalEstimatedLandedUsd!.toLocaleString()} USD
            </p>`
          : ''
      }
    </div>
  `;

  const subject = hasLandedEstimate
    ? `[JECA AUTO Pre-Order ${orderId}] ${payload.vehicles.length} Vehicle(s) (${payload.country}) - FOB $${payload.totalFobUsd.toLocaleString()} / Est. Landed $${payload.totalEstimatedLandedUsd!.toLocaleString()} USD`
    : `[JECA AUTO Pre-Order ${orderId}] ${payload.vehicles.length} Vehicle(s) - $${payload.totalFobUsd.toLocaleString()} USD`;
  const mailtoUrl = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;

  return { subject, text, html, mailtoUrl };
}

async function trySendEmail(subject: string, text: string, html: string, replyTo: string): Promise<boolean> {
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
          from: process.env.SMTP_FROM || 'JECA AUTO Orders <onboarding@resend.dev>',
          to: [RECIPIENT_EMAIL],
          reply_to: replyTo,
          subject,
          text,
          html,
        }),
      });
      if (res.ok) return true;
    } catch (err) {
      console.error('Resend dispatch failed:', err);
    }
  }

  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  if (smtpHost && smtpUser && smtpPass) {
    try {
      const port = Number(process.env.SMTP_PORT || 465);
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure: port === 465,
        auth: { user: smtpUser, pass: smtpPass },
      });
      await transporter.sendMail({
        from: process.env.SMTP_FROM || smtpUser,
        to: RECIPIENT_EMAIL,
        replyTo,
        subject,
        text,
        html,
      });
      return true;
    } catch (err) {
      console.error('SMTP dispatch failed:', err);
    }
  }

  return false;
}

const REFRESH_HOUR = 18;
const REFRESH_MINUTE = 0;
const REFRESH_TIMEZONE = process.env.INVENTORY_REFRESH_TZ || 'Asia/Shanghai';
const DRIVE_VEHICLE_IMAGES_FOLDER_ID = '18JvRZYeKeyPEsyMr7MUqNhdst9aS4FoF';
const KEY_FEATURES_SHEET_ID =
  process.env.KEY_FEATURES_SHEET_ID?.trim() || '1GTFzN7M4OMPAYlJG0lKuDZyWkfNpyP2k8Knn84IPYYQ';

interface AvailableVehicleRecord {
  id: string;
  modelId: string;
  serialNumber: string;
  plate: string;
  vin: string;
  brand: string;
  model: string;
  powertrain: 'Gasolina' | 'Híbrido' | 'Elétrico';
  rawPowertrain: 'ICE' | 'BEV' | 'PHEV' | 'HEV' | 'REEV';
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

interface DriveSpecSheetRef {
  sheetId: string;
  title: string;
  sheetUrl: string;
}

interface ParsedSpecItem {
  label: string;
  value: string;
  note: string;
}

interface ParsedSpecCategoryGroup {
  category: string;
  items: ParsedSpecItem[];
}

interface ParsedModelSpecSheet {
  modelId: string;
  title: string;
  sheetId: string;
  sheetUrl: string;
  verifiedAt: string;
  sources: string;
  metadata: Array<{ label: string; value: string }>;
  categories: ParsedSpecCategoryGroup[];
}

type RefreshReason = 'startup' | 'daily_1800' | 'catchup_1800' | 'manual' | 'cron';

interface DailyRefreshRunRecord {
  startedAt: string;
  finishedAt: string;
  durationMs: number;
  reason: RefreshReason;
  slotKey: string;
  status: 'success' | 'partial' | 'error';
  imagesUpdated: number;
  imagesUnchanged: number;
  specsUpdated: number;
  specsUnchanged: number;
  keyFeaturesUpdated: boolean;
  driveFoldersCount: number;
  error?: string;
}

interface DailyRefreshRuleState {
  enabled: boolean;
  cronExpression: string;
  hour: number;
  minute: number;
  timeZone: string;
  lastDailySlotKey: string;
  lastStatus: 'idle' | 'running' | 'success' | 'partial' | 'error';
  lastError: string | null;
  recentRuns: DailyRefreshRunRecord[];
}

interface CacheSyncSummary {
  imagesUpdated: number;
  imagesUnchanged: number;
  specsUpdated: number;
  specsUnchanged: number;
  keyFeaturesUpdated: boolean;
  bundledSeedLoaded: boolean;
  bundledVersion: number;
  checkedAt: string;
}

interface InventorySyncState {
  lastRefreshedAt: string;
  nextScheduledRefreshAt: string;
  timeZone: string;
  refreshHour: number;
  lastReason: RefreshReason;
  hasExternalSource: boolean;
  csvText: string | null;
  modelsCsvText: string | null;
  keyFeaturesCsvText: string | null;
  availableVehiclesCount: number;
  availableCountsByModelId: Record<string, number>;
  driveImages: Record<string, string>;
  driveImageDirectUrls: Record<string, string>;
  driveImageFileIds: Record<string, string>;
  driveImageHashes: Record<string, string>;
  specSheetIds: string[];
  driveSpecHashes: Record<string, string>;
  syncSummary: CacheSyncSummary;
  scheduleRule: DailyRefreshRuleState;
}

function getTimeZoneWallParts(date: Date, timeZone: string) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  const parts = formatter.formatToParts(date);
  const pick = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  const rawHour = pick('hour');
  return {
    year: pick('year'),
    month: pick('month'),
    day: pick('day'),
    hour: rawHour === 24 ? 0 : rawHour,
    minute: pick('minute'),
    second: pick('second'),
  };
}

function getNext1800UtcDate(now = new Date(), timeZone = REFRESH_TIMEZONE): Date {
  try {
    const parts = getTimeZoneWallParts(now, timeZone);
    const wallAsUtc = Date.UTC(
      parts.year,
      parts.month - 1,
      parts.day,
      parts.hour,
      parts.minute,
      parts.second
    );
    const offsetMs = wallAsUtc - now.getTime();
    let targetWallAsUtc = Date.UTC(
      parts.year,
      parts.month - 1,
      parts.day,
      REFRESH_HOUR,
      REFRESH_MINUTE,
      0
    );
    if (targetWallAsUtc <= wallAsUtc) {
      targetWallAsUtc = Date.UTC(
        parts.year,
        parts.month - 1,
        parts.day + 1,
        REFRESH_HOUR,
        REFRESH_MINUTE,
        0
      );
    }
    return new Date(targetWallAsUtc - offsetMs);
  } catch {
    const next = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      REFRESH_HOUR,
      REFRESH_MINUTE,
      0,
      0
    );
    if (now.getTime() >= next.getTime()) {
      next.setDate(next.getDate() + 1);
    }
    return next;
  }
}

function getLatestPassed1800SlotKey(now = new Date(), timeZone = REFRESH_TIMEZONE): string {
  try {
    const parts = getTimeZoneWallParts(now, timeZone);
    const hasPassedToday =
      parts.hour > REFRESH_HOUR || (parts.hour === REFRESH_HOUR && parts.minute >= REFRESH_MINUTE);
    const slotDate = new Date(
      Date.UTC(parts.year, parts.month - 1, hasPassedToday ? parts.day : parts.day - 1)
    );
    const y = slotDate.getUTCFullYear();
    const m = String(slotDate.getUTCMonth() + 1).padStart(2, '0');
    const d = String(slotDate.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  } catch {
    const fallback = new Date(now.getTime());
    if (
      fallback.getHours() < REFRESH_HOUR ||
      (fallback.getHours() === REFRESH_HOUR && fallback.getMinutes() < REFRESH_MINUTE)
    ) {
      fallback.setDate(fallback.getDate() - 1);
    }
    const y = fallback.getFullYear();
    const m = String(fallback.getMonth() + 1).padStart(2, '0');
    const d = String(fallback.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
}

const DAILY_REFRESH_HISTORY_LIMIT = 20;

const inventorySyncState: InventorySyncState = {
  lastRefreshedAt: new Date().toISOString(),
  nextScheduledRefreshAt: getNext1800UtcDate().toISOString(),
  timeZone: REFRESH_TIMEZONE,
  refreshHour: REFRESH_HOUR,
  lastReason: 'startup',
  hasExternalSource: Boolean(
    process.env.INVENTORY_CSV_URL ||
      process.env.INVENTORY_SHEET_ID ||
      process.env.MODELS_CSV_URL ||
      process.env.INVENTORY_VEHICLES_CSV_URL
  ),
  csvText: null,
  modelsCsvText: null,
  keyFeaturesCsvText: null,
  availableVehiclesCount: 0,
  availableCountsByModelId: {},
  driveImages: {},
  driveImageDirectUrls: {},
  driveImageFileIds: {},
  driveImageHashes: {},
  specSheetIds: [],
  driveSpecHashes: {},
  syncSummary: {
    imagesUpdated: 0,
    imagesUnchanged: 0,
    specsUpdated: 0,
    specsUnchanged: 0,
    keyFeaturesUpdated: false,
    bundledSeedLoaded: false,
    bundledVersion: 0,
    checkedAt: '',
  },
  scheduleRule: {
    enabled: true,
    cronExpression: `${REFRESH_MINUTE} ${REFRESH_HOUR} * * *`,
    hour: REFRESH_HOUR,
    minute: REFRESH_MINUTE,
    timeZone: REFRESH_TIMEZONE,
    lastDailySlotKey: '',
    lastStatus: 'idle',
    lastError: null,
    recentRuns: [],
  },
};

let driveSpecSheetMap: Record<string, DriveSpecSheetRef> = {};
const parsedSpecSheetCache: Record<string, { fetchedAt: number; contentHash: string; data: ParsedModelSpecSheet }> = {};
const SPEC_CACHE_TTL_MS = 1000 * 60 * 30;
const DRIVE_SCAN_CONCURRENCY = 5;
const DRIVE_CACHE_DIR = path.join(os.tmpdir(), 'jeca-auto-drive-cache');
const DRIVE_IMAGES_CACHE_DIR = path.join(DRIVE_CACHE_DIR, 'images');
const DRIVE_SPECS_CACHE_DIR = path.join(DRIVE_CACHE_DIR, 'specs');
const DRIVE_MANIFEST_FILE = path.join(DRIVE_CACHE_DIR, 'manifest.json');

interface BundledSeedImageMeta {
  modelId: string;
  fileId: string;
  ext: string;
  contentType: string;
  hash: string;
  size: number;
  staticUrl: string;
  directFallbackUrl: string;
  updatedAt: string;
}

interface BundledSeedSpecMeta {
  modelId: string;
  sheetId: string;
  title: string;
  sheetUrl: string;
  contentHash: string;
  staticUrl: string;
  verifiedAt: string;
  updatedAt: string;
}

interface BundledSeedManifest {
  version: number;
  savedAt: number;
  lastRefreshedAt: string;
  keyFeaturesHash?: string;
  images?: Record<string, BundledSeedImageMeta>;
  specs?: Record<string, BundledSeedSpecMeta>;
}

const bundledImageByFileId = new Map<string, { filePath: string; contentType: string; hash: string; staticUrl: string; modelId: string }>();
const bundledImageByModelId = new Map<string, { fileId: string; filePath: string; contentType: string; hash: string; staticUrl: string }>();
let keyFeaturesContentHash = '';

function resolveBundledCacheDir(): string | null {
  const candidates = [
    path.resolve(__dirname, 'dist', 'drive-cache'),
    path.resolve(__dirname, 'public', 'drive-cache'),
  ];
  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, 'manifest.json'))) {
      return dir;
    }
  }
  return null;
}

function sha1Hex(input: Buffer | string): string {
  return crypto.createHash('sha1').update(input).digest('hex');
}

function computeSpecContentHash(parsed: ParsedModelSpecSheet): string {
  return sha1Hex(
    JSON.stringify({
      title: parsed.title,
      verifiedAt: parsed.verifiedAt,
      sources: parsed.sources,
      metadata: parsed.metadata,
      categories: parsed.categories,
    })
  );
}

interface CachedImageEntry {
  buffer: Buffer;
  contentType: string;
  etag: string;
  fetchedAt: number;
  hash: string;
  source: 'memory' | 'runtime-disk' | 'bundled-seed' | 'upstream';
}

const IMAGE_MEMORY_CACHE_MAX_BYTES = 35 * 1024 * 1024;
const IMAGE_CACHE_TTL_MS = 1000 * 60 * 60 * 24;
const imageMemoryCache = new Map<string, CachedImageEntry>();
let imageMemoryCacheBytes = 0;

let inFlightDriveScan: Promise<{
  images: Record<string, string>;
  directUrls: Record<string, string>;
  fileIds: Record<string, string>;
  specSheets: Record<string, DriveSpecSheetRef>;
}> | null = null;
let inFlightInventoryRefresh: Promise<void> | null = null;
const inFlightImageFetches = new Map<string, Promise<CachedImageEntry | null>>();
const inFlightSpecFetches = new Map<string, Promise<{ specs: ParsedModelSpecSheet; stale: boolean; updated: boolean; contentHash: string } | null>>();

let availableVehiclesByModelId: Record<string, AvailableVehicleRecord[]> = {};
let allAvailableVehicles: AvailableVehicleRecord[] = [];

function ensureDriveCacheDirs() {
  try {
    fs.mkdirSync(DRIVE_IMAGES_CACHE_DIR, { recursive: true });
    fs.mkdirSync(DRIVE_SPECS_CACHE_DIR, { recursive: true });
  } catch {
    // Ignore read-only filesystem edge cases
  }
}

function setMemoryCachedImage(fileId: string, entry: CachedImageEntry) {
  const existing = imageMemoryCache.get(fileId);
  if (existing) {
    imageMemoryCacheBytes -= existing.buffer.length;
    imageMemoryCache.delete(fileId);
  }
  while (
    imageMemoryCacheBytes + entry.buffer.length > IMAGE_MEMORY_CACHE_MAX_BYTES &&
    imageMemoryCache.size > 0
  ) {
    const oldestKey = imageMemoryCache.keys().next().value;
    if (!oldestKey) break;
    const oldest = imageMemoryCache.get(oldestKey);
    if (oldest) imageMemoryCacheBytes -= oldest.buffer.length;
    imageMemoryCache.delete(oldestKey);
  }
  if (entry.buffer.length <= IMAGE_MEMORY_CACHE_MAX_BYTES) {
    imageMemoryCache.set(fileId, entry);
    imageMemoryCacheBytes += entry.buffer.length;
  }
}

function getMemoryCachedImage(fileId: string): CachedImageEntry | null {
  const hit = imageMemoryCache.get(fileId);
  if (!hit) return null;
  // Promote to MRU position
  imageMemoryCache.delete(fileId);
  imageMemoryCache.set(fileId, hit);
  return hit;
}

function readDiskCachedImage(fileId: string): CachedImageEntry | null {
  try {
    const binPath = path.join(DRIVE_IMAGES_CACHE_DIR, `${fileId}.bin`);
    const metaPath = path.join(DRIVE_IMAGES_CACHE_DIR, `${fileId}.json`);
    if (!fs.existsSync(binPath) || !fs.existsSync(metaPath)) return null;
    const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8')) as {
      contentType: string;
      etag: string;
      fetchedAt: number;
      hash?: string;
    };
    const buffer = fs.readFileSync(binPath);
    if (!meta?.contentType?.startsWith('image/') || buffer.length < 256) return null;
    const hash = meta.hash || sha1Hex(buffer);
    const entry: CachedImageEntry = {
      buffer,
      contentType: meta.contentType,
      etag: meta.etag || `"${hash}"`,
      fetchedAt: meta.fetchedAt || 0,
      hash,
      source: 'runtime-disk',
    };
    setMemoryCachedImage(fileId, entry);
    return entry;
  } catch {
    return null;
  }
}

function readBundledSeedImage(fileId: string): CachedImageEntry | null {
  try {
    const ref = bundledImageByFileId.get(fileId);
    if (!ref || !fs.existsSync(ref.filePath)) return null;
    const buffer = fs.readFileSync(ref.filePath);
    if (buffer.length < 256) return null;
    const hash = ref.hash || sha1Hex(buffer);
    const entry: CachedImageEntry = {
      buffer,
      contentType: ref.contentType,
      etag: `"${hash}"`,
      fetchedAt: Date.now(),
      hash,
      source: 'bundled-seed',
    };
    setMemoryCachedImage(fileId, entry);
    return entry;
  } catch {
    return null;
  }
}

function writeDiskCachedImage(fileId: string, entry: CachedImageEntry) {
  try {
    ensureDriveCacheDirs();
    const binPath = path.join(DRIVE_IMAGES_CACHE_DIR, `${fileId}.bin`);
    const metaPath = path.join(DRIVE_IMAGES_CACHE_DIR, `${fileId}.json`);
    fs.writeFileSync(binPath, entry.buffer);
    fs.writeFileSync(
      metaPath,
      JSON.stringify({
        contentType: entry.contentType,
        etag: entry.etag,
        fetchedAt: entry.fetchedAt,
        hash: entry.hash,
      })
    );
  } catch {
    // Non-fatal if disk cache is unavailable
  }
}

function loadBundledDriveSeed() {
  const seedDir = resolveBundledCacheDir();
  if (!seedDir) return;

  try {
    const manifestPath = path.join(seedDir, 'manifest.json');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as BundledSeedManifest;
    const imagesDir = path.join(seedDir, 'images');
    const specsDir = path.join(seedDir, 'specs');

    if (manifest.images) {
      for (const [modelId, meta] of Object.entries(manifest.images)) {
        const fileName = path.basename(meta.staticUrl || `${modelId}.${meta.ext || 'jpg'}`);
        const filePath = path.join(imagesDir, fileName);
        if (!fs.existsSync(filePath)) continue;
        const versionedStaticUrl = meta.hash
          ? `${meta.staticUrl}?v=${meta.hash.slice(0, 8)}`
          : meta.staticUrl;
        bundledImageByFileId.set(meta.fileId, {
          filePath,
          contentType: meta.contentType || 'image/jpeg',
          hash: meta.hash || '',
          staticUrl: versionedStaticUrl,
          modelId,
        });
        bundledImageByModelId.set(modelId, {
          fileId: meta.fileId,
          filePath,
          contentType: meta.contentType || 'image/jpeg',
          hash: meta.hash || '',
          staticUrl: versionedStaticUrl,
        });
        inventorySyncState.driveImages[modelId] = versionedStaticUrl;
        inventorySyncState.driveImageDirectUrls[modelId] = meta.directFallbackUrl;
        inventorySyncState.driveImageFileIds[modelId] = meta.fileId;
        inventorySyncState.driveImageHashes[modelId] = meta.hash;
      }
    }

    if (manifest.specs) {
      for (const [modelId, meta] of Object.entries(manifest.specs)) {
        driveSpecSheetMap[modelId] = {
          sheetId: meta.sheetId,
          title: meta.title,
          sheetUrl: meta.sheetUrl,
        };
        const specPath = path.join(specsDir, `${modelId}.json`);
        if (fs.existsSync(specPath)) {
          try {
            const raw = JSON.parse(fs.readFileSync(specPath, 'utf8')) as {
              fetchedAt?: number;
              contentHash?: string;
              data?: ParsedModelSpecSheet;
            };
            if (raw?.data && Array.isArray(raw.data.categories) && raw.data.categories.length > 0) {
              const contentHash = raw.contentHash || meta.contentHash || computeSpecContentHash(raw.data);
              parsedSpecSheetCache[modelId] = {
                fetchedAt: raw.fetchedAt || Date.now(),
                contentHash,
                data: raw.data,
              };
              inventorySyncState.driveSpecHashes[modelId] = contentHash;
            }
          } catch {
            // Skip unreadable seed file
          }
        }
      }
      inventorySyncState.specSheetIds = Object.keys(driveSpecSheetMap).sort();
    }

    const kfPath = path.join(seedDir, 'key-features.csv');
    if (fs.existsSync(kfPath)) {
      const kfText = fs.readFileSync(kfPath, 'utf8');
      if (kfText.trim()) {
        inventorySyncState.keyFeaturesCsvText = kfText;
        keyFeaturesContentHash = manifest.keyFeaturesHash || sha1Hex(kfText);
      }
    }

    if (manifest.lastRefreshedAt) {
      inventorySyncState.lastRefreshedAt = manifest.lastRefreshedAt;
      const seedDate = new Date(manifest.lastRefreshedAt);
      if (!Number.isNaN(seedDate.getTime())) {
        inventorySyncState.scheduleRule.lastDailySlotKey = getLatestPassed1800SlotKey(
          seedDate,
          REFRESH_TIMEZONE
        );
      }
    }
    inventorySyncState.syncSummary.bundledSeedLoaded = true;
    inventorySyncState.syncSummary.bundledVersion = manifest.version || 1;
    inventorySyncState.syncSummary.checkedAt = manifest.lastRefreshedAt || new Date().toISOString();
    console.log(
      `Loaded bundled Drive cache seed v${manifest.version || 1}: ${Object.keys(inventorySyncState.driveImages).length} images, ${Object.keys(parsedSpecSheetCache).length} specs (slot=${inventorySyncState.scheduleRule.lastDailySlotKey || 'none'})`
    );
  } catch (err) {
    console.error('Failed to load bundled Drive cache seed:', err);
  }
}

function saveDriveManifestToDisk() {
  try {
    ensureDriveCacheDirs();
    const payload = {
      savedAt: Date.now(),
      lastRefreshedAt: inventorySyncState.lastRefreshedAt,
      lastReason: inventorySyncState.lastReason,
      lastDailySlotKey: inventorySyncState.scheduleRule.lastDailySlotKey,
      lastStatus: inventorySyncState.scheduleRule.lastStatus,
      lastError: inventorySyncState.scheduleRule.lastError,
      recentRuns: inventorySyncState.scheduleRule.recentRuns.slice(0, DAILY_REFRESH_HISTORY_LIMIT),
      driveImages: inventorySyncState.driveImages,
      driveImageDirectUrls: inventorySyncState.driveImageDirectUrls,
      driveImageFileIds: inventorySyncState.driveImageFileIds,
      driveImageHashes: inventorySyncState.driveImageHashes,
      specSheetMap: driveSpecSheetMap,
      driveSpecHashes: inventorySyncState.driveSpecHashes,
      keyFeaturesCsvText: inventorySyncState.keyFeaturesCsvText,
      keyFeaturesContentHash,
      modelsCsvText: inventorySyncState.modelsCsvText,
    };
    const tmpPath = `${DRIVE_MANIFEST_FILE}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(payload));
    fs.renameSync(tmpPath, DRIVE_MANIFEST_FILE);
  } catch {
    // Non-fatal
  }
}

function loadDriveManifestFromDisk() {
  try {
    if (!fs.existsSync(DRIVE_MANIFEST_FILE)) return;
    const raw = JSON.parse(fs.readFileSync(DRIVE_MANIFEST_FILE, 'utf8')) as {
      lastRefreshedAt?: string;
      lastReason?: RefreshReason;
      lastDailySlotKey?: string;
      lastStatus?: 'idle' | 'running' | 'success' | 'partial' | 'error';
      lastError?: string | null;
      recentRuns?: DailyRefreshRunRecord[];
      driveImages?: Record<string, string>;
      driveImageDirectUrls?: Record<string, string>;
      driveImageFileIds?: Record<string, string>;
      driveImageHashes?: Record<string, string>;
      specSheetMap?: Record<string, DriveSpecSheetRef>;
      driveSpecHashes?: Record<string, string>;
      keyFeaturesCsvText?: string | null;
      keyFeaturesContentHash?: string;
      modelsCsvText?: string | null;
    };
    // Overlay runtime cache entries ONLY when they represent a newer/changed fileId or missing model
    if (raw.driveImageFileIds) {
      for (const [modelId, fid] of Object.entries(raw.driveImageFileIds)) {
        const bundled = bundledImageByModelId.get(modelId);
        const runtimeHash = raw.driveImageHashes?.[modelId] || '';
        const matchesBundled = Boolean(bundled && bundled.fileId === fid && (!runtimeHash || runtimeHash === bundled.hash));
        if (matchesBundled && bundled) {
          inventorySyncState.driveImages[modelId] = bundled.staticUrl;
          inventorySyncState.driveImageHashes[modelId] = bundled.hash;
          continue;
        }
        const runtimeImg = readDiskCachedImage(fid);
        if (runtimeImg) {
          inventorySyncState.driveImageFileIds[modelId] = fid;
          inventorySyncState.driveImageHashes[modelId] = runtimeImg.hash;
          inventorySyncState.driveImages[modelId] = `/api/drive-image/${encodeURIComponent(fid)}?v=${runtimeImg.hash.slice(0, 8)}`;
          if (raw.driveImageDirectUrls?.[modelId]) {
            inventorySyncState.driveImageDirectUrls[modelId] = raw.driveImageDirectUrls[modelId];
          }
        }
      }
    }
    if (raw.specSheetMap && Object.keys(raw.specSheetMap).length > 0) {
      driveSpecSheetMap = { ...driveSpecSheetMap, ...raw.specSheetMap };
      inventorySyncState.specSheetIds = Object.keys(driveSpecSheetMap).sort();
    }
    if (raw.driveSpecHashes) {
      for (const modelId of Object.keys(raw.driveSpecHashes)) {
        const runtimeSpec = readDiskCachedSpec(modelId);
        if (runtimeSpec) {
          const existing = parsedSpecSheetCache[modelId];
          if (!existing || (runtimeSpec.contentHash !== existing.contentHash && runtimeSpec.fetchedAt >= existing.fetchedAt)) {
            parsedSpecSheetCache[modelId] = runtimeSpec;
            inventorySyncState.driveSpecHashes[modelId] = runtimeSpec.contentHash;
          }
        }
      }
    }
    if (raw.keyFeaturesCsvText && raw.keyFeaturesContentHash && raw.keyFeaturesContentHash !== keyFeaturesContentHash) {
      inventorySyncState.keyFeaturesCsvText = raw.keyFeaturesCsvText;
      keyFeaturesContentHash = raw.keyFeaturesContentHash;
    }
    if (raw.modelsCsvText) {
      inventorySyncState.modelsCsvText = raw.modelsCsvText;
    }
    if (raw.lastRefreshedAt && raw.lastRefreshedAt > inventorySyncState.lastRefreshedAt) {
      inventorySyncState.lastRefreshedAt = raw.lastRefreshedAt;
    }
    if (
      raw.lastDailySlotKey &&
      raw.lastDailySlotKey > inventorySyncState.scheduleRule.lastDailySlotKey
    ) {
      inventorySyncState.scheduleRule.lastDailySlotKey = raw.lastDailySlotKey;
    }
    if (raw.lastReason) {
      inventorySyncState.lastReason = raw.lastReason;
    }
    if (raw.lastStatus && raw.lastStatus !== 'running') {
      inventorySyncState.scheduleRule.lastStatus = raw.lastStatus;
    }
    if (raw.lastError !== undefined) {
      inventorySyncState.scheduleRule.lastError = raw.lastError;
    }
    if (Array.isArray(raw.recentRuns) && raw.recentRuns.length > 0) {
      inventorySyncState.scheduleRule.recentRuns = raw.recentRuns.slice(
        0,
        DAILY_REFRESH_HISTORY_LIMIT
      );
    }
  } catch {
    // Ignore corrupt disk cache
  }
}

function readDiskCachedSpec(modelId: string): { fetchedAt: number; contentHash: string; data: ParsedModelSpecSheet } | null {
  try {
    const filePath = path.join(DRIVE_SPECS_CACHE_DIR, `${modelId}.json`);
    if (!fs.existsSync(filePath)) return null;
    const raw = JSON.parse(fs.readFileSync(filePath, 'utf8')) as {
      fetchedAt?: number;
      contentHash?: string;
      data?: ParsedModelSpecSheet;
    };
    if (!raw?.data || !Array.isArray(raw.data.categories) || raw.data.categories.length === 0) {
      return null;
    }
    return {
      fetchedAt: raw.fetchedAt || 0,
      contentHash: raw.contentHash || computeSpecContentHash(raw.data),
      data: raw.data,
    };
  } catch {
    return null;
  }
}

function writeDiskCachedSpec(modelId: string, entry: { fetchedAt: number; contentHash: string; data: ParsedModelSpecSheet }) {
  try {
    ensureDriveCacheDirs();
    const filePath = path.join(DRIVE_SPECS_CACHE_DIR, `${modelId}.json`);
    const tmpPath = `${filePath}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(entry));
    fs.renameSync(tmpPath, filePath);
  } catch {
    // Non-fatal
  }
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function isHtmlPayload(text: string): boolean {
  return /^\s*<!doctype|^\s*<html/i.test(text);
}

function looksLikeImageBuffer(buf: Buffer): boolean {
  if (buf.length < 256) return false;
  // Reject HTML / XML error pages masquerading with wrong Content-Type
  const head = buf.subarray(0, 32).toString('utf8').trimStart().toLowerCase();
  if (head.startsWith('<!doctype') || head.startsWith('<html') || head.startsWith('<?xml')) {
    return false;
  }
  return true;
}

async function sleep(ms: number) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithRetry(
  url: string,
  options: RequestInit = {},
  timeoutMs = 10000,
  retries = 2,
  baseDelayMs = 350
): Promise<Response> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        ...options,
        signal: AbortSignal.timeout(timeoutMs),
        headers: {
          'User-Agent': 'JECA-AUTO-Server/1.0',
          ...(options.headers || {}),
        },
      });
      if (res.ok) return res;
      const retryable = res.status === 429 || res.status === 408 || res.status >= 500;
      if (!retryable || attempt === retries) {
        return res;
      }
    } catch (err) {
      lastError = err;
      if (attempt === retries) throw err;
    }
    const jitter = Math.floor(Math.random() * 150);
    await sleep(baseDelayMs * Math.pow(2, attempt) + jitter);
  }
  throw lastError instanceof Error ? lastError : new Error(`Fetch failed: ${url}`);
}

async function mapWithConcurrency<T, R>(
  items: T[],
  concurrency: number,
  worker: (item: T) => Promise<R>
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let cursor = 0;
  const runWorker = async () => {
    while (cursor < items.length) {
      const idx = cursor++;
      results[idx] = await worker(items[idx]);
    }
  };
  const workers = Array.from({ length: Math.min(concurrency, items.length) }, () => runWorker());
  await Promise.all(workers);
  return results;
}

function parseServerCsvMatrix(csvText: string): string[][] {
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

const SERVER_MODEL_META_LOOKUP: Record<
  string,
  {
    brandZh: string;
    trimDetail: string;
    rawPowertrain: 'ICE' | 'BEV' | 'PHEV' | 'HEV' | 'REEV';
    powertrain: 'Gasolina' | 'Híbrido' | 'Elétrico';
    displacementCc: number;
  }
> = {
  '2027BMW01': { brandZh: '宝马', trimDetail: '2024款 宝马X1 xDrive25Li M运动套装', rawPowertrain: 'ICE', powertrain: 'Gasolina', displacementCc: 1998 },
  '2027BMW02': { brandZh: '宝马', trimDetail: '2023款 宝马X3 xDrive25i M运动套装', rawPowertrain: 'ICE', powertrain: 'Gasolina', displacementCc: 1998 },
  '2027BMW03': { brandZh: '宝马', trimDetail: '2023款 宝马X5 xDrive 30Li 尊享型M运动套装', rawPowertrain: 'ICE', powertrain: 'Gasolina', displacementCc: 1998 },
  '2027BMW04': { brandZh: '宝马', trimDetail: '2023款 宝马iX1 xDrive30L M运动套装', rawPowertrain: 'BEV', powertrain: 'Elétrico', displacementCc: 0 },
  '2027BYD01': { brandZh: 'BYD', trimDetail: '2024款 元PLUS 荣耀版 430KM 领先型', rawPowertrain: 'BEV', powertrain: 'Elétrico', displacementCc: 0 },
  '2027BYD02': { brandZh: 'BYD', trimDetail: '2024款 元PLUS 荣耀版 510KM 超越型', rawPowertrain: 'BEV', powertrain: 'Elétrico', displacementCc: 0 },
  '2027BYD03': { brandZh: 'BYD', trimDetail: '2025款 宋PLUS新能源 DM-i 112KM 尊贵型', rawPowertrain: 'PHEV', powertrain: 'Híbrido', displacementCc: 1498 },
  '2027BYD04': { brandZh: 'BYD', trimDetail: '2022款 元Pro 401KM 尊贵型', rawPowertrain: 'BEV', powertrain: 'Elétrico', displacementCc: 0 },
  '2027BYD05': { brandZh: 'BYD', trimDetail: '2023款 宋Pro新能源 DM-i 51KM 豪华型', rawPowertrain: 'PHEV', powertrain: 'Híbrido', displacementCc: 1498 },
  '2027CHERY01': { brandZh: '奇瑞', trimDetail: '2025款 瑞虎8 卓越版 230TCI 自动豪华版 7座', rawPowertrain: 'ICE', powertrain: 'Gasolina', displacementCc: 1498 },
  '2027CHERY02': { brandZh: '奇瑞', trimDetail: '2024款 瑞虎7 超能版 1.5T CVT超能豪华', rawPowertrain: 'ICE', powertrain: 'Gasolina', displacementCc: 1498 },
  '2027CHERY03': { brandZh: '奇瑞', trimDetail: '2023款 瑞虎5x 1.5L CVT豪华型', rawPowertrain: 'ICE', powertrain: 'Gasolina', displacementCc: 1498 },
  '2027CHERY04': { brandZh: '奇瑞', trimDetail: '2024款 瑞虎8 PRO 冠军版 290T 两驱巅峰版 7座', rawPowertrain: 'ICE', powertrain: 'Gasolina', displacementCc: 1598 },
  '2027CHERY05': { brandZh: '奇瑞', trimDetail: '2023款 瑞虎7PLUS 智远版', rawPowertrain: 'PHEV', powertrain: 'Híbrido', displacementCc: 1498 },
  '2027CHERY06': { brandZh: '捷途', trimDetail: '2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版', rawPowertrain: 'ICE', powertrain: 'Gasolina', displacementCc: 1998 },
  '2027TOYOTA05': { brandZh: '丰田', trimDetail: '2024款 锋兰达 2.0L CVT精英版', rawPowertrain: 'ICE', powertrain: 'Gasolina', displacementCc: 1987 },
  '2027TOYOTA09': { brandZh: '丰田', trimDetail: '2022款 卡罗拉 1.2T S-CVT先锋PLUS版', rawPowertrain: 'ICE', powertrain: 'Gasolina', displacementCc: 1197 },
  '2027TOYOTA10': { brandZh: '丰田', trimDetail: '2023款 C-HR 2.0L 精英版', rawPowertrain: 'ICE', powertrain: 'Gasolina', displacementCc: 1987 },
};

function parseAvailableVehiclesCsv(
  csvText: string,
  driveImages: Record<string, string>
): AvailableVehicleRecord[] {
  const matrix = parseServerCsvMatrix(csvText);
  if (matrix.length < 2) return [];
  const headers = matrix[0].map((h) => h.replace(/\s+/g, ' ').trim());
  const findCol = (keywords: string[]) =>
    headers.findIndex((h) => keywords.some((kw) => h.toLowerCase().includes(kw.toLowerCase())));

  const idxModelId = findCol(['车型代码', '车型id', 'modelid', 'model id', 'model_id']);
  const idxSerial = findCol(['序列号', 'serial', 'série', 'serie', '编号']);
  const idxPlate = findCol(['车牌', 'plate', 'placa', 'matrícula']);
  const idxVin = findCol(['vin码', '车架号', 'vin', 'chassi']);
  const idxVinType = findCol(['vin类型']);
  const idxBrand = findCol(['品牌', 'brand', 'marca']);
  const idxModel = findCol(['车型', 'model', 'modelo']);
  const idxPowertrain = findCol(['动总', '动力', 'powertrain', 'fuel', 'motor']);
  const idxDisplacement = findCol(['排量', 'displacement', 'cilindrada', 'cc']);
  const idxYear = findCol(['上牌年', '年款', '年份', 'year', 'ano', 'año']);
  const idxMileage = findCol(['里程数', '里程', 'mileage', 'km', 'quilometr']);
  const idxDate = findCol(['更新时间', '集结日期', 'date', 'fecha', 'data']);
  const idxColor = findCol(['颜色', 'color', 'cor']);
  const idxCatalytic = findCol(['三元催化', 'catalytic']);
  const idxExterior = findCol(['外观内饰', 'inspection', 'check']);
  const idxDeduction = findCol(['减值金额', 'deduction']);
  const idxSettled = findCol(['结清', 'settled']);
  const idxPcUrl = findCol(['检测报告链接', '电脑版', 'pc']);
  const idxMobileUrl = findCol(['手机版', 'mobile']);
  const idxGrade = findCol(['车况等级', '检测评级', '检测等级', 'grade', 'grado']);
  const idxStatus = findCol(['销售状态', 'status']);
  const idxBuyback = findCol(['回购标准', 'buyback']);
  const idxDr = findCol(['d、r', 'd/r', '分类']);
  // Explicitly prefer sales FOB over internal purchase reference FOB (采购FOB)
  const idxSalesPrice = findCol(['fob售价', '销售fob', '结算价格', 'sales fob']);
  const idxFallbackPrice = findCol(['fob', 'price', 'precio', 'preço']);
  const idxPrice = idxSalesPrice >= 0 ? idxSalesPrice : idxFallbackPrice;
  const idxImage = findCol(['图片', 'image', 'foto', 'photo']);

  const records: AvailableVehicleRecord[] = [];
  const perModelSeq = new Map<string, number>();

  for (let i = 1; i < matrix.length; i++) {
    const row = matrix[i];
    const get = (idx: number) => (idx >= 0 && idx < row.length ? row[idx].trim() : '');
    const modelId = get(idxModelId);
    if (!modelId) continue;

    const saleStatus = get(idxStatus) || '可售';
    if (idxStatus >= 0 && saleStatus && !/可售|available/i.test(saleStatus)) {
      continue;
    }

    const meta = SERVER_MODEL_META_LOOKUP[modelId];
    const seq = (perModelSeq.get(modelId) ?? 0) + 1;
    perModelSeq.set(modelId, seq);
    const serialNumber = get(idxSerial) || `${modelId}-${String(seq).padStart(2, '0')}`;
    const vin = get(idxVin) || '—';
    const vinType = get(idxVinType) || (vin.startsWith('TEM') ? '临时拟合 (TEM)' : '实车 VIN');
    const model = meta?.trimDetail || get(idxModel) || modelId;

    let rawPowertrain: 'ICE' | 'BEV' | 'PHEV' | 'HEV' | 'REEV' = meta?.rawPowertrain ?? 'ICE';
    let powertrain: 'Gasolina' | 'Híbrido' | 'Elétrico' = meta?.powertrain ?? 'Gasolina';
    if (idxPowertrain >= 0 && get(idxPowertrain)) {
      const ptRaw = get(idxPowertrain).toUpperCase();
      if (ptRaw.includes('REEV') || ptRaw.includes('E-POWER') || ptRaw.includes('增程')) {
        rawPowertrain = 'REEV';
      } else if (ptRaw.includes('PHEV') || ptRaw.includes('DM-I') || ptRaw.includes('插电')) {
        rawPowertrain = 'PHEV';
      } else if (ptRaw.includes('HEV') || ptRaw.includes('双擎') || ptRaw.includes('混动')) {
        rawPowertrain = 'HEV';
      } else if (ptRaw.includes('BEV') || ptRaw.includes('纯电')) {
        rawPowertrain = 'BEV';
      } else {
        rawPowertrain = 'ICE';
      }
      powertrain =
        rawPowertrain === 'BEV'
          ? 'Elétrico'
          : rawPowertrain === 'ICE'
            ? 'Gasolina'
            : 'Híbrido';
    }

    let displacementCc = meta?.displacementCc ?? 1498;
    if (idxDisplacement >= 0 && get(idxDisplacement)) {
      const dispRaw = get(idxDisplacement).replace(/,/g, '');
      const dispMatch = dispRaw.match(/[\d.]+/);
      const dispVal = dispMatch ? parseFloat(dispMatch[0]) : 0;
      displacementCc =
        rawPowertrain === 'BEV'
          ? 0
          : dispVal > 0
            ? dispVal < 10
              ? Math.round(dispVal * 1000)
              : Math.round(dispVal)
            : displacementCc;
    } else if (rawPowertrain === 'BEV') {
      displacementCc = 0;
    }

    const yearMatch = get(idxYear).match(/(20\d{2})/);
    const year = yearMatch ? parseInt(yearMatch[1], 10) : 2024;
    const rawMileage = get(idxMileage);
    const mileageRangeMatch = rawMileage.match(/(\d+(?:\.\d+)?)\s*[-–~]\s*(\d+(?:\.\d+)?)/);
    let mileageKm = 0;
    let mileageRecorded = false;
    let mileageLabel = rawMileage || '';
    if (mileageRangeMatch) {
      const low = parseFloat(mileageRangeMatch[1]);
      const high = parseFloat(mileageRangeMatch[2]);
      const mult = rawMileage.includes('万') ? 10000 : 1;
      mileageKm = Math.round(((low + high) / 2) * mult);
      mileageRecorded = true;
      if (rawMileage.includes('万')) {
        mileageLabel = `${(low * 10000).toLocaleString('en-US')}–${(high * 10000).toLocaleString('en-US')} km`;
      }
    } else {
      const singleMatch = rawMileage.replace(/,/g, '').match(/[\d.]+/);
      if (singleMatch) {
        const mult = rawMileage.includes('万') ? 10000 : 1;
        mileageKm = Math.round(parseFloat(singleMatch[0]) * mult);
        mileageRecorded = true;
        mileageLabel = `${mileageKm.toLocaleString('en-US')} km`;
      }
    }

    const fobPriceRmb = Math.round(parseFloat(get(idxPrice).replace(/[^\d.]/g, '')) || 0);
    const deductionAmount = Math.round(parseFloat(get(idxDeduction).replace(/[^\d.]/g, '')) || 0);
    const rawPcUrl = get(idxPcUrl);
    const rawMobileUrl = get(idxMobileUrl);
    const reportPcUrl = /^https?:\/\//i.test(rawPcUrl) ? rawPcUrl : '';
    const reportMobileUrl = /^https?:\/\//i.test(rawMobileUrl) ? rawMobileUrl : reportPcUrl;
    const imgFallback =
      driveImages[modelId] || `/drive-cache/images/${encodeURIComponent(modelId)}.jpg`;

    records.push({
      id: `${modelId}-${vin !== '—' ? vin : seq}`,
      modelId,
      serialNumber,
      plate: get(idxPlate) || '—',
      vin,
      vinType,
      saleStatus,
      brand: meta?.brandZh || get(idxBrand) || '',
      model,
      powertrain,
      rawPowertrain,
      displacementCc,
      year,
      mileageKm,
      mileageRecorded,
      mileageLabel: mileageLabel || undefined,
      grade: get(idxGrade) || 'S',
      color: get(idxColor) || '—',
      assemblyDate: get(idxDate) || '—',
      catalyticStatus: get(idxCatalytic) || '正常',
      inspectionNotes: get(idxExterior) || (reportPcUrl ? '已出具第三方检测报告' : '待检测'),
      deductionAmount,
      deductionSettled: get(idxSettled) || '0',
      chaboshiPcUrl: reportPcUrl,
      chaboshiMobileUrl: reportMobileUrl,
      buybackEligible: get(idxBuyback) || '',
      drClassification: get(idxDr) || '—',
      fobPriceRmb,
      imageUrl: get(idxImage) || driveImages[modelId] || imgFallback,
      fallbackImageUrl: imgFallback,
    });
  }
  return records;
}

function indexAvailableVehicles(parsed: AvailableVehicleRecord[]) {
  allAvailableVehicles = parsed;
  const grouped: Record<string, AvailableVehicleRecord[]> = {};
  const counts: Record<string, number> = {};
  for (const v of parsed) {
    if (!grouped[v.modelId]) grouped[v.modelId] = [];
    grouped[v.modelId].push(v);
    counts[v.modelId] = (counts[v.modelId] ?? 0) + 1;
  }
  availableVehiclesByModelId = grouped;
  inventorySyncState.availableVehiclesCount = parsed.length;
  inventorySyncState.availableCountsByModelId = counts;
}

function loadBundledAvailableVehiclesSeed() {
  const candidates = [
    path.resolve(__dirname, 'public', 'assets', 'aistudio', '________edc4ab3f'),
    path.resolve(__dirname, 'dist', 'assets', 'aistudio', '________edc4ab3f'),
  ];
  for (const csvPath of candidates) {
    if (!fs.existsSync(csvPath)) continue;
    try {
      const csvText = fs.readFileSync(csvPath, 'utf8');
      const parsed = parseAvailableVehiclesCsv(csvText, inventorySyncState.driveImages);
      if (parsed.length > 0) {
        indexAvailableVehicles(parsed);
        console.log(
          `Loaded bundled available vehicles seed: ${parsed.length} sellable units across ${Object.keys(inventorySyncState.availableCountsByModelId).length} models`
        );
        return;
      }
    } catch (err) {
      console.error('Failed to load bundled available vehicles CSV:', err);
    }
  }
}

interface DriveFolderEntry {
  id: string;
  href: string;
  title: string;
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

async function resolvePublicDriveFolderAssets(): Promise<{
  images: Record<string, string>;
  directUrls: Record<string, string>;
  fileIds: Record<string, string>;
  specSheets: Record<string, DriveSpecSheetRef>;
}> {
  if (inFlightDriveScan) {
    return inFlightDriveScan;
  }

  inFlightDriveScan = (async () => {
    const emptyResult = { images: {}, directUrls: {}, fileIds: {}, specSheets: {} };
    try {
      const rootRes = await fetchWithRetry(
        `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(DRIVE_VEHICLE_IMAGES_FOLDER_ID)}#list`,
        { headers: { 'Cache-Control': 'no-cache' } },
        10000,
        2,
        400
      );
      if (!rootRes.ok) return emptyResult;
      const rootHtml = await rootRes.text();
      const rootEntries = parseEmbeddedDriveEntries(rootHtml);
      const subfolders = rootEntries.filter(
        (entry) => entry.href.includes('/folders/') && /^[A-Za-z0-9_-]{3,}$/.test(entry.title)
      );
      if (subfolders.length === 0) return emptyResult;

      const images: Record<string, string> = {};
      const directUrls: Record<string, string> = {};
      const fileIds: Record<string, string> = {};
      const specSheets: Record<string, DriveSpecSheetRef> = {};

      await mapWithConcurrency(subfolders, DRIVE_SCAN_CONCURRENCY, async (folder) => {
        try {
          const subRes = await fetchWithRetry(
            `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(folder.id)}#list`,
            { headers: { 'Cache-Control': 'no-cache' } },
            10000,
            2,
            300
          );
          if (!subRes.ok) return;
          const subHtml = await subRes.text();
          const subEntries = parseEmbeddedDriveEntries(subHtml);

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
            fileIds[folder.title] = fid;
            images[folder.title] = `/api/drive-image/${encodeURIComponent(fid)}`;
            directUrls[folder.title] = `https://drive.google.com/thumbnail?id=${encodeURIComponent(fid)}&sz=w1000`;
          }

          const sheetFile =
            subEntries.find(
              (f) =>
                f.href.includes('docs.google.com/spreadsheets') &&
                /配置|spec/i.test(f.title)
            ) || subEntries.find((f) => f.href.includes('docs.google.com/spreadsheets'));

          if (sheetFile?.id) {
            specSheets[folder.title] = {
              sheetId: sheetFile.id,
              title: sheetFile.title,
              sheetUrl: `https://docs.google.com/spreadsheets/d/${sheetFile.id}/edit`,
            };
          }
        } catch (err) {
          console.error(`Drive subfolder scan failed (${folder.title}):`, err);
        }
      });
      return { images, directUrls, fileIds, specSheets };
    } catch (err) {
      console.error('Public Drive folder asset scan failed:', err);
      return emptyResult;
    } finally {
      inFlightDriveScan = null;
    }
  })();

  return inFlightDriveScan;
}

function mergeDriveAssets(result: {
  images: Record<string, string>;
  directUrls: Record<string, string>;
  fileIds: Record<string, string>;
  specSheets: Record<string, DriveSpecSheetRef>;
}): { imagesChanged: string[]; imagesUnchanged: string[]; specsSheetChanged: string[] } {
  const imagesChanged: string[] = [];
  const imagesUnchanged: string[] = [];
  const specsSheetChanged: string[] = [];
  let updated = false;

  for (const [modelId, fid] of Object.entries(result.fileIds)) {
    const prevFid = inventorySyncState.driveImageFileIds[modelId];
    const bundled = bundledImageByModelId.get(modelId);
    const hasBundled = Boolean(bundled && bundled.fileId === fid && fs.existsSync(bundled.filePath));
    const runtimeHash = inventorySyncState.driveImageHashes[modelId];
    const matchesBundledHash = Boolean(bundled && (!runtimeHash || runtimeHash === bundled.hash));
    if (prevFid === fid && (hasBundled || inventorySyncState.driveImages[modelId])) {
      imagesUnchanged.push(modelId);
      // Keep fast static bundled URL ONLY when runtime cache has not superseded it with a newer hash
      if (hasBundled && bundled && matchesBundledHash) {
        inventorySyncState.driveImages[modelId] = bundled.staticUrl;
      }
      continue;
    }
    imagesChanged.push(modelId);
    inventorySyncState.driveImageFileIds[modelId] = fid;
    inventorySyncState.driveImages[modelId] = result.images[modelId];
    if (result.directUrls[modelId]) {
      inventorySyncState.driveImageDirectUrls[modelId] = result.directUrls[modelId];
    }
    updated = true;
  }

  for (const [modelId, ref] of Object.entries(result.specSheets)) {
    const prevRef = driveSpecSheetMap[modelId];
    if (!prevRef || prevRef.sheetId !== ref.sheetId) {
      specsSheetChanged.push(modelId);
      driveSpecSheetMap[modelId] = ref;
      updated = true;
    } else if (prevRef.title !== ref.title) {
      driveSpecSheetMap[modelId] = ref;
      updated = true;
    }
  }

  if (Object.keys(driveSpecSheetMap).length > 0) {
    inventorySyncState.specSheetIds = Object.keys(driveSpecSheetMap).sort();
  }
  if (updated) {
    saveDriveManifestToDisk();
  }
  return { imagesChanged, imagesUnchanged, specsSheetChanged };
}

async function fetchDriveImageWithFallback(fileId: string, forceRefresh = false): Promise<CachedImageEntry | null> {
  if (!forceRefresh) {
    const mem = getMemoryCachedImage(fileId);
    if (mem && Date.now() - mem.fetchedAt < IMAGE_CACHE_TTL_MS) {
      return { ...mem, source: 'memory' };
    }
    const disk = readDiskCachedImage(fileId);
    if (disk && Date.now() - disk.fetchedAt < IMAGE_CACHE_TTL_MS) {
      return disk;
    }
    const bundled = readBundledSeedImage(fileId);
    if (bundled) {
      return bundled;
    }
  }

  const existingPromise = inFlightImageFetches.get(fileId);
  if (existingPromise) return existingPromise;

  const promise = (async () => {
    const existing = getMemoryCachedImage(fileId) || readDiskCachedImage(fileId) || readBundledSeedImage(fileId);
    const upstreamUrls = [
      `https://lh3.googleusercontent.com/d/${encodeURIComponent(fileId)}=w1000-rj`,
      `https://lh3.googleusercontent.com/d/${encodeURIComponent(fileId)}=w1000`,
      `https://drive.google.com/thumbnail?id=${encodeURIComponent(fileId)}&sz=w1000`,
      `https://drive.usercontent.google.com/download?id=${encodeURIComponent(fileId)}&export=view`,
      `https://drive.google.com/uc?export=view&id=${encodeURIComponent(fileId)}`,
    ];

    for (const url of upstreamUrls) {
      try {
        const res = await fetchWithRetry(url, { redirect: 'follow' }, 9000, 1, 250);
        if (!res.ok) continue;
        const ct = (res.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
        if (!ct.startsWith('image/')) continue;
        const arr = await res.arrayBuffer();
        const buffer = Buffer.from(arr);
        if (!looksLikeImageBuffer(buffer)) continue;
        const hash = sha1Hex(buffer);

        // Conditional update: skip rewriting disk cache if bytes are identical
        if (existing && existing.hash === hash) {
          const refreshed: CachedImageEntry = {
            ...existing,
            fetchedAt: Date.now(),
          };
          setMemoryCachedImage(fileId, refreshed);
          return refreshed;
        }

        const entry: CachedImageEntry = {
          buffer,
          contentType: ct,
          etag: `"${hash}"`,
          fetchedAt: Date.now(),
          hash,
          source: 'upstream',
        };
        setMemoryCachedImage(fileId, entry);
        writeDiskCachedImage(fileId, entry);
        // Update manifest pointer with versioned cache-buster ONLY when content actually changed
        const ownerModelId =
          bundledImageByFileId.get(fileId)?.modelId ||
          Object.entries(inventorySyncState.driveImageFileIds).find(([, fid]) => fid === fileId)?.[0];
        if (ownerModelId) {
          inventorySyncState.driveImageHashes[ownerModelId] = hash;
          inventorySyncState.driveImages[ownerModelId] = `/api/drive-image/${encodeURIComponent(fileId)}?v=${hash.slice(0, 8)}`;
          saveDriveManifestToDisk();
        }
        return entry;
      } catch {
        // Try next upstream endpoint
      }
    }

    // Serve stale/bundled copy if Google Drive is transiently unreachable
    return existing;
  })().finally(() => {
    inFlightImageFetches.delete(fileId);
  });

  inFlightImageFetches.set(fileId, promise);
  return promise;
}

function parseSpecSheetCsv(
  modelId: string,
  ref: DriveSpecSheetRef,
  csvText: string
): ParsedModelSpecSheet {
  const rows = parseServerCsvMatrix(csvText);
  const headerIdx = rows.findIndex(
    (r) => r[0] === '分类' || r[0].toLowerCase() === 'category'
  );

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

  const categories: ParsedSpecCategoryGroup[] = [];
  const categoryIndex = new Map<string, ParsedSpecCategoryGroup>();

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

async function fetchOptionalCsv(url: string, label: string): Promise<string | null> {
  if (!url) return null;
  try {
    const res = await fetchWithRetry(
      url,
      { headers: { 'Cache-Control': 'no-cache' }, redirect: 'follow' },
      10000,
      2,
      350
    );
    if (res.ok) {
      const text = await res.text();
      if (text.trim() && !isHtmlPayload(text)) return text;
    }
  } catch (err) {
    console.error(`${label} refresh failed:`, err);
  }
  return null;
}

async function fetchGoogleSheetCsvWithFallback(sheetId: string, label: string): Promise<string | null> {
  const encodedId = encodeURIComponent(sheetId);
  const candidates = [
    `https://docs.google.com/spreadsheets/d/${encodedId}/export?format=csv`,
    `https://docs.google.com/spreadsheets/d/${encodedId}/gviz/tq?tqx=out:csv`,
  ];
  for (const url of candidates) {
    const csv = await fetchOptionalCsv(url, label);
    if (csv) return csv;
  }
  return null;
}

async function fetchModelSpecSheetResilient(
  modelId: string,
  forceRefresh = false
): Promise<{ specs: ParsedModelSpecSheet; stale: boolean; updated: boolean; contentHash: string } | null> {
  const memCached = parsedSpecSheetCache[modelId] || readDiskCachedSpec(modelId);
  if (memCached && !parsedSpecSheetCache[modelId]) {
    parsedSpecSheetCache[modelId] = memCached;
  }
  if (!forceRefresh && memCached && (Date.now() - memCached.fetchedAt < SPEC_CACHE_TTL_MS || inventorySyncState.syncSummary.bundledSeedLoaded)) {
    return {
      specs: memCached.data,
      stale: false,
      updated: false,
      contentHash: memCached.contentHash,
    };
  }

  const inflight = inFlightSpecFetches.get(modelId);
  if (inflight) return inflight;

  const task = (async () => {
    let ref = driveSpecSheetMap[modelId];
    if (!ref || forceRefresh) {
      const fresh = await resolvePublicDriveFolderAssets();
      mergeDriveAssets(fresh);
      ref = driveSpecSheetMap[modelId];
    }

    if (ref) {
      const csvText = await fetchGoogleSheetCsvWithFallback(ref.sheetId, `Spec sheet ${modelId}`);
      if (csvText) {
        const parsed = parseSpecSheetCsv(modelId, ref, csvText);
        if (parsed.categories.length > 0) {
          const contentHash = computeSpecContentHash(parsed);
          // Conditional update: skip rewriting cache when sheet content hash is unchanged
          if (memCached && memCached.contentHash === contentHash && memCached.data.sheetId === ref.sheetId) {
            const refreshed = { fetchedAt: Date.now(), contentHash, data: memCached.data };
            parsedSpecSheetCache[modelId] = refreshed;
            return { specs: memCached.data, stale: false, updated: false, contentHash };
          }
          const entry = { fetchedAt: Date.now(), contentHash, data: parsed };
          parsedSpecSheetCache[modelId] = entry;
          inventorySyncState.driveSpecHashes[modelId] = contentHash;
          writeDiskCachedSpec(modelId, entry);
          saveDriveManifestToDisk();
          return { specs: parsed, stale: false, updated: true, contentHash };
        }
      }
    }

    // Stale-while-revalidate fallback so transient Drive/Sheets issues never break users
    if (memCached) {
      return {
        specs: memCached.data,
        stale: true,
        updated: false,
        contentHash: memCached.contentHash,
      };
    }
    return null;
  })().finally(() => {
    inFlightSpecFetches.delete(modelId);
  });

  inFlightSpecFetches.set(modelId, task);
  return task;
}

async function warmDriveAssetCaches(checkUpdates = false): Promise<{
  imagesUpdated: number;
  imagesUnchanged: number;
  specsUpdated: number;
  specsUnchanged: number;
}> {
  let imagesUpdated = 0;
  let imagesUnchanged = 0;
  let specsUpdated = 0;
  let specsUnchanged = 0;

  const modelImageEntries = Object.entries(inventorySyncState.driveImageFileIds);
  await mapWithConcurrency(modelImageEntries, 4, async ([modelId, fid]) => {
    try {
      const bundled = bundledImageByModelId.get(modelId);
      const alreadyCached = Boolean(
        getMemoryCachedImage(fid) ||
          readDiskCachedImage(fid) ||
          (bundled && bundled.fileId === fid && fs.existsSync(bundled.filePath))
      );
      if (!checkUpdates && alreadyCached) {
        imagesUnchanged++;
        return;
      }
      const prevHash = inventorySyncState.driveImageHashes[modelId] || '';
      const entry = await fetchDriveImageWithFallback(fid, checkUpdates);
      if (entry && (!prevHash || entry.hash !== prevHash)) {
        inventorySyncState.driveImageHashes[modelId] = entry.hash;
        inventorySyncState.driveImages[modelId] = `/api/drive-image/${encodeURIComponent(fid)}?v=${entry.hash.slice(0, 8)}`;
        imagesUpdated++;
      } else {
        imagesUnchanged++;
      }
    } catch {
      // Best-effort warmup
    }
  });

  const modelIds = Object.keys(driveSpecSheetMap);
  await mapWithConcurrency(modelIds, 4, async (modelId) => {
    try {
      const existing = parsedSpecSheetCache[modelId];
      if (!checkUpdates && existing) {
        specsUnchanged++;
        return;
      }
      const res = await fetchModelSpecSheetResilient(modelId, checkUpdates);
      if (res?.updated) {
        specsUpdated++;
      } else {
        specsUnchanged++;
      }
    } catch {
      // Best-effort warmup
    }
  });

  inventorySyncState.syncSummary = {
    ...inventorySyncState.syncSummary,
    imagesUpdated,
    imagesUnchanged,
    specsUpdated,
    specsUnchanged,
    checkedAt: new Date().toISOString(),
  };
  if (imagesUpdated > 0 || specsUpdated > 0) {
    saveDriveManifestToDisk();
  }
  return { imagesUpdated, imagesUnchanged, specsUpdated, specsUnchanged };
}

function recordRefreshRun(entry: DailyRefreshRunRecord) {
  inventorySyncState.scheduleRule.recentRuns = [
    entry,
    ...inventorySyncState.scheduleRule.recentRuns,
  ].slice(0, DAILY_REFRESH_HISTORY_LIMIT);
}

async function runServerInventoryRefresh(reason: RefreshReason, checkAllAssetHashes = false) {
  if (inFlightInventoryRefresh) {
    return inFlightInventoryRefresh;
  }

  const startedAtMs = Date.now();
  const startedAt = new Date(startedAtMs).toISOString();
  const slotKey = getLatestPassed1800SlotKey(new Date(startedAtMs), REFRESH_TIMEZONE);
  inventorySyncState.scheduleRule.lastStatus = 'running';
  inventorySyncState.scheduleRule.lastError = null;

  inFlightInventoryRefresh = (async () => {
    try {
      const csvUrl = process.env.INVENTORY_CSV_URL?.trim();
      const sheetId = process.env.INVENTORY_SHEET_ID?.trim();
      const sheetGid = process.env.INVENTORY_SHEET_GID?.trim();
      const modelsCsvUrl = process.env.MODELS_CSV_URL?.trim() || '';
      const availableVehiclesCsvUrl = process.env.INVENTORY_VEHICLES_CSV_URL?.trim() || '';

      const targetUrl =
        csvUrl ||
        (sheetId
          ? `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/export?format=csv${
              sheetGid ? `&gid=${encodeURIComponent(sheetGid)}` : ''
            }`
          : '');
      const keyFeaturesUrl = KEY_FEATURES_SHEET_ID
        ? `https://docs.google.com/spreadsheets/d/${encodeURIComponent(KEY_FEATURES_SHEET_ID)}/export?format=csv`
        : '';

      const [csvResult, modelsCsvResult, keyFeaturesCsvResult, vehiclesCsvResult, driveAssetsResult] =
        await Promise.all([
          fetchOptionalCsv(targetUrl, 'External inventory CSV'),
          fetchOptionalCsv(modelsCsvUrl, 'Models catalog CSV'),
          KEY_FEATURES_SHEET_ID
            ? fetchGoogleSheetCsvWithFallback(KEY_FEATURES_SHEET_ID, 'Key Features By ID sheet')
            : Promise.resolve(null),
          fetchOptionalCsv(availableVehiclesCsvUrl, 'Available vehicles CSV'),
          resolvePublicDriveFolderAssets(),
        ]);

      let keyFeaturesUpdated = false;
      if (csvResult !== null) {
        inventorySyncState.csvText = csvResult;
      }
      if (modelsCsvResult !== null) {
        inventorySyncState.modelsCsvText = modelsCsvResult;
      }
      if (keyFeaturesCsvResult !== null) {
        const nextKfHash = sha1Hex(keyFeaturesCsvResult);
        if (nextKfHash !== keyFeaturesContentHash) {
          inventorySyncState.keyFeaturesCsvText = keyFeaturesCsvResult;
          keyFeaturesContentHash = nextKfHash;
          keyFeaturesUpdated = true;
        }
      }

      const driveFoldersCount = Object.keys(driveAssetsResult.fileIds).length;
      const mergeStats = mergeDriveAssets(driveAssetsResult);

      if (vehiclesCsvResult !== null) {
        const parsed = parseAvailableVehiclesCsv(vehiclesCsvResult, inventorySyncState.driveImages);
        indexAvailableVehicles(parsed);
      }

      let imagesUpdated = mergeStats.imagesChanged.length;
      let imagesUnchanged = mergeStats.imagesUnchanged.length;
      let specsUpdated = 0;
      let specsUnchanged = Object.keys(driveSpecSheetMap).length;

      if (checkAllAssetHashes) {
        const assetStats = await warmDriveAssetCaches(true);
        imagesUpdated = assetStats.imagesUpdated;
        imagesUnchanged = assetStats.imagesUnchanged;
        specsUpdated = assetStats.specsUpdated;
        specsUnchanged = assetStats.specsUnchanged;
      } else {
        // Lightweight scan: fetch only newly added/replaced fileIds and sheetIds
        if (mergeStats.imagesChanged.length > 0) {
          await mapWithConcurrency(mergeStats.imagesChanged, 4, async (modelId) => {
            const fid = inventorySyncState.driveImageFileIds[modelId];
            if (!fid) return;
            const entry = await fetchDriveImageWithFallback(fid, true);
            if (entry) {
              inventorySyncState.driveImageHashes[modelId] = entry.hash;
              inventorySyncState.driveImages[modelId] = `/api/drive-image/${encodeURIComponent(fid)}?v=${entry.hash.slice(0, 8)}`;
            }
          });
        }
        if (mergeStats.specsSheetChanged.length > 0) {
          await mapWithConcurrency(mergeStats.specsSheetChanged, 4, async (modelId) => {
            const res = await fetchModelSpecSheetResilient(modelId, true);
            if (res?.updated) specsUpdated++;
          });
          specsUnchanged = Math.max(0, Object.keys(driveSpecSheetMap).length - specsUpdated);
        }
      }

      const finishedAtMs = Date.now();
      const finishedAt = new Date(finishedAtMs).toISOString();
      const status: 'success' | 'partial' = driveFoldersCount > 0 ? 'success' : 'partial';

      inventorySyncState.hasExternalSource = Boolean(
        targetUrl || modelsCsvUrl || availableVehiclesCsvUrl || keyFeaturesUrl
      );
      inventorySyncState.lastRefreshedAt = finishedAt;
      inventorySyncState.nextScheduledRefreshAt = getNext1800UtcDate().toISOString();
      inventorySyncState.lastReason = reason;
      inventorySyncState.syncSummary = {
        ...inventorySyncState.syncSummary,
        imagesUpdated,
        imagesUnchanged,
        specsUpdated,
        specsUnchanged,
        keyFeaturesUpdated,
        checkedAt: finishedAt,
      };
      inventorySyncState.scheduleRule.lastStatus = status;
      inventorySyncState.scheduleRule.lastError = null;
      if (
        status === 'success' &&
        (reason === 'daily_1800' || reason === 'catchup_1800' || reason === 'cron' || checkAllAssetHashes)
      ) {
        inventorySyncState.scheduleRule.lastDailySlotKey = slotKey;
      }

      recordRefreshRun({
        startedAt,
        finishedAt,
        durationMs: finishedAtMs - startedAtMs,
        reason,
        slotKey,
        status,
        imagesUpdated,
        imagesUnchanged,
        specsUpdated,
        specsUnchanged,
        keyFeaturesUpdated,
        driveFoldersCount,
      });
      saveDriveManifestToDisk();

      console.log(
        `[Drive Sync:${reason}] status=${status} slot=${slotKey} folders=${driveFoldersCount} images(updated=${imagesUpdated}, unchanged=${imagesUnchanged}) specs(updated=${specsUpdated}, unchanged=${specsUnchanged}) keyFeaturesUpdated=${keyFeaturesUpdated} (${finishedAtMs - startedAtMs}ms)`
      );
    } catch (err) {
      const finishedAtMs = Date.now();
      const finishedAt = new Date(finishedAtMs).toISOString();
      const message = err instanceof Error ? err.message : 'Unknown sync error';
      inventorySyncState.scheduleRule.lastStatus = 'error';
      inventorySyncState.scheduleRule.lastError = message;
      inventorySyncState.nextScheduledRefreshAt = getNext1800UtcDate().toISOString();
      recordRefreshRun({
        startedAt,
        finishedAt,
        durationMs: finishedAtMs - startedAtMs,
        reason,
        slotKey,
        status: 'error',
        imagesUpdated: 0,
        imagesUnchanged: 0,
        specsUpdated: 0,
        specsUnchanged: 0,
        keyFeaturesUpdated: false,
        driveFoldersCount: 0,
        error: message,
      });
      saveDriveManifestToDisk();
      console.error(`[Drive Sync:${reason}] failed:`, err);
    }
  })().finally(() => {
    inFlightInventoryRefresh = null;
  });

  return inFlightInventoryRefresh;
}

let dailyTimer: ReturnType<typeof setTimeout> | null = null;
let dailyWatchdogTimer: ReturnType<typeof setInterval> | null = null;

function scheduleNextDaily1800Refresh() {
  if (dailyTimer) {
    clearTimeout(dailyTimer);
    dailyTimer = null;
  }
  const now = new Date();
  const nextRun = getNext1800UtcDate(now, REFRESH_TIMEZONE);
  inventorySyncState.nextScheduledRefreshAt = nextRun.toISOString();
  const delayMs = Math.max(1000, nextRun.getTime() - now.getTime());

  console.log(
    `[Daily 18:00 Rule] Next scheduled refresh at ${nextRun.toISOString()} (${REFRESH_TIMEZONE} 18:00:00, in ${Math.round(delayMs / 60000)}m)`
  );

  dailyTimer = setTimeout(async () => {
    try {
      await runServerInventoryRefresh('daily_1800', true);
    } finally {
      scheduleNextDaily1800Refresh();
    }
  }, delayMs);
}

function startDaily1800Watchdog() {
  if (dailyWatchdogTimer) {
    clearInterval(dailyWatchdogTimer);
    dailyWatchdogTimer = null;
  }
  // Safety net: every 60s check whether a scheduled 18:00 slot was missed (e.g. sleep/clock drift)
  dailyWatchdogTimer = setInterval(() => {
    if (inFlightInventoryRefresh) return;
    const passedSlot = getLatestPassed1800SlotKey(new Date(), REFRESH_TIMEZONE);
    if (
      inventorySyncState.scheduleRule.lastDailySlotKey &&
      inventorySyncState.scheduleRule.lastDailySlotKey < passedSlot
    ) {
      console.log(
        `[Daily 18:00 Watchdog] Missed slot ${passedSlot} (last=${inventorySyncState.scheduleRule.lastDailySlotKey}) — running catch-up sync.`
      );
      void runServerInventoryRefresh('catchup_1800', true).then(() => {
        scheduleNextDaily1800Refresh();
      });
    }
  }, 60_000);
  dailyWatchdogTimer.unref?.();
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  // 1) Load bundled pre-cached snapshot synchronously (instant 29/29 images & specs in production)
  // 2) Overlay newer runtime cache updates from os.tmpdir() if present
  ensureDriveCacheDirs();
  loadBundledDriveSeed();
  loadDriveManifestFromDisk();
  loadBundledAvailableVehiclesSeed();
  scheduleNextDaily1800Refresh();
  startDaily1800Watchdog();

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      status: 'healthy',
      driveImagesCount: Object.keys(inventorySyncState.driveImages).length,
      specSheetsCount: inventorySyncState.specSheetIds.length,
      bundledSeedLoaded: inventorySyncState.syncSummary.bundledSeedLoaded,
      bundledVersion: inventorySyncState.syncSummary.bundledVersion,
      nextScheduledRefreshAt: inventorySyncState.nextScheduledRefreshAt,
      scheduleRule: {
        enabled: inventorySyncState.scheduleRule.enabled,
        cronExpression: inventorySyncState.scheduleRule.cronExpression,
        timeZone: inventorySyncState.scheduleRule.timeZone,
        lastDailySlotKey: inventorySyncState.scheduleRule.lastDailySlotKey,
        lastStatus: inventorySyncState.scheduleRule.lastStatus,
      },
      syncSummary: inventorySyncState.syncSummary,
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/api/inventory/schedule', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const currentPassedSlotKey = getLatestPassed1800SlotKey(new Date(), REFRESH_TIMEZONE);
    res.json({
      ok: true,
      enabled: inventorySyncState.scheduleRule.enabled,
      cronExpression: inventorySyncState.scheduleRule.cronExpression,
      hour: REFRESH_HOUR,
      minute: REFRESH_MINUTE,
      timeZone: REFRESH_TIMEZONE,
      currentPassedSlotKey,
      lastDailySlotKey: inventorySyncState.scheduleRule.lastDailySlotKey,
      lastRefreshedAt: inventorySyncState.lastRefreshedAt,
      nextScheduledRefreshAt: inventorySyncState.nextScheduledRefreshAt,
      lastReason: inventorySyncState.lastReason,
      lastStatus: inventorySyncState.scheduleRule.lastStatus,
      lastError: inventorySyncState.scheduleRule.lastError,
      isRunning: Boolean(inFlightInventoryRefresh),
      totals: {
        driveImages: Object.keys(inventorySyncState.driveImages).length,
        specSheets: inventorySyncState.specSheetIds.length,
        keyFeaturesRows: inventorySyncState.keyFeaturesCsvText
          ? Math.max(0, parseServerCsvMatrix(inventorySyncState.keyFeaturesCsvText).length - 1)
          : 0,
      },
      syncSummary: inventorySyncState.syncSummary,
      recentRuns: inventorySyncState.scheduleRule.recentRuns,
    });
  });

  app.get('/api/inventory', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json(inventorySyncState);
  });

  app.post('/api/inventory/refresh', async (req, res) => {
    try {
      const isCronTrigger =
        req.query.reason === 'cron' || req.headers['x-cron-trigger'] === '1';
      const fullMode = req.query.mode === 'full' || isCronTrigger;
      const cronSecret = process.env.CRON_SECRET?.trim();
      if (isCronTrigger && cronSecret) {
        const authHeader = req.headers.authorization || '';
        const providedSecret =
          (typeof req.headers['x-cron-secret'] === 'string'
            ? req.headers['x-cron-secret'].trim()
            : '') ||
          (authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '');
        if (!providedSecret || providedSecret !== cronSecret) {
          res.status(401).json({ ok: false, error: 'Unauthorized cron trigger.' });
          return;
        }
      }

      const reason: RefreshReason = isCronTrigger ? 'cron' : 'manual';
      await runServerInventoryRefresh(reason, fullMode);
      if (!fullMode) {
        // Trigger background full hash verification for in-place Drive file replacements
        void warmDriveAssetCaches(true);
      }
      res.setHeader('Cache-Control', 'no-store');
      res.json(inventorySyncState);
    } catch (err) {
      console.error('Manual inventory refresh failed:', err);
      res.status(500).json({ ok: false, error: 'Inventory refresh failed.' });
    }
  });

  // Same-origin cached Google Drive image proxy (eliminates browser hotlink/429/CORS failures)
  app.get('/api/drive-image/:fileId', async (req, res) => {
    const fileId = (req.params.fileId || '').trim();
    if (!fileId || !/^[A-Za-z0-9_-]{10,120}$/.test(fileId)) {
      res.status(400).json({ ok: false, error: 'Invalid Drive file ID.' });
      return;
    }

    try {
      const forceRefresh = req.query.refresh === '1';
      const entry = await fetchDriveImageWithFallback(fileId, forceRefresh);
      if (!entry) {
        res.status(404).send('Image unavailable');
        return;
      }

      res.setHeader('Content-Type', entry.contentType);
      res.setHeader('ETag', entry.etag);
      res.setHeader('Cache-Control', 'public, max-age=86400, stale-while-revalidate=604800');
      res.setHeader('X-Cache-Source', entry.source);
      res.setHeader('X-Content-Type-Options', 'nosniff');

      if (!forceRefresh && req.headers['if-none-match'] === entry.etag) {
        res.status(304).end();
        return;
      }

      res.status(200).send(entry.buffer);
    } catch (err) {
      console.error(`Drive image proxy error (${fileId}):`, err);
      res.status(502).send('Image proxy error');
    }
  });

  app.get('/api/drive-images', async (req, res) => {
    try {
      if (req.query.refresh === '1' || Object.keys(inventorySyncState.driveImages).length === 0) {
        const fresh = await resolvePublicDriveFolderAssets();
        mergeDriveAssets(fresh);
      }
      res.setHeader('Cache-Control', 'no-store');
      res.json({
        images: inventorySyncState.driveImages,
        directUrls: inventorySyncState.driveImageDirectUrls,
        fileIds: inventorySyncState.driveImageFileIds,
        specSheetIds: inventorySyncState.specSheetIds,
        lastRefreshedAt: inventorySyncState.lastRefreshedAt,
      });
    } catch (err) {
      console.error('Drive images list endpoint error:', err);
      res.status(500).json({ ok: false, error: 'Unable to load Drive image index.' });
    }
  });

  // Read & parse structured vehicle specification sheet from the Model ID's Drive subfolder
  app.get('/api/models/:modelId/specs', async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const modelId = req.params.modelId.trim();
    if (!modelId || !/^[A-Za-z0-9_-]{3,40}$/.test(modelId)) {
      res.status(400).json({ ok: false, error: 'Invalid model ID.' });
      return;
    }

    try {
      const forceRefresh = req.query.refresh === '1';
      const result = await fetchModelSpecSheetResilient(modelId, forceRefresh);
      if (!result) {
        res.status(404).json({ ok: false, error: 'Spec sheet not available for this model ID.' });
        return;
      }
      res.json({
        ok: true,
        specs: result.specs,
        stale: result.stale,
        updated: result.updated,
        contentHash: result.contentHash,
      });
    } catch (err) {
      console.error(`Spec sheet endpoint error (${modelId}):`, err);
      res.status(502).json({ ok: false, error: 'Unable to fetch spec sheet from Google Drive.' });
    }
  });

  // Reserved interface: concrete sellable vehicle listings indexed by Model ID
  app.get('/api/vehicles', (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const modelId = typeof req.query.modelId === 'string' ? req.query.modelId.trim() : '';
    const vehicles = modelId ? (availableVehiclesByModelId[modelId] ?? []) : allAvailableVehicles;
    res.json({
      modelId: modelId || null,
      vehicles,
      lastRefreshedAt: inventorySyncState.lastRefreshedAt,
    });
  });

  app.get('/api/models/:modelId/vehicles', (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const modelId = req.params.modelId.trim();
    res.json({
      modelId,
      vehicles: availableVehiclesByModelId[modelId] ?? [],
      lastRefreshedAt: inventorySyncState.lastRefreshedAt,
    });
  });

  app.post('/api/pre-orders', async (req, res) => {
    const body = req.body as Partial<PreOrderBody> | undefined;
    const emailValue = body?.email?.trim() || '';
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);
    if (
      !body ||
      !body.contactName?.trim() ||
      !body.phone?.trim() ||
      !emailValid ||
      !body.shippingAddress?.trim() ||
      !Array.isArray(body.vehicles) ||
      body.vehicles.length === 0 ||
      body.vehicles.length > 200
    ) {
      res.status(400).json({ ok: false, error: 'Missing required pre-order fields or invalid email.' });
      return;
    }

    const sanitized: PreOrderBody = {
      contactName: body.contactName.trim().slice(0, 120),
      companyName: body.companyName?.trim().slice(0, 160) || '',
      phone: body.phone.trim().slice(0, 60),
      email: emailValue.slice(0, 160),
      country: body.country?.trim().slice(0, 80) || 'Latin America',
      shippingAddress: body.shippingAddress.trim().slice(0, 300),
      notes: body.notes?.trim().slice(0, 1000) || '',
      language: body.language || 'es',
      vehicles: body.vehicles,
      totalFobUsd: Number(body.totalFobUsd) || 0,
      totalEstimatedLandedUsd: Number(body.totalEstimatedLandedUsd) || 0,
    };

    const orderId = `JECA-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.random()
      .toString(36)
      .slice(2, 6)
      .toUpperCase()}`;

    preOrderHistory.unshift({ ...sanitized, orderId, createdAt: new Date().toISOString() });
    if (preOrderHistory.length > 100) preOrderHistory.pop();

    const { subject, text, html, mailtoUrl } = buildOrderEmailContent(orderId, sanitized);
    const deliveredViaServer = await trySendEmail(subject, text, html, sanitized.email);

    res.json({
      ok: true,
      orderId,
      deliveredViaServer,
      recipientEmail: RECIPIENT_EMAIL,
      mailtoUrl,
      emailBodyText: text,
    });
  });

  const isProduction = process.env.NODE_ENV === 'production';
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(
      '/drive-cache/images',
      express.static(path.join(distPath, 'drive-cache', 'images'), {
        maxAge: '7d',
        etag: true,
        fallthrough: true,
      })
    );
    app.use(
      '/drive-cache/specs',
      express.static(path.join(distPath, 'drive-cache', 'specs'), {
        maxAge: '1h',
        etag: true,
        fallthrough: true,
      })
    );
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  const PORT = Number(process.env.PORT || 3000);
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`JECA AUTO server running on http://0.0.0.0:${PORT}`);
    const passedSlot = getLatestPassed1800SlotKey(new Date(), REFRESH_TIMEZONE);
    const missedDailySlot =
      !inventorySyncState.scheduleRule.lastDailySlotKey ||
      inventorySyncState.scheduleRule.lastDailySlotKey < passedSlot;
    // Catch up immediately if the latest 18:00 window was missed; otherwise run lightweight folder scan
    const startupReason: RefreshReason = missedDailySlot ? 'catchup_1800' : 'startup';
    void runServerInventoryRefresh(startupReason, missedDailySlot)
      .then(() => (missedDailySlot ? undefined : warmDriveAssetCaches(false)))
      .catch((err) => console.error('Startup background Drive sync error:', err));
  });
}

startServer();
