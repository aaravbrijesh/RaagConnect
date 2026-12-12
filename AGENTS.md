# Payment architecture
- Stripe backend helpers use explicitly named sandbox credentials and reject live events; legacy/live secrets are never fallback credentials, preventing accidental live payment activation.
- Successful Stripe checkout fulfillment runs in a service-role-only database transaction with a payment row lock and payment-linked bookings, so retries cannot partially fulfill or duplicate a purchase.
# Practice architecture
- Pitch detection, scoring and taal/raag analysis run in the browser (src/lib/audio, src/lib/practice); no server AI, because the correct answer is known in advance.
- Tabla is always real CC0 samples (src/assets/tabla); never synthesise tabla. Realistic tanpura uses recorded files listed in TANPURA_SAMPLES, falling back to the synthesised light tanpura.
- Raag definitions live in src/lib/music/raags.ts (static); songs, bandishes and user data live in the database.
- Advanced results never show a single artistry score; they show objective facts plus "Teacher review needed".
