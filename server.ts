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
const DRIVE_VEHICLE_IMAGES_FOLDER_ID = '1VlllJkazIP5idFTVTZsHqHYjoLUjDNy9';

interface InventorySyncState {
  lastRefreshedAt: string;
  nextScheduledRefreshAt: string;
  timeZone: string;
  refreshHour: number;
  lastReason: 'startup' | 'daily_1800' | 'manual';
  hasExternalSource: boolean;
  csvText: string | null;
  driveImages: Record<string, string>;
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
  hasExternalSource: Boolean(process.env.INVENTORY_CSV_URL || process.env.INVENTORY_SHEET_ID),
  csvText: null,
  driveImages: {},
};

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

async function resolvePublicDriveFolderImages(): Promise<Record<string, string>> {
  try {
    const rootRes = await fetch(
      `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(DRIVE_VEHICLE_IMAGES_FOLDER_ID)}#list`,
      { headers: { 'Cache-Control': 'no-cache' }, signal: AbortSignal.timeout(8000) }
    );
    if (!rootRes.ok) return {};
    const rootHtml = await rootRes.text();
    const rootEntries = parseEmbeddedDriveEntries(rootHtml);
    const subfolders = rootEntries.filter(
      (entry) => entry.href.includes('/folders/') && /^[A-Za-z0-9_-]{3,}$/.test(entry.title)
    );
    if (subfolders.length === 0) return {};

    const resolved: Record<string, string> = {};
    await Promise.all(
      subfolders.map(async (folder) => {
        try {
          const subRes = await fetch(
            `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(folder.id)}#list`,
            { headers: { 'Cache-Control': 'no-cache' }, signal: AbortSignal.timeout(8000) }
          );
          if (!subRes.ok) return;
          const subHtml = await subRes.text();
          const files = parseEmbeddedDriveEntries(subHtml)
            .filter((f) => /\.(jpe?g|png|webp|avif|gif)$/i.test(f.title) || !f.href.includes('/folders/'))
            .sort((a, b) => a.title.localeCompare(b.title));
          const firstImg = files[0];
          if (firstImg?.id) {
            resolved[folder.title] = `https://lh3.googleusercontent.com/d/${firstImg.id}=w1000`;
          }
        } catch {
          // Ignore individual subfolder timeout/read error
        }
      })
    );
    return resolved;
  } catch (err) {
    console.error('Public Drive folder image scan failed:', err);
    return {};
  }
}

async function runServerInventoryRefresh(reason: 'startup' | 'daily_1800' | 'manual') {
  const csvUrl = process.env.INVENTORY_CSV_URL?.trim();
  const sheetId = process.env.INVENTORY_SHEET_ID?.trim();
  const sheetGid = process.env.INVENTORY_SHEET_GID?.trim();

  const targetUrl =
    csvUrl ||
    (sheetId
      ? `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/export?format=csv${
          sheetGid ? `&gid=${encodeURIComponent(sheetGid)}` : ''
        }`
      : '');

  const [csvResult, driveImagesResult] = await Promise.all([
    (async () => {
      if (!targetUrl) return null;
      try {
        const res = await fetch(targetUrl, {
          headers: { 'Cache-Control': 'no-cache' },
          signal: AbortSignal.timeout(8000),
        });
        if (res.ok) {
          const text = await res.text();
          if (text.trim()) return text;
        }
      } catch (err) {
        console.error('External inventory CSV refresh failed:', err);
      }
      return null;
    })(),
    resolvePublicDriveFolderImages(),
  ]);

  if (csvResult !== null) {
    inventorySyncState.csvText = csvResult;
  }
  if (Object.keys(driveImagesResult).length > 0) {
    inventorySyncState.driveImages = driveImagesResult;
  }

  inventorySyncState.hasExternalSource = Boolean(targetUrl);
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
      const fresh = await resolvePublicDriveFolderImages();
      if (Object.keys(fresh).length > 0) {
        inventorySyncState.driveImages = fresh;
      }
    }
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      images: inventorySyncState.driveImages,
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
