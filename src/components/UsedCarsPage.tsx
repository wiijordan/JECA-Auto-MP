import {
  ArrowRight,
  RefreshCw,
  RotateCcw,
  Search,
  ShoppingBag,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BUNDLED_AVAILABLE_VEHICLES_BY_MODEL } from '../data/availableVehiclesData';
import { BUNDLED_DRIVE_IMAGES } from '../data/driveCacheSeed';
import {
  buildVehicleModels,
  INITIAL_VEHICLE_MODELS,
  OFFICIAL_KEY_FEATURES_CSV,
  OFFICIAL_MODELS_CSV,
} from '../data/vehicleModelsData';
import {
  BRAND_DEFINITIONS,
  formatRawPowertrainLabel,
  getBrandMeta,
  translateMileageRange,
  translateModelTitle,
  translateTrimDetail,
  translateYearRange,
} from '../i18n/modelTranslator';
import { TranslationContent } from '../i18n/translations';
import { formatDisplacementLabel } from '../services/customsEstimator';
import {
  getMsUntilNextDailyRefresh,
  hasMissedScheduledRefresh,
  initializeSlotIfUnset,
  markDailyRefreshCompleted,
} from '../services/dailySchedule';
import {
  convertRmbToUsdCeil100,
  ExchangeRateState,
  fetchLiveCnyToUsdRate,
} from '../services/exchangeRate';
import { resolveDriveFolderAssetsByKeys } from '../services/googleDrive';
import {
  InquiryContext,
  Language,
  PriceRangeId,
  RawPowertrainType,
  UsedVehicle,
  VehicleModel,
} from '../types';
import { handleVehicleImageError } from '../utils/imageFallback';
import { ModelDetailModal } from './ModelDetailModal';
import { PreOrderModal } from './PreOrderModal';

interface UsedCarsPageProps {
  language: Language;
  copy: TranslationContent['usedCars'];
  onOpenInquiry: (context: InquiryContext) => void;
}

const POWERTRAIN_ORDER: RawPowertrainType[] = ['ICE', 'HEV', 'PHEV', 'REEV', 'BEV'];
const CART_STORAGE_KEY = 'jeca_inquiry_cart_v1';

function loadSavedCart(): Record<string, UsedVehicle> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, UsedVehicle>;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const valid: Record<string, UsedVehicle> = {};
    for (const [key, item] of Object.entries(parsed)) {
      if (
        item &&
        typeof item === 'object' &&
        typeof item.id === 'string' &&
        typeof item.modelId === 'string' &&
        typeof item.vin === 'string' &&
        typeof item.fobPriceRmb === 'number'
      ) {
        valid[key] = item;
      }
    }
    return valid;
  } catch {
    return {};
  }
}

