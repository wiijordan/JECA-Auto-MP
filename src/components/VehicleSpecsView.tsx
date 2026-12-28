import { ArrowLeft, ExternalLink, RefreshCw } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BUNDLED_DRIVE_SPECS } from '../data/driveCacheSeed';
import {
  translateSpecCategory,
  translateSpecLabel,
  translateSpecValue,
} from '../i18n/specTranslator';
import { TranslationContent } from '../i18n/translations';
import { Language, ModelSpecSheet } from '../types';

interface VehicleSpecsViewProps {
  modelId: string;
  modelTitle: string;
  language: Language;
  copy: TranslationContent['usedCars']['models']['specs'];
  onBack: () => void;
}

export function VehicleSpecsView({
  modelId,
  modelTitle,
  language,
  copy,
  onBack,
}: VehicleSpecsViewProps) {
  const [specs, setSpecs] = useState<ModelSpecSheet | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const requestSeqRef = useRef(0);

  const loadBundledSpecFallback = useCallback(async (): Promise<ModelSpecSheet | null> => {
    const entry = BUNDLED_DRIVE_SPECS[modelId];
    const staticUrl = entry?.staticUrl || `/drive-cache/specs/${encodeURIComponent(modelId)}.json`;
    try {
      const res = await fetch(staticUrl, { cache: 'default' });
      if (!res.ok) return null;
      const raw = (await res.json()) as { data?: ModelSpecSheet } | ModelSpecSheet;
      const candidate =
        'data' in raw && raw.data ? raw.data : (raw as ModelSpecSheet);
      if (candidate && Array.isArray(candidate.categories) && candidate.categories.length > 0) {
        return candidate;
      }
    } catch {
      // ignore
    }
    return null;
  }, [modelId]);

  const fetchSpecs = useCallback(
    async (forceRefresh = false) => {
      const seq = ++requestSeqRef.current;
      setIsLoading(true);
      setHasError(false);

      const query = forceRefresh ? '?refresh=1' : '';
      const url = `/api/models/${encodeURIComponent(modelId)}/specs${query}`;

      for (let attempt = 0; attempt < 2; attempt++) {
        const controller = new AbortController();
        const timeoutId = window.setTimeout(() => controller.abort(), 12000);
        try {
          const res = await fetch(url, { cache: 'no-store', signal: controller.signal });
          if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
          }
          const payload = (await res.json()) as {
            ok?: boolean;
            specs?: ModelSpecSheet;
          };
          if (!payload.ok || !payload.specs || !Array.isArray(payload.specs.categories)) {
            throw new Error('Invalid spec payload');
          }
          if (seq === requestSeqRef.current) {
            setSpecs(payload.specs);
            setHasError(false);
            setIsLoading(false);
          }
          window.clearTimeout(timeoutId);
          return;
        } catch {
          window.clearTimeout(timeoutId);
          if (seq !== requestSeqRef.current) return;
          if (attempt === 0) {
            // Try bundled static snapshot right away on first API miss so production stays instant
            const fallbackSpecs = await loadBundledSpecFallback();
            if (seq !== requestSeqRef.current) return;
            if (fallbackSpecs) {
              setSpecs(fallbackSpecs);
              setHasError(false);
              setIsLoading(false);
              if (!forceRefresh) return;
            }
          } else {
            const fallbackSpecs = await loadBundledSpecFallback();
            if (seq !== requestSeqRef.current) return;
            if (fallbackSpecs) {
              setSpecs((prev) => prev || fallbackSpecs);
              setHasError(forceRefresh);
            } else {
              // Preserve previously rendered specs on transient refresh error
              setHasError(true);
            }
            setIsLoading(false);
          }
        }
      }
    },
    [modelId, loadBundledSpecFallback]
  );

  useEffect(() => {
    setActiveCategory('all');
    setSpecs(null);
    void fetchSpecs(false);
    return () => {
      requestSeqRef.current += 1;
    };
  }, [fetchSpecs]);

  const categories = specs?.categories ?? [];
  const visibleCategories =
    activeCategory === 'all'
      ? categories
      : categories.filter((c) => c.category === activeCategory);

  return (
    <div className="space-y-5">
      {/* Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-800/80">
        <div className="flex flex-wrap items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 hover:border-zinc-500 text-xs font-medium text-zinc-200 transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{copy.backToOverview}</span>
          </button>

          <div className="min-w-0">
            <h3 className="font-display text-base sm:text-lg font-semibold text-zinc-100 truncate">
              {copy.title}
            </h3>
            <p className="text-[11px] font-mono text-zinc-500 truncate">
              {modelTitle} · {modelId}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => void fetchSpecs(true)}
            disabled={isLoading}
            title={copy.refreshBtn}
            aria-label={copy.refreshBtn}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-zinc-800 bg-zinc-950 hover:border-zinc-600 text-xs text-zinc-300 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">{copy.refreshBtn}</span>
          </button>

          {specs?.sheetUrl && (
            <a
              href={specs.sheetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-zinc-800 bg-zinc-950 hover:border-zinc-600 text-xs text-zinc-300 hover:text-white transition-colors"
            >
              <span>{copy.openSheetBtn}</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      {/* Loading Skeleton */}
      {isLoading && !specs && (
        <div className="space-y-4 py-2" aria-live="polite">
          <p className="text-xs text-zinc-400">{copy.loading}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="rounded-lg bg-zinc-950/60 border border-zinc-800/70 p-4 space-y-3 animate-pulse"
              >
                <div className="h-3.5 w-28 bg-zinc-800 rounded" />
                <div className="space-y-2.5">
                  <div className="h-3 w-full bg-zinc-800/60 rounded" />
                  <div className="h-3 w-5/6 bg-zinc-800/60 rounded" />
                  <div className="h-3 w-4/5 bg-zinc-800/60 rounded" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Full Error State (when no cached specs exist yet) */}
      {hasError && !isLoading && !specs && (
        <div className="rounded-lg bg-zinc-950/70 border border-zinc-800 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-zinc-300">{copy.error}</p>
          <button
            type="button"
            onClick={() => void fetchSpecs(true)}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold transition-colors cursor-pointer shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{copy.retryBtn}</span>
          </button>
        </div>
      )}

      {/* Inline warning when refresh fails while keeping existing specs visible */}
      {hasError && !isLoading && specs && (
        <div className="rounded-md bg-zinc-950/80 border border-zinc-700/80 px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs text-zinc-300">
          <span>{copy.error}</span>
          <button
            type="button"
            onClick={() => void fetchSpecs(true)}
            className="text-zinc-100 hover:text-white underline underline-offset-2 shrink-0 cursor-pointer"
          >
            {copy.retryBtn}
          </button>
        </div>
      )}

      {/* Loaded Spec Categories */}
      {specs && categories.length > 0 && (
        <>
          {/* Category Filter Strip */}
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label={copy.title}
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer border ${
                activeCategory === 'all'
                  ? 'bg-zinc-100 text-zinc-950 border-zinc-100'
                  : 'bg-zinc-950/60 text-zinc-400 border-zinc-800 hover:text-zinc-100 hover:border-zinc-600'
              }`}
            >
              {copy.allCategories}
            </button>
            {categories.map((group) => {
              const isActive = activeCategory === group.category;
              return (
                <button
                  key={group.category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(group.category)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer border ${
                    isActive
                      ? 'bg-zinc-100 text-zinc-950 border-zinc-100'
                      : 'bg-zinc-950/60 text-zinc-400 border-zinc-800 hover:text-zinc-100 hover:border-zinc-600'
                  }`}
                >
                  {translateSpecCategory(group.category, language)}
                </button>
              );
            })}
          </div>

          {/* Structured Category Cards */}
          <div
            className={`grid gap-4 ${
              activeCategory === 'all'
                ? 'grid-cols-1 md:grid-cols-2'
                : 'grid-cols-1'
            }`}
          >
            {visibleCategories.map((group) => (
              <section
                key={group.category}
                className="rounded-lg bg-zinc-950/60 border border-zinc-800/80 overflow-hidden"
              >
                <div className="px-4 py-2.5 border-b border-zinc-800/80 bg-zinc-900/40 flex items-center justify-between gap-2">
                  <h4 className="text-xs font-semibold tracking-wide text-zinc-100">
                    {translateSpecCategory(group.category, language)}
                  </h4>
                  <span className="font-mono tabular-nums text-[11px] text-zinc-500">
                    {group.items.length}
                  </span>
                </div>

                <dl className="divide-y divide-zinc-800/50">
                  {group.items.map((item, idx) => {
                    const valueText = translateSpecValue(item.value, language);
                    const noteRaw = item.note?.trim() ?? '';
                    const noteText =
                      noteRaw && noteRaw !== item.value.trim()
                        ? translateSpecValue(noteRaw, language)
                        : '';
                    return (
                      <div
                        key={`${group.category}-${item.label}-${idx}`}
                        className="px-4 py-2.5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4"
                      >
                        <dt className="text-xs text-zinc-400 sm:max-w-[44%] shrink-0 leading-relaxed">
                          {translateSpecLabel(item.label, language)}
                        </dt>
                        <dd className="text-xs font-medium text-zinc-100 sm:text-right tabular-nums break-words leading-relaxed min-w-0">
                          <span>{valueText || '—'}</span>
                          {noteText && (
                            <span className="block text-[11px] font-normal text-zinc-500 mt-0.5 leading-snug">
                              {noteText}
                            </span>
                          )}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </section>
            ))}
          </div>

          {/* Subtle Metadata Footer */}
          {specs.verifiedAt && (
            <div className="pt-3 border-t border-zinc-800/60 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-500">
              <span>
                {copy.verifiedAtLabel}:{' '}
                <span className="font-mono tabular-nums text-zinc-400">
                  {specs.verifiedAt}
                </span>
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
}
