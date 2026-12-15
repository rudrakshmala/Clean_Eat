import React, { useEffect, useState } from 'react';
import { checkForApkUpdate, installApkUpdate } from '../services/apkUpdater';

export default function ApkUpdateDialog() {
  const [update, setUpdate] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | downloading | permission | error
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    let mounted = true;
    checkForApkUpdate().then((res) => {
      if (mounted && res.available) {
        setUpdate(res.update);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  if (!update) return null;

  const handleInstall = async () => {
    setStatus('downloading');
    setErrorMsg('');
    try {
      const res = await installApkUpdate(update);
      if (res?.status === 'permission_required') {
        setStatus('permission');
      } else {
        setStatus('idle');
      }
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err?.message ||
          'Could not download or verify the update. Please check your internet connection and try again.'
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <h2 className="text-lg font-bold text-gray-900">
          Update Available (v{update.versionName})
        </h2>

        {update.notes && (
          <p className="mt-2 whitespace-pre-line text-sm text-gray-600">
            {update.notes}
          </p>
        )}

        {status === 'permission' && (
          <div className="mt-3 rounded-lg bg-amber-50 p-3 text-xs text-amber-800">
            Android needs your permission to install updates from Clean Eat.
            Please turn on <strong>Allow from this source</strong> in Settings,
            then come back and tap <strong>Update Now</strong>.
          </div>
        )}

        {status === 'error' && (
          <div className="mt-3 rounded-lg bg-red-50 p-3 text-xs text-red-700">
            {errorMsg}
          </div>
        )}

        <div className="mt-5 flex justify-end gap-3">
          {!update.mandatory && status !== 'downloading' && (
            <button
              type="button"
              onClick={() => setUpdate(null)}
              className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100"
            >
              Later
            </button>
          )}
          <button
            type="button"
            disabled={status === 'downloading'}
            onClick={handleInstall}
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
          >
            {status === 'downloading' ? 'Downloading...' : 'Update Now'}
          </button>
        </div>
      </div>
    </div>
  );
}
