# Security reporting

Use a [private GitHub vulnerability report](https://github.com/MinhHau0747/v-bridge-releases/security/advisories/new) for exposed keys, unintended audio capture, privacy vulnerabilities or a suspected compromised download. Sign in and use **Security → Report a vulnerability**. Do not put sensitive details in public issues. Ordinary setup and audio problems can use the [bug report form](https://github.com/MinhHau0747/v-bridge-releases/issues/new?template=bug_report.yml).

## Versions and updates

These guides describe **V-Bridge 5.8.0 for Windows x64**. Use the [official releases page](https://github.com/MinhHau0747/v-bridge-releases/releases) to check the newest available release and its notes. This repository does not currently publish a version-by-version security maintenance or end-of-support schedule. The version named in a guide is not a promise of a support period, backported fixes or a response deadline.

Report a suspected vulnerability even if you found it in an older release. Include the exact version; if safe and practical, state whether it also occurs in the newest release. Do not repeat a test that would expose real meeting content or credentials. See [download verification and safe updates](TROUBLESHOOTING.md#verify-downloads-and-update-safely).

## What to include privately

- App version, package type, Windows build and selected service or voice engine.
- What happened, its security/privacy impact and minimal reproduction steps using synthetic data.
- For capture issues, the selected application/device source and output route.
- For download issues, the official download URL, filename and calculated SHA-256 digest.

Remove API keys, identifying paths, real meeting content and voice samples. Describe sensitive evidence first rather than attaching a full recording or unredacted log. Keep details private while the issue is assessed; do not use public issues to send credentials.

## Immediate actions

If a key was exposed, revoke or rotate it with the provider. Deleting a local key file does not revoke it. If capture behaves unexpectedly, select **Stop listening**, stop speaking and **Exit** V-Bridge from the tray. If a download fails verification, do not run it. On a work PC, notify your IT or security team according to your organization's process.

**Tiếng Việt** · [Gửi báo cáo riêng tư](https://github.com/MinhHau0747/v-bridge-releases/security/advisories/new) bằng tiếng Việt hoặc tiếng Anh. Không đăng khóa API, bản ghi họp hay mẫu giọng lên Issues. Xem [hướng dẫn tiếng Việt](README.vi.md) và [quyền riêng tư](PRIVACY.md).
