<h1><img src="v-bridge-icon.png" alt="" width="40" height="40" valign="middle"> V-Bridge</h1>

Speak Vietnamese in a meeting and send the English translation to the call through a virtual microphone. V-Bridge runs on Windows x64 and works with Google Meet, Microsoft Teams, Zoom, and Slack Huddles when they use the configured virtual microphone.

[Download](#download-v510) · [Features](#features) · [Setup](#set-up-your-first-call) · [What’s new](#whats-new)

## Download v5.1.0

| Download | Size | Use it for |
| --- | ---: | --- |
| [V-Bridge Lite for Windows x64](https://github.com/MinhHau0747/v-bridge-releases/releases/latest/download/MeetingVoiceBridge-v5-Lite-Setup-win-x64.exe) | 77.5 MB | Install V-Bridge with Gemini live translation selected by default. |
| [Whisper CPU offline package](https://github.com/MinhHau0747/v-bridge-releases/releases/latest/download/MeetingVoiceBridge-v5-Whisper-CPU-win-x64.zip) | 370 MB | Add offline translation after installing Lite. |

## Features

| Feature | How it works |
| --- | --- |
| Live Vietnamese-to-English audio | Stream translated English to your meeting through the configured virtual microphone. |
| Two translation modes | Translate continuously while speaking or wait until the end of your turn. |
| Hold or toggle to speak | Hold **T** or press it to start and stop. With Gemini, stopping the microphone lets the remaining English audio finish playing. |
| Live text and local playback | View the Vietnamese transcript, English translation, and microphone status. Optionally listen to the translated audio on your own device. |
| English voice selection | Let Gemini approximate your speaking style or browse, filter, and preview preset voices before applying one. |
| Optional offline translation | Add the Whisper CPU package to translate on your Windows PC without a Gemini API key. |
| Translation history | Search past turns by text, filter by day or by turns with audio or problems, and copy or replay them. Long turns stay folded until you open them. History is stored only on your PC and deleted after 30 days. |
| Runs in the background | Start V-Bridge with Windows and keep it in the system tray when you close the window, then check for new versions from the settings tab. |

![V-Bridge live translation screen showing the microphone status, English translation, and Vietnamese transcript](v5.0.1-frosted-acrylic-live-translation.png)

![V-Bridge service and voice settings showing Gemini, the API key field, and voice preview controls](v5.0.1-frosted-acrylic-voice-settings.png)

The screenshots show the Vietnamese Frosted Acrylic interface in v5.0.1. In v5.1.0 the sidebar also has **Lịch sử** (history) and **Thiết lập** (settings) tabs.

## Set up your first call

1. Install V-Bridge Lite and open **V-Bridge** from the Start menu.
2. In the **Thiết bị** (devices) tab, select your physical microphone and virtual audio device. If you use VB-Cable, you can launch its installer from this tab. Windows may ask for administrator permission to install the driver.
3. In the **Dịch vụ và giọng** (service and voice) tab, save your Gemini API key. Gemini requires an internet connection.
4. In your meeting app, choose **CABLE Output** as the microphone if you use VB-Cable, and keep your headphones or speakers as the meeting output. Test the routing before joining a customer call.
5. Press and hold **T** to speak, or choose **T** as a toggle. Wait for the recording indicator before speaking.

## Use Whisper offline

1. Close V-Bridge and extract the Whisper CPU ZIP into the folder containing the V-Bridge executable. The default install folder is `%LOCALAPPDATA%\Programs\Meeting Voice Bridge`.
2. Check that the extracted `whisper` folder is next to the executable.
3. Reopen V-Bridge and switch the translation service to local Whisper. This mode uses a Windows English voice and works without a Gemini API key.

## What's new

- **[v5.0.1](https://github.com/MinhHau0747/v-bridge-releases/releases/tag/v5.0.1)** — The Frosted Acrylic layout brings recording controls together and adds a copy button to each transcript. Gemini playback buffers the first syllable, finishes speaking after you release **T**, and recovers from stalled turns. Smaller microphone messages reduce upload size.
- **[v5.0.0](https://github.com/MinhHau0747/v-bridge-releases/releases/tag/v5.0.0)** — Windows x64 Lite installer with Gemini live translation and a separate Whisper CPU package for offline use.

Open the [latest release](https://github.com/MinhHau0747/v-bridge-releases/releases/latest) for current downloads and release notes, or browse the [release history](https://github.com/MinhHau0747/v-bridge-releases/releases). To get GitHub notifications for new versions, choose **Watch → Custom → Releases** at the top of the repository.

## Credits and licensing

© 2026 dominhhau. V-Bridge is based on [Cicada](https://github.com/wquguru/cicada). The V-Bridge EULA and the Cicada Apache 2.0 license are included in the installer. The offline package includes the Whisper and PhoWhisper licenses.
