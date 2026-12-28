import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import nodemailer from 'nodemailer';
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

const RECIPIENT_EMAIL = 'jerryyang@jecaauto.com';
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

interface InventorySyncState {
  lastRefreshedAt: string;
  nextScheduledRefreshAt: string;
  timeZone: string;
  refreshHour: number;
  lastReason: 'startup' | 'daily_1800' | 'manual';
  hasExternalSource: boolean;
  csvText: string | null;
  modelsCsvText: string | null;
  keyFeaturesCsvText: string | null;
  availableVehiclesCount: number;
  driveImages: Record<string, string>;
  specSheetIds: string[];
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
  driveImages: {},
  specSheetIds: [],
};

let driveSpecSheetMap: Record<string, DriveSpecSheetRef> = {};
const parsedSpecSheetCache: Record<string, { fetchedAt: number; data: ParsedModelSpecSheet }> = {};
const SPEC_CACHE_TTL_MS = 1000 * 60 * 30;

let availableVehiclesByModelId: Record<string, AvailableVehicleRecord[]> = {};
let allAvailableVehicles: AvailableVehicleRecord[] = [];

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

function parseAvailableVehiclesCsv(
  csvText: string,
  driveImages: Record<string, string>
): AvailableVehicleRecord[] {
  const matrix = parseServerCsvMatrix(csvText);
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
  const idxDisplacement = findCol(['排量', 'displacement', 'cilindrada', 'cc']);
  const idxYear = findCol(['年款', '年份', 'year', 'ano', 'año']);
  const idxMileage = findCol(['里程', 'mileage', 'km', 'quilometr']);
  const idxDate = findCol(['集结日期', 'date', 'fecha', 'data']);
  const idxColor = findCol(['颜色', 'color', 'cor']);
  const idxCatalytic = findCol(['三元催化', 'catalytic']);
  const idxExterior = findCol(['外观内饰', 'inspection', 'check']);
  const idxDeduction = findCol(['减值金额', 'deduction']);
  const idxSettled = findCol(['结清', 'settled']);
  const idxPcUrl = findCol(['电脑版', 'pc']);
  const idxMobileUrl = findCol(['手机版', 'mobile']);
  const idxGrade = findCol(['检测评级', '检测等级', '车况等级', 'grade', 'grado']);
  const idxBuyback = findCol(['回购标准', 'buyback']);
  const idxDr = findCol(['d、r', 'd/r', '分类']);
  const idxPrice = findCol(['结算价格', 'fob', 'price', 'precio', 'preço']);
  const idxImage = findCol(['图片', 'image', 'foto', 'photo']);

  const records: AvailableVehicleRecord[] = [];
  for (let i = 1; i < matrix.length; i++) {
    const row = matrix[i];
    const get = (idx: number) => (idx >= 0 && idx < row.length ? row[idx].trim() : '');
    const modelId = get(idxModelId);
    const serialNumber = get(idxSerial) || `UNIT-${String(i).padStart(3, '0')}`;
    const model = get(idxModel) || modelId;
    if (!modelId || !model) continue;

    const ptRaw = (get(idxPowertrain) || 'ICE').toUpperCase();
    let rawPowertrain: 'ICE' | 'BEV' | 'PHEV' | 'HEV' | 'REEV' = 'ICE';
    if (ptRaw.includes('REEV') || ptRaw.includes('E-POWER') || ptRaw.includes('增程')) {
      rawPowertrain = 'REEV';
    } else if (ptRaw.includes('PHEV') || ptRaw.includes('DM-I') || ptRaw.includes('插电')) {
      rawPowertrain = 'PHEV';
    } else if (ptRaw.includes('HEV') || ptRaw.includes('双擎') || ptRaw.includes('混动')) {
      rawPowertrain = 'HEV';
    } else if (ptRaw.includes('BEV') || ptRaw.includes('纯电')) {
      rawPowertrain = 'BEV';
    }

    const powertrain: 'Gasolina' | 'Híbrido' | 'Elétrico' =
      rawPowertrain === 'BEV'
        ? 'Elétrico'
        : rawPowertrain === 'ICE'
          ? 'Gasolina'
          : 'Híbrido';

    const dispRaw = get(idxDisplacement).replace(/,/g, '');
    const dispMatch = dispRaw.match(/[\d.]+/);
    const dispVal = dispMatch ? parseFloat(dispMatch[0]) : 0;
    const displacementCc =
      rawPowertrain === 'BEV'
        ? 0
        : dispVal > 0
          ? dispVal < 10
            ? Math.round(dispVal * 1000)
            : Math.round(dispVal)
          : 1498;

    const yearMatch = get(idxYear).match(/(20\d{2})/);
    const year = yearMatch ? parseInt(yearMatch[1], 10) : 2024;
    const mileageRaw = get(idxMileage).toLowerCase();
    const mileageNumMatch = mileageRaw.match(/[\d.]+/);
    const mileageRecorded = Boolean(mileageNumMatch);
    const mileageKm = mileageNumMatch
      ? Math.round(parseFloat(mileageNumMatch[0]) * (mileageRaw.includes('万') ? 10000 : 1))
      : 0;
    const fobPriceRmb = Math.round(parseFloat(get(idxPrice).replace(/[^\d.]/g, '')) || 0);
    const deductionAmount = Math.round(parseFloat(get(idxDeduction).replace(/[^\d.]/g, '')) || 0);
    const imgFallback = driveImages[modelId] || '/src/assets/images/used_car_suv_metallic_1796287062645.jpg';

    records.push({
      id: `${modelId}-${serialNumber}-${i}`,
      modelId,
      serialNumber,
      plate: get(idxPlate) || '—',
      vin: get(idxVin) || '—',
      brand: get(idxBrand) || '',
      model,
      powertrain,
      rawPowertrain,
      displacementCc,
      year,
      mileageKm,
      mileageRecorded,
      grade: get(idxGrade) || 'S',
      color: get(idxColor) || '—',
      assemblyDate: get(idxDate) || '—',
      catalyticStatus: get(idxCatalytic) || '正常',
      inspectionNotes: get(idxExterior) || '无',
      deductionAmount,
      deductionSettled: get(idxSettled) || '0',
      chaboshiPcUrl: get(idxPcUrl),
      chaboshiMobileUrl: get(idxMobileUrl),
      buybackEligible: get(idxBuyback) || '是',
      drClassification: get(idxDr) || '无',
      fobPriceRmb,
      imageUrl: get(idxImage) || driveImages[serialNumber] || imgFallback,
      fallbackImageUrl: imgFallback,
    });
  }
  return records;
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
      id: match[1].trim(),
      href: match[2].trim(),
      title: match[3].trim(),
    });
  }
  return entries;
}

