import { SyntheticEvent } from 'react';

export const LOCAL_FALLBACK_VEHICLE_IMAGE =
  '/src/assets/images/used_car_suv_metallic_1796287062645.jpg';

/**
 * Multi-stage, infinite-loop-safe <img> onError handler for Drive vehicle photos.
 * Step order:
 *  0 -> 1: Direct Google Drive thumbnail fallback URL (if provided and different from current src)
 *  1 -> 2: Model-matched public fallback URL (e.g. Wikimedia Commons)
 *  2 -> 3: Local bundled metallic SUV image (guaranteed available in dist/)
 */
export function handleVehicleImageError(
  ev: SyntheticEvent<HTMLImageElement>,
  directDriveFallbackUrl: string | undefined,
  modelFallbackUrl: string
): void {
  const img = ev.currentTarget;
  const currentStep = Number(img.dataset.fallbackStep || '0');
  const currentSrc = img.getAttribute('src') || '';

  if (
    currentStep < 1 &&
    directDriveFallbackUrl &&
    directDriveFallbackUrl !== currentSrc
  ) {
    img.dataset.fallbackStep = '1';
    img.src = directDriveFallbackUrl;
    return;
  }

  if (
    currentStep < 2 &&
    modelFallbackUrl &&
    modelFallbackUrl !== currentSrc
  ) {
    img.dataset.fallbackStep = '2';
    img.src = modelFallbackUrl;
    return;
  }

  if (currentStep < 3 && LOCAL_FALLBACK_VEHICLE_IMAGE !== currentSrc) {
    img.dataset.fallbackStep = '3';
    img.src = LOCAL_FALLBACK_VEHICLE_IMAGE;
  }
}
