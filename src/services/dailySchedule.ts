const LAST_REFRESH_SLOT_KEY = 'jeca_last_18h_refresh_slot';
const LAST_REFRESH_TIME_KEY = 'jeca_last_inventory_refresh_iso';

function toLocalDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getNextDailyRefreshDate(hour = 18, minute = 0, now = new Date()): Date {
  const next = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    hour,
    minute,
    0,
    0
  );
  if (now.getTime() >= next.getTime()) {
    next.setDate(next.getDate() + 1);
  }
  return next;
}

export function getMsUntilNextDailyRefresh(hour = 18, minute = 0, now = new Date()): number {
  const next = getNextDailyRefreshDate(hour, minute, now);
  return Math.max(1000, next.getTime() - now.getTime());
}

/**
 * Returns the YYYY-MM-DD identifier of the most recent 18:00 window that has already occurred.
 * If current local time is before 18:00 today, the latest passed window belongs to yesterday.
 */
export function getLatestPassedRefreshSlotKey(hour = 18, minute = 0, now = new Date()): string {
  const todayTarget = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    hour,
    minute,
    0,
    0
  );
  if (now.getTime() >= todayTarget.getTime()) {
    return toLocalDateKey(todayTarget);
  }
  const yesterdayTarget = new Date(todayTarget);
  yesterdayTarget.setDate(yesterdayTarget.getDate() - 1);
  return toLocalDateKey(yesterdayTarget);
}

export function hasMissedScheduledRefresh(hour = 18, minute = 0, now = new Date()): boolean {
  try {
    const lastSlot = window.localStorage.getItem(LAST_REFRESH_SLOT_KEY);
    if (!lastSlot) return false;
    const currentPassedSlot = getLatestPassedRefreshSlotKey(hour, minute, now);
    return lastSlot !== currentPassedSlot;
  } catch {
    return false;
  }
}

export function markDailyRefreshCompleted(
  hour = 18,
  minute = 0,
  now = new Date()
): { slotKey: string; isoTime: string } {
  const slotKey = getLatestPassedRefreshSlotKey(hour, minute, now);
  const isoTime = now.toISOString();
  try {
    window.localStorage.setItem(LAST_REFRESH_SLOT_KEY, slotKey);
    window.localStorage.setItem(LAST_REFRESH_TIME_KEY, isoTime);
  } catch {
    // Ignore storage quota / privacy mode restrictions
  }
  return { slotKey, isoTime };
}

export function initializeSlotIfUnset(hour = 18, minute = 0, now = new Date()): void {
  try {
    if (!window.localStorage.getItem(LAST_REFRESH_SLOT_KEY)) {
      window.localStorage.setItem(
        LAST_REFRESH_SLOT_KEY,
        getLatestPassedRefreshSlotKey(hour, minute, now)
      );
    }
  } catch {
    // Ignore storage restrictions
  }
}

export function getSavedLastRefreshTimeIso(): string | null {
  try {
    return window.localStorage.getItem(LAST_REFRESH_TIME_KEY);
  } catch {
    return null;
  }
}
