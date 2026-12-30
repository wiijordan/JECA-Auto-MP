import {
  ArrowRight,
  Check,
  ExternalLink,
  FileSpreadsheet,
  Gauge,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BUNDLED_AVAILABLE_VEHICLES_BY_MODEL } from '../data/availableVehiclesData';
import { BUNDLED_DRIVE_IMAGES } from '../data/driveCacheSeed';
import {
  formatRawPowertrainLabel,
  getBrandMeta,
  getLocalizedKeyFeatures,
  translateMileageRange,
  translateModelTitle,
  translateTrimDetail,
  translateYearRange,
} from '../i18n/modelTranslator';
import { TranslationContent } from '../i18n/translations';
import { translateColor, translateMileageLabel } from '../i18n/vehicleTranslator';
import { formatDisplacementLabel } from '../services/customsEstimator';
import { convertRmbToUsdCeil100 } from '../services/exchangeRate';
import { Language, UsedVehicle, VehicleModel } from '../types';
import { handleVehicleImageError } from '../utils/imageFallback';
import { VehicleSpecsView } from './VehicleSpecsView';

interface ModelDetailModalProps {
  model: VehicleModel | null;
  imageUrl: string;
  directDriveFallbackUrl?: string;
  language: Language;
  cnyToUsd: number;
  copy: TranslationContent['usedCars']['models'];
  gradePrefix: string;
  selectedVehicleIds: string[];
  onToggleVehicleSelection: (vehicle: UsedVehicle) => void;
  onSetUnitsBatchSelected?: (units: UsedVehicle[], select: boolean) => void;
  onOpenPreOrder: () => void;
  onRequestSourcing: (model: VehicleModel, refFobUsd: number) => void;
  onClose: () => void;
}

