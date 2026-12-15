import { describe, it, expect } from 'vitest';
import { parseGymQrPayload } from '../whitelabel.js';
import { validateLicenceOffline } from '../licensing.js';
import { resolveConflictLWW } from '../sync.js';

describe('Phase 3: White-Label, Offline Licensing & Sync', () => {
  it('parses white-label gym QR payload and enforces Clean Eat product name', () => {
    const res = parseGymQrPayload(JSON.stringify({
      gymId: 'gym_iron_01',
      gymName: 'Iron Paradise Fitness',
      primaryColor: '#ef4444',
    }));
    expect(res.valid).toBe(true);
    expect(res.config.gymName).toBe('Iron Paradise Fitness');
    expect(res.config.productName).toBe('Clean Eat');
  });

  it('validates offline licence for active, expired, revoked, and seat-limit states', () => {
    const future = new Date(Date.now() + 86400000 * 30).toISOString();
    const past = new Date(Date.now() - 86400000).toISOString();

    expect(validateLicenceOffline({ gymId: 'g1', seatLimit: 50, expiresAt: future }, 20).valid).toBe(true);
    expect(validateLicenceOffline({ gymId: 'g1', seatLimit: 50, expiresAt: past }, 20).status).toBe('expired');
    expect(validateLicenceOffline({ gymId: 'g1', seatLimit: 50, expiresAt: future, revoked: true }, 20).status).toBe('revoked');
    expect(validateLicenceOffline({ gymId: 'g1', seatLimit: 10, expiresAt: future }, 15).status).toBe('seat_limit_exceeded');
  });

  it('resolves sync conflicts using Last-Write-Wins', () => {
    const older = { id: '1', weight: 75, updatedAt: '2026-12-15T10:00:00Z' };
    const newer = { id: '1', weight: 74.5, updatedAt: '2026-12-15T12:00:00Z' };
    expect(resolveConflictLWW(older, newer).weight).toBe(74.5);
  });
});
