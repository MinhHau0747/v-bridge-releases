# V-Bridge · GitHub Pages

[Website](https://minhhau0747.github.io/v-bridge-releases/) · [Release notes](../CHANGELOG.md)

[Conversation demo and playback checks](pages-dialogue.md)

[Shooting stars and reduced motion checks](pages-meteors.md)

## Launch checklist

- [x] Confirm v5.8.0 packages, privacy notes, screenshot versions and license boundaries. Use only the public release repository.
- [x] Check the page with Playwright. Include both interface languages, VI ↔ EN and VI ↔ DE, push-to-talk simulation, the guide and download URLs.
- [x] Build a light, bilingual page using the icon palette, a glass waveform and sample conversations. Use a device voice where available. Request no microphone access.
- [x] Publish only the contents of `site/` to `gh-pages`. Check public HTTPS, file integrity and release links.
- [x] Link the verified site from the README and repository homepage. Preserve release tags and Windows packages.

## Verification

The [Pages deployment](https://github.com/MinhHau0747/v-bridge-releases/actions/runs/51986603899) succeeded at `712ab53`. The HTTPS site returned HTTP 200. Ten public files matched their Git blobs. Both language interfaces passed browser checks at widths of 320, 390, 768, 1024 and 1440 pixels. Playback depends on installed voices. Browser automation checks the playback control and fallback, not the sound quality.

All five v5.8.0 asset URLs returned HTTP 200 with the expected sizes. The four package digests provided by GitHub matched the published checksum file. The Windows binaries were not executed or modified.

## Maintenance

### Dark redesign

- [x] Check the original light page against the new dark theme checks.
- [x] Replace the three light screenshots with existing public dark equivalents.
- [x] Match the desktop reference with a plum backdrop, upper-right light arc, paired translation lines and a push-to-talk waveform. Retire the centered ring prototype before publishing.
- [x] Frame the demo with a teal and purple aurora over a night landscape. Keep the text area dim and respect reduced motion.
- [x] Verify the demo in both languages, reduced motion, small screens, guide, packages and sharing preview. Publish and check the live page.

The [aurora deployment](https://github.com/MinhHau0747/v-bridge-releases/commit/dfdee63d007ce3b4cb80ec5fea3535602eaf3481) passed the public Chromium checks at all five viewport widths. Eleven public assets matched Git. The follow-up mobile adjustment fades the arc earlier to keep it clear of the Vietnamese text at 320 px.

### Current guide

The website lists the 5.8.1 downloads and offline release history. The four guide images still show 5.8.0 because those screens are unchanged. The site includes a mode comparison, Eco prerequisites, system requirements and links to feedback forms. Historical media stays available to readers of earlier releases.

### Updating the website

From this public repository, use Node.js and Playwright with Chromium installed. Run `node scripts/check-pages.mjs` locally or pass the live URL as the first argument. Set `CHROMIUM` to override the executable path. For each new version, update release URLs, sizes and screenshot labels in `site/index.html` and `site/app.js` together with the README.

After review on main, publish with `git subtree push --prefix=site origin gh-pages` from a full clone of this repository. Do not publish the desktop application's private working tree.