export function ModelDetailModal({
  model,
  imageUrl,
  directDriveFallbackUrl,
  language,
  cnyToUsd,
  copy,
  gradePrefix,
  selectedVehicleIds,
  onToggleVehicleSelection,
  onSetUnitsBatchSelected,
  onOpenPreOrder,
  onRequestSourcing,
  onClose,
}: ModelDetailModalProps) {
  const [availableUnits, setAvailableUnits] = useState<UsedVehicle[]>(() =>
    model ? (BUNDLED_AVAILABLE_VEHICLES_BY_MODEL[model.id] ?? []) : []
  );
  const [isLoadingUnits, setIsLoadingUnits] = useState(false);
  const [colorFilter, setColorFilter] = useState<string>('all');
  const [showSpecs, setShowSpecs] = useState(false);

  useEffect(() => {
    if (!model) return;
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [model, onClose]);

  useEffect(() => {
    setShowSpecs(false);
    setColorFilter('all');
    if (!model) {
      setAvailableUnits([]);
      setIsLoadingUnits(false);
      return;
    }

    const seededUnits = BUNDLED_AVAILABLE_VEHICLES_BY_MODEL[model.id] ?? [];
    setAvailableUnits(seededUnits);
    setIsLoadingUnits(seededUnits.length === 0);

    let cancelled = false;
    fetch(`/api/models/${encodeURIComponent(model.id)}/vehicles`, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload: { vehicles?: UsedVehicle[] } | null) => {
        if (!cancelled && Array.isArray(payload?.vehicles)) {
          if (payload.vehicles.length > 0 || seededUnits.length === 0) {
            setAvailableUnits(payload.vehicles);
          }
        }
      })
      .catch(() => {
        // Keep bundled fallback units when API is unavailable
      })
      .finally(() => {
        if (!cancelled) setIsLoadingUnits(false);
      });

    return () => {
      cancelled = true;
    };
  }, [model]);

  const colorOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const u of availableUnits) {
      const key = u.color?.trim() || '—';
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return Array.from(counts.entries()).map(([color, count]) => ({ color, count }));
  }, [availableUnits]);

  const filteredUnits = useMemo(() => {
    if (colorFilter === 'all') return availableUnits;
    return availableUnits.filter((u) => (u.color?.trim() || '—') === colorFilter);
  }, [availableUnits, colorFilter]);

  if (!model) return null;

  const brandMeta = getBrandMeta(model.brandKey);
  const brandLabel = brandMeta?.names[language] ?? model.brandDisplay;
  const modelTitle = translateModelTitle(model.modelZh, model.modelEn, language);
  const trimLabel = translateTrimDetail(model.trimDetail, language);
  const yearLabel = translateYearRange(model.yearRange, language);
  const mileageLabel = translateMileageRange(model.mileageRange, language);
  const powertrainLabel = formatRawPowertrainLabel(model.rawPowertrain, language);
  const dispLabel = formatDisplacementLabel(model.rawPowertrain, model.displacementCc);

  // Reference FOB USD computed dynamically from FX rate if RMB exists, otherwise CSV USD reference
  const refFobUsd =
    model.fobRefRmb > 0
      ? convertRmbToUsdCeil100(model.fobRefRmb, cnyToUsd)
      : model.fobRefUsd;

  const { keyFeatures } = model;
  const localizedFeatures = getLocalizedKeyFeatures(keyFeatures, language, model);
  const {
    summary: summaryText,
    comfort: comfortItems,
    performance: performanceItems,
    safetyTech: safetyItems,
  } = localizedFeatures;

  const hasFeatures =
    Boolean(summaryText) ||
    comfortItems.length > 0 ||
    performanceItems.length > 0 ||
    safetyItems.length > 0;

  const enrichUnitForCart = (unit: UsedVehicle): UsedVehicle => ({
    ...unit,
    imageUrl: imageUrl || unit.imageUrl || model.fallbackImageUrl,
    fallbackImageUrl: model.fallbackImageUrl || unit.fallbackImageUrl,
  });

  const selectedUnitsInModal = availableUnits.filter((u) =>
    selectedVehicleIds.includes(u.id)
  ).length;

  const allVisibleSelected =
    filteredUnits.length > 0 &&
    filteredUnits.every((u) => selectedVehicleIds.includes(u.id));

  const handleBatchToggleVisible = () => {
    const nextSelect = !allVisibleSelected;
    if (onSetUnitsBatchSelected) {
      onSetUnitsBatchSelected(
        filteredUnits.map((u) => enrichUnitForCart(u)),
        nextSelect
      );
      return;
    }
    for (const unit of filteredUnits) {
      const currentlySelected = selectedVehicleIds.includes(unit.id);
      if (currentlySelected !== nextSelect) {
        onToggleVehicleSelection(enrichUnitForCart(unit));
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="model-detail-title"
      onClick={(ev) => {
        if (ev.target === ev.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl rounded-xl bg-[#121215] border border-zinc-800 overflow-hidden shadow-2xl max-h-[92vh] flex flex-col">
        {/* Hero Image Header */}
        <div
          className={`relative bg-zinc-950 shrink-0 overflow-hidden transition-[height] duration-200 ${
            showSpecs ? 'h-36 sm:h-40' : 'h-56 sm:h-72'
          }`}
        >
          <img
            key={imageUrl}
            src={imageUrl}
            alt={`${brandLabel} ${modelTitle}`}
            referrerPolicy="no-referrer"
            onError={(ev) =>
              handleVehicleImageError(
                ev,
                directDriveFallbackUrl,
                model.fallbackImageUrl,
                BUNDLED_DRIVE_IMAGES[model.id]
                  ? `${BUNDLED_DRIVE_IMAGES[model.id].staticUrl}?v=${BUNDLED_DRIVE_IMAGES[model.id].hash.slice(0, 8)}`
                  : undefined
              )
            }
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121215] via-black/45 to-black/15" />

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.modal.close}
            className="absolute top-4 right-4 w-9 h-9 inline-flex items-center justify-center rounded-md bg-black/75 border border-zinc-700 text-zinc-200 hover:text-white hover:border-zinc-500 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="absolute bottom-3.5 left-5 right-5 sm:left-7 sm:right-7 flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3">
            <div className="space-y-1 min-w-0 pr-10 sm:pr-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-300">
                {brandMeta && (
                  <img
                    src={brandMeta.logoPath}
                    alt={brandMeta.label}
                    className="h-4 w-auto max-w-[44px] object-contain opacity-95"
                  />
                )}
                <span className="font-medium text-zinc-200">{brandLabel}</span>
                <span aria-hidden="true" className="text-zinc-500">
                  ·
                </span>
                <span className="font-mono text-zinc-300">{model.id}</span>
              </div>
              <h2
                id="model-detail-title"
                className={`font-display font-semibold text-white tracking-tight truncate ${
                  showSpecs ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'
                }`}
              >
                {modelTitle}
              </h2>
              {!showSpecs && (
                <p className="text-xs sm:text-sm text-zinc-300/90 line-clamp-2">{trimLabel}</p>
              )}
            </div>

            <div className="sm:text-right shrink-0">
              <span className="block text-[11px] text-zinc-400">
                {copy.modal.refFobUsdLabel}
              </span>
              <span
                className={`font-mono tabular-nums font-semibold text-white ${
                  showSpecs ? 'text-lg sm:text-xl' : 'text-2xl'
                }`}
              >
                ${refFobUsd.toLocaleString()} USD
              </span>
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-7">
          {showSpecs ? (
            <VehicleSpecsView
              modelId={model.id}
              modelTitle={`${brandLabel} ${modelTitle}`}
              language={language}
              copy={copy.specs}
              onBack={() => setShowSpecs(false)}
            />
          ) : (
            <>
              {/* Core Reference Specs Row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-6 border-b border-zinc-800/80">
                <div>
                  <span className="block text-[11px] text-zinc-500">{copy.modal.yearRangeLabel}</span>
                  <span className="font-mono tabular-nums text-sm font-medium text-zinc-100">
                    {yearLabel}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] text-zinc-500">
                    {copy.modal.mileageRangeLabel}
                  </span>
                  <span className="font-mono tabular-nums text-sm font-medium text-zinc-100">
                    {mileageLabel}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] text-zinc-500">
                    {copy.modal.powertrainLabel}
                  </span>
                  <span className="text-sm font-medium text-zinc-100">
                    {powertrainLabel}
                    {model.rawPowertrain !== 'BEV' && model.displacementCc > 0 && (
                      <span className="block font-mono text-xs text-zinc-400">{dispLabel}</span>
                    )}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] text-zinc-500">
                    {copy.modal.refFobRmbLabel}
                  </span>
                  <span className="font-mono tabular-nums text-sm font-medium text-zinc-200">
                    {model.fobRefRmb > 0 ? `¥${model.fobRefRmb.toLocaleString()} CNY` : '—'}
                  </span>
                </div>
              </div>

              {/* Key Features Section */}
              <section className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold text-zinc-100">
                    {copy.modal.keyFeaturesTitle}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowSpecs(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-zinc-700 bg-zinc-900/90 hover:bg-zinc-100 hover:border-zinc-100 hover:text-zinc-950 text-xs font-medium text-zinc-100 transition-colors cursor-pointer shrink-0"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copy.specs.viewSpecsLink}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

            {!hasFeatures ? (
              <p className="text-sm text-zinc-400">{copy.modal.noFeaturesNotice}</p>
            ) : (
              <>
                {summaryText && (
                  <div className="rounded-lg bg-zinc-950/70 border border-zinc-800/80 p-4 space-y-1">
                    <span className="block text-[11px] font-mono tracking-wider text-zinc-500 uppercase">
                      {copy.modal.summaryLabel}
                    </span>
                    <p className="text-sm text-zinc-200 leading-relaxed">{summaryText}</p>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="rounded-lg bg-zinc-950/50 border border-zinc-800/70 p-4 space-y-3">
                    <div className="flex items-center gap-2 text-zinc-200">
                      <Sparkles className="w-4 h-4 text-zinc-400 shrink-0" aria-hidden="true" />
                      <h4 className="text-xs font-semibold tracking-wide">
                        {copy.modal.comfortLabel}
                      </h4>
                    </div>
                    <ul className="space-y-2 text-xs text-zinc-300 leading-relaxed">
                      {comfortItems.map((item, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span className="font-mono text-zinc-500 shrink-0">{idx + 1}.</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-lg bg-zinc-950/50 border border-zinc-800/70 p-4 space-y-3">
                    <div className="flex items-center gap-2 text-zinc-200">
                      <Gauge className="w-4 h-4 text-zinc-400 shrink-0" aria-hidden="true" />
                      <h4 className="text-xs font-semibold tracking-wide">
                        {copy.modal.performanceLabel}
                      </h4>
                    </div>
                    <ul className="space-y-2 text-xs text-zinc-300 leading-relaxed">
                      {performanceItems.map((item, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span className="font-mono text-zinc-500 shrink-0">{idx + 1}.</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-lg bg-zinc-950/50 border border-zinc-800/70 p-4 space-y-3">
                    <div className="flex items-center gap-2 text-zinc-200">
                      <ShieldCheck className="w-4 h-4 text-zinc-400 shrink-0" aria-hidden="true" />
                      <h4 className="text-xs font-semibold tracking-wide">
                        {copy.modal.safetyTechLabel}
                      </h4>
                    </div>
                    <ul className="space-y-2 text-xs text-zinc-300 leading-relaxed">
                      {safetyItems.map((item, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span className="font-mono text-zinc-500 shrink-0">{idx + 1}.</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            )}
          </section>

          {/* Specific Available Vehicles List (grouped by modelId, omitting repeated model specs) */}
          <section className="space-y-3.5 pt-5 border-t border-zinc-800/80">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5">
                <h3 className="font-display text-base sm:text-lg font-semibold text-zinc-100">
                  {copy.modal.availableUnitsTitle}
                  {availableUnits.length > 0 && (
                    <span className="ml-2 font-mono text-sm font-medium text-emerald-400 tabular-nums">
                      ({availableUnits.length})
                    </span>
                  )}
                </h3>
                <p className="text-xs font-mono text-zinc-500">
                  {copy.modal.modelIdLabel}: {model.id}
                </p>
              </div>
              {selectedUnitsInModal > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenPreOrder();
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold transition-colors cursor-pointer shrink-0"
                >
                  <ShoppingCart className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {copy.modal.openPreOrderBtn} ({selectedUnitsInModal})
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            {isLoadingUnits ? (
              <p className="text-xs text-zinc-400 py-4">{copy.modal.availableUnitsLoading}</p>
            ) : availableUnits.length === 0 ? (
              <div className="rounded-lg bg-zinc-950/60 border border-zinc-800/80 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-zinc-200">
                    {copy.modal.availableUnitsEmpty}
                  </p>
                  <p className="text-xs text-zinc-400 leading-relaxed max-w-xl">
                    {copy.modal.availableUnitsHint}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onRequestSourcing(model, refFobUsd)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{copy.modal.requestSourcingBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {/* Color filter & batch selection toolbar for multi-unit inventory */}
                {availableUnits.length > 1 && (
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {colorOptions.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() => setColorFilter('all')}
                            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                              colorFilter === 'all'
                                ? 'bg-zinc-100 text-zinc-950 font-semibold'
                                : 'bg-zinc-950 border border-zinc-800 text-zinc-300 hover:border-zinc-600'
                            }`}
                          >
                            {copy.modal.allColorsLabel} ({availableUnits.length})
                          </button>
                          {colorOptions.map(({ color, count }) => {
                            const active = colorFilter === color;
                            return (
                              <button
                                key={color}
                                type="button"
                                onClick={() => setColorFilter(active ? 'all' : color)}
                                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                                  active
                                    ? 'bg-zinc-100 text-zinc-950 font-semibold'
                                    : 'bg-zinc-950 border border-zinc-800 text-zinc-300 hover:border-zinc-600'
                                }`}
                              >
                                {translateColor(color, language)} ({count})
                              </button>
                            );
                          })}
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleBatchToggleVisible}
                      className="px-3 py-1 rounded-md border border-zinc-700 bg-zinc-900/80 hover:border-zinc-500 text-xs font-medium text-zinc-200 transition-colors cursor-pointer shrink-0"
                    >
                      {allVisibleSelected
                        ? `${copy.modal.clearVisibleBtn} (${filteredUnits.length})`
                        : `${copy.modal.selectAllVisibleBtn} (${filteredUnits.length})`}
                    </button>
                  </div>
                )}

                <div className="rounded-lg border border-zinc-800/80 divide-y divide-zinc-800/70 overflow-hidden bg-zinc-950/50">
                  {filteredUnits.map((unit) => {
                    const isSelected = selectedVehicleIds.includes(unit.id);
                    const unitFobUsd = convertRmbToUsdCeil100(unit.fobPriceRmb, cnyToUsd);
                    const isTempVin =
                      Boolean(unit.vinType?.toUpperCase().includes('TEM')) ||
                      unit.vin.toUpperCase().startsWith('TEM');
                    const unitMileage = translateMileageLabel(
                      unit.mileageLabel,
                      unit.mileageKm,
                      unit.mileageRecorded,
                      language
                    );

                    return (
                      <div
                        key={unit.id}
                        className={`p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                          isSelected ? 'bg-zinc-900/60' : 'hover:bg-zinc-900/30'
                        }`}
                      >
                        {/* Left: Condition, Inspection & Unit-Only Specs (repeated model info omitted) */}
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                            <span className="inline-flex items-center px-2 py-0.5 rounded border border-emerald-500/35 bg-emerald-950/40 text-xs font-semibold text-emerald-300">
                              {copy.modal.conditionLabel}: {gradePrefix} {unit.grade}
                            </span>

                            {unit.chaboshiPcUrl ? (
                              <a
                                href={unit.chaboshiPcUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-medium text-zinc-200 underline decoration-zinc-600 underline-offset-2 hover:text-white hover:decoration-zinc-300 transition-colors"
                              >
                                <span>{copy.modal.reportLinkLabel}</span>
                                <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                              </a>
                            ) : (
                              <span className="text-xs text-zinc-400">
                                {copy.modal.pendingInspection}
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-zinc-200">
                            <span className="font-mono tabular-nums font-medium">{unit.year}</span>
                            <span aria-hidden="true" className="text-zinc-600">
                              ·
                            </span>
                            <span className="font-mono tabular-nums">{unitMileage}</span>
                            <span aria-hidden="true" className="text-zinc-600">
                              ·
                            </span>
                            <span>{translateColor(unit.color, language)}</span>
                          </div>

                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-mono text-zinc-500">
                            <span>#{unit.serialNumber}</span>
                            <span aria-hidden="true">·</span>
                            <span className="break-all">
                              {copy.modal.vinShort}: {unit.vin}
                            </span>
                            {isTempVin && (
                              <span className="text-zinc-400">({copy.modal.tempVinNote})</span>
                            )}
                          </div>
                        </div>

                        {/* Right: Prominent Sales FOB (USD) + Add to Cart Toggle */}
                        <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-5 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-zinc-800/60">
                          <div className="text-left sm:text-right">
                            <span className="block text-[11px] text-zinc-400">
                              {copy.modal.salesFobUsdLabel}
                            </span>
                            <span className="font-mono tabular-nums text-lg font-bold text-white leading-tight">
                              ${unitFobUsd.toLocaleString()}
                              <span className="ml-1 text-xs font-normal text-zinc-400">USD</span>
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => onToggleVehicleSelection(enrichUnitForCart(unit))}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-md text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                              isSelected
                                ? 'bg-zinc-100 text-zinc-950 hover:bg-white'
                                : 'border border-zinc-600 bg-zinc-900/90 text-zinc-100 hover:border-zinc-300 hover:bg-zinc-800'
                            }`}
                          >
                            {isSelected ? (
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            ) : (
                              <ShoppingCart className="w-3.5 h-3.5" aria-hidden="true" />
                            )}
                            <span>
                              {isSelected ? copy.modal.selectedUnitBtn : copy.modal.selectUnitBtn}
                            </span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </section>

              {/* Reference Price Note inside Modal */}
              <p className="text-xs text-zinc-400 pt-2 border-t border-zinc-800/60">
                <span className="font-semibold text-zinc-200">{copy.referencePriceNotice}</span>{' '}
                {copy.referencePriceNoteDetail}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
