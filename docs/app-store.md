# Raag Connect: iPhone, iPad and App Store setup

This repository now includes native Capacitor projects in `ios/` and `android/`, branded icons and launch screens, safe-area spacing, and microphone permission text. The same React app runs inside the native shell; there is no second music codebase to maintain.

## What is already prepared

- iOS and Android native projects using bundle/application ID `app.lovable.p34bde0abc9ee4c85b8e399cb52380d6b`.
- Display name **Raag Connect**.
- iPhone and iPad target families, with portrait and landscape layouts.
- Apple microphone purpose text and Android audio permission.
- Raag Connect icons and launch screens.
- Notch, Dynamic Island, home-indicator and Android gesture-bar spacing.
- Development hot reload from the Lovable sandbox.

The sandbox cannot sign an iOS archive or submit to Apple. Those steps require your Apple Developer account and a Mac with Xcode.

## 1. Open the project on your Mac

1. Use **Export to GitHub** in Lovable, then clone/download the latest repository on your Mac.
2. Install Xcode from the Mac App Store and sign in with the Apple ID enrolled in the Apple Developer Program.
3. In the project folder, run:

```bash
npm install
npx cap sync ios
npx cap open ios
```

The native `ios/` project already exists; do not run `cap add ios` again. If you deliberately start without the generated platform folder, first run `npm run build`, then `npx cap add ios`.

For Android, use Android Studio and run `npx cap sync android` before opening `android/`.

## 2. Run on a device or simulator

For development, the checked-in Capacitor configuration loads the Lovable sandbox so changes hot reload. In Xcode, select your Team under **Signing & Capabilities**, choose an iPhone/iPad simulator or connected device, and press Run.

Command-line alternatives:

```bash
npx cap run ios
npx cap run android
```

Test microphone access on real hardware. A simulator does not establish singing quality, tanpura/metronome bleed, or real-device latency.

## 3. Prepare a release without breaking sign-in

**Never archive with the sandbox hot-reload URL.** The existing Apple and Google sign-in flow uses the public web origin for its OAuth return. Until a separate native deep-link OAuth flow is built and verified, point the release shell at the published production app rather than removing the server block:

```bash
CAPACITOR_SERVER_URL=https://raagconnect.com npx cap sync ios
npx cap open ios
```

This preserves `https://raagconnect.com` as the sign-in return origin. Removing `server.url` would make the bundled origin `capacitor://localhost`, which the current OAuth configuration does not support. Do not change the existing Google or Apple sign-in code as part of archiving.

After every later update, pull the latest repository and run:

```bash
npm install
CAPACITOR_SERVER_URL=https://raagconnect.com npx cap sync ios
```

For Android, use `npx cap sync android` with the same environment value. A future self-contained/offline store release should add and test native OAuth deep links before removing `server.url`.

## 4. Create the App Store Connect listing

In [App Store Connect](https://appstoreconnect.apple.com):

1. **My Apps → + → New App**.
2. Platform: **iOS** (the same app supports iPhone and iPad).
3. Name: **Raag Connect**.
4. Primary language: **English (U.S.)**.
5. Bundle ID: register/select exactly `app.lovable.p34bde0abc9ee4c85b8e399cb52380d6b`.
6. SKU: an internal identifier such as `RAAGCONNECT01`.
7. Base app price: **Free**.
8. Category: **Music**, secondary **Education**.
9. Privacy Policy: `https://raagconnect.com/privacy`.
10. Terms: `https://raagconnect.com/terms`.
11. Support contact: `contact@raagconnect.com`.

Suggested subtitle: **Learn Indian Classical Music**.

### Store description starting copy

> Every song you love has a Raag. Find it. Learn it. Sing it.
>
> Learn a Raag. Sing it back. Get better every day. Practice Listen & Repeat, Sargam Ladder, Alankar, Sing a Phrase, long alaap and bandish with tanpura, real tabla and clear pitch feedback.
>
> Free download. 30 days free. Then pay once, practice forever.
>
> Best on S23 and above, Pixel 8 and above, and recent iPhones and iPads. Other devices are welcome to try it, but are not certified.

Do not submit screenshots or claims showing Detector as available; it is coming soon.

## 5. Pricing and in-app purchases

Owner-confirmed pricing:

| Product | Type | US | India | Current state |
| --- | --- | ---: | ---: | --- |
| Practice | Non-consumable, one time | $29.99 | ₹999 | Listing copy only; purchase not implemented |
| Detector | Monthly auto-renewing subscription | $4.99/month | ₹99/month | Coming soon; not built |
| Teacher | Extra annual purchase later | $49/year | ₹1,999/year | Currently free; do not charge |

Detector is separate from Practice, can be cancelled anytime, and should include a fair-use limit of **200 detections per month** when implemented. Teachers must never be charged monthly. No annual fee or renewal applies to Practice.

### Important trial limitation to resolve before selling

Apple's built-in introductory free trials are for **auto-renewable subscriptions**, not non-consumable one-time purchases. Apple documents this in [Set up introductory offers for auto-renewable subscriptions](https://developer.apple.com/help/app-store-connect/manage-subscriptions/set-up-introductory-offers-for-auto-renewable-subscriptions/). Google Play's free-trial offers are likewise subscription features.

Therefore, the requested “store-managed 30-day free period followed by a one-time non-consumable purchase” is not a product type the stores provide directly. This build deliberately contains **no separate trial counter, paywall, entitlement, or purchase flow**. Before turning on purchases, choose a store-compatible trial design rather than telling reviewers or users that Apple/Google already tracks this period. Do not create a non-consumable product with an introductory-offer setting that App Store Connect does not offer.

## 6. App privacy and permission review

- Microphone purpose is already in `ios/App/App/Info.plist`.
- Pitch analysis runs on the device.
- Raw audio is not shared unless the learner explicitly saves/shares it with a teacher.
- Account data can be linked to the signed-in user for classes, homework and progress.
- No personalised ads for children, no public under-13 profiles, and no open direct messages.
- Answer App Store Connect's privacy questionnaire from the actual final build, including any future analytics or purchase SDK.

## 7. TestFlight for friends, teachers and family

1. In Xcode, choose **Any iOS Device (arm64) → Product → Archive**.
2. Use **Distribute App → App Store Connect → Upload** with your paid Developer team.
3. Wait for the build to finish processing in App Store Connect.
4. Add an **Internal Testing** group for your own devices.
5. Create an **External Testing** group such as **Teachers & Students**.
6. Add the build, export-compliance answers and beta review information.
7. Invite testers by email or enable a **public TestFlight link**.
8. Testers install Apple's TestFlight app, accept the invitation, and install Raag Connect without paying.

TestFlight builds remain available for up to 90 days. Feedback gathered there does not create paid access or grandfather testers into a later App Store purchase.

## 8. Device certification checklist

Certify only after real-device checks on:

- Recent iPhones and iPads running iOS/iPadOS 17 or above.
- Samsung Galaxy S23 or above.
- Google Pixel 8 or above.

Check portrait and landscape, notch/gesture clearance, microphone prompts, tanpura and sampled tabla playback, real singing pitch traces, metronome bleed, sign-in return, class/homework sync, offline recovery, and App Store purchase restoration when that flow exists. Other devices remain welcome to try; do not block them.

## 9. Publish for review

Attach current iPhone and iPad screenshots, complete the privacy and content questionnaires, select the uploaded build, and submit for review. After approval, release manually or automatically in App Store Connect. Publishing the Lovable website does not submit or update a native App Store build; native changes require a new Xcode archive and App Store Connect release.
