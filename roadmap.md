# Practice-at-home delivery

Completed:
- Mobile web UX: dynamic viewport and safe areas, visible-center tap verification, thumb navigation, scrollable pitch graph, device-specific phone guidance, and equal-weight Apple-first sign-in.
- Progress: streak, raags practised, accuracy trend and recent practice.
- Teacher reference recording and student imitation with tempo-aligned contours.
- Raag reference pages and searchable Song Library with sample verification labels.
- Find a Raag replaces student-facing Gemini; requests, voting, suggestions and expert review screens. Legacy AI endpoint removed.
- Class workspace: private invites, join, homework creation/editing, student progress and timestamped recording feedback.
- Teacher Classes / Lessons / Events tabs; parent progress-only linking.
- Raag Circles, optional weekly reflections, private follows and age-13+ participation gate.
- Practice-first homepage, simplified navigation, preserved host modes and coming-soon plans.
- Generated offline app shell with preview guards; account-scoped, idempotent attempt outbox.
- 25 unit tests passed; browser checks passed for homepage, honest lookup, sample song navigation, microphone feedback, mobile navigation, signed-in progress and teacher tabs.
- Real class/invite/homework/reference/imitation/feedback roundtrip passed, including anonymous private-recording denial; temporary class and recordings cleaned up.
- Production build generated service worker successfully.

Remaining verification:
- Live request/vote/unvote and expert approval were prepared but not run; no request test rows were created.
- Parent linking between separate accounts and community posting/follow mutations were not browser-tested.
- Full offline reload on the published custom domain still needs publishing and verification; preview deliberately registers no worker.
- Final audio-loading and community-disable refinements have build coverage, not a repeated browser roundtrip.

Blocked on user media:
- Realistic recorded tanpura for C, C#, D, D#, E and F; Light tanpura works until recordings are supplied.

Earlier unrelated follow-up:
- Stripe sandbox end-to-end verification still requires organizer onboarding in the configured sandbox and a signed webhook confirmation test.

Apple sign-in:
- Completed: active Continue with Apple button on sign-in and sign-up, using the owner's saved Apple Developer credentials and preserving Google and email.
- Browser-verified: the login handoff returns 302 and opens Apple's Raag Connect Web sign-in page; the registration button is enabled and neither screen reports runtime errors.
- A complete Apple account sign-in and return session still require the owner's Apple ID.

## Fix-first audit (Dec 12)

Completed:
- Deleted exactly the five owner-approved E2E records: the test class, its availability slot and cancelled booking, and two sandbox payments; verified all five absent and the other two classes intact.
- Events: honest upcoming empty state, full dates, 12-hour times, distinct generic titles, no empty event image boxes, no loading/count contradiction.
- Footer and legal/contact links; real About and Artists pages; aliases for broken account links.
- Classes: incomplete teacher listings hidden, Sitar category corrected, realistic search copy, teacher details, duration and booking guidance.
- Songs: one library-level verification note, complete language filters, no repeated sample warnings.
- Browser verification passed for all public fix-first flows; 39 tests passed.

Already satisfied:
- Homepage has no audio Detector card; its lookup links open Find a Raag.
- The separate Candidates list is not present on the public site.

## Tradition and human pitch practice

Completed:
- All levels show the full tradition-specific raag catalog alphabetically; no beginner-only subset.
- Tradition-only raag lists, local names and swaras; cross-tradition references only in About.
- Adjustable deviation replaces volume; explanatory icon and level defaults; selected tolerance used in exercises, teacher comparison and hold feedback.
- Beat-based speed and audible metronome; target band reflects chosen tolerance.
- Private signed-in preferences saved in Cloud; guest choices last for the open session.
- 55 tests pass; browser-verified controls, tradition filters, About, mobile deviation and signed-in save/reload/reset.

Remaining verification:
- Real voice and acoustic metronome bleed on phone/iPad microphones need device testing; synthetic pitch tests do not establish musical judgment.
- New Carnatic scale references and existing phrases still need a teacher’s review.

## Native app and store preparation (Dec 13)

Completed:
- Added Capacitor iPhone/iPad and Android projects, branded icons and launch screens, microphone permissions, safe-area behavior, and repeatable local Xcode instructions in docs/app-store.md.
- Matched Plans and the visitor homepage to free download, 30 days free, then one lifetime purchase; Teacher currently free and Detector monthly coming soon.
- Applied owner-confirmed regional pricing: Practice $29.99 US / ₹999 India once; Detector $4.99 US / ₹99 India monthly, 200 detections fair-use; Teacher currently free, future annual-only $49 US / ₹1,999 India.
- Added store-coming-soon actions, device certification wording, and the required Teacher, Parent, and Progress explanations without changing sign-in screens.
- Visitors get one real short Listen & Repeat web practice; native apps and signed-in admins retain the full coach. Owner account remains Organizer and was not changed.
- All 68 tests pass; guest, temporary-admin, phone and iPad browser checks passed with no page errors or horizontal overflow. Temporary admin role was removed after verification.

Remaining before store release:
- No separate trial counter, paywall, store charge, or teacher charge was added. Apple/Google introductory trials support subscriptions, not a one-time non-consumable purchase, so a store-compatible 30-day trial design remains unresolved.
- App Store Connect listing, archive upload, and TestFlight require the owner's Apple Developer account and a Mac with Xcode.
- Production sync uses https://raagconnect.com to preserve existing OAuth; native deep-link OAuth is needed before a self-contained bundled release.
- Real iPhone/iPad microphone, acoustic metronome bleed, native sign-in return and purchases remain unverified.
- Store links remain unavailable until the real App Store and Play Store listings exist.

## Project monitoring fixes (Dec 14)

Completed:
- Public class lists and details now use a narrow teacher-name lookup without exposing private profile fields; signed-out list and detail browser checks passed and the temporary listing was removed.
- Class calendar loading now reads the saved private calendar link and reports lookup failures; the deployed calendar function returned real available times.
- All 68 tests pass and both monitoring findings are resolved as fixed.
