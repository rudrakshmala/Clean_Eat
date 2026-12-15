/**
 * White-label Gym Configuration loader (from signed JSON or QR payload).
 * Unified product brand: Clean Eat.
 */

export const DEFAULT_GYM_CONFIG = {
  productName: 'Clean Eat',
  gymId: 'default',
  gymName: 'Clean Eat',
  logoUrl: '',
  primaryColor: '#10b981',
  accentColor: '#059669',
  welcomeMessage: 'Welcome to your personalized nutrition & fitness plan.',
  contactNumber: '',
};

export function parseGymQrPayload(qrString) {
  try {
    const data = typeof qrString === 'string' ? JSON.parse(qrString) : qrString;
    if (!data || !data.gymId || !data.gymName) {
      return { valid: false, error: 'Missing gymId or gymName in QR payload', config: DEFAULT_GYM_CONFIG };
    }
    return {
      valid: true,
      config: {
        ...DEFAULT_GYM_CONFIG,
        ...data,
        productName: 'Clean Eat',
      },
    };
  } catch {
    return { valid: false, error: 'Invalid QR config JSON', config: DEFAULT_GYM_CONFIG };
  }
}
