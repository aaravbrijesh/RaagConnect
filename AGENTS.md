# Payment architecture
- Stripe backend helpers use explicitly named sandbox credentials and reject live events; legacy/live secrets are never fallback credentials, preventing accidental live payment activation.
- Successful Stripe checkout fulfillment runs in a service-role-only database transaction with a payment row lock and payment-linked bookings, so retries cannot partially fulfill or duplicate a purchase.
# Practice architecture
- Pitch detection, scoring and taal/raag analysis run in the browser (src/lib/audio, src/lib/practice); no server AI, because the correct answer is known in advance.
- Tabla is always real CC0 samples (src/assets/tabla); never synthesise tabla. Realistic tanpura uses recorded files listed in TANPURA_SAMPLES, falling back to the synthesised light tanpura.
- Raag definitions live in src/lib/music/raags.ts (static); songs, bandishes and user data live in the database.
- Advanced results never show a single artistry score; they show objective facts plus "Teacher review needed".
- Learning and library pages use LearningLayout and TanStack Query; mutations invalidate affected class, progress and review keys, so private information stays scoped to the signed-in user.
- Offline uses vite-plugin-pwa generateSW and src/lib/offline.ts as its sole guarded registrar; only public pages and hashed assets are cached, never Cloud API requests or private recordings.
- The practice outbox is temporary and account-scoped with stable attempt UUIDs; conflict-ignore retries prevent duplicated progress and cross-account attribution.
- Teacher imitation bounds DTW input while preserving original frame indices, so long takes cannot allocate an unbounded comparison matrix.
- Song approval and invitation code resolution use narrow authenticated database functions; community participation requires an explicit 13+ opt-in and displays no public learner identity.
- Unknown songs use library requests, never audio AI; the obsolete analyze-raag function is removed for v1.

- Circle reads require explicit community opt-in, except authors retain their own reflections; scope cached circle queries to account and consent so turning participation off cannot retain other learners’ posts.
- AppleSignInOption is shared by login and registration and remains disabled until the owner supplies Apple Developer credentials; do not enable managed Apple or modify existing Google authentication to prepare it.
