# V-Bridge · GitHub Pages

[Website](https://minhhau0747.github.io/v-bridge-releases/) · [Release notes](../CHANGELOG.md)

## Launch checklist

- [x] Confirm v5.8.0 packages, privacy notes, screenshot versions and license boundaries. Use only the public release repository.
- [x] Check the page with Playwright. Include both interface languages, VI ↔ EN and VI ↔ DE, push-to-talk simulation, the guide and download URLs.
- [x] Build a light, bilingual page using the icon palette, a glass waveform and sample conversations. Use a device voice where available. Request no microphone access.
- [ ] Publish only the contents of `site/` to `gh-pages`. Check public HTTPS, file integrity and release links.
- [ ] Link the verified site from the README and repository homepage. Preserve release tags and Windows packages.

## Maintenance

From this public repository, use Node.js and Playwright with Chromium installed. Run `node scripts/check-pages.mjs` locally or pass the live URL as the first argument. Set `CHROMIUM` to override the executable path. For each new version, update release URLs, sizes and screenshot labels in `site/index.html` and `site/app.js` together with the README.

After review on main, publish with `git subtree push --prefix=site origin gh-pages` from a full clone of this repository. Do not publish the desktop application's private working tree.
