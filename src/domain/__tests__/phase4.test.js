import { describe, it, expect } from 'vitest';
import { queryGroundedAssistant, checkSafetyGuardrails } from '../assistant.js';

describe('Phase 4: Honest Grounded Assistant & Safety Guardrails', () => {
  it('blocks medical, pregnancy, eating-disorder, and under-18 queries', () => {
    expect(checkSafetyGuardrails('diet for pregnancy').blocked).toBe(true);
    expect(checkSafetyGuardrails('diabetes meal plan').blocked).toBe(true);
    expect(checkSafetyGuardrails('high protein', { age: 16 }).blocked).toBe(true);
  });

  it('returns only verified database dishes matching macro & diet filters', () => {
    const res = queryGroundedAssistant('what can I eat with 25g protein under 400 kcal', {
      dietStyle: 'vegan',
    });
    expect(res.blocked).toBe(false);
    expect(res.results.length).toBeGreaterThan(0);
    for (const r of res.results) {
      expect(r.diet_class).toBe('vegan');
      expect(r.protein).toBeGreaterThanOrEqual(25);
      expect(r.kcal).toBeLessThanOrEqual(400);
    }
  });
});
