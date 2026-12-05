<h1><img src="assets/v-bridge-icon.png" alt="" width="40" height="40" valign="middle"> V-Bridge</h1>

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
| Hold or toggle to speak | Hold **T** or press it to start and stop. With Gemini, the remaining English finishes after you release **T**, and a new turn plays as soon as the previous one has finished speaking. |
| Live text and local playback | Follow the Vietnamese transcript and English translation as new words fade in, see your microphone level while recording, and optionally listen to the English on your own headphones. |
| English voice selection | Let Gemini approximate your speaking style or browse, filter, and preview preset voices before applying one. |
| Glossary and words to recognize | Add Vietnamese–English term pairs, choose a context and tone, and list names, products, or abbreviations Gemini should hear correctly. |
| Optional recording | Save the Vietnamese from your microphone and the English that was played for each turn. Recording is off by default. |
| Translation history | Search past turns with or without Vietnamese accents, filter by day or type, page through 5, 10, or 20 turns, and copy or replay any turn. History stays on your PC and is deleted after 30 days. |
| Runs in the background | Start V-Bridge with Windows, keep it in the system tray when you close the window, and check for new versions from the "Thiết lập" (settings) tab. |
| Optional offline translation | Add the Whisper CPU package to translate on your Windows PC without a Gemini API key. Whisper runs only while it is the selected service. |

<p>
  <img src="assets/live-translation.png" width="49%" alt="The Phiên dịch tab with the ready status, the English translation, and the recognized Vietnamese">
  <img src="assets/history.png" width="49%" alt="The Lịch sử tab with search, filters, a folded long turn, and replay buttons">
</p>
<p>
  <img src="assets/service-and-voice.png" width="49%" alt="The Dịch vụ và giọng tab with Gemini selected, a saved API key, and English voice controls">
  <img src="assets/settings.png" width="49%" alt="The Thiết lập tab with start with Windows, close button behavior, history text, and the update check">
</p>

The screenshots show the Vietnamese interface in v5.1.0: "Phiên dịch" (translate), "Lịch sử" (history), "Dịch vụ và giọng" (service and voice), and "Thiết lập" (settings). The sidebar also has "Thiết bị" (devices) and "Hướng dẫn" (guide). The history shows sample turns.

## Set up your first call

1. Install V-Bridge Lite and open **V-Bridge** from the Start menu.
2. In the "Thiết bị" tab, select your physical microphone and virtual audio device. If you use VB-Cable, you can launch its installer from this tab. Windows may ask for administrator permission to install the driver.
3. In the "Dịch vụ và giọng" tab, save your Gemini API key. Gemini requires an internet connection. Optionally open "Thuật ngữ và văn phong" to add your terms and the names Gemini should recognize.
4. In your meeting app, choose **CABLE Output** as the microphone if you use VB-Cable, and keep your headphones or speakers as the meeting output. Test the routing before joining a customer call.
5. Press and hold **T** to speak, or choose **T** as a toggle. Wait for the recording indicator before speaking.
6. Optionally, in the "Thiết lập" tab, turn on start with Windows and choose whether the close button keeps V-Bridge in the system tray.

## Use Whisper offline

1. Close V-Bridge and extract the Whisper CPU ZIP into the folder containing the V-Bridge executable. The default install folder is `%LOCALAPPDATA%\Programs\Meeting Voice Bridge`.
2. Check that the extracted `whisper` folder is next to the executable.
3. Reopen V-Bridge and switch the translation service to local Whisper. Whisper takes a few seconds to start the first time. This mode uses a Windows English voice and works without a Gemini API key.

## Your data

Your settings, history, and recordings stay on your PC in `%LOCALAPPDATA%\Meeting Voice Bridge VI-EN`, and your Gemini API key is stored there encrypted for your Windows account. History text and recordings are deleted after 30 days. You can stop saving history text in "Thiết lập", delete all history from the "Lịch sử" tab, and leave recording off. With Gemini, your microphone audio is sent to Google for translation.

## What's new

- **[v5.1.0](https://github.com/MinhHau0747/v-bridge-releases/releases/tag/v5.1.0)**
  - **Faster turns:** no more 5–8 second wait when you speak again right after a turn. No trailing silence is sent to the meeting, and V-Bridge is ready about 5 seconds sooner after you release **T**.
  - **Better translations:** a "Từ cần nhận đúng" (words to recognize) list, correct handling of "họp" (meeting), and example text in empty glossary boxes.
  - **Recording and history:** optional per-turn recording and a "Lịch sử" tab with search, filters, pages, folding for long turns, copy, and replay. It stays fast even with 10,000 turns.
  - **Settings tab:** start with Windows, close to the system tray, update check, and app information.
  - **Lighter in the background:** Whisper runs only when selected (saving about 3 GB of memory with Gemini) and always closes with V-Bridge. The translation service is remembered, devices refresh by themselves, and the installer is 6 MB smaller.
  - **Smoother interface:** grouped sidebar, sliding tab highlight, page transitions, word-by-word transcripts, a microphone level meter, and smooth folding sections.
- **[v5.0.1](https://github.com/MinhHau0747/v-bridge-releases/releases/tag/v5.0.1)** — The Frosted Acrylic layout brings recording controls together and adds a copy button to each transcript. Gemini playback buffers the first syllable, finishes speaking after you release **T**, and recovers from stalled turns. Smaller microphone messages reduce upload size.
- **[v5.0.0](https://github.com/MinhHau0747/v-bridge-releases/releases/tag/v5.0.0)** — Windows x64 Lite installer with Gemini live translation and a separate Whisper CPU package for offline use.

Open the [latest release](https://github.com/MinhHau0747/v-bridge-releases/releases/latest) for current downloads and release notes, or browse the [release history](https://github.com/MinhHau0747/v-bridge-releases/releases). To get GitHub notifications for new versions, choose **Watch → Custom → Releases** at the top of the repository.

## Credits and licensing

© 2026 dominhhau. V-Bridge is based on [Cicada](https://github.com/wquguru/cicada). The V-Bridge EULA and the Cicada Apache 2.0 license are included in the installer. The offline package includes the Whisper and PhoWhisper licenses.