async function resolvePublicDriveFolderAssets(): Promise<{
  images: Record<string, string>;
  specSheets: Record<string, DriveSpecSheetRef>;
}> {
  try {
    const rootRes = await fetch(
      `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(DRIVE_VEHICLE_IMAGES_FOLDER_ID)}#list`,
      { headers: { 'Cache-Control': 'no-cache' }, signal: AbortSignal.timeout(8000) }
    );
    if (!rootRes.ok) return { images: {}, specSheets: {} };
    const rootHtml = await rootRes.text();
    const rootEntries = parseEmbeddedDriveEntries(rootHtml);
    const subfolders = rootEntries.filter(
      (entry) => entry.href.includes('/folders/') && /^[A-Za-z0-9_-]{3,}$/.test(entry.title)
    );
    if (subfolders.length === 0) return { images: {}, specSheets: {} };

    const images: Record<string, string> = {};
    const specSheets: Record<string, DriveSpecSheetRef> = {};
    await Promise.all(
      subfolders.map(async (folder) => {
        try {
          const subRes = await fetch(
            `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(folder.id)}#list`,
            { headers: { 'Cache-Control': 'no-cache' }, signal: AbortSignal.timeout(8000) }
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
            images[folder.title] = `https://lh3.googleusercontent.com/d/${imageFiles[0].id}=w1000`;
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
        } catch {
          // Ignore individual subfolder timeout/read error
        }
      })
    );
    return { images, specSheets };
  } catch (err) {
    console.error('Public Drive folder asset scan failed:', err);
    return { images: {}, specSheets: {} };
  }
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
    const res = await fetch(url, {
      headers: { 'Cache-Control': 'no-cache' },
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) {
      const text = await res.text();
      if (text.trim() && !text.trimStart().startsWith('<!DOCTYPE')) return text;
    }
  } catch (err) {
    console.error(`${label} refresh failed:`, err);
  }
  return null;
}

async function runServerInventoryRefresh(reason: 'startup' | 'daily_1800' | 'manual') {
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
      fetchOptionalCsv(keyFeaturesUrl, 'Key Features By ID sheet'),
      fetchOptionalCsv(availableVehiclesCsvUrl, 'Available vehicles CSV'),
      resolvePublicDriveFolderAssets(),
    ]);

  if (csvResult !== null) {
    inventorySyncState.csvText = csvResult;
  }
  if (modelsCsvResult !== null) {
    inventorySyncState.modelsCsvText = modelsCsvResult;
  }
  if (keyFeaturesCsvResult !== null) {
    inventorySyncState.keyFeaturesCsvText = keyFeaturesCsvResult;
  }
  if (Object.keys(driveAssetsResult.images).length > 0) {
    inventorySyncState.driveImages = driveAssetsResult.images;
  }
  if (Object.keys(driveAssetsResult.specSheets).length > 0) {
    driveSpecSheetMap = driveAssetsResult.specSheets;
    inventorySyncState.specSheetIds = Object.keys(driveSpecSheetMap).sort();
    for (const key of Object.keys(parsedSpecSheetCache)) {
      delete parsedSpecSheetCache[key];
    }
  }

  if (vehiclesCsvResult !== null) {
    const parsed = parseAvailableVehiclesCsv(vehiclesCsvResult, inventorySyncState.driveImages);
    allAvailableVehicles = parsed;
    const grouped: Record<string, AvailableVehicleRecord[]> = {};
    for (const v of parsed) {
      if (!grouped[v.modelId]) grouped[v.modelId] = [];
      grouped[v.modelId].push(v);
    }
    availableVehiclesByModelId = grouped;
    inventorySyncState.availableVehiclesCount = parsed.length;
  }

  inventorySyncState.hasExternalSource = Boolean(
    targetUrl || modelsCsvUrl || availableVehiclesCsvUrl || keyFeaturesUrl
  );
  inventorySyncState.lastRefreshedAt = new Date().toISOString();
  inventorySyncState.nextScheduledRefreshAt = getNext1800UtcDate().toISOString();
  inventorySyncState.lastReason = reason;
}

