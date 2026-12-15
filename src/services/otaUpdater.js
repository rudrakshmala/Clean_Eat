import { Capacitor } from '@capacitor/core';
import { CapacitorUpdater } from '@capgo/capacitor-updater';

export const DEFAULT_OTA_MANIFEST_URL =
  import.meta.env.VITE_OTA_MANIFEST_URL ||
  'https://rudrakshmala.github.io/Clean_Eat/ota/production.json';

let otaCheckedThisLaunch = false;

/**
 * Return the currently active OTA bundle version, or null on web / error.
 */
export async function getInstalledOtaVersion() {
  if (!Capacitor.isNativePlatform()) {
    return null;
  }
  try {
    const current = await CapacitorUpdater.current();
    return current?.bundle?.version || 'builtin';
  } catch {
    return null;
  }
}

/**
 * Fetch the OTA manifest via GET (cache: no-store), compare with the installed
 * bundle version, download if newer (verifying checksum), and queue for next launch.
 * Fails silently when offline.
 */
export async function checkAndDownloadOtaUpdate({
  force = false,
  url = DEFAULT_OTA_MANIFEST_URL,
} = {}) {
  if (!Capacitor.isNativePlatform()) {
    return { updated: false };
  }

  if (!force && otaCheckedThisLaunch) {
    return { updated: false };
  }
  otaCheckedThisLaunch = true;

  if (!url.startsWith('https://')) {
    return { updated: false };
  }

  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) {
      return { updated: false };
    }

    const remote = await res.json();
    const checksum = remote?.checksum || remote?.sha256;

    if (
      !remote ||
      typeof remote.version !== 'string' ||
      !remote.version ||
      typeof remote.url !== 'string' ||
      !remote.url.startsWith('https://') ||
      typeof checksum !== 'string' ||
      !checksum
    ) {
      return { updated: false };
    }

    const current = await CapacitorUpdater.current();
    const currentVersion = current?.bundle?.version || 'builtin';

    if (currentVersion === remote.version) {
      return {
        updated: false,
        currentVersion,
        latestVersion: remote.version,
      };
    }

    const bundle = await CapacitorUpdater.download({
      url: remote.url,
      version: remote.version,
      checksum,
    });

    await CapacitorUpdater.next({ id: bundle.id });

    return {
      updated: true,
      currentVersion,
      latestVersion: remote.version,
    };
  } catch {
    // Offline or unreachable — fail silently
    return { updated: false };
  }
}
