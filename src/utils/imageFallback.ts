import { SyntheticEvent } from 'react';

export const LOCAL_FALLBACK_VEHICLE_IMAGE =
  '/src/assets/images/used_car_suv_metallic_1796287062645.jpg';

/**
 * Multi-stage, infinite-loop-safe <img> onError handler for Drive vehicle photos.
 * Step order:
 *  0 -> 1: Bundled local pre-cached photo (/drive-cache/images/<modelId>.jpg)
 *  1 -> 2: Direct Google Drive thumbnail fallback URL (if provided and different from current src)
 *  2 -> 3: Model-matched public fallback URL
 *  3 -> 4: Local bundled metallic SUV image (guaranteed available in dist/)
 */
export function handleVehicleImageError(
  ev: SyntheticEvent<HTMLImageElement>,
  directDriveFallbackUrl: string | undefined,
  modelFallbackUrl: string,
  bundledStaticUrl?: string
): void {
  const img = ev.currentTarget;
  const currentStep = Number(img.dataset.fallbackStep || '0');
  const currentSrc = img.getAttribute('src') || '';

  if (currentStep < 1 && bundledStaticUrl && bundledStaticUrl !== currentSrc) {
    img.dataset.fallbackStep = '1';
    img.src = bundledStaticUrl;
    return;
  }

  if (
    currentStep < 2 &&
    directDriveFallbackUrl &&
    directDriveFallbackUrl !== currentSrc
  ) {
    img.dataset.fallbackStep = '2';
    img.src = directDriveFallbackUrl;
    return;
  }

  if (
    currentStep < 3 &&
    modelFallbackUrl &&
    modelFallbackUrl !== currentSrc
  ) {
    img.dataset.fallbackStep = '3';
    img.src = modelFallbackUrl;
    return;
  }

  if (currentStep < 4 && LOCAL_FALLBACK_VEHICLE_IMAGE !== currentSrc) {
    img.dataset.fallbackStep = '4';
    img.src = LOCAL_FALLBACK_VEHICLE_IMAGE;
  }
}