let dailyTimer: ReturnType<typeof setTimeout> | null = null;

function scheduleNextDaily1800Refresh() {
  if (dailyTimer) {
    clearTimeout(dailyTimer);
    dailyTimer = null;
  }
  const now = new Date();
  const nextRun = getNext1800UtcDate(now, REFRESH_TIMEZONE);
  inventorySyncState.nextScheduledRefreshAt = nextRun.toISOString();
  const delayMs = Math.max(1000, nextRun.getTime() - now.getTime());

  dailyTimer = setTimeout(async () => {
    await runServerInventoryRefresh('daily_1800');
    scheduleNextDaily1800Refresh();
  }, delayMs);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  await runServerInventoryRefresh('startup');
  scheduleNextDaily1800Refresh();

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, status: 'healthy', timestamp: new Date().toISOString() });
  });

  app.get('/api/inventory', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json(inventorySyncState);
  });

  app.post('/api/inventory/refresh', async (_req, res) => {
    await runServerInventoryRefresh('manual');
    res.setHeader('Cache-Control', 'no-store');
    res.json(inventorySyncState);
  });

  app.get('/api/drive-images', async (req, res) => {
    if (req.query.refresh === '1' || Object.keys(inventorySyncState.driveImages).length === 0) {
      const fresh = await resolvePublicDriveFolderAssets();
      if (Object.keys(fresh.images).length > 0) {
        inventorySyncState.driveImages = fresh.images;
      }
      if (Object.keys(fresh.specSheets).length > 0) {
        driveSpecSheetMap = fresh.specSheets;
        inventorySyncState.specSheetIds = Object.keys(driveSpecSheetMap).sort();
      }
    }
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      images: inventorySyncState.driveImages,
      specSheetIds: inventorySyncState.specSheetIds,
      lastRefreshedAt: inventorySyncState.lastRefreshedAt,
    });
  });

  // Read & parse structured vehicle specification sheet from the Model ID's Drive subfolder
  app.get('/api/models/:modelId/specs', async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const modelId = req.params.modelId.trim();
    if (!modelId || !/^[A-Za-z0-9_-]{3,40}$/.test(modelId)) {
      res.status(400).json({ ok: false, error: 'Invalid model ID.' });
      return;
    }

    const forceRefresh = req.query.refresh === '1';
    const cached = parsedSpecSheetCache[modelId];
    if (!forceRefresh && cached && Date.now() - cached.fetchedAt < SPEC_CACHE_TTL_MS) {
      res.json({ ok: true, specs: cached.data });
      return;
    }

    let ref = driveSpecSheetMap[modelId];
    if (!ref || forceRefresh) {
      const fresh = await resolvePublicDriveFolderAssets();
      if (Object.keys(fresh.images).length > 0) {
        inventorySyncState.driveImages = fresh.images;
      }
      if (Object.keys(fresh.specSheets).length > 0) {
        driveSpecSheetMap = fresh.specSheets;
        inventorySyncState.specSheetIds = Object.keys(driveSpecSheetMap).sort();
      }
      ref = driveSpecSheetMap[modelId];
    }

    if (!ref) {
      res.status(404).json({ ok: false, error: 'Spec sheet not found for this model ID.' });
      return;
    }

    const exportUrl = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(ref.sheetId)}/export?format=csv`;
    const csvText = await fetchOptionalCsv(exportUrl, `Spec sheet ${modelId}`);
    if (!csvText) {
      res.status(502).json({ ok: false, error: 'Unable to fetch spec sheet from Google Drive.' });
      return;
    }

    const parsed = parseSpecSheetCsv(modelId, ref, csvText);
    parsedSpecSheetCache[modelId] = { fetchedAt: Date.now(), data: parsed };
    res.json({ ok: true, specs: parsed });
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
  });
}

startServer();
