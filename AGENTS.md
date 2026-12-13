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
- AppleSignInOption is shared by login and registration and uses the owner's Apple Developer credentials through Supabase OAuth; do not switch to managed Apple or modify existing Google authentication.

- Practice preferences are account-scoped in practice_preferences; guest choices stay in memory, avoiding cross-account leakage and retaining signed-in settings across devices.
- Deviation defaults, bounds and metronome beat duration live in lib/practice/settings.ts; scoring and graphs use the chosen tolerance, so feedback matches the visible target band.
- raagsForSystem provides the full learner catalog sorted by local display name at every level; Carnatic scale references are separate entries rather than relabelled Hindustani pakads, preventing mixed teaching notation.
- Metronome clicks use lib/audio/metronome.ts; real tabla stays separate and sampled.

# Native app and distribution
- Capacitor wraps the existing React app; native platforms grant full practice, while public web visitors get one real Listen & Repeat preview and signed-in web admins retain the complete coach.
- Store trials and purchases stay in Apple/Google; app code must not add a trial counter, purchase entitlement, or teacher charge.
- capacitor.config.ts uses sandbox hot reload for development; store sync must set CAPACITOR_SERVER_URL=https://raagconnect.com, never retain the sandbox URL or remove server.url before native OAuth deep links exist.
