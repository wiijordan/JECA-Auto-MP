import { User } from 'firebase/auth';
import {
  ArrowRight,
  Check,
  ExternalLink,
  FileSpreadsheet,
  FolderOpen,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { INITIAL_USED_VEHICLES } from '../data/catalogData';
import { TranslationContent } from '../i18n/translations';
import {
  translateBrand,
  translateCatalyticStatus,
  translateColor,
  translateDrClassification,
  translateInspectionNotes,
  translateModel,
  translatePowertrain,
} from '../i18n/vehicleTranslator';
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
import {
  extractSpreadsheetId,
  fetchVehiclesFromDriveFile,
  getAccessToken,
  googleSignIn,
  initAuth,
  listDriveSpreadsheets,
  logoutGoogle,
  lookupPublicVehicleImageFromCommons,
  mapMatrixToVehicles,
  parseCsvMatrix,
  resolveDriveFolderImagesBySerial,
} from '../services/googleDrive';
import { DriveFileSummary, InquiryContext, Language, UsedVehicle } from '../types';
import { PreOrderModal } from './PreOrderModal';

interface UsedCarsPageProps {
  language: Language;
  copy: TranslationContent['usedCars'];
  onOpenInquiry: (context: InquiryContext) => void;
}

export function UsedCarsPage({ language, copy, onOpenInquiry }: UsedCarsPageProps) {
  const [vehicles, setVehicles] = useState<UsedVehicle[]>(INITIAL_USED_VEHICLES);
  const [selectedVehicle, setSelectedVehicle] = useState<UsedVehicle | null>(null);
  const [selectedVehicleIds, setSelectedVehicleIds] = useState<string[]>([]);
  const [isPreOrderOpen, setIsPreOrderOpen] = useState(false);

  // Image resolution caches: priority 1 = Drive folder by serial; priority 2 = public year/model image
  const [driveImageOverrides, setDriveImageOverrides] = useState<Record<string, string>>({});
  const [commonsImageOverrides, setCommonsImageOverrides] = useState<Record<string, string>>({});

  // Google Drive Auth & Sync State (in-memory token only)
  const [needsAuth, setNeedsAuth] = useState(true);
  const [googleUser, setGoogleUser] = useState<User | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [activeDriveFile, setActiveDriveFile] = useState<DriveFileSummary | null>(null);
  const [driveFiles, setDriveFiles] = useState<DriveFileSummary[]>([]);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [isLoadingFiles, setIsLoadingFiles] = useState(false);
  const [isSyncingSheet, setIsSyncingSheet] = useState(false);
  const [sheetUrlInput, setSheetUrlInput] = useState('');
  const [syncMessage, setSyncMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );
  const [fxRate, setFxRate] = useState<ExchangeRateState>({
    cnyToUsd: 0.138,
    usdToCny: 7.2464,
    source: 'fallback',
    updatedAt: '',
  });
  const [isLoadingFx, setIsLoadingFx] = useState(false);
  const [isRefreshingInventory, setIsRefreshingInventory] = useState(false);

  // 6 Filter Dimensions + Search
  const [searchQuery, setSearchQuery] = useState('');
  const [brandFilter, setBrandFilter] = useState('all');
  const [modelFilter, setModelFilter] = useState('all');
  const [powertrainFilter, setPowertrainFilter] = useState('all');
  const [mileageFilter, setMileageFilter] = useState('all');
  const [yearFilter, setYearFilter] = useState('all');
  const [gradeFilter, setGradeFilter] = useState('all');

  const refreshFxRate = async () => {
    setIsLoadingFx(true);
    try {
      const rate = await fetchLiveCnyToUsdRate();
      setFxRate(rate);
    } finally {
      setIsLoadingFx(false);
    }
  };

  const runFullInventoryRefresh = async (reason: 'daily_1800' | 'manual') => {
    setIsRefreshingInventory(true);
    try {
      const fxPromise = refreshFxRate();
      const token = getAccessToken();
      let nextVehicles: UsedVehicle[] = INITIAL_USED_VEHICLES;

      if (activeDriveFile && token) {
        const parsed = await fetchVehiclesFromDriveFile(
          activeDriveFile.id,
          activeDriveFile.mimeType,
          token
        );
        if (parsed.length > 0) {
          nextVehicles = parsed;
          setVehicles(parsed);
          if (reason === 'manual') {
            setSyncMessage({ type: 'success', text: copy.driveBar.syncSuccess });
          }
        }
      } else {
        try {
          const res = await fetch('/api/inventory/refresh', {
            method: 'POST',
            cache: 'no-store',
          });
          if (res.ok) {
            const payload = (await res.json()) as { csvText?: string | null };
            if (payload.csvText) {
              const parsed = mapMatrixToVehicles(parseCsvMatrix(payload.csvText));
              if (parsed.length > 0) nextVehicles = parsed;
            }
          }
        } catch {
          // Retain local catalog if server refresh endpoint is unreachable
        }
        setVehicles(nextVehicles);
      }

      setCommonsImageOverrides({});
      const freshImages = await resolveDriveFolderImagesBySerial(nextVehicles, token, true);
      setDriveImageOverrides(freshImages);
      markDailyRefreshCompleted(18, 0);
      await fxPromise;
    } finally {
      setIsRefreshingInventory(false);
    }
  };

  const refreshInventoryRef = useRef(runFullInventoryRefresh);
  refreshInventoryRef.current = runFullInventoryRefresh;

  useEffect(() => {
    refreshFxRate();
    initializeSlotIfUnset(18, 0);

    // Sync any server-managed external CSV/Sheet snapshot on load
    fetch('/api/inventory', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload: { csvText?: string | null } | null) => {
        if (payload?.csvText) {
          const parsed = mapMatrixToVehicles(parseCsvMatrix(payload.csvText));
          if (parsed.length > 0) setVehicles(parsed);
        }
      })
      .catch(() => {
        // Use bundled official base CSV when no external server CSV is active
      });

    if (hasMissedScheduledRefresh(18, 0)) {
      refreshInventoryRef.current('daily_1800');
    }

    let timerId: number | null = null;
    const scheduleNext1800 = () => {
      const delayMs = getMsUntilNextDailyRefresh(18, 0);
      timerId = window.setTimeout(async () => {
        await refreshInventoryRef.current('daily_1800');
        scheduleNext1800();
      }, delayMs);
    };
    scheduleNext1800();

    const handleWakeCheck = () => {
      if (document.visibilityState === 'visible' && hasMissedScheduledRefresh(18, 0)) {
        refreshInventoryRef.current('daily_1800');
      }
    };
    window.addEventListener('focus', handleWakeCheck);
    document.addEventListener('visibilitychange', handleWakeCheck);

    const unsubscribe = initAuth(
      (user) => {
        setGoogleUser(user);
        setNeedsAuth(false);
      },
      () => {
        setGoogleUser(null);
        setNeedsAuth(true);
      }
    );

    return () => {
      if (timerId !== null) window.clearTimeout(timerId);
      window.removeEventListener('focus', handleWakeCheck);
      document.removeEventListener('visibilitychange', handleWakeCheck);
      unsubscribe();
    };
  }, []);

  // Priority 1: Match serial numbers in Drive image folder; Priority 2: public Commons fallback for custom models
  useEffect(() => {
    let cancelled = false;
    const token = getAccessToken();

    resolveDriveFolderImagesBySerial(vehicles, token).then((matched) => {
      if (!cancelled && Object.keys(matched).length > 0) {
        setDriveImageOverrides((prev) => ({ ...prev, ...matched }));
      }
    });

    const missingPublicVehicles = vehicles.filter(
      (v) => v.imageUrl.startsWith('/src/assets/images/') && !commonsImageOverrides[v.id]
    );
    if (missingPublicVehicles.length > 0) {
      Promise.all(
        missingPublicVehicles.slice(0, 8).map(async (v) => {
          const url = await lookupPublicVehicleImageFromCommons(v.year, v.brand, v.model);
          return url ? ([v.id, url] as const) : null;
        })
      ).then((entries) => {
        if (cancelled) return;
        const updates: Record<string, string> = {};
        for (const entry of entries) {
          if (entry) updates[entry[0]] = entry[1];
        }
        if (Object.keys(updates).length > 0) {
          setCommonsImageOverrides((prev) => ({ ...prev, ...updates }));
        }
      });
    }

    return () => {
      cancelled = true;
    };
  }, [vehicles, googleUser]);

  const resolveVehicleImage = (vehicle: UsedVehicle) =>
    driveImageOverrides[vehicle.serialNumber] ||
    commonsImageOverrides[vehicle.id] ||
    vehicle.imageUrl;

  const toggleVehicleSelection = (vehicleId: string) => {
    setSelectedVehicleIds((prev) =>
      prev.includes(vehicleId) ? prev.filter((id) => id !== vehicleId) : [...prev, vehicleId]
    );
  };

  const handleGoogleLogin = async () => {
    setIsLoggingIn(true);
    setSyncMessage(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setGoogleUser(result.user);
        setNeedsAuth(false);
      }
    } catch {
      setSyncMessage({ type: 'error', text: copy.driveBar.syncError });
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleGoogleLogout = async () => {
    await logoutGoogle();
    setGoogleUser(null);
    setNeedsAuth(true);
    setActiveDriveFile(null);
    setDriveFiles([]);
    setVehicles(INITIAL_USED_VEHICLES);
    setSyncMessage(null);
  };

  const handleOpenDrivePicker = async () => {
    const token = getAccessToken();
    if (!token) {
      setNeedsAuth(true);
      return;
    }
    setIsPickerOpen(true);
    setIsLoadingFiles(true);
    setSyncMessage(null);
    try {
      const files = await listDriveSpreadsheets(token);
      setDriveFiles(files);
    } catch {
      setSyncMessage({ type: 'error', text: copy.driveBar.syncError });
    } finally {
      setIsLoadingFiles(false);
    }
  };

  const handleSelectDriveFile = async (file: DriveFileSummary, forceImages = false) => {
    const token = getAccessToken();
    if (!token) {
      setNeedsAuth(true);
      return;
    }
    setIsPickerOpen(false);
    setIsSyncingSheet(true);
    setSyncMessage(null);
    try {
      const parsed = await fetchVehiclesFromDriveFile(file.id, file.mimeType, token);
      if (parsed.length === 0) {
        setSyncMessage({ type: 'error', text: copy.driveBar.syncError });
      } else {
        setVehicles(parsed);
        setActiveDriveFile(file);
        setSyncMessage({ type: 'success', text: copy.driveBar.syncSuccess });
        markDailyRefreshCompleted(18, 0);
        if (forceImages) {
          setCommonsImageOverrides({});
          const freshImages = await resolveDriveFolderImagesBySerial(parsed, token, true);
          setDriveImageOverrides(freshImages);
        }
        resetFilters();
      }
    } catch {
      setSyncMessage({ type: 'error', text: copy.driveBar.syncError });
    } finally {
      setIsSyncingSheet(false);
    }
  };

  const handleLoadByUrl = async () => {
    const token = getAccessToken();
    if (!token) {
      setNeedsAuth(true);
      return;
    }
    const id = extractSpreadsheetId(sheetUrlInput);
    if (!id) {
      setSyncMessage({ type: 'error', text: copy.driveBar.syncError });
      return;
    }
    await handleSelectDriveFile({
      id,
      name: `Google Sheet (${id.slice(0, 8)}...)`,
      mimeType: 'application/vnd.google-apps.spreadsheet',
    });
  };

  const handleRefreshDrive = async () => {
    if (!activeDriveFile) return;
    await handleSelectDriveFile(activeDriveFile, true);
  };

  const handleResetToBase = () => {
    setActiveDriveFile(null);
    setVehicles(INITIAL_USED_VEHICLES);
    setSyncMessage(null);
    resetFilters();
  };

  const resetFilters = () => {
    setSearchQuery('');
    setBrandFilter('all');
    setModelFilter('all');
    setPowertrainFilter('all');
    setMileageFilter('all');
    setYearFilter('all');
    setGradeFilter('all');
  };

  // Dynamic Filter Options derived from active dataset
  const brandOptions = useMemo(
    () => Array.from(new Set(vehicles.map((v) => v.brand))).sort(),
    [vehicles]
  );
  const modelOptions = useMemo(
    () =>
      Array.from(
        new Set(
          vehicles
            .filter((v) => brandFilter === 'all' || v.brand === brandFilter)
            .map((v) => v.model)
        )
      ).sort(),
    [vehicles, brandFilter]
  );
  const powertrainOptions = useMemo(
    () => Array.from(new Set(vehicles.map((v) => v.powertrain))),
    [vehicles]
  );
  const yearOptions = useMemo(
    () => Array.from(new Set(vehicles.map((v) => v.year))).sort((a, b) => b - a),
    [vehicles]
  );
  const gradeOptions = useMemo(
    () => Array.from(new Set(vehicles.map((v) => v.grade))).sort(),
    [vehicles]
  );

  const filteredVehicles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return vehicles.filter((v) => {
      if (q) {
        const hay = `${v.serialNumber} ${v.brand} ${translateBrand(v.brand, language)} ${v.model} ${translateModel(v.model, language)} ${v.vin} ${v.plate}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (brandFilter !== 'all' && v.brand !== brandFilter) return false;
      if (modelFilter !== 'all' && v.model !== modelFilter) return false;
      if (powertrainFilter !== 'all' && v.powertrain !== powertrainFilter) return false;
      if (yearFilter !== 'all' && String(v.year) !== yearFilter) return false;
      if (gradeFilter !== 'all' && v.grade !== gradeFilter) return false;
      if (mileageFilter === 'lt20' && (!v.mileageRecorded || v.mileageKm >= 20000)) return false;
      if (
        mileageFilter === '20to50' &&
        (!v.mileageRecorded || v.mileageKm < 20000 || v.mileageKm > 50000)
      ) {
        return false;
      }
      if (mileageFilter === 'gt50' && (!v.mileageRecorded || v.mileageKm <= 50000)) return false;
      return true;
    });
  }, [
    vehicles,
    language,
    searchQuery,
    brandFilter,
    modelFilter,
    powertrainFilter,
    mileageFilter,
    yearFilter,
    gradeFilter,
  ]);

  const selectedVehiclesList = useMemo(() => {
    const idSet = new Set(selectedVehicleIds);
    return vehicles
      .filter((v) => idSet.has(v.id))
      .map((v) => ({
        ...v,
        imageUrl: resolveVehicleImage(v),
      }));
  }, [vehicles, selectedVehicleIds, driveImageOverrides, commonsImageOverrides]);

  const selectedTotalUsd = useMemo(
    () =>
      selectedVehiclesList.reduce(
        (sum, v) => sum + convertRmbToUsdCeil100(v.fobPriceRmb, fxRate.cnyToUsd),
        0
      ),
    [selectedVehiclesList, fxRate.cnyToUsd]
  );

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    brandFilter !== 'all' ||
    modelFilter !== 'all' ||
    powertrainFilter !== 'all' ||
    mileageFilter !== 'all' ||
    yearFilter !== 'all' ||
    gradeFilter !== 'all';

  return (
    <main
      className={`max-w-[1440px] mx-auto px-4 sm:px-8 py-12 lg:py-16 space-y-14 ${
        selectedVehiclesList.length > 0 ? 'pb-28' : ''
      }`}
    >
      {/* Top Section: Benefits & 6-Step Vehicle Delivery Chain */}
      <section className="space-y-8">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-mono tracking-widest text-zinc-400">{copy.eyebrow}</p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-100 [text-wrap:balance]">
            {copy.title}
          </h1>
          <p className="text-base text-zinc-400 leading-relaxed">{copy.subtitle}</p>
        </div>

        <div className="space-y-4">
          <h2 className="font-display text-lg sm:text-xl font-semibold text-zinc-200">
            {copy.chainTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {copy.chainSteps.map((item, idx) => (
              <div
                key={item.step}
                className="relative rounded-xl bg-[#121215] border border-zinc-800/80 p-5 sm:p-6 flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-zinc-400">{item.step}</span>
                  {idx < copy.chainSteps.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-600 hidden lg:block" aria-hidden="true" />
                  )}
                </div>
                <div className="space-y-1.5">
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
        </div>
      </section>

      {/* Google Drive / Sheets Sync Bar */}
      <section className="rounded-xl bg-[#121215] border border-zinc-800/80 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm font-medium text-zinc-100">
              <FileSpreadsheet className="w-4 h-4 text-zinc-400 shrink-0" />
              <span>
                {activeDriveFile
                  ? `${copy.driveBar.sourceDrive}: ${activeDriveFile.name}`
                  : copy.driveBar.sourceBase}
              </span>
            </div>
            <p className="text-xs text-zinc-400">
              {needsAuth
                ? copy.driveBar.signInPrompt
                : `${copy.driveBar.connectedAs}: ${googleUser?.email ?? googleUser?.displayName ?? 'Google'}`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {needsAuth ? (
              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={isLoggingIn}
                className="gsi-material-button"
              >
                <div className="gsi-material-button-content-wrapper">
                  <div className="gsi-material-button-icon">
                    <svg
                      version="1.1"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 48 48"
                      style={{ display: 'block' }}
                    >
                      <path
                        fill="#EA4335"
                        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                      />
                      <path
                        fill="#4285F4"
                        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                      />
                      <path
                        fill="#34A853"
                        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                      />
                      <path fill="none" d="M0 0h48v48H0z" />
                    </svg>
                  </div>
                  <span className="gsi-material-button-contents">{copy.driveBar.signInBtn}</span>
                </div>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleOpenDrivePicker}
                  disabled={isSyncingSheet}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FolderOpen className="w-3.5 h-3.5" />
                  <span>{copy.driveBar.selectSheetBtn}</span>
                </button>
                {activeDriveFile && (
                  <>
                    <button
                      type="button"
                      onClick={handleRefreshDrive}
                      disabled={isSyncingSheet}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isSyncingSheet ? 'animate-spin' : ''}`} />
                      <span>{copy.driveBar.refreshBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleResetToBase}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-zinc-800 text-zinc-300 hover:text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{copy.driveBar.resetBtn}</span>
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={handleGoogleLogout}
                  className="px-3 py-2 text-xs text-zinc-400 hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copy.driveBar.signOutBtn}
                </button>
              </>
            )}
          </div>
        </div>

        {!needsAuth && (
          <div className="pt-3 border-t border-zinc-800/80 flex flex-col sm:flex-row sm:items-center gap-2.5">
            <label className="text-xs text-zinc-400 whitespace-nowrap shrink-0">
              {copy.driveBar.pasteLabel}
            </label>
            <div className="flex-1 flex items-center gap-2">
              <input
                type="text"
                value={sheetUrlInput}
                onChange={(e) => setSheetUrlInput(e.target.value)}
                placeholder={copy.driveBar.pastePlaceholder}
                className="flex-1 px-3 py-1.5 rounded-md bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 focus:outline-none focus:border-zinc-500"
              />
              <button
                type="button"
                onClick={handleLoadByUrl}
                disabled={isSyncingSheet || !sheetUrlInput.trim()}
                className="px-3.5 py-1.5 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs font-medium disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copy.driveBar.loadUrlBtn}
              </button>
            </div>
          </div>
        )}

        {syncMessage && (
          <div
            className={`text-xs px-3 py-2 rounded-md border ${
              syncMessage.type === 'success'
                ? 'bg-zinc-900 border-zinc-700 text-zinc-200'
                : 'bg-red-950/40 border-red-900/70 text-red-200'
            }`}
          >
            {syncMessage.text}
          </div>
        )}
      </section>

      {/* 6-Dimension Inventory Filter Bar */}
      <section className="space-y-4">
        <div className="rounded-xl bg-[#121215] border border-zinc-800/80 p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3">
            {/* Search */}
            <div className="sm:col-span-2 lg:col-span-2 xl:col-span-1 relative">
              <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={copy.filters.searchPlaceholder}
                className="w-full pl-8 pr-3 py-2 rounded-md bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-zinc-500"
              />
            </div>

            {/* Brand */}
            <select
              aria-label={copy.filters.brand}
              value={brandFilter}
              onChange={(e) => {
                setBrandFilter(e.target.value);
                setModelFilter('all');
              }}
              className="px-3 py-2 rounded-md bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:border-zinc-500"
            >
              <option value="all">
                {copy.filters.brand}: {copy.filters.all}
              </option>
              {brandOptions.map((b) => (
                <option key={b} value={b}>
                  {translateBrand(b, language)}
                </option>
              ))}
            </select>

            {/* Model */}
            <select
              aria-label={copy.filters.model}
              value={modelFilter}
              onChange={(e) => setModelFilter(e.target.value)}
              className="px-3 py-2 rounded-md bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:border-zinc-500"
            >
              <option value="all">
                {copy.filters.model}: {copy.filters.all}
              </option>
              {modelOptions.map((m) => (
                <option key={m} value={m}>
                  {translateModel(m, language)}
                </option>
              ))}
            </select>

            {/* Powertrain */}
            <select
              aria-label={copy.filters.powertrain}
              value={powertrainFilter}
              onChange={(e) => setPowertrainFilter(e.target.value)}
              className="px-3 py-2 rounded-md bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:border-zinc-500"
            >
              <option value="all">
                {copy.filters.powertrain}: {copy.filters.all}
              </option>
              {powertrainOptions.map((p) => (
                <option key={p} value={p}>
                  {translatePowertrain(p, language)}
                </option>
              ))}
            </select>

            {/* Mileage */}
            <select
              aria-label={copy.filters.mileage}
              value={mileageFilter}
              onChange={(e) => setMileageFilter(e.target.value)}
              className="px-3 py-2 rounded-md bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:border-zinc-500"
            >
              <option value="all">
                {copy.filters.mileage}: {copy.filters.all}
              </option>
              <option value="lt20">{copy.filters.mileageLt20}</option>
              <option value="20to50">{copy.filters.mileage20to50}</option>
              <option value="gt50">{copy.filters.mileageGt50}</option>
            </select>

            {/* Year */}
            <select
              aria-label={copy.filters.year}
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              className="px-3 py-2 rounded-md bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:border-zinc-500"
            >
              <option value="all">
                {copy.filters.year}: {copy.filters.all}
              </option>
              {yearOptions.map((y) => (
                <option key={y} value={String(y)}>
                  {y}
                </option>
              ))}
            </select>

            {/* Grade */}
            <select
              aria-label={copy.filters.grade}
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value)}
              className="px-3 py-2 rounded-md bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:border-zinc-500"
            >
              <option value="all">
                {copy.filters.grade}: {copy.filters.all}
              </option>
              {gradeOptions.map((g) => (
                <option key={g} value={g}>
                  {copy.card.gradePrefix} {g}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-zinc-800/70 text-xs text-zinc-400">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-mono tabular-nums text-zinc-200">
                {filteredVehicles.length} {copy.filters.countLabel}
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

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => runFullInventoryRefresh('manual')}
                disabled={isRefreshingInventory || isSyncingSheet}
                className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer disabled:opacity-50"
              >
                <RefreshCw
                  className={`w-3 h-3 ${isRefreshingInventory || isSyncingSheet ? 'animate-spin' : ''}`}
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

        {/* Vehicle Grid */}
        {filteredVehicles.length === 0 ? (
          <div className="rounded-xl bg-[#121215] border border-zinc-800/80 py-16 px-6 text-center space-y-4">
            <h3 className="font-display text-xl font-semibold text-zinc-100">
              {copy.emptyState.title}
            </h3>
            <p className="text-sm text-zinc-400 max-w-md mx-auto">{copy.emptyState.desc}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-md bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold transition-colors cursor-pointer"
            >
              {copy.emptyState.resetBtn}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVehicles.map((vehicle) => {
              const isSelected = selectedVehicleIds.includes(vehicle.id);
              const resolvedImage = resolveVehicleImage(vehicle);
              return (
                <article
                  key={vehicle.id}
                  onClick={() => setSelectedVehicle(vehicle)}
                  className={`group flex flex-col rounded-xl overflow-hidden bg-[#121215] border transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
                    isSelected
                      ? 'border-zinc-200 ring-1 ring-zinc-300/60'
                      : 'border-zinc-800/80 hover:border-zinc-600/80'
                  }`}
                >
                  {/* Vehicle Image with Top-Right Grade Label */}
                  <div className="relative aspect-[4/3] bg-zinc-950 overflow-hidden border-b border-zinc-800/70">
                    <img
                      key={resolvedImage}
                      src={resolvedImage}
                      alt={`${translateBrand(vehicle.brand, language)} ${translateModel(vehicle.model, language)}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(ev) => {
                        const target = ev.currentTarget;
                        if (target.dataset.fallbackApplied === '1') return;
                        target.dataset.fallbackApplied = '1';
                        target.src = vehicle.fallbackImageUrl;
                      }}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/80 border border-zinc-700/80 font-mono text-[11px] text-zinc-300">
                      #{vehicle.serialNumber}
                    </span>
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-black/85 border border-zinc-600/80 font-mono text-xs font-semibold text-zinc-100 tracking-wide">
                      {copy.card.gradePrefix} {vehicle.grade}
                    </span>
                  </div>

                  {/* Card Details: Model, Year, Mileage, Price */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-zinc-400">
                        <span>{translateBrand(vehicle.brand, language)}</span>
                        <span aria-hidden="true">·</span>
                        <span>{translateColor(vehicle.color, language)}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {translatePowertrain(vehicle.powertrain, language)} ·{' '}
                          <span className="font-mono">
                            {formatDisplacementLabel(vehicle.rawPowertrain, vehicle.displacementCc)}
                          </span>
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-semibold text-zinc-100">
                        {translateModel(vehicle.model, language)}
                      </h3>
                    </div>

                    <div className="grid grid-cols-3 gap-3 pt-3 border-t border-zinc-800/80">
                      <div>
                        <span className="block text-[11px] text-zinc-500">{copy.card.year}</span>
                        <span className="font-mono tabular-nums text-sm font-medium text-zinc-200">
                          {vehicle.year}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[11px] text-zinc-500">{copy.card.mileage}</span>
                        <span className="font-mono tabular-nums text-sm font-medium text-zinc-200">
                          {vehicle.mileageRecorded
                            ? `${vehicle.mileageKm.toLocaleString()} ${copy.card.kmUnit}`
                            : copy.card.mileagePending}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="block text-[11px] text-zinc-500">{copy.card.fobPrice}</span>
                        <span className="font-mono tabular-nums text-sm font-semibold text-white">
                          ${convertRmbToUsdCeil100(vehicle.fobPriceRmb, fxRate.cnyToUsd).toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div className="pt-2 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 group-hover:text-white">
                        <span>{copy.card.inspectBtn}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleVehicleSelection(vehicle.id);
                        }}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-zinc-100 text-zinc-950 hover:bg-white'
                            : 'bg-zinc-900 text-zinc-200 border border-zinc-700 hover:border-zinc-500 hover:text-white'
                        }`}
                      >
                        {isSelected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                        <span>{isSelected ? copy.card.selectedForOrder : copy.card.selectForOrder}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Google Drive File Picker Modal */}
      {isPickerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-lg rounded-xl bg-[#121215] border border-zinc-800 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-zinc-100">
                {copy.driveBar.pickerTitle}
              </h3>
              <button
                type="button"
                onClick={() => setIsPickerOpen(false)}
                className="w-8 h-8 inline-flex items-center justify-center rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isLoadingFiles ? (
              <div className="py-10 text-center text-sm text-zinc-400">
                {copy.driveBar.pickerLoading}
              </div>
            ) : driveFiles.length === 0 ? (
              <div className="py-10 text-center text-sm text-zinc-400">
                {copy.driveBar.pickerEmpty}
              </div>
            ) : (
              <div className="max-h-72 overflow-y-auto divide-y divide-zinc-800/80 border border-zinc-800 rounded-lg">
                {driveFiles.map((file) => (
                  <button
                    key={file.id}
                    type="button"
                    onClick={() => handleSelectDriveFile(file)}
                    className="w-full text-left px-4 py-3 hover:bg-zinc-900 flex items-center justify-between gap-3 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-zinc-100 truncate">{file.name}</p>
                      <p className="text-xs font-mono text-zinc-500 truncate">
                        {file.mimeType === 'text/csv' ? 'CSV' : 'Google Sheets'}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-zinc-500 shrink-0" />
                  </button>
                ))}
              </div>
            )}

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setIsPickerOpen(false)}
                className="px-4 py-2 rounded-md border border-zinc-700 text-xs font-medium text-zinc-300 hover:text-white cursor-pointer"
              >
                {copy.driveBar.pickerCancel}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Vehicle Inspection & Quote Detail Modal */}
      {selectedVehicle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-2xl rounded-xl bg-[#121215] border border-zinc-800 overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="relative h-56 sm:h-64 bg-zinc-950">
              <img
                key={resolveVehicleImage(selectedVehicle)}
                src={resolveVehicleImage(selectedVehicle)}
                alt={translateModel(selectedVehicle.model, language)}
                referrerPolicy="no-referrer"
                onError={(ev) => {
                  const target = ev.currentTarget;
                  if (target.dataset.fallbackApplied === '1') return;
                  target.dataset.fallbackApplied = '1';
                  target.src = selectedVehicle.fallbackImageUrl;
                }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121215] via-black/30 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedVehicle(null)}
                aria-label={copy.modal.close}
                className="absolute top-4 right-4 w-9 h-9 inline-flex items-center justify-center rounded-md bg-black/75 border border-zinc-700 text-zinc-200 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-zinc-300">
                    #{selectedVehicle.serialNumber} · {translateBrand(selectedVehicle.brand, language)}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                    {translateModel(selectedVehicle.model, language)}
                  </h3>
                </div>
                <span className="px-3 py-1 rounded bg-black/85 border border-zinc-600 font-mono text-sm font-semibold text-white shrink-0">
                  {copy.card.gradePrefix} {selectedVehicle.grade}
                </span>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="block text-xs text-zinc-500">{copy.modal.serialLabel}</span>
                  <span className="font-mono text-zinc-100">{selectedVehicle.serialNumber}</span>
                </div>
                <div>
                  <span className="block text-xs text-zinc-500">{copy.modal.vin}</span>
                  <span className="font-mono text-xs text-zinc-100 break-all">
                    {selectedVehicle.vin}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-zinc-500">{copy.card.mileage}</span>
                  <span className="font-mono tabular-nums text-zinc-100">
                    {selectedVehicle.mileageRecorded
                      ? `${selectedVehicle.mileageKm.toLocaleString()} ${copy.card.kmUnit}`
                      : copy.card.mileagePending}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-zinc-500">{copy.modal.color}</span>
                  <span className="text-zinc-100">
                    {translateColor(selectedVehicle.color, language)}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-zinc-500">{copy.modal.powertrain}</span>
                  <span className="text-zinc-100">
                    {translatePowertrain(selectedVehicle.powertrain, language)} ·{' '}
                    <span className="font-mono text-zinc-300">
                      {formatDisplacementLabel(
                        selectedVehicle.rawPowertrain,
                        selectedVehicle.displacementCc
                      )}
                    </span>
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-zinc-500">{copy.card.year}</span>
                  <span className="font-mono tabular-nums text-zinc-100">{selectedVehicle.year}</span>
                </div>
                <div className="col-span-2 sm:col-span-3 pt-2 border-t border-zinc-800/80">
                  <span className="block text-xs text-zinc-500">{copy.modal.exteriorCheck}</span>
                  <span className="text-zinc-200 whitespace-pre-line">
                    {translateInspectionNotes(selectedVehicle.inspectionNotes, language)}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-zinc-500">{copy.modal.drClass}</span>
                  <span className="text-zinc-100">
                    {translateDrClassification(selectedVehicle.drClassification, language)}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-zinc-500">{copy.modal.catalytic}</span>
                  <span className="text-zinc-100">
                    {translateCatalyticStatus(selectedVehicle.catalyticStatus, language)}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-zinc-500">{copy.modal.fobUsd}</span>
                  <span className="font-mono tabular-nums text-base font-semibold text-white">
                    ${convertRmbToUsdCeil100(selectedVehicle.fobPriceRmb, fxRate.cnyToUsd).toLocaleString()} USD
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-800 flex flex-col sm:flex-row gap-3">
                {selectedVehicle.chaboshiPcUrl && (
                  <a
                    href={selectedVehicle.chaboshiPcUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-zinc-700 text-zinc-200 hover:bg-zinc-800 text-xs font-medium transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>{copy.modal.chaboshiReport}</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => toggleVehicleSelection(selectedVehicle.id)}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    selectedVehicleIds.includes(selectedVehicle.id)
                      ? 'bg-zinc-200 text-zinc-950 hover:bg-white'
                      : 'border border-zinc-700 text-zinc-100 hover:bg-zinc-800'
                  }`}
                >
                  {selectedVehicleIds.includes(selectedVehicle.id) ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Plus className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {selectedVehicleIds.includes(selectedVehicle.id)
                      ? copy.modal.selectedForOrder
                      : copy.modal.selectForOrder}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const v = selectedVehicle;
                    const usd = convertRmbToUsdCeil100(v.fobPriceRmb, fxRate.cnyToUsd);
                    setSelectedVehicle(null);
                    onOpenInquiry({
                      subject: `[#${v.serialNumber}] ${translateModel(v.model, language)} · VIN ${v.vin} · FOB $${usd.toLocaleString()} USD`,
                      category: 'used-cars',
                    });
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <span>{copy.modal.requestQuote}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sticky Multi-Vehicle Pre-Order Selection Bar */}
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
                onClick={() => setSelectedVehicleIds([])}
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

      {/* Multi-Vehicle Pre-Order Confirmation Modal */}
      <PreOrderModal
        isOpen={isPreOrderOpen}
        language={language}
        vehicles={selectedVehiclesList}
        cnyToUsd={fxRate.cnyToUsd}
        copy={copy.preOrder}
        gradePrefix={copy.card.gradePrefix}
        onRemoveVehicle={(id) => setSelectedVehicleIds((prev) => prev.filter((item) => item !== id))}
        onOrderConfirmed={() => setSelectedVehicleIds([])}
        onClose={() => setIsPreOrderOpen(false)}
      />
    </main>
  );
}
