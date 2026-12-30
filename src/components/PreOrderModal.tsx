import { Check, Copy, ExternalLink, Globe, Mail, Send, Trash2, X } from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { TranslationContent } from '../i18n/translations';
import {
  translateBrand,
  translateColor,
  translateMileageLabel,
  translateModel,
  translatePowertrain,
} from '../i18n/vehicleTranslator';
import {
  estimateVehicleLandedCost,
  getCountryCustomsPolicyNote,
} from '../services/customsEstimator';
import { convertRmbToUsdCeil100 } from '../services/exchangeRate';
import {
  Language,
  PreOrderRequestPayload,
  PreOrderResponsePayload,
  UsedVehicle,
} from '../types';

interface PreOrderModalProps {
  isOpen: boolean;
  language: Language;
  vehicles: UsedVehicle[];
  cnyToUsd: number;
  copy: TranslationContent['usedCars']['preOrder'];
  gradePrefix: string;
  onRemoveVehicle: (vehicleId: string) => void;
  onOrderConfirmed: () => void;
  onClose: () => void;
}

export function PreOrderModal({
  isOpen,
  language,
  vehicles,
  cnyToUsd,
  copy,
  gradePrefix,
  onRemoveVehicle,
  onOrderConfirmed,
  onClose,
}: PreOrderModalProps) {
  const [contactName, setContactName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState(copy.countries[0] ?? 'México');
  const [shippingAddress, setShippingAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<PreOrderResponsePayload | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCountry((prev) => (copy.countries.includes(prev) ? prev : (copy.countries[0] ?? 'México')));
  }, [copy.countries]);

  useEffect(() => {
    if (!isOpen) {
      setConfirmation(null);
      setErrorMsg(null);
      setCopied(false);
    }
  }, [isOpen]);

  const itemizedVehicles = useMemo(
    () =>
      vehicles.map((v) => {
        const fobUsd = convertRmbToUsdCeil100(v.fobPriceRmb, cnyToUsd);
        const landed = estimateVehicleLandedCost(v, fobUsd, country);
        return {
          vehicle: v,
          fobUsd,
          landed,
        };
      }),
    [vehicles, cnyToUsd, country]
  );

  const totals = useMemo(() => {
    return itemizedVehicles.reduce(
      (acc, item) => {
        acc.fobUsd += item.fobUsd;
        acc.freightUsd += item.landed.freightUsd;
        acc.customsTaxesUsd += item.landed.totalCustomsTaxesUsd;
        acc.portBrokerUsd += item.landed.portAndBrokerUsd;
        acc.landedUsd += item.landed.totalLandedUsd;
        return acc;
      },
      { fobUsd: 0, freightUsd: 0, customsTaxesUsd: 0, portBrokerUsd: 0, landedUsd: 0 }
    );
  }, [itemizedVehicles]);

  const policyNote = useMemo(
    () => getCountryCustomsPolicyNote(country, language),
    [country, language]
  );

  if (!isOpen) return null;

  const triggerMailtoAnchor = (mailtoUrl: string) => {
    const anchor = document.createElement('a');
    anchor.href = mailtoUrl;
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (
      itemizedVehicles.length === 0 ||
      !contactName.trim() ||
      !phone.trim() ||
      !emailOk ||
      !shippingAddress.trim()
    ) {
      setErrorMsg(copy.errorMsg);
      return;
    }

    const payload: PreOrderRequestPayload = {
      contactName: contactName.trim(),
      companyName: companyName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      country: country.trim(),
      shippingAddress: shippingAddress.trim(),
      notes: notes.trim(),
      language,
      totalFobUsd: totals.fobUsd,
      totalEstimatedLandedUsd: totals.landedUsd,
      vehicles: itemizedVehicles.map(({ vehicle, fobUsd, landed }) => ({
        serialNumber: vehicle.serialNumber,
        vin: vehicle.vin,
        brand: translateBrand(vehicle.brand, language),
        model: translateModel(vehicle.model, language),
        year: vehicle.year,
        color: translateColor(vehicle.color, language),
        powertrain: translatePowertrain(vehicle.powertrain, language),
        rawPowertrain: vehicle.rawPowertrain,
        displacementCc: vehicle.displacementCc,
        grade: vehicle.grade,
        fobUsd,
        fobRmb: vehicle.fobPriceRmb,
        estimatedFreightUsd: landed.freightUsd,
        estimatedCustomsTaxesUsd: landed.totalCustomsTaxesUsd + landed.portAndBrokerUsd,
        estimatedLandedUsd: landed.totalLandedUsd,
      })),
    };

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/pre-orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as PreOrderResponsePayload & { error?: string };
      if (!response.ok || !data.ok) {
        setErrorMsg(data.error || copy.errorMsg);
        return;
      }

      setConfirmation(data);
      onOrderConfirmed();

      if (!data.deliveredViaServer && data.mailtoUrl) {
        triggerMailtoAnchor(data.mailtoUrl);
      }
    } catch {
      const subject = `[JECA AUTO Pre-Order] ${itemizedVehicles.length} Vehicle(s) (${country}) - FOB $${totals.fobUsd.toLocaleString()} / Est. Landed $${totals.landedUsd.toLocaleString()} USD`;
      const summaryLines = [
        `JECA AUTO B2B Pre-Order`,
        `Contact Name: ${payload.contactName}`,
        `Company: ${payload.companyName || '—'}`,
        `Phone / WhatsApp: ${payload.phone}`,
        `Email: ${payload.email}`,
        `Destination Country: ${payload.country}`,
        `Shipping Address / Port: ${payload.shippingAddress}`,
        `Notes: ${payload.notes || 'None'}`,
        ``,
        ...itemizedVehicles.map(
          ({ vehicle, fobUsd, landed }, idx) =>
            `${idx + 1}. [${vehicle.serialNumber}] ${vehicle.year} ${translateBrand(vehicle.brand, language)} ${translateModel(vehicle.model, language)} | ${translateMileageLabel(vehicle.mileageLabel, vehicle.mileageKm, vehicle.mileageRecorded, language)} | ${translateColor(vehicle.color, language)} | Grade ${vehicle.grade} | VIN: ${vehicle.vin} | Sales FOB: $${fobUsd.toLocaleString()} | Est. Post-Clearance: $${landed.totalLandedUsd.toLocaleString()} USD${vehicle.chaboshiPcUrl ? ` | Report: ${vehicle.chaboshiPcUrl}` : ''}`
        ),
        ``,
        `Total FOB: $${totals.fobUsd.toLocaleString()} USD`,
        `Total Estimated Post-Clearance (${payload.country}): $${totals.landedUsd.toLocaleString()} USD`,
      ];
      const text = summaryLines.join('\n');
      const mailtoUrl = `mailto:General@jecaauto.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(text)}`;

      setConfirmation({
        ok: true,
        orderId: `JECA-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}`,
        deliveredViaServer: false,
        recipientEmail: 'General@jecaauto.com',
        mailtoUrl,
        emailBodyText: text,
      });
      onOrderConfirmed();
      triggerMailtoAnchor(mailtoUrl);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!confirmation?.emailBodyText) return;
    try {
      await navigator.clipboard.writeText(confirmation.emailBodyText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preorder-modal-title"
    >
      <div className="relative w-full max-w-3xl rounded-xl bg-[#121215] border border-zinc-800 shadow-2xl max-h-[92vh] overflow-y-auto">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-5 bg-[#121215]/95 backdrop-blur border-b border-zinc-800">
          <div className="space-y-1">
            <h2
              id="preorder-modal-title"
              className="font-display text-xl sm:text-2xl font-semibold text-zinc-100"
            >
              {copy.title}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400">{copy.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closeBtn}
            className="w-8 h-8 inline-flex items-center justify-center rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {confirmation ? (
            <div className="py-6 space-y-6">
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-100">
                  <Check className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-semibold text-zinc-100">
                  {copy.successTitle}
                </h3>
                <p className="font-mono text-xs text-zinc-300 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-md">
                  {copy.orderIdLabel}: {confirmation.orderId}
                </p>
                <p className="text-sm text-zinc-300 max-w-lg leading-relaxed">
                  {confirmation.deliveredViaServer
                    ? copy.successServerSent
                    : copy.successMailClient}
                </p>
              </div>

              <pre className="w-full rounded-lg bg-zinc-950 border border-zinc-800 p-4 text-xs font-mono text-zinc-300 whitespace-pre-wrap overflow-x-auto max-h-56">
                {confirmation.emailBodyText}
              </pre>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-zinc-700 text-xs font-medium text-zinc-200 hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? copy.copiedBtn : copy.copySummaryBtn}</span>
                </button>
                <a
                  href={confirmation.mailtoUrl}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-zinc-700 text-xs font-medium text-zinc-200 hover:bg-zinc-800 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{copy.openMailBtn}</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-md bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold transition-colors cursor-pointer"
                >
                  {copy.closeBtn}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Destination Country Customs Selector */}
              <div className="rounded-lg bg-zinc-950 border border-zinc-800 p-4 space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <label
                    htmlFor="preorder-country-select"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-200"
                  >
                    <Globe className="w-4 h-4 text-zinc-400 shrink-0" />
                    <span>{copy.destinationQuickLabel}</span>
                  </label>
                  <select
                    id="preorder-country-select"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="sm:w-64 px-3.5 py-2 rounded-md bg-[#121215] border border-zinc-700 text-sm text-zinc-100 font-medium focus:outline-none focus:border-zinc-400"
                  >
                    {copy.countries.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">{policyNote}</p>
              </div>

              {/* Selected Vehicles Section with Displacement & Landed Estimates */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                    {copy.selectedVehicles} ({itemizedVehicles.length})
                  </h3>
                  <span className="font-mono text-xs sm:text-sm font-semibold text-zinc-200 tabular-nums">
                    {copy.totalFob}: ${totals.fobUsd.toLocaleString()} USD
                  </span>
                </div>

                {itemizedVehicles.length === 0 ? (
                  <div className="rounded-lg bg-zinc-950 border border-zinc-800 p-5 text-center text-sm text-zinc-400">
                    {copy.emptyNotice}
                  </div>
                ) : (
                  <div className="divide-y divide-zinc-800/80 rounded-lg border border-zinc-800 bg-zinc-950 max-h-60 overflow-y-auto">
                    {itemizedVehicles.map(({ vehicle, fobUsd, landed }) => (
                      <div
                        key={vehicle.id}
                        className="flex items-center justify-between gap-3 p-3 sm:px-4"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            key={vehicle.imageUrl}
                            src={vehicle.imageUrl}
                            alt={translateModel(vehicle.model, language)}
                            referrerPolicy="no-referrer"
                            onError={(ev) => {
                              const target = ev.currentTarget;
                              if (target.dataset.fallbackApplied === '1') return;
                              target.dataset.fallbackApplied = '1';
                              target.src = vehicle.fallbackImageUrl;
                            }}
                            className="w-16 h-12 rounded object-cover bg-zinc-900 shrink-0 border border-zinc-800"
                          />
                          <div className="min-w-0 space-y-0.5">
                            <p className="text-sm font-medium text-zinc-100 truncate">
                              {vehicle.year} {translateBrand(vehicle.brand, language)}{' '}
                              {translateModel(vehicle.model, language)}
                            </p>
                            <p className="text-xs font-mono text-zinc-300 truncate">
                              {translateMileageLabel(
                                vehicle.mileageLabel,
                                vehicle.mileageKm,
                                vehicle.mileageRecorded,
                                language
                              )}{' '}
                              · {translateColor(vehicle.color, language)} · {gradePrefix}{' '}
                              {vehicle.grade}
                            </p>
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-mono text-zinc-500">
                              <span>#{vehicle.serialNumber}</span>
                              <span aria-hidden="true">·</span>
                              <span className="truncate max-w-[180px] sm:max-w-[260px]">
                                VIN: {vehicle.vin}
                              </span>
                              {(vehicle.vinType?.toUpperCase().includes('TEM') ||
                                vehicle.vin.toUpperCase().startsWith('TEM')) && (
                                <span className="text-zinc-400">({copy.tempVinNote})</span>
                              )}
                              {vehicle.chaboshiPcUrl ? (
                                <a
                                  href={vehicle.chaboshiPcUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-zinc-300 underline decoration-zinc-600 underline-offset-2 hover:text-white"
                                >
                                  <span>{copy.reportLinkLabel}</span>
                                  <ExternalLink className="w-2.5 h-2.5" aria-hidden="true" />
                                </a>
                              ) : (
                                <span className="text-zinc-500">· {copy.pendingInspection}</span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <div className="text-right">
                            <span className="block font-mono text-xs text-zinc-400 tabular-nums">
                              FOB ${fobUsd.toLocaleString()}
                            </span>
                            <span className="block font-mono text-xs sm:text-sm font-semibold text-white tabular-nums">
                              {copy.unitLandedPrefix}: ${landed.totalLandedUsd.toLocaleString()}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveVehicle(vehicle.id)}
                            aria-label={`${copy.removeVehicle} ${vehicle.serialNumber}`}
                            className="p-1.5 rounded text-zinc-400 hover:text-red-300 hover:bg-zinc-900 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Post-Clearance Landed Cost Breakdown Summary */}
                {itemizedVehicles.length > 0 && (
                  <div className="rounded-lg bg-zinc-950 border border-zinc-800 p-4 space-y-2.5">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                      {copy.landedSectionTitle} ({country})
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1.5 text-xs">
                      <div className="flex items-center justify-between text-zinc-400">
                        <span>{copy.fobSubtotalLabel}</span>
                        <span className="font-mono tabular-nums text-zinc-200">
                          ${totals.fobUsd.toLocaleString()} USD
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-zinc-400">
                        <span>{copy.freightLabel}</span>
                        <span className="font-mono tabular-nums text-zinc-200">
                          +${totals.freightUsd.toLocaleString()} USD
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-zinc-400">
                        <span>{copy.dutiesAndTaxesLabel}</span>
                        <span className="font-mono tabular-nums text-zinc-200">
                          +${totals.customsTaxesUsd.toLocaleString()} USD
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-zinc-400">
                        <span>{copy.portBrokerLabel}</span>
                        <span className="font-mono tabular-nums text-zinc-200">
                          +${totals.portBrokerUsd.toLocaleString()} USD
                        </span>
                      </div>
                    </div>
                    <div className="pt-2.5 border-t border-zinc-800 flex items-center justify-between">
                      <span className="text-xs sm:text-sm font-semibold text-zinc-200">
                        {copy.totalLandedLabel}
                      </span>
                      <span className="font-mono text-base sm:text-lg font-semibold text-white tabular-nums">
                        ${totals.landedUsd.toLocaleString()} USD
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-500 leading-relaxed">
                      {copy.landedDisclaimer}
                    </p>
                  </div>
                )}
              </div>

              {/* Contact & Shipping Form */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-zinc-800">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                    {copy.contactName}
                  </label>
                  <input
                    required
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md bg-zinc-950 border border-zinc-800 text-sm text-zinc-100 focus:outline-none focus:border-zinc-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                    {copy.companyName}
                  </label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md bg-zinc-950 border border-zinc-800 text-sm text-zinc-100 focus:outline-none focus:border-zinc-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                    {copy.phone}
                  </label>
                  <input
                    required
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+52 / +502 / +506 / +507..."
                    className="w-full px-3.5 py-2.5 rounded-md bg-zinc-950 border border-zinc-800 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                    {copy.email}
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md bg-zinc-950 border border-zinc-800 text-sm text-zinc-100 focus:outline-none focus:border-zinc-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                    {copy.shippingAddress}
                  </label>
                  <input
                    required
                    type="text"
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder="Street, City, Destination Port"
                    className="w-full px-3.5 py-2.5 rounded-md bg-zinc-950 border border-zinc-800 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                  {copy.notes}
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-md bg-zinc-950 border border-zinc-800 text-sm text-zinc-100 focus:outline-none focus:border-zinc-500"
                />
              </div>

              {errorMsg && (
                <div className="rounded-md bg-red-950/40 border border-red-900/70 px-3.5 py-2.5 text-xs text-red-200">
                  {errorMsg}
                </div>
              )}

              <div className="pt-3 border-t border-zinc-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <span className="text-xs font-mono text-zinc-400">
                  → General@jecaauto.com
                </span>
                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 rounded-md border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {copy.closeBtn}
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting || itemizedVehicles.length === 0}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isSubmitting ? copy.sendingBtn : copy.confirmBtn}</span>
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
