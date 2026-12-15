export const SUPPORTED_SCHEMA_VERSION = 1;
const CACHE_KEY = 'cleaneat_remote_config_v1';

export const DEFAULT_REMOTE_CONFIG_URL =
  import.meta.env.VITE_REMOTE_CONFIG_URL ||
  'https://rudrakshmala.github.io/Clean_Eat/data/config.json';

export function getCachedRemoteConfig() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed.schemaVersion === 'number' &&
      parsed.schemaVersion <= SUPPORTED_SCHEMA_VERSION
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export async function syncRemoteConfigInBackground(
  url = DEFAULT_REMOTE_CONFIG_URL
) {
  if (!url || !url.startsWith('https://')) {
    return getCachedRemoteConfig();
  }
  if (typeof window !== 'undefined' && window.location?.hostname === 'localhost') {
    return getCachedRemoteConfig();
  }

  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) return getCachedRemoteConfig();

    const remote = await res.json();
    if (
      !remote ||
      typeof remote.schemaVersion !== 'number' ||
      remote.schemaVersion > SUPPORTED_SCHEMA_VERSION
    ) {
      // Schema is newer than this app understands — ignore safely
      return getCachedRemoteConfig();
    }

    const cached = getCachedRemoteConfig();
    if (!cached || (remote.dataVersion ?? 0) > (cached.dataVersion ?? 0)) {
      localStorage.setItem(CACHE_KEY, JSON.stringify(remote));
      return remote;
    }

    return cached;
  } catch {
    // Offline or network error — return cached data
    return getCachedRemoteConfig();
  }
}
