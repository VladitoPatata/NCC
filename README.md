Night City Collector

Night City Collector is an unofficial fan project inspired by the experience of flipping through a physical trading card binder. I built it to keep track of my Cyberpunk TCG collection and quickly check which printings I still need.

## Try the public demo

Open [collection.html](collection.html) in a modern browser. The demo runs offline and includes **24 fictional printings** with CSS artwork.

- Flip through two-page spreads using the arrow buttons or a swipe.
- Search for a card or filter the binder by all, owned, or missing printings.
- Open a card to adjust its quantity, and pick a binder cover color.
- Export your demo collection as a JSON backup and import it again later.

The browser and Android versions store their collections locally. Use a demo JSON export to move your collection between them.

## What’s in this repository

This repository contains the public demo, its Android wrapper, and the build script. My personal version uses real cards. It gets artwork URLs from NetDeck, which powers the official Cyberpunk TCG catalog, and uses Fixer Datapad as an artwork fallback. Card details in that version also link to Cardmarket, where I can check prices, compare listings, or buy a copy.

The public demo uses fictional cards so the real catalog, card text, illustrations, and external integrations stay out of the shared code and APK. The real cards and their artwork belong to their respective rights holders.

## Build the Android APK

On Windows, you’ll need **PowerShell 7**, **OpenJDK 17**, **Android SDK Platform 35**, and **Android SDK Build Tools 35.0.0**. The build script looks for the JDK under `.android-tools/jdk-*` and the SDK under `.android-tools/sdk`. If you keep the tools elsewhere, set the `NCC_TOOLCHAIN` environment variable to the absolute path of the directory containing the JDK and SDK folders.

From the repository root, run:

```powershell
./android/build.ps1
```

The script generates `NCC-Demo-debug.apk` in the repository root and signs it with a locally generated test key. The APK requires **Android 11 or later** and uses the package ID `com.nightcitycollector.demo`, with separate storage from the personal version.

## Feedback and contributions

If you try the demo, I’d love to hear how navigation feels on a phone and whether it’s easy to find a missing printing or add a copy. Bug reports, suggestions, and pull requests are welcome. For a display issue, a screenshot and your device or browser version are helpful.

I used Codex to help write and revise the code, explore visual options, and set up the Android build. I made the feature and design decisions as the project evolved.

## License and credits

The original demo code is available under the [MIT License](LICENSE). Third-party notices are listed in [credits.txt](credits.txt), and Electrolize is distributed under its own [SIL Open Font License](Electrolize-LICENSE.txt).
