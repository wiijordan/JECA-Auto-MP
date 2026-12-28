import {
  ArrowRight,
  Check,
  FileSpreadsheet,
  Gauge,
  Plus,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { VehicleSpecsView } from './VehicleSpecsView';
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
import { translateColor } from '../i18n/vehicleTranslator';
import { formatDisplacementLabel } from '../services/customsEstimator';
import { convertRmbToUsdCeil100 } from '../services/exchangeRate';
import { BUNDLED_DRIVE_IMAGES } from '../data/driveCacheSeed';
import { Language, UsedVehicle, VehicleModel } from '../types';
import { handleVehicleImageError } from '../utils/imageFallback';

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
  onOpenPreOrder,
  onRequestSourcing,
  onClose,
}: ModelDetailModalProps) {
  const [availableUnits, setAvailableUnits] = useState<UsedVehicle[]>([]);
  const [isLoadingUnits, setIsLoadingUnits] = useState(false);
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
    if (!model) {
      setAvailableUnits([]);
      return;
    }

    let cancelled = false;
    setIsLoadingUnits(true);
    setAvailableUnits([]);

    fetch(`/api/models/${encodeURIComponent(model.id)}/vehicles`, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload: { vehicles?: UsedVehicle[] } | null) => {
        if (!cancelled && Array.isArray(payload?.vehicles)) {
          setAvailableUnits(payload.vehicles);
        }
      })
      .catch(() => {
        if (!cancelled) setAvailableUnits([]);
      })
      .finally(() => {
        if (!cancelled) setIsLoadingUnits(false);
      });

    return () => {
      cancelled = true;
    };
  }, [model]);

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

  const selectedUnitsInModal = availableUnits.filter((u) =>
    selectedVehicleIds.includes(u.id)
  ).length;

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

          {/* Reserved Specific Available Vehicles List (indexed by modelId) */}
          <section className="space-y-3 pt-5 border-t border-zinc-800/80">
            <div className="flex items-center justify-between gap-3">
              <div className="space-y-0.5">
                <h3 className="font-display text-base sm:text-lg font-semibold text-zinc-100">
                  {copy.modal.availableUnitsTitle}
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
                  <span>
                    {copy.modal.openPreOrderBtn} ({selectedUnitsInModal})
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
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
              <div className="rounded-lg border border-zinc-800/80 divide-y divide-zinc-800/70 overflow-hidden bg-zinc-950/50">
                {availableUnits.map((unit) => {
                  const isSelected = selectedVehicleIds.includes(unit.id);
                  const unitFobUsd = convertRmbToUsdCeil100(unit.fobPriceRmb, cnyToUsd);
                  return (
                    <div
                      key={unit.id}
                      className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-zinc-300">
                          <span className="font-mono font-medium text-zinc-100">
                            {copy.modal.serialShort}: {unit.serialNumber}
                          </span>
                          <span aria-hidden="true" className="text-zinc-600">
                            ·
                          </span>
                          <span className="font-mono tabular-nums">{unit.year}</span>
                          <span aria-hidden="true" className="text-zinc-600">
                            ·
                          </span>
                          <span>
                            {gradePrefix} {unit.grade}
                          </span>
                          <span aria-hidden="true" className="text-zinc-600">
                            ·
                          </span>
                          <span>{translateColor(unit.color, language)}</span>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-zinc-500">
                          <span className="font-mono break-all">
                            {copy.modal.vinShort}: {unit.vin}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {copy.modal.mileageShort}:{' '}
                            {unit.mileageRecorded
                              ? `${unit.mileageKm.toLocaleString()} km`
                              : '—'}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                        <div className="text-left sm:text-right">
                          <span className="block text-[10px] text-zinc-500">
                            {copy.modal.fobShort} (USD)
                          </span>
                          <span className="font-mono tabular-nums text-sm font-semibold text-white">
                            ${unitFobUsd.toLocaleString()}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onToggleVehicleSelection(unit)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-zinc-100 text-zinc-950 hover:bg-white'
                              : 'border border-zinc-700 text-zinc-200 hover:border-zinc-500 hover:text-white'
                          }`}
                        >
                          {isSelected ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <Plus className="w-3.5 h-3.5" />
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
