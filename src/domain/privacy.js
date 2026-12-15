/**
 * India DPDP Act 2023 Compliance Helpers:
 * Consent tracking, data export, and data deletion.
 */

export const DPDP_CONSENT_VERSION = '2026-01';

export function createConsentRecord(userId, accepted = true) {
  return {
    userId,
    accepted,
    version: DPDP_CONSENT_VERSION,
    timestamp: new Date().toISOString(),
  };
}

export function exportUserDataBundle(profile, logs = [], plans = []) {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      dpdpVersion: DPDP_CONSENT_VERSION,
      profile,
      logs,
      plans,
    },
    null,
    2
  );
}
