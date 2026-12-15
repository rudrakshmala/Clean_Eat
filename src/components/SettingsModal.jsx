import React, { useEffect, useState } from 'react';
import { Settings, X, RefreshCw, ShieldCheck, Download } from 'lucide-react';
import {
  checkAndDownloadOtaUpdate,
  DEFAULT_OTA_MANIFEST_URL,
  getInstalledOtaVersion,
} from '../services/otaUpdater.js';
import {
  checkForApkUpdate,
  DEFAULT_APK_VERSION_URL,
  getInstalledApkVersion,
} from '../services/apkUpdater.js';

export default function SettingsModal({ isOpen, onClose, onResetDefaults }) {
  const [checking, setChecking] = useState(false);
  const [webVersion, setWebVersion] = useState(null);
  const [apkInfo, setApkInfo] = useState(null);
  const [latestOta, setLatestOta] = useState(null);
  const [latestApkCode, setLatestApkCode] = useState(null);
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    Promise.all([getInstalledOtaVersion(), getInstalledApkVersion()]).then(
      ([webVer, apkVer]) => {
        if (!active) return;
        setWebVersion(webVer);
        setApkInfo(apkVer);
      }
    );
    return () => {
      active = false;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCheckUpdates = async () => {
    setChecking(true);
    setStatusMsg('');
    try {
      const [otaRes, apkRes, otaManifestRes, apkManifestRes] = await Promise.all([
        checkAndDownloadOtaUpdate({ force: true }),
        checkForApkUpdate({ force: true }),
        fetch(DEFAULT_OTA_MANIFEST_URL, { cache: 'no-store' })
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null),
        fetch(DEFAULT_APK_VERSION_URL, { cache: 'no-store' })
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null),
      ]);

      if (otaManifestRes?.version) setLatestOta(otaManifestRes.version);
      if (typeof apkManifestRes?.versionCode === 'number') {
        setLatestApkCode(apkManifestRes.versionCode);
      }

      if (otaRes?.updated) {
        setStatusMsg('New web update downloaded — restart app to apply.');
      } else if (apkRes?.available) {
        setStatusMsg(`New APK v${apkRes.update.versionName} available.`);
      } else if (otaManifestRes || apkManifestRes) {
        setStatusMsg('You are up to date.');
      } else {
        setStatusMsg('Could not reach update server.');
      }
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-100">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center font-bold">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-slate-900">Settings</h3>
              <p className="text-xs text-slate-500">Manage local preferences and stored data</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <p>
            All meal plans and recipes are filtered locally against your diet, allergies, and dislikes. General guidance, not medical advice.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs text-slate-600 space-y-0.5">
              <div>
                <span className="font-semibold text-slate-800">Web bundle:</span>{' '}
                {webVersion || 'web'}
                {latestOta ? ` (latest: ${latestOta})` : ''}
              </div>
              <div>
                <span className="font-semibold text-slate-800">APK versionCode:</span>{' '}
                {apkInfo?.versionCode ?? 'N/A'}
                {latestApkCode != null ? ` (latest: ${latestApkCode})` : ''}
              </div>
            </div>
            <button
              type="button"
              onClick={handleCheckUpdates}
              disabled={checking}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-50 shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              {checking ? 'Checking...' : 'Check for updates'}
            </button>
          </div>
          {statusMsg && (
            <p className="text-[11px] font-medium text-slate-600">{statusMsg}</p>
          )}
        </div>

        <div className="flex items-center justify-between pt-2">
          <button
            onClick={() => {
              onResetDefaults();
              onClose();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 hover:text-rose-700"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reset All Local Data
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
