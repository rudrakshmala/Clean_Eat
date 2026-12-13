# Clean Eat — Launch Checklist

| Item | Status | Evidence |
| --- | --- | --- |
| 4-diet & allergy/dislike enforcement | PASS | `src/domain/diet.js`, `src/domain/__tests__/phase1.test.js` |
| Mifflin-St Jeor + 1200/1500 kcal floor | PASS | `src/domain/nutrition.js`, `phase1.test.js` |
| Health & under-18 screening | PASS | `screenHealthRisks` in `src/domain/diet.js` |
| Corrupted `localStorage` recovery + ErrorBoundary | PASS | `src/domain/storage.js`, `src/components/ErrorBoundary.jsx` |
| Commercial-safe food database (USDA CC0) | PASS | `src/data/foodDatabase.js` |
| 50-profile meal plan generator verification | PASS | `src/domain/__tests__/phase2.test.js` |
| Multi-tenant Supabase schema & RLS | PASS (Schema) | `supabase/migrations/001_initial_schema.sql` (requires live Supabase deploy to run integration tests) |
| Razorpay webhook signature verification | PASS (Code) | `supabase/functions/razorpay-webhook/index.ts` |
| DPDP Act legal drafts | PASS (Draft) | `docs/legal/LEGAL_DRAFTS.md` (pending lawyer review) |
| PWA & Capacitor APK config | PASS | `public/manifest.webmanifest`, `capacitor.config.json` |
| CI workflow (`npm test` + `npm run build`) | PASS | `.github/workflows/ci.yml` |
