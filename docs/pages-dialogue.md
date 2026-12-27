# V-Bridge · Conversation demo

[Website](https://minhhau0747.github.io/v-bridge-releases/#demo) · [Pages maintenance](pages.md)

- [x] Review the existing manual talk view, public privacy notes and language choices.
- [x] Check that a visible demo automatically plays a complete meeting exchange, then loops. Use six scripted turns and a simulated clock in `scripts/check-dialogue.mjs`.
- [x] Alternate VI → EN/DE with EN/DE → VI. Show the current speaker, speech, translation and reading phases. Keep audio opt-in, use only installed device voices and never request a microphone.
- [x] Check pause, replay, reduced motion, manual T, scrolling, app language, mobile layout and release links.
- [x] Publish the static site and verify on GitHub Pages.

## Playback

The 38.4-second loop uses six 6.4-second turns. Each shows the source line, a short translation step and a translated reply. A viewer can pause, replay, change language pairs or press T for a manual sample. The demo waits for Play when reduced motion is enabled and suspends when the tab or demo is hidden. Local speech is optional and depends on the device. The demo does not use meeting data, a microphone or a translation service.

## Repeat the checks

Run `node scripts/check-dialogue.mjs` and `node scripts/check-pages.mjs` with Playwright and Chromium available. To test the published version, pass the website URL as the first argument to each script. The dialogue test uses a controlled clock and simulated device voices. It validates timing and language routing, not audio quality.

## Live verification

The [published site revision](https://github.com/MinhHau0747/v-bridge-releases/commit/d0b01716a9f421e584aa3989aea1296367aa635c) matched the HTML, JavaScript and CSS in Git. A fresh Chromium session reached turn three in real time without input, showing VI → EN, EN → VI and VI → EN. Clock-based tests passed at 360 and 1280 px and the full site checks passed at 320, 390, 768, 1024 and 1440 px. Voice availability and quality depend on the device.
