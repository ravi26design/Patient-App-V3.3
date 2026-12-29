# App Store screenshots

- `mobile/appstore-mobile-1..10.png`  1290 x 2796 (iPhone 6.9")
- `tablet/appstore-tablet-1..10.png`  2064 x 2752 (iPad 13")

Source: `compose.html?s=0..9&d=m|t` (s = slide, d = mobile or tablet). Serve the app folder
(e.g. `python3 -m http.server 4190` in the parent folder) and screenshot the page with headless
Chrome at the sizes above (`--virtual-time-budget=120000`, a persistent `--user-data-dir`).
Slide copy and gradients are defined in the `S` array at the top of the script in compose.html.

Style (28 Dec): pastel background, dark headline with a coloured italic second line, logo bars behind the phone. The earlier solid-colour template is `compose-solid.html`.

# Play Store (`play-store/`)

- `phone/playstore-phone-1..10.png`    1080 x 1920 (9:16)
- `tablet/playstore-tablet-1..10.png`  1600 x 2560 (10:16), for 7" and 10" tablets
- `graphics/play-feature-graphic-1024x500.png`, `graphics/play-icon-512.png`

Source: `compose-play.html?s=0..9&d=m|t` (Android frame; 9 and 10 are the onboarding slides.
Google Play takes at most 8 screenshots per device type, so pick 8 when uploading) and `feature-play.html`.

# App Store graphics (`graphics/`)

- `app-store-event-card-1920x1080.png`, `app-store-event-detail-1080x1920.png`  In-App Event images (no text, as Apple advises)
- `app-store-banner-1920x1080.png`  marketing banner (website, slides); not an App Store upload slot
- `app-store-icon-1024.png`

Source: `graphics-ios.html?k=card|detail|banner`, using `graphic-source-iphone.png` (2x capture of slide 1).
