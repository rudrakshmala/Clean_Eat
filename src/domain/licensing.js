/**
 * Offline Gym Licence Validation.
 * Validates seat limits, expiry date, and revocation status.
 */

export function validateLicenceOffline(licence, activeMemberCount = 0, now = new Date()) {
  if (!licence || !licence.gymId || !licence.expiresAt) {
    return { valid: false, status: 'missing', message: 'No active gym licence found.' };
  }
  if (licence.revoked) {
    return { valid: false, status: 'revoked', message: 'This gym licence has been revoked. Contact support.' };
  }
  const expiry = new Date(licence.expiresAt);
  if (Number.isNaN(expiry.getTime()) || expiry < now) {
    return {
      valid: false,
      status: 'expired',
      message: `Gym licence expired on ${licence.expiresAt}. Please renew to continue.`,
    };
  }
  if (typeof licence.seatLimit === 'number' && activeMemberCount > licence.seatLimit) {
    return {
      valid: false,
      status: 'seat_limit_exceeded',
      message: `Member seat limit (${licence.seatLimit}) exceeded (${activeMemberCount} active).`,
    };
  }
  return {
    valid: true,
    status: 'active',
    daysRemaining: Math.ceil((expiry - now) / (1000 * 60 * 60 * 24)),
  };
}
