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

- Review owner's "Fix first" audit list (Dec 12) and agree on which items to build
