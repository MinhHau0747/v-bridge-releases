**English** · [Tiếng Việt](README.vi.md)

<h1 align="center"><img src="assets/v-bridge-icon.png" alt="" width="40" valign="middle"> V-Bridge</h1>

<p align="center"><strong>Real-time voice translation for Windows meetings</strong><br>
Speak Vietnamese. Your team hears English or German. Follow their replies in Vietnamese.</p>

<p align="center">
  <a href="CHANGELOG.md"><img alt="Version 5.8.1" src="https://img.shields.io/badge/version-5.8.1-7655ce"></a>
  <a href="#downloads-for-windows-x64"><img alt="Windows x64" src="https://img.shields.io/badge/Windows-x64-0078D4"></a>
  <a href="https://github.com/MinhHau0747/v-bridge-releases/releases"><img alt="Downloads" src="https://img.shields.io/github/downloads/MinhHau0747/v-bridge-releases/total?label=downloads"></a>
  <a href="EULA-Bridge.txt"><img alt="Free to use" src="https://img.shields.io/badge/free_to_use-238636"></a>
</p>

**[Get V-Bridge from Microsoft Store](https://apps.microsoft.com/detail/9PM3J1706SX2)**

The free Store edition includes Whisper CPU. For NVIDIA GPU support, choose Full on GitHub.

**[Download Portable · 78.8 MB](https://github.com/MinhHau0747/v-bridge-releases/releases/download/v5.8.1/V-Bridge-5.8.1-Portable-win-x64.zip)** · [Try the demo](https://minhhau0747.github.io/v-bridge-releases/#demo) · [Website](https://minhhau0747.github.io/v-bridge-releases/) · [Quick start](#set-up-your-first-call)

![V-Bridge showing an English question, Vietnamese captions and a translated reply](assets/two-way-580.gif)

*Sample conversation in V-Bridge 5.8.0. [Watch the short walkthrough](https://raw.githubusercontent.com/MinhHau0747/v-bridge-releases/main/media/V-Bridge-5.8.0-Overview.mp4).*

## What you can do

- **Speak in a meeting.** Hold **T** to speak Vietnamese. V-Bridge sends translated speech through a virtual microphone to Meet, Teams, Zoom or another compatible app.
- **Follow replies.** Read Vietnamese captions or listen in Vietnamese. Keep captions above your call and use the floating bar for mic controls.
- **Prepare recurring calls.** Save names and terminology in a project, or start with a QA, development or business preset.

## Downloads for Windows x64

| Package | Size | Best for |
| --- | ---: | --- |
| [Portable ZIP](https://github.com/MinhHau0747/v-bridge-releases/releases/download/v5.8.1/V-Bridge-5.8.1-Portable-win-x64.zip) | 78.8 MB | Trying the app without installing |
| [Lite installer](https://github.com/MinhHau0747/v-bridge-releases/releases/download/v5.8.1/MeetingVoiceBridge-v5-Lite-Setup-win-x64.exe) | 67.7 MB | Start menu shortcut and uninstaller |
| [Full installer](https://github.com/MinhHau0747/v-bridge-releases/releases/download/v5.8.1/MeetingVoiceBridge-v5-Setup-win-x64.exe) | 1.59 GB | Bundled Whisper CPU and NVIDIA GPU support |
| [Whisper CPU add-on](https://github.com/MinhHau0747/v-bridge-releases/releases/download/v5.8.1/MeetingVoiceBridge-v5-Whisper-CPU-win-x64.zip) | 369.5 MB | Adding offline speech translation or Eco listening to Portable or Lite |

[Verify SHA-256](https://github.com/MinhHau0747/v-bridge-releases/releases/download/v5.8.1/SHA256SUMS.txt) · [How to check a file](FAQ.md) · [Release notes](https://github.com/MinhHau0747/v-bridge-releases/releases/tag/v5.8.1)

**Before you install**

Lite and Full are unsigned. Windows or your organization may block them. On a managed PC, check with your administrator. The app is [free to use under its EULA](EULA-Bridge.txt). Cloud providers may charge separately.

**Updating?** Right-click the V-Bridge tray icon and choose **Exit**. Extract Portable into a fresh folder or run the matching installer. Add Whisper to the new folder if needed.

## System requirements

- Windows 10 or 11 x64, a microphone and headphones or speakers. Installers require build 19041 or later. Per-app listening requires Windows build 20348 or later. On earlier builds, capture a playback device.
- A virtual microphone for other participants to hear the translation. Install VB-CABLE separately if needed. Driver installation requires administrator approval.
- Internet for cloud features and initial downloads. Gemini needs an API key. Local Whisper can use a CPU. NVIDIA acceleration and F5-TTS require a compatible NVIDIA GPU.

## Set up your first call

1. Extract the entire Portable ZIP and run `MeetingVoiceBridge-v5.exe`, or start the installed app. Choose English and open **Get started**. To repeat setup, select **Guide → Open setup guide**. For Gemini, use **Get API key**, then paste and save the key in V-Bridge.
2. Select your physical microphone, click **Test mic** and speak for two seconds.
3. Hold **T**, say “Xin chào” and release. This preview plays on your headphones or speakers. A selected cloud service still receives the input.
4. In your meeting app, choose the virtual microphone shown by V-Bridge. For VB-CABLE, V-Bridge plays into **CABLE Input** and the meeting uses **CABLE Output** as its microphone. Keep the real headphones as meeting output. If needed, install the driver in **Devices** and restart Windows when prompted.

<details>
<summary>View the four-step setup</summary>

![First-time setup in Vietnamese, with an empty API key field](assets/get-started-580.png)

</details>

Select **VI ↔ EN** or **VI ↔ DE** before starting. In **Two-way translation**, choose the meeting app marked **◉** to reuse your headset. If you capture an entire device, route translated speech to a different output. Select **Start listening**. Hiding captions keeps capture running. **Stop listening** ends it.

## Translation modes

Choose speaking and listening modes independently. This table covers the main workflows.

| Mode | Speak Vietnamese | Follow replies | Internet and setup |
| --- | --- | --- | --- |
| Gemini Live | English or German | Vietnamese captions or speech | Online, Gemini API key |
| Eco | English or German | Vietnamese captions or speech | Online text translation. See setup below. |
| Local Whisper | English | Select a separate online listening mode | Offline after setup, no key for local translation |

**Eco setup**

Speaking uses Gemini transcription and requires a Gemini key. For listening, install Full or [add Whisper CPU](#use-whisper-offline) to Portable or Lite. Select **Eco** under **Two-way translation**. Speech recognition runs locally and text goes to Microsoft Translator, with Google Translate as fallback. For Vietnamese audio, prepare VieNeu first. Captions alone do not need a voice engine.

### Use Whisper offline

Full includes Whisper. For Lite or Portable, exit V-Bridge and extract the CPU add-on into the folder containing the executable. The default installer folder is `%LOCALAPPDATA%\Programs\Meeting Voice Bridge`. Check that `whisper` sits beside the EXE. Reopen **Service and voice**, choose local Whisper and use a Windows English voice.

## Screenshots

<details>
<summary>Speaking and the floating bar</summary>

![Translated speech with microphone controls](assets/speak-580.gif)

![Floating bar with the original voice switch](assets/bar-580.gif)

Still images · [Speaking](assets/speak-580.png) · [Floating bar](assets/bar-580.png) · [Two-way translation](assets/two-way-580.png)

</details>

<details>
<summary>History and light theme</summary>

![Sample translation history](assets/history-580.png)

![Two-way translation in light mode](assets/two-way-580-light.png)

</details>

## What's new

**[5.8.1 · What's New in Settings](CHANGELOG.md)** — Open **Settings → Updates → What's New** to see changes from 5.0.0 through 5.8.1. Your installed version is highlighted. The history follows your interface language and works offline.

![What's New in V-Bridge 5.8.1 with the Vietnamese interface](assets/whats-new-581.png)

[All releases](https://github.com/MinhHau0747/v-bridge-releases/releases) · [Full changelog](CHANGELOG.md)

## Help and troubleshooting

[FAQ](FAQ.md) · [Troubleshooting](TROUBLESHOOTING.md) · [Report a bug or request a feature](https://github.com/MinhHau0747/v-bridge-releases/issues/new/choose) · [Contributing](CONTRIBUTING.md) · [Community guidelines](CODE_OF_CONDUCT.md)

## Privacy and security

Ask permission before sharing audio or using voice samples. App capture may include other tabs. Device capture can include notifications and other apps. Cloud services may receive speech, text and context.

To avoid saving per-turn history, turn off **both** text history in **Settings** and **Record**. Recorded turns can retain transcripts even with text history disabled. Startup cleanup removes history and recordings older than 30 days. To remove them sooner, choose **History → Clear history**.

[Privacy details](PRIVACY.md) · [Report a security issue privately](SECURITY.md)

## License and credits

The Windows application is proprietary and governed by the [V-Bridge EULA](EULA-Bridge.txt). [Apache-2.0](LICENSE.md) covers only original public Markdown documentation text owned by the author. It excludes the app, source code, binaries, branding, screenshots, animations, videos, license texts and third-party material.

**AI-assisted copying.** [Section 3.1](EULA-Bridge.txt) requires prior written permission from the publisher to use AI to copy or recreate any part of V-Bridge’s proprietary code, interface or documentation. This includes supplying an executable or screenshots to an AI tool for that purpose. [Examples and exceptions](FAQ.md#can-i-use-ai-to-analyze-v-bridge).

The December 31, 2026 revision was published after 5.8.1. The [EULA bundled with 5.8.1](https://github.com/MinhHau0747/v-bridge-releases/blob/v5.8.1/EULA-Bridge.txt) is unchanged.

Based on [Cicada](https://github.com/wquguru/cicada). See [third-party notices](THIRD_PARTY_NOTICES.md) for component licenses.

© 2026 dominhhau.
