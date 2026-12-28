# App Store screenshots

- `mobile/appstore-mobile-1..10.png`  1290 x 2796 (iPhone 6.9")
- `tablet/appstore-tablet-1..10.png`  2064 x 2752 (iPad 13")

Source: `compose.html?s=0..9&d=m|t` (s = slide, d = mobile or tablet). Serve the app folder
(e.g. `python3 -m http.server 4190` in the parent folder) and screenshot the page with headless
Chrome at the sizes above (`--virtual-time-budget=120000`, a persistent `--user-data-dir`).
Slide copy and gradients are defined in the `S` array at the top of the script in compose.html.

Style (28 Dec): pastel background, dark headline with a coloured italic second line, logo bars behind the phone. The earlier solid-colour template is `compose-solid.html`.
