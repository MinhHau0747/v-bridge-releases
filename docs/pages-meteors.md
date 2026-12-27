# GitHub Pages · Shooting stars

- [x] Review the aurora and the page layout on the public release branch.
- [x] Add staggered trails to the sky. Keep the meeting demo usable and respect reduced motion.
- [x] Check movement, fade-out, responsive layouts and the live site. Preserve the Windows releases.

Run `node scripts/check-meteors.mjs` with Chromium and Playwright as outlined in [Pages maintenance](pages.md). Pass the website URL to verify a deployment.

[Published revision](https://github.com/MinhHau0747/v-bridge-releases/commit/f7ba7df86784f7f923b03218109903ed9c604201) passed motion checks in Chromium at 320, 390, 1024 and 1440 px. The public HTML and CSS matched the Git blobs. The first pair appears shortly after page load, followed by four individual streaks on a 14-second loop. Reduced motion hides the decorative layer. The live demo advanced to its second turn during playback.