export function UsedCarsPage({ language, copy, onOpenInquiry }: UsedCarsPageProps) {
  const modelCopy = copy.models;

  const [models, setModels] = useState<VehicleModel[]>(INITIAL_VEHICLE_MODELS);
  const [activeModel, setActiveModel] = useState<VehicleModel | null>(null);

  // Persisted multi-vehicle inquiry cart state
  const [selectedVehiclesMap, setSelectedVehiclesMap] = useState<Record<string, UsedVehicle>>(
    loadSavedCart
  );
  const [isPreOrderOpen, setIsPreOrderOpen] = useState(false);

  // Per-model in-stock sellable unit counts (seeded synchronously from bundled DB, updated from /api/inventory)
  const [availableCountsByModelId, setAvailableCountsByModelId] = useState<Record<string, number>>(
    () =>
      Object.fromEntries(
        Object.entries(BUNDLED_AVAILABLE_VEHICLES_BY_MODEL).map(([modelId, units]) => [
          modelId,
          units.length,
        ])
      )
  );

  useEffect(() => {
    try {
      if (Object.keys(selectedVehiclesMap).length === 0) {
        window.localStorage.removeItem(CART_STORAGE_KEY);
      } else {
        window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(selectedVehiclesMap));
      }
    } catch {
      // Ignore storage quota / privacy mode restrictions
    }
  }, [selectedVehiclesMap]);

  // Seeded synchronously from bundled /public/drive-cache/ for instant, offline-safe production display;
  // server /api/inventory overlays newer URLs only when Google Drive content actually changes.
  const [driveImageOverrides, setDriveImageOverrides] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      Object.entries(BUNDLED_DRIVE_IMAGES).map(([id, entry]) => [
        id,
        `${entry.staticUrl}?v=${entry.hash.slice(0, 8)}`,
      ])
    )
  );
  const [driveDirectImageOverrides, setDriveDirectImageOverrides] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      Object.entries(BUNDLED_DRIVE_IMAGES).map(([id, entry]) => [id, entry.directFallbackUrl])
    )
  );
  const [driveIndexHydrated, setDriveIndexHydrated] = useState(
    () => Object.keys(BUNDLED_DRIVE_IMAGES).length > 0
  );

  const [fxRate, setFxRate] = useState<ExchangeRateState>({
    cnyToUsd: 0.138,
    usdToCny: 7.2464,
    source: 'fallback',
    updatedAt: '',
  });
  const [isLoadingFx, setIsLoadingFx] = useState(false);
  const [isRefreshingCatalog, setIsRefreshingCatalog] = useState(false);

  // Model Filters: Brand Logo Bar + Powertrain + Price Range + Model Selector + Search
  const [selectedBrandKey, setSelectedBrandKey] = useState<string>('all');
  const [selectedPowertrain, setSelectedPowertrain] = useState<'all' | RawPowertrainType>('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState<PriceRangeId>('all');
  const [selectedModelId, setSelectedModelId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const refreshFxRate = async () => {
    setIsLoadingFx(true);
    try {
      const rate = await fetchLiveCnyToUsdRate();
      setFxRate(rate);
    } finally {
      setIsLoadingFx(false);
    }
  };

  const applyServerSnapshot = (payload: {
    modelsCsvText?: string | null;
    keyFeaturesCsvText?: string | null;
    driveImages?: Record<string, string>;
    driveImageDirectUrls?: Record<string, string>;
    availableCountsByModelId?: Record<string, number>;
  } | null) => {
    if (!payload) return false;
    if (payload.modelsCsvText || payload.keyFeaturesCsvText) {
      const rebuilt = buildVehicleModels(
        payload.modelsCsvText || OFFICIAL_MODELS_CSV,
        payload.keyFeaturesCsvText || OFFICIAL_KEY_FEATURES_CSV
      );
      if (rebuilt.length > 0) {
        setModels(rebuilt);
      }
    }
    if (
      payload.availableCountsByModelId &&
      typeof payload.availableCountsByModelId === 'object' &&
      Object.keys(payload.availableCountsByModelId).length > 0
    ) {
      setAvailableCountsByModelId(payload.availableCountsByModelId);
    }
    const hasImages = Boolean(payload.driveImages && Object.keys(payload.driveImages).length > 0);
    if (hasImages && payload.driveImages) {
      setDriveImageOverrides((prev) => ({ ...prev, ...payload.driveImages }));
    }
    if (payload.driveImageDirectUrls && Object.keys(payload.driveImageDirectUrls).length > 0) {
      setDriveDirectImageOverrides((prev) => ({ ...prev, ...payload.driveImageDirectUrls }));
    }
    return hasImages;
  };

  const runCatalogRefresh = async () => {
    setIsRefreshingCatalog(true);
    try {
      const fxPromise = refreshFxRate();
      let nextModels = models;
      let gotDriveImages = false;

      try {
        const res = await fetch('/api/inventory/refresh', {
          method: 'POST',
          cache: 'no-store',
        });
        if (res.ok) {
          const payload = (await res.json()) as {
            modelsCsvText?: string | null;
            keyFeaturesCsvText?: string | null;
            driveImages?: Record<string, string>;
            driveImageDirectUrls?: Record<string, string>;
            availableCountsByModelId?: Record<string, number>;
          };
          gotDriveImages = applyServerSnapshot(payload);
          if (payload.modelsCsvText || payload.keyFeaturesCsvText) {
            const rebuilt = buildVehicleModels(
              payload.modelsCsvText || OFFICIAL_MODELS_CSV,
              payload.keyFeaturesCsvText || OFFICIAL_KEY_FEATURES_CSV
            );
            if (rebuilt.length > 0) nextModels = rebuilt;
          }
        }
      } catch {
        // Retain current catalog if server refresh is temporarily unavailable
      }

      // Only issue a separate /api/drive-images call if the inventory refresh did not return images
      if (!gotDriveImages) {
        const freshAssets = await resolveDriveFolderAssetsByKeys(
          nextModels.map((m) => m.id),
          true
        );
        if (Object.keys(freshAssets.images).length > 0) {
          setDriveImageOverrides((prev) => ({ ...prev, ...freshAssets.images }));
        }
        if (Object.keys(freshAssets.directUrls).length > 0) {
          setDriveDirectImageOverrides((prev) => ({ ...prev, ...freshAssets.directUrls }));
        }
      }
      setDriveIndexHydrated(true);
      markDailyRefreshCompleted(18, 0);
      await fxPromise;
    } finally {
      setIsRefreshingCatalog(false);
    }
  };

  const refreshRef = useRef(runCatalogRefresh);
  refreshRef.current = runCatalogRefresh;

  useEffect(() => {
    let cancelled = false;
    refreshFxRate();
    initializeSlotIfUnset(18, 0);

    // Safety fallback so cards never stay without an image URL if server is slow
    const fallbackRevealTimer = window.setTimeout(() => {
      if (!cancelled) setDriveIndexHydrated(true);
    }, 1500);

    fetch('/api/inventory', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then(async (payload) => {
        if (cancelled) return;
        const hasImages = applyServerSnapshot(payload);
        if (!hasImages) {
          const matched = await resolveDriveFolderAssetsByKeys(
            INITIAL_VEHICLE_MODELS.map((m) => m.id),
            false
          );
          if (!cancelled) {
            if (Object.keys(matched.images).length > 0) {
              setDriveImageOverrides((prev) => ({ ...prev, ...matched.images }));
            }
            if (Object.keys(matched.directUrls).length > 0) {
              setDriveDirectImageOverrides((prev) => ({ ...prev, ...matched.directUrls }));
            }
          }
        }
      })
      .catch(() => {
        // Use embedded reference CSVs when offline
      })
      .finally(() => {
        window.clearTimeout(fallbackRevealTimer);
        if (!cancelled) setDriveIndexHydrated(true);
      });

    if (hasMissedScheduledRefresh(18, 0)) {
      refreshRef.current();
    }

    let timerId: number | null = null;
    const scheduleNext1800 = () => {
      const delayMs = getMsUntilNextDailyRefresh(18, 0);
      timerId = window.setTimeout(async () => {
        await refreshRef.current();
        scheduleNext1800();
      }, delayMs);
    };
    scheduleNext1800();

    const handleWakeCheck = () => {
      if (document.visibilityState === 'visible' && hasMissedScheduledRefresh(18, 0)) {
        refreshRef.current();
      }
    };
    window.addEventListener('focus', handleWakeCheck);
    document.addEventListener('visibilitychange', handleWakeCheck);

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackRevealTimer);
      if (timerId !== null) window.clearTimeout(timerId);
      window.removeEventListener('focus', handleWakeCheck);
      document.removeEventListener('visibilitychange', handleWakeCheck);
    };
  }, []);

  const resolveModelImage = (model: VehicleModel) =>
    driveImageOverrides[model.id] || (driveIndexHydrated ? model.imageUrl : '');

  const getModelRefUsd = (model: VehicleModel) =>
    model.fobRefRmb > 0
      ? convertRmbToUsdCeil100(model.fobRefRmb, fxRate.cnyToUsd)
      : model.fobRefUsd;

  const enrichVehicleImage = (vehicle: UsedVehicle): UsedVehicle => {
    const driveUrl = vehicle.modelId ? driveImageOverrides[vehicle.modelId] : undefined;
    return {
      ...vehicle,
      imageUrl: vehicle.imageUrl || driveUrl || vehicle.fallbackImageUrl,
    };
  };

  const toggleVehicleSelection = (vehicle: UsedVehicle) => {
    setSelectedVehiclesMap((prev) => {
      const next = { ...prev };
      if (next[vehicle.id]) {
        delete next[vehicle.id];
      } else {
        next[vehicle.id] = enrichVehicleImage(vehicle);
      }
      return next;
    });
  };

  const setUnitsBatchSelected = (units: UsedVehicle[], select: boolean) => {
    setSelectedVehiclesMap((prev) => {
      const next = { ...prev };
      for (const unit of units) {
        if (select) {
          next[unit.id] = enrichVehicleImage(unit);
        } else {
          delete next[unit.id];
        }
      }
      return next;
    });
  };

  const resetFilters = () => {
    setSelectedBrandKey('all');
    setSelectedPowertrain('all');
    setSelectedPriceRange('all');
    setSelectedModelId('all');
    setSearchQuery('');
  };

  const brandCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const m of models) {
      counts[m.brandKey] = (counts[m.brandKey] ?? 0) + 1;
    }
    return counts;
  }, [models]);

  const availablePowertrains = useMemo(() => {
    const present = new Set(models.map((m) => m.rawPowertrain));
    return POWERTRAIN_ORDER.filter((pt) => present.has(pt));
  }, [models]);

  // Brand-scoped model dropdown so clicking a brand logo lets users jump directly to its models
  const modelDropdownOptions = useMemo(
    () =>
      models.filter(
        (m) =>
          (selectedBrandKey === 'all' || m.brandKey === selectedBrandKey) &&
          (selectedPowertrain === 'all' || m.rawPowertrain === selectedPowertrain)
      ),
    [models, selectedBrandKey, selectedPowertrain]
  );

  const filteredModels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return models.filter((m) => {
      if (selectedBrandKey !== 'all' && m.brandKey !== selectedBrandKey) return false;
      if (selectedPowertrain !== 'all' && m.rawPowertrain !== selectedPowertrain) return false;
      if (selectedModelId !== 'all' && m.id !== selectedModelId) return false;

      if (selectedPriceRange !== 'all') {
        const usd = getModelRefUsd(m);
        if (selectedPriceRange === 'under12k' && usd >= 12000) return false;
        if (selectedPriceRange === '12kto20k' && (usd < 12000 || usd > 20000)) return false;
        if (selectedPriceRange === '20kto35k' && (usd < 20000 || usd > 35000)) return false;
        if (selectedPriceRange === 'over35k' && usd <= 35000) return false;
      }

      if (q) {
        const brandMeta = getBrandMeta(m.brandKey);
        const hay = [
          m.id,
          m.brandDisplay,
          m.brandZh,
          brandMeta?.label ?? '',
          m.modelEn,
          m.modelZh,
          m.trimDetail,
          translateTrimDetail(m.trimDetail, language),
          m.rawPowertrain,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    models,
    selectedBrandKey,
    selectedPowertrain,
    selectedPriceRange,
    selectedModelId,
    searchQuery,
    language,
    fxRate.cnyToUsd,
  ]);

  const selectedVehiclesList = useMemo(
    () => Object.values(selectedVehiclesMap),
    [selectedVehiclesMap]
  );
  const selectedVehicleIds = useMemo(
    () => Object.keys(selectedVehiclesMap),
    [selectedVehiclesMap]
  );
  const selectedTotalUsd = useMemo(
    () =>
      selectedVehiclesList.reduce(
        (sum, v) => sum + convertRmbToUsdCeil100(v.fobPriceRmb, fxRate.cnyToUsd),
        0
      ),
    [selectedVehiclesList, fxRate.cnyToUsd]
  );

  const hasActiveFilters =
    selectedBrandKey !== 'all' ||
    selectedPowertrain !== 'all' ||
    selectedPriceRange !== 'all' ||
    selectedModelId !== 'all' ||
    searchQuery.trim() !== '';

  return (
    <main
      className={`max-w-[1440px] mx-auto px-4 sm:px-8 py-10 lg:py-14 space-y-8 ${
        selectedVehiclesList.length > 0 ? 'pb-28' : ''
      }`}
    >
      {/* JECA 6-Step Delivery & Protection Chain */}
      <section className="space-y-4 pb-8 border-b border-zinc-800/70">
        <h2 className="font-display text-lg sm:text-xl font-semibold text-zinc-200">
          {copy.chainTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {copy.chainSteps.map((item, idx) => (
            <div
              key={item.step}
              className="rounded-xl bg-[#121215] border border-zinc-800/80 p-5 flex flex-col justify-between gap-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-zinc-400">{item.step}</span>
                {idx < copy.chainSteps.length - 1 && (
                  <ArrowRight
                    className="w-3.5 h-3.5 text-zinc-600 hidden lg:block"
                    aria-hidden="true"
                  />
                )}
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-base font-semibold text-zinc-100">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Brand Logo Bar + Filters */}
      <section className="space-y-8">

        {/* Top Official Brand Logo Selector Bar */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono tracking-wider text-zinc-400 uppercase">
              {modelCopy.brandBarLabel}
            </span>
            <span className="text-xs font-mono tabular-nums text-zinc-500">
              {filteredModels.length} / {models.length}
            </span>
          </div>

          <div
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5"
            role="group"
            aria-label={modelCopy.brandBarLabel}
          >
            <button
              type="button"
              onClick={() => {
                setSelectedBrandKey('all');
                setSelectedModelId('all');
              }}
              className={`h-20 rounded-xl border px-3 flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                selectedBrandKey === 'all'
                  ? 'bg-zinc-100 border-zinc-100 text-zinc-950'
                  : 'bg-[#121215] border-zinc-800/90 text-zinc-200 hover:border-zinc-600'
              }`}
            >
              <span className="font-display text-sm font-semibold">{modelCopy.allBrands}</span>
              <span
                className={`font-mono tabular-nums text-[11px] ${
                  selectedBrandKey === 'all' ? 'text-zinc-600' : 'text-zinc-500'
                }`}
              >
                {models.length}
              </span>
            </button>

            {BRAND_DEFINITIONS.map((brand) => {
              const count = brandCounts[brand.key] ?? 0;
              if (count === 0) return null;
              const isActive = selectedBrandKey === brand.key;
              return (
                <button
                  key={brand.key}
                  type="button"
                  onClick={() => {
                    setSelectedBrandKey(isActive ? 'all' : brand.key);
                    setSelectedModelId('all');
                  }}
                  aria-pressed={isActive}
                  className={`h-20 rounded-xl border px-3 flex flex-col items-center justify-center gap-2 transition-all cursor-pointer ${
                    isActive
                      ? 'bg-zinc-100 border-zinc-100 text-zinc-950'
                      : 'bg-[#121215] border-zinc-800/90 text-zinc-300 hover:border-zinc-500 hover:text-zinc-100'
                  }`}
                >
                  <img
                    src={brand.logoPath}
                    alt={brand.label}
                    className={`h-7 w-auto max-w-[84px] object-contain transition-all ${
                      isActive ? 'invert' : 'opacity-90'
                    }`}
                  />
                  <span
                    className={`text-[11px] font-medium flex items-center gap-1.5 ${
                      isActive ? 'text-zinc-900' : 'text-zinc-400'
                    }`}
                  >
                    <span>{brand.label}</span>
                    <span className={isActive ? 'text-zinc-500 font-mono tabular-nums' : 'text-zinc-600 font-mono tabular-nums'}>
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Lower Filter Controls: Powertrain, Price Range, Brand-Scoped Model Selector, Search */}
        <div className="rounded-xl bg-[#121215] border border-zinc-800/80 p-4 sm:p-5 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Powertrain Segmented Filter */}
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={copy.filters.powertrain}>
              <button
                type="button"
                onClick={() => {
                  setSelectedPowertrain('all');
                  setSelectedModelId('all');
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  selectedPowertrain === 'all'
                    ? 'bg-zinc-100 text-zinc-950 font-semibold'
                    : 'bg-zinc-950 border border-zinc-800 text-zinc-300 hover:border-zinc-600'
                }`}
              >
                {modelCopy.allPowertrains}
              </button>
              {availablePowertrains.map((pt) => {
                const isActive = selectedPowertrain === pt;
                return (
                  <button
                    key={pt}
                    type="button"
                    onClick={() => {
                      setSelectedPowertrain(isActive ? 'all' : pt);
                      setSelectedModelId('all');
                    }}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-zinc-100 text-zinc-950 font-semibold'
                        : 'bg-zinc-950 border border-zinc-800 text-zinc-300 hover:border-zinc-600'
                    }`}
                  >
                    {formatRawPowertrainLabel(pt, language)}
                  </button>
                );
              })}
            </div>

            {/* Price Range, Model Selector & Search */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 lg:w-auto lg:min-w-[540px]">
              <select
                aria-label={modelCopy.priceRangeLabel}
                value={selectedPriceRange}
                onChange={(e) => setSelectedPriceRange(e.target.value as PriceRangeId)}
                className="px-3 py-2 rounded-md bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:border-zinc-500"
              >
                <option value="all">{modelCopy.priceRanges.all}</option>
                <option value="under12k">{modelCopy.priceRanges.under12k}</option>
                <option value="12kto20k">{modelCopy.priceRanges.from12kTo20k}</option>
                <option value="20kto35k">{modelCopy.priceRanges.from20kTo35k}</option>
                <option value="over35k">{modelCopy.priceRanges.over35k}</option>
              </select>

              <select
                aria-label={modelCopy.modelSelectLabel}
                value={selectedModelId}
                onChange={(e) => setSelectedModelId(e.target.value)}
                className="px-3 py-2 rounded-md bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:border-zinc-500"
              >
                <option value="all">{modelCopy.allModels}</option>
                {modelDropdownOptions.map((m) => (
                  <option key={m.id} value={m.id}>
                    {translateModelTitle(m.modelZh, m.modelEn, language)} · {m.rawPowertrain} ({m.id})
                  </option>
                ))}
              </select>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={modelCopy.searchPlaceholder}
                  className="w-full pl-8 pr-3 py-2 rounded-md bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-zinc-500"
                />
              </div>
            </div>
          </div>

          {/* Meta & FX Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t border-zinc-800/70 text-xs text-zinc-400">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-mono tabular-nums text-zinc-200">
                {filteredModels.length} {modelCopy.countLabel}
              </span>
              <span aria-hidden="true" className="text-zinc-600">
                ·
              </span>
              <span className="font-mono tabular-nums">
                {fxRate.source === 'live' ? copy.fx.liveLabel : copy.fx.fallbackLabel}: 1 USD = ¥
                {fxRate.usdToCny.toFixed(2)} CNY
              </span>
              <span aria-hidden="true" className="text-zinc-600 hidden md:inline">
                ·
              </span>
              <span className="hidden md:inline text-zinc-500">{copy.fx.roundingNote}</span>
              <span aria-hidden="true" className="text-zinc-600 hidden lg:inline">
                ·
              </span>
              <span className="hidden lg:inline text-zinc-400">{copy.fx.dailyRefreshNote}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {selectedVehiclesList.length > 0 && (
                <button
                  type="button"
                  onClick={() => setIsPreOrderOpen(true)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-100 hover:bg-white text-zinc-950 font-semibold transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-3 h-3" aria-hidden="true" />
                  <span>
                    {modelCopy.cartShortcutLabel} ({selectedVehiclesList.length})
                  </span>
                </button>
              )}
              <button
                type="button"
                onClick={runCatalogRefresh}
                disabled={isRefreshingCatalog}
                className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer disabled:opacity-50"
              >
                <RefreshCw
                  className={`w-3 h-3 ${isRefreshingCatalog ? 'animate-spin' : ''}`}
                />
                <span>{copy.fx.refreshInventoryBtn}</span>
              </button>
              <button
                type="button"
                onClick={refreshFxRate}
                disabled={isLoadingFx}
                className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-3 h-3 ${isLoadingFx ? 'animate-spin' : ''}`} />
                <span>{copy.fx.refreshBtn}</span>
              </button>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{copy.filters.reset}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Model Cards Grid */}
        {filteredModels.length === 0 ? (
          <div className="rounded-xl bg-[#121215] border border-zinc-800/80 py-16 px-6 text-center space-y-4">
            <h3 className="font-display text-xl font-semibold text-zinc-100">
              {modelCopy.emptyTitle}
            </h3>
            <p className="text-sm text-zinc-400 max-w-md mx-auto">{modelCopy.emptyDesc}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-md bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold transition-colors cursor-pointer"
            >
              {copy.filters.reset}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredModels.map((model) => {
              const brandMeta = getBrandMeta(model.brandKey);
              const resolvedImage = resolveModelImage(model);
              const refFobUsd = getModelRefUsd(model);
              const modelTitle = translateModelTitle(model.modelZh, model.modelEn, language);
              const trimLabel = translateTrimDetail(model.trimDetail, language);

              return (
                <article
                  key={model.id}
                  onClick={() => setActiveModel(model)}
                  className="group flex flex-col rounded-xl overflow-hidden bg-[#121215] border border-zinc-800/80 hover:border-zinc-500/80 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                >
                  {/* Clean Uniform 4:3 Image (Zero overlay pills) */}
                  <div className="relative aspect-[4/3] bg-zinc-950 overflow-hidden border-b border-zinc-800/70">
                    {resolvedImage ? (
                      <img
                        key={resolvedImage}
                        src={resolvedImage}
                        alt={`${brandMeta?.label ?? model.brandDisplay} ${modelTitle}`}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={(ev) =>
                          handleVehicleImageError(
                            ev,
                            driveDirectImageOverrides[model.id],
                            model.fallbackImageUrl,
                            BUNDLED_DRIVE_IMAGES[model.id]
                              ? `${BUNDLED_DRIVE_IMAGES[model.id].staticUrl}?v=${BUNDLED_DRIVE_IMAGES[model.id].hash.slice(0, 8)}`
                              : undefined
                          )
                        }
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full bg-zinc-900/70 animate-pulse" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  </div>

                  {/* Card Content */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs text-zinc-400">
                        <div className="flex items-center gap-2 min-w-0">
                          {brandMeta && (
                            <img
                              src={brandMeta.logoPath}
                              alt={brandMeta.label}
                              className="h-3.5 w-auto max-w-[36px] object-contain opacity-90 shrink-0"
                            />
                          )}
                          <span className="truncate font-medium text-zinc-300">
                            {brandMeta?.names[language] ?? model.brandDisplay}
                          </span>
                          <span aria-hidden="true" className="text-zinc-600">
                            ·
                          </span>
                          <span className="font-mono text-[11px] text-zinc-500 truncate">
                            {model.id}
                          </span>
                        </div>
                      </div>

                      <h3 className="font-display text-xl font-semibold text-zinc-100">
                        {modelTitle}
                      </h3>
                      <p className="text-xs text-zinc-400 line-clamp-1">{trimLabel}</p>
                    </div>

                    {/* Specs Strip */}
                    <div className="grid grid-cols-3 gap-3 pt-3 border-t border-zinc-800/80">
                      <div>
                        <span className="block text-[11px] text-zinc-500">
                          {modelCopy.refYearLabel}
                        </span>
                        <span className="font-mono tabular-nums text-xs sm:text-sm font-medium text-zinc-200">
                          {translateYearRange(model.yearRange, language)}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[11px] text-zinc-500">
                          {modelCopy.refMileageLabel}
                        </span>
                        <span className="font-mono tabular-nums text-xs sm:text-sm font-medium text-zinc-200">
                          {translateMileageRange(model.mileageRange, language)}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="block text-[11px] text-zinc-500">
                          {modelCopy.refFobLabel}
                        </span>
                        <span className="font-mono tabular-nums text-sm font-semibold text-white">
                          ${refFobUsd.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* Footer Row */}
                    <div className="pt-2 flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-zinc-400 font-mono truncate">
                          {model.rawPowertrain}
                          {model.rawPowertrain !== 'BEV' && model.displacementCc > 0
                            ? ` · ${formatDisplacementLabel(model.rawPowertrain, model.displacementCc).split(' ')[0]}`
                            : ''}
                        </span>
                        {(availableCountsByModelId[model.id] ?? 0) > 0 && (
                          <span className="font-mono text-[11px] font-medium text-emerald-400 whitespace-nowrap shrink-0">
                            · {availableCountsByModelId[model.id]} {modelCopy.unitsAvailableLabel}
                          </span>
                        )}
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-medium text-zinc-200 group-hover:text-white shrink-0">
                        <span>{modelCopy.viewDetailsBtn}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Bottom Reference Price Annotation (Required) */}
      <section className="rounded-xl bg-[#121215] border border-zinc-800/80 px-5 py-4 sm:px-6 sm:py-5 text-center space-y-1">
        <p className="text-sm sm:text-base font-semibold text-zinc-100">
          {modelCopy.referencePriceNotice}
        </p>
        <p className="text-xs text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          {modelCopy.referencePriceNoteDetail}
        </p>
      </section>

      {/* Model Detail Modal (Key Features + Reserved Specific Vehicles Interface) */}
      <ModelDetailModal
        model={activeModel}
        imageUrl={activeModel ? resolveModelImage(activeModel) || activeModel.fallbackImageUrl : ''}
        directDriveFallbackUrl={
          activeModel ? driveDirectImageOverrides[activeModel.id] : undefined
        }
        language={language}
        cnyToUsd={fxRate.cnyToUsd}
        copy={modelCopy}
        gradePrefix={copy.card.gradePrefix}
        selectedVehicleIds={selectedVehicleIds}
        onToggleVehicleSelection={toggleVehicleSelection}
        onSetUnitsBatchSelected={setUnitsBatchSelected}
        onOpenPreOrder={() => setIsPreOrderOpen(true)}
        onRequestSourcing={(m, refFobUsd) => {
          setActiveModel(null);
          onOpenInquiry({
            subject: `[${m.id}] ${m.brandDisplay} ${translateModelTitle(m.modelZh, m.modelEn, language)} · ${m.rawPowertrain} · Ref. FOB $${refFobUsd.toLocaleString()} USD`,
            category: 'used-cars',
          });
        }}
        onClose={() => setActiveModel(null)}
      />

      {/* Sticky Multi-Vehicle Pre-Order Selection Bar (shown when concrete units are selected) */}
      {selectedVehiclesList.length > 0 && (
        <div className="fixed bottom-0 inset-x-0 z-40 bg-[#121215]/95 backdrop-blur-md border-t border-zinc-700/90 shadow-2xl">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              <div className="flex items-center gap-2 text-sm font-medium text-zinc-100">
                <ShoppingBag className="w-4 h-4 text-zinc-300 shrink-0" />
                <span className="font-mono tabular-nums font-semibold">
                  {selectedVehiclesList.length}
                </span>
                <span className="truncate">{copy.selectionBar.selectedCountLabel}</span>
              </div>
              <span className="hidden sm:inline text-zinc-600" aria-hidden="true">
                |
              </span>
              <span className="hidden sm:inline font-mono text-sm font-semibold text-white tabular-nums">
                {copy.selectionBar.totalFobLabel}: ${selectedTotalUsd.toLocaleString()} USD
              </span>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setSelectedVehiclesMap({})}
                className="px-3 py-2 rounded-md border border-zinc-700 text-xs font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer"
              >
                {copy.selectionBar.clearSelection}
              </button>
              <button
                type="button"
                onClick={() => setIsPreOrderOpen(true)}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-md bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>{copy.selectionBar.openPreOrder}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Multi-Vehicle Pre-Order Confirmation Modal (with customs landed cost estimation) */}
      <PreOrderModal
        isOpen={isPreOrderOpen}
        language={language}
        vehicles={selectedVehiclesList}
        cnyToUsd={fxRate.cnyToUsd}
        copy={copy.preOrder}
        gradePrefix={copy.card.gradePrefix}
        onRemoveVehicle={(id) =>
          setSelectedVehiclesMap((prev) => {
            const next = { ...prev };
            delete next[id];
            return next;
          })
        }
        onOrderConfirmed={() => setSelectedVehiclesMap({})}
        onClose={() => setIsPreOrderOpen(false)}
      />
    </main>
  );
}
