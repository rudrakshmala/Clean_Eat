import { Capacitor, registerPlugin } from '@capacitor/core';

const ApkUpdater = registerPlugin('ApkUpdater');

const LAST_CHECK_KEY = 'cleaneat_apk_last_check';
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

export const DEFAULT_APK_VERSION_URL =
  import.meta.env.VITE_APK_VERSION_URL ||
  'https://rudrakshmala.github.io/Clean_Eat/apk/version.json';

export async function checkForApkUpdate({
  force = false,
  url = DEFAULT_APK_VERSION_URL,
} = {}) {
  if (!Capacitor.isNativePlatform() || Capacitor.getPlatform() !== 'android') {
    return { available: false };
  }

  if (!url.startsWith('https://')) {
    return { available: false };
  }

  if (!force) {
    const lastCheck = Number(localStorage.getItem(LAST_CHECK_KEY) || 0);
    if (Date.now() - lastCheck < ONE_DAY_MS) {
      return { available: false };
    }
  }

  try {
    const installed = await ApkUpdater.getAppVersion();
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) {
      return { available: false };
    }

    const remote = await res.json();
    localStorage.setItem(LAST_CHECK_KEY, String(Date.now()));

    if (
      remote &&
      typeof remote.versionCode === 'number' &&
      remote.versionCode > Number(installed.versionCode) &&
      typeof remote.apkUrl === 'string' &&
      remote.apkUrl.startsWith('https://') &&
      typeof remote.sha256 === 'string'
    ) {
      return { available: true, update: remote, installed };
    }

    return { available: false };
  } catch {
    // Offline or unreachable — fail silently on background check
    return { available: false };
  }
}

export async function getInstalledApkVersion() {
  if (!Capacitor.isNativePlatform() || Capacitor.getPlatform() !== 'android') {
    return null;
  }
  try {
    return await ApkUpdater.getAppVersion();
  } catch {
    return null;
  }
}

export async function installApkUpdate(update) {
  return ApkUpdater.downloadAndInstall({
    url: update.apkUrl,
    sha256: update.sha256,
  });
}
