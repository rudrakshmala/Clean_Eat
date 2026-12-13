const STORAGE_VERSION = 1;

/**
 * Safely read and validate a versioned value from localStorage.
 * If corrupted or invalid, removes only that key and returns fallbackValue.
 */
export function safeGetStorage(key, fallbackValue, storage = typeof window !== 'undefined' ? window.localStorage : null, validator = null) {
  if (!storage) return fallbackValue;
  try {
    const raw = storage.getItem(key);
    if (raw === null || raw === undefined) return fallbackValue;

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || parsed.version !== STORAGE_VERSION || !('data' in parsed)) {
      storage.removeItem(key);
      return fallbackValue;
    }

    if (validator && !validator(parsed.data)) {
      storage.removeItem(key);
      return fallbackValue;
    }

    return parsed.data;
  } catch {
    try {
      storage.removeItem(key);
    } catch {
      // ignore storage removal errors
    }
    return fallbackValue;
  }
}

/**
 * Safely write a versioned value to localStorage.
 */
export function safeSetStorage(key, value, storage = typeof window !== 'undefined' ? window.localStorage : null) {
  if (!storage) return false;
  try {
    storage.setItem(key, JSON.stringify({ version: STORAGE_VERSION, data: value }));
    return true;
  } catch {
    return false;
  }
}
