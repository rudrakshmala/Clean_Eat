/**
 * Clearly labelled Demo Mode sample gym data for sales demonstrations.
 */

export const DEMO_GYM_DATA = {
  isDemo: true,
  bannerText: 'DEMO MODE — Sample Gym Data (Iron Paradise Fitness, Pune)',
  gymConfig: {
    productName: 'Clean Eat',
    gymId: 'demo_iron_paradise',
    gymName: 'Iron Paradise Fitness (Demo)',
    primaryColor: '#10b981',
    accentColor: '#059669',
    welcomeMessage: 'Welcome to Iron Paradise Fitness — powered by Clean Eat.',
    contactNumber: '+91-98765-43210',
  },
  sampleMembers: [
    { id: 'm1', name: 'Ananya Sharma', diet: 'pure-veg', goal: 'fat_loss', adherencePct: 88, targetKcal: 1650 },
    { id: 'm2', name: 'Vikram Deshmukh', diet: 'eggetarian', goal: 'muscle_gain', adherencePct: 92, targetKcal: 2650 },
    { id: 'm3', name: 'Kabir Mehta', diet: 'vegan', goal: 'maintenance', adherencePct: 81, targetKcal: 2100 },
  ],
};
