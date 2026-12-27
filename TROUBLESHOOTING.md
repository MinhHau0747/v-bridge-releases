# Troubleshooting V-Bridge for Windows

[Tiếng Việt](README.vi.md) · [First-call setup](README.md#set-up-your-first-call) · [FAQ](FAQ.md)

Test with a short, invented phrase before joining a real call. Note the app version, service, translation direction and voice. Change one setting at a time. **Settings** is labelled **Thiết lập** in Vietnamese.

## Windows blocks the download or app

Download from the [official releases](https://github.com/MinhHau0747/v-bridge-releases/releases) and verify the SHA-256 checksum below. An unfamiliar-app warning and an antivirus detection are different situations; preserve the exact message when requesting help. A matching checksum confirms agreement with the published digest, not approval by every security product.

If antivirus, Smart App Control or organization policy blocks the app, consult Windows Security or your IT team. Do not disable protection or replace system files to make it run. For a suspected altered download, [report it privately](SECURITY.md). Portable still needs permission to run; VB-CABLE is a separate driver installation.

## The microphone does not respond

1. Select the physical headset microphone in V-Bridge, rather than CABLE Output.
2. Open **Guide → Open setup guide** (**Hướng dẫn → Mở hướng dẫn thiết lập**) and test the microphone. Check hardware mute and input volume.
3. Check Windows microphone permissions, including access for desktop apps. Ask IT if a managed PC blocks access.
4. Hold the configured talk key, **T** by default, while speaking; release it when finished. Check whether another application has exclusive control of the microphone.

If filtering misses your voice, test in a quiet room with the mic close to your mouth, then review the app's microphone environment and sensitivity choices. If the talk key works only while V-Bridge has focus, check **Devices → Use T outside the V-Bridge window** before using it from the tray or another app.

## The meeting cannot hear my translation

The VB-CABLE names describe the two ends of one cable:

| Setting | Select |
| --- | --- |
| V-Bridge physical microphone | Your headset microphone |
| V-Bridge translated audio output | **CABLE Input** |
| Meet, Teams or Zoom microphone | **CABLE Output** |
| Meeting speaker | Your headphones |

Re-select devices after reconnecting a headset or installing VB-CABLE. Unmute the meeting microphone and watch its input meter during a test phrase. If local monitoring works but that meter does not move, check this route first. The **Original voice** switch sends your original speech; check its state before testing.

## Google Meet, Chrome and application capture

In Meet, choose **CABLE Output** as the microphone and your headphones as the speaker. Allow the browser microphone permission. If meeting noise processing cuts off synthesized speech, compare its available processing settings during a test call.

For incoming translation, play meeting audio, open **Two-way translation** and select the meeting application marked **◉**. Application capture requires Windows build 20348 or newer. Reopen the listening window and reselect the app if it restarts.

**◉ Chrome captures the application and related processes, not one chosen tab.** Other audible Chrome tabs may be included. Close unrelated tabs or use a dedicated meeting application where practical. A separate window does not guarantee isolation. A playback-device source includes all apps and notifications using that device.

## I hear echoes or repeated translations

Use headphones. For one headset, prefer **◉ application capture** and send Vietnamese playback to the headset. With device capture, send translated speech to a different device or choose captions only. Keep meeting playback off the VB-CABLE translated microphone route. Remove unnecessary monitoring or Windows “Listen to this device” routes that feed audio back into itself.

## Incoming translation will not start or stays silent

- **Gemini Live:** check the Gemini key, internet and selected audio source. Captions only still sends source audio to Gemini.
- **Eco:** install **Whisper CPU** and keep internet available for text translation. GPU files alone are insufficient. Start with captions only; spoken Vietnamese also needs VieNeu installed and ready.
- Confirm meeting audio plays through the selected app or device. Reopen the listening window after restarting the meeting app or changing devices.
- Select **Start listening** explicitly. Hiding captions does not stop capture; use **Stop listening** when finished.

## The voice is distorted, clipped or delayed

First compare the recognized text with the played voice. Incorrect text points to input, language or recognition; correct text with poor audio points to the voice engine or output route.

1. Test a short phrase with a fixed built-in voice. Compare the first phrase after startup with a repeated phrase.
2. Check the partner language and whether you are testing the incoming or outgoing voice you intended.
3. Let local engines finish loading. Close CPU/GPU-heavy programs. For VieNeu, try a CPU mode if GPU startup fails, or a lighter mode if speech falls behind. For F5-TTS, compare the faster quality setting.
4. For a cloned voice, use a clean sample from one consenting speaker, without music, echo or clipping. Preview it before the call. Match Speaker and a saved matching Gemini voice differ from a cloned sample.
5. For cloud delays, check network stability and provider quota/status. If only recipients hear the problem, compare meeting audio processing and the virtual microphone route.

Word highlighting uses estimated playback timing and may drift. State whether the audio or only the highlighted word is early or late. Do not attach a real meeting recording to a public report.

## German does not offer my English cloned voice

Choose German as the partner language and select its German voice. Outgoing German uses Gemini Live or Eco. The English Google/VieNeu/F5 clone paths are not used for German output. Incoming German → Vietnamese has separate reader choices, including VieNeu; these do not set the outgoing German voice.

## Local Whisper or GPU mode fails

For [offline Vietnamese → English](README.md#use-whisper-offline), put the required Whisper folder beside the app executable, without an extra nested folder from extraction. Portable and Lite need the CPU add-on unless files are already present; Full includes CPU and GPU files.

Whisper GPU requires compatible NVIDIA hardware and drivers. Outgoing local Whisper can fall back to CPU when CPU files are available. Incoming Eco deliberately uses Whisper CPU. VieNeu has separate CPU/GPU options and installation; F5-TTS requires a compatible NVIDIA GPU. Installing one engine does not prepare the others.

## API errors, quotas and unexpected costs

Check that the key belongs to the selected provider and that the model or voice is available to that account. Review billing and quota in the provider dashboard. Rate limiting may require waiting or reducing usage; another V-Bridge package does not change provider quotas. Outgoing Eco still uses Gemini transcription; incoming Eco still needs online text translation. See [costs and no-key options](FAQ.md#is-v-bridge-free-what-could-cost-money).

Never paste a key into an issue, screenshot or log. Rotate exposed keys with the provider.

## Delete history, voice samples or saved keys

Use **History → Clear history** to remove local turn entries and recordings. To avoid new saved Gemini turns, turn off both **Record** and **Settings → Save the text of each turn**. Text history off alone does not suppress transcripts attached to recorded turns. Cleanup of entries older than 30 days runs at app startup. See [privacy](PRIVACY.md#local-storage-and-deletion).

Voice samples are separate from history. Use the corresponding engine's sample/voice removal control where available. Deleting a saved matching voice differs from deleting a cloned sample or uninstalling a model. For Google replicated voices, **Delete replicated voice** attempts a provider deletion request and clears the local selection. Verify provider-side removal with the provider; the local confirmation does not establish what the provider retained.

For a complete local reset, exit V-Bridge from the tray first. Open `%LOCALAPPDATA%\Meeting Voice Bridge VI-EN` in File Explorer. Saved provider key files are named `ai-key-<provider>` (for example, `ai-key-gemini`); delete only the intended files. Removing the whole app data folder also removes settings, history, samples and managed components, so securely save anything you intend to keep first. Local key deletion does not revoke the key: revoke or rotate it in the provider account as needed. Backups and exported files need separate deletion.

## Work PCs and network restrictions

Ask IT before installing VB-CABLE, downloading model runtimes or sending meeting content to external services. Firewalls and proxies may block downloads or cloud calls. Share the exact error and service with IT; do not bypass organization controls. If permitted, local Whisper with Windows speech supports offline Vietnamese → English, but does not provide offline incoming translation.

## Verify downloads and update safely

1. Open the [official releases](https://github.com/MinhHau0747/v-bridge-releases/releases) and read the notes for the version you plan to install.
2. Download that version's package and `SHA256SUMS.txt` from the same release. In PowerShell, run this command, replacing the filename with your download:

   ```powershell
   Get-FileHash .\MeetingVoiceBridge-v5-Lite-Setup-win-x64.exe -Algorithm SHA256
   ```

3. Compare all 64 digest characters with the entry for that exact filename. If they differ, do not run it; download again from the official release or [report privately](SECURITY.md).
4. Stop listening, finish active speech and **Exit** from the tray. Closing the window may leave the app running.
5. For Portable, extract the new ZIP into a fresh folder. Add compatible optional Whisper files according to the release instructions. For installers, use the official package and follow its prompts.
6. Recheck services, devices and recording/history switches, then make a test call. Settings live outside the Portable folder and can carry over between versions.

## I cannot find What's New

Check the version under **Settings → Updates**. The button appears starting with 5.8.1. If you still see an older version, exit the tray app before opening the new copy. Check that your shortcut points to the updated installation or the folder you just extracted. The release history opens offline.

## Still need help?

Use the [bug report form](https://github.com/MinhHau0747/v-bridge-releases/issues/new?template=bug_report.yml) with a synthetic phrase, expected/actual results, package, Windows build, service, voice and audio route. Crop screenshots and remove personal details. Suspected security or privacy problems belong in a [private report](SECURITY.md).

**Tiếng Việt** · Xem [hướng dẫn tiếng Việt](README.vi.md) và báo lỗi bằng tiếng Việt nếu thuận tiện. Ghi rõ chiều dịch, dịch vụ, giọng và thiết bị; dùng câu mẫu thay cho nội dung họp thật.
