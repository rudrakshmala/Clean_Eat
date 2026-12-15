import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  SUPPORTED_SCHEMA_VERSION,
  getCachedRemoteConfig,
  syncRemoteConfigInBackground,
} from '../remoteConfigSync';

describe('remoteConfigSync safety', () => {
  beforeEach(() => {
    const store = new Map();
    globalThis.localStorage = {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: (k) => store.delete(k),
      clear: () => store.clear(),
    };
    vi.restoreAllMocks();
  });

  it('rejects non-HTTPS endpoints', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    await syncRemoteConfigInBackground('http://insecure.example.com/config.json');
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('ignores remote config with unsupported future schemaVersion', async () => {
    localStorage.setItem(
      'cleaneat_remote_config_v1',
      JSON.stringify({ schemaVersion: SUPPORTED_SCHEMA_VERSION, dataVersion: 1, branding: { name: 'Old' } })
    );

    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({
        schemaVersion: SUPPORTED_SCHEMA_VERSION + 1,
        dataVersion: 2,
        branding: { name: 'Future' },
      }),
    });

    const result = await syncRemoteConfigInBackground('https://example.com/config.json');
    expect(result.branding.name).toBe('Old');
    expect(getCachedRemoteConfig().branding.name).toBe('Old');
  });

  it('returns cached config when offline', async () => {
    localStorage.setItem(
      'cleaneat_remote_config_v1',
      JSON.stringify({ schemaVersion: 1, dataVersion: 3, announcements: ['Hi'] })
    );
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Network error'));

    const result = await syncRemoteConfigInBackground('https://example.com/config.json');
    expect(result.announcements).toEqual(['Hi']);
  });
});
