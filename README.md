<h1><img src="assets/v-bridge-icon.png" alt="" width="40" height="40" valign="middle"> V-Bridge</h1>

Speak Vietnamese in a meeting and send the English translation to the call through a virtual microphone. V-Bridge runs on Windows x64 and works with Google Meet, Microsoft Teams, Zoom, and Slack Huddles when they use the configured virtual microphone.

[Download](#download-v520) · [Features](#features) · [Setup](#set-up-your-first-call) · [How it works](#how-it-works) · [What’s new](#whats-new)

## Download v5.2.0

| Download | Size | Use it for |
| --- | ---: | --- |
| **[V-Bridge portable for Windows x64](https://github.com/MinhHau0747/v-bridge-releases/releases/latest/download/V-Bridge-5.2.0-Portable-win-x64.zip) (Recommended)** | 76.2 MB | Run V-Bridge from a folder without installing it. Extract the whole ZIP first, then open `MeetingVoiceBridge-v5.exe`. Uses Gemini live translation. |
| [V-Bridge Lite for Windows x64](https://github.com/MinhHau0747/v-bridge-releases/releases/latest/download/MeetingVoiceBridge-v5-Lite-Setup-win-x64.exe) | 77.5 MB | Install V-Bridge with a Start menu shortcut and an uninstaller. Gemini live translation is selected by default. |
| [V-Bridge full installer for Windows x64](https://github.com/MinhHau0747/v-bridge-releases/releases/latest/download/MeetingVoiceBridge-v5-Setup-win-x64.exe) | 1.6 GB | Install V-Bridge with offline Whisper for CPU and NVIDIA GPUs already included. |
| [Whisper CPU offline package](https://github.com/MinhHau0747/v-bridge-releases/releases/latest/download/MeetingVoiceBridge-v5-Whisper-CPU-win-x64.zip) | 370 MB | Add offline translation after installing Lite. |

## Features

| Feature | How it works |
| --- | --- |
| Live Vietnamese-to-English audio | Stream translated English to your meeting through the configured virtual microphone. |
| Two translation modes | Translate continuously while speaking or wait until the end of your turn. |
| Hold or toggle to speak | Hold **T** or press it to start and stop. With Gemini, the remaining English finishes after you release **T**, and a new turn plays as soon as the previous one has finished speaking. |
| Live text and local playback | Follow the Vietnamese transcript and English translation as new words fade in. The caption stays steady during long turns. See your microphone level while recording, and optionally listen to the English on your own headphones. |
| Floating bar for meetings | Keep a small always-on-top bar over your meeting app with the live Vietnamese and English and a microphone button that works like **T**. |
| Light and dark themes, two languages | Follow the Windows theme or choose light or dark, and use the interface in English or Vietnamese. |
| English voice selection | Let Gemini approximate your speaking style or browse, filter, and preview preset voices before applying one. |
| Glossary and words to recognize | Add Vietnamese–English term pairs, choose a context and tone, and list names, products, or abbreviations Gemini should hear correctly. |
| Optional recording | Save the Vietnamese from your microphone and the English that was played for each turn. Recording is off by default. |
| Translation history | Search past turns with or without Vietnamese accents, filter by day or type, page through 5, 10, or 20 turns, and copy or replay any turn. History stays on your PC and is deleted after 30 days. |
| Runs in the background | Start V-Bridge with Windows, keep it in the system tray when you close the window, and check for new versions from the "Settings" tab. |
| Optional offline translation | Add the Whisper CPU package to translate on your Windows PC without a Gemini API key. Whisper runs only while it is the selected service. |

| Light theme | Dark theme |
| --- | --- |
| <img src="assets/live-translation.png" alt="The Translate tab with the recognized Vietnamese in small text, the English translation in large text, and the button that opens the meeting bar, in the light theme"> | <img src="assets/live-translation-dark.png" alt="The Translate tab with the recognized Vietnamese in small text, the English translation in large text, and the button that opens the meeting bar, in the dark theme"> |
| <img src="assets/history.png" alt="The History tab with search, filters, a folded long turn, and replay buttons, in the light theme"> | <img src="assets/history-dark.png" alt="The History tab with search, filters, a folded long turn, and replay buttons, in the dark theme"> |
| <img src="assets/service-and-voice.png" alt="The Service and voice tab with Gemini selected, a saved API key, and English voice controls, in the light theme"> | <img src="assets/service-and-voice-dark.png" alt="The Service and voice tab with Gemini selected, a saved API key, and English voice controls, in the dark theme"> |
| <img src="assets/settings.png" alt="The Settings tab with the app language, the light or dark theme, and start with Windows, in the light theme"> | <img src="assets/settings-dark.png" alt="The Settings tab with the app language, the light or dark theme, and start with Windows, in the dark theme"> |

The screenshots show the Translate, History, Service and voice, and Settings tabs of v5.2.0 in the light and dark themes. The app interface is in Vietnamese, and the history shows sample turns.

## Set up your first call

1. Extract the portable ZIP to a fixed folder, such as `Documents\V-Bridge`, and open `MeetingVoiceBridge-v5.exe`. If you installed Lite instead, open **V-Bridge** from the Start menu. The first time, choose the interface language: English or Vietnamese. You can change it later in the "Settings" tab.
2. In the "Devices" tab, select your physical microphone and virtual audio device. If you use VB-Cable, you can launch its installer from this tab. Windows may ask for administrator permission to install the driver.
3. In the "Service and voice" tab, save your Gemini API key. Gemini requires an internet connection. Optionally open "Glossary and style" to add your terms and the names Gemini should recognize.
4. In your meeting app, choose **CABLE Output** as the microphone if you use VB-Cable, and keep your headphones or speakers as the meeting output. Test the routing before joining a customer call.
5. Press and hold **T** to speak, or choose **T** as a toggle. Wait for the recording indicator before speaking.
6. Optionally, in the "Settings" tab, turn on start with Windows and choose whether the close button keeps V-Bridge in the system tray.

## Use Whisper offline

The full installer already includes Whisper. If you installed Lite:

1. Close V-Bridge and extract the Whisper CPU ZIP into the folder containing the V-Bridge executable. The default install folder is `%LOCALAPPDATA%\Programs\Meeting Voice Bridge`.
2. Check that the extracted `whisper` folder is next to the executable.
3. Reopen V-Bridge and switch the translation service to local Whisper. Whisper takes a few seconds to start the first time. This mode uses a Windows English voice and works without a Gemini API key.

## Your data

Your settings, history, and recordings stay on your PC in `%LOCALAPPDATA%\Meeting Voice Bridge VI-EN`, and your Gemini API key is stored there encrypted for your Windows account. History text and recordings are deleted after 30 days. You can stop saving history text in "Settings", delete all history from the "History" tab, and leave recording off. With Gemini, your microphone audio is sent to Google for translation.

## How it works

### Built with

| Part | Language and technology |
| --- | --- |
| App and interface | **C#** on **.NET 10**, WPF with the interface written in code (no XAML), and no third-party NuGet packages |
| Audio capture and playback | Windows **Core Audio (WASAPI)** and MMDevice called from C# through COM interop, with audio threads raised through MMCSS |
| Live translation | **Gemini Live** translate model over a WebSocket, sending and receiving raw 16-bit PCM |
| Offline translation | **whisper.cpp** (`whisper-server.exe`, C/C++) on CPU or NVIDIA CUDA, with Whisper and PhoWhisper models, running only on `127.0.0.1` |
| Offline English voice | Windows speech synthesis (WinRT `SpeechSynthesizer`) |
| Virtual microphone | VB-Cable or Steam Streaming Microphone |
| Installer | **Inno Setup** (Pascal script) |
| Build and test scripts | **Bash** and **Python** |

### Audio flow with Gemini (live)

```mermaid
flowchart LR
    subgraph IN["Input: your voice"]
        MIC["Physical microphone"] --> CAP["WASAPI capture<br/>16 kHz, mono, 16-bit PCM"]
        CAP --> ONSET{"Speech onset?<br/>3 loud 10 ms frames"}
        ONSET -- "not yet" --> PRE["Keep the last 160 ms<br/>as pre-roll"]
        PRE --> ONSET
        ONSET -- "yes" --> OPEN["Send pre-roll and onset<br/>in one message"]
        OPEN --> CHUNK["Stream 25 ms chunks"]
        CHUNK --> REL["Release T: pad with up to 2.7 s<br/>of silence, then end the stream"]
    end
    subgraph AI["Gemini Live"]
        WS["WebSocket<br/>Base64 PCM"]
    end
    subgraph OUT["Output: English voice"]
        RX["English PCM 24 kHz<br/>and live transcripts"] --> RS["Resample to 24 kHz<br/>if another rate arrives"]
        RS --> GATE["Silence gate: after you release T,<br/>hold silence and drop the trailing pause"]
        GATE --> SPK["WASAPI playback<br/>160 ms opening buffer"]
        SPK --> VMIC["Virtual microphone<br/>VB-Cable / Steam"]
        SPK -. "optional" .-> HP["Your headphones"]
        VMIC --> MEET["Meet, Teams, Zoom, Slack"]
    end
    CHUNK --> WS
    REL --> WS
    WS --> RX
    RX --> UI["Vietnamese and English captions<br/>History and optional recording"]
```

1. **Capture:** V-Bridge opens your microphone in WASAPI shared mode and asks Windows to convert it to 16 kHz mono 16-bit PCM, the format Gemini expects.
2. **Detect speech:** nothing is uploaded until speech starts (three 10 ms frames in a row above the level threshold). The 160 ms before that point is kept, so the first syllable is not cut.
3. **Stream:** the opening is sent in one message, then the rest in 25 ms chunks while you hold **T**.
4. **End the turn:** when you release **T**, V-Bridge sends enough silence for Gemini to finish the last words, then ends the audio stream. The session closes after 6 seconds without new English.
5. **Receive:** Gemini returns English speech as 24 kHz PCM together with the Vietnamese and English text. Audio at any other rate is resampled with a band-limited (windowed sinc) filter so it plays at the right speed.
6. **Play:** a silence gate keeps the natural pauses between phrases but drops the silence after the turn, so the next turn can play sooner. A 160 ms opening buffer prevents a clipped first syllable. Playback goes to the virtual microphone, which your meeting app uses as its microphone, and optionally to your headphones too.
7. **Next turn:** a new turn starts playing once the previous English has finished.

### Audio flow with Whisper (offline)

```mermaid
flowchart LR
    MIC["Physical microphone"] --> CAP["WASAPI capture<br/>16 kHz mono PCM"]
    CAP --> SEG["Split into phrases<br/>100 Hz high-pass, voice gate,<br/>0.54 s pause, 6 s max"]
    SEG --> GAIN["Level the volume<br/>up to 2.5x"]
    GAIN --> WAV["WAV phrase"]
    WAV --> WH["whisper-server on 127.0.0.1<br/>CPU or CUDA"]
    WH --> EN["English text<br/>and Vietnamese transcript"]
    EN --> GL["Apply glossary"]
    GL --> TTS["Windows English voice"]
    TTS --> SPK["WASAPI playback"]
    SPK --> VMIC["Virtual microphone"]
    VMIC --> MEET["Meeting app"]
```

In offline mode nothing leaves your PC. V-Bridge splits your speech into phrases at short pauses, levels the volume, and sends each phrase to a local Whisper server, which translates it to English. The English is read aloud with a Windows voice and played into the virtual microphone.

## What's new

- **[v5.2.0](https://github.com/MinhHau0747/v-bridge-releases/releases/tag/v5.2.0)**
  - **New look:** a new neon app icon, light and dark themes, a redesigned "Translate" page with large English text, and a floating bar to keep over your meeting app.
  - **English or Vietnamese interface:** choose it on first launch, in "Settings", or in the installer.
  - **Steadier live captions:** long turns no longer flicker or fill the page.
  - **More reliable English audio:** fewer dropouts when your PC is busy, and Gemini audio in other formats still plays at the right speed.
  - **More downloads:** a full installer with offline Whisper included, and a portable version that runs without installing.
- **[v5.1.0](https://github.com/MinhHau0747/v-bridge-releases/releases/tag/v5.1.0)**
  - **Faster turns:** no more 5–8 second wait when you speak again right after a turn. No trailing silence is sent to the meeting, and V-Bridge is ready about 5 seconds sooner after you release **T**.
  - **Better translations:** a "Words to recognize" list, correct handling of "họp" (meeting), and example text in empty glossary boxes.
  - **Recording and history:** optional per-turn recording and a "History" tab with search, filters, pages, folding for long turns, copy, and replay. It stays fast even with 10,000 turns.
  - **Settings tab:** start with Windows, close to the system tray, update check, and app information.
  - **Lighter in the background:** Whisper runs only when selected (saving about 3 GB of memory with Gemini) and always closes with V-Bridge. The translation service is remembered, devices refresh by themselves, and the installer is 6 MB smaller.
  - **Smoother interface:** grouped sidebar, sliding tab highlight, page transitions, word-by-word transcripts, a microphone level meter, and smooth folding sections.
- **[v5.0.1](https://github.com/MinhHau0747/v-bridge-releases/releases/tag/v5.0.1)** — The Frosted Acrylic layout brings recording controls together and adds a copy button to each transcript. Gemini playback buffers the first syllable, finishes speaking after you release **T**, and recovers from stalled turns. Smaller microphone messages reduce upload size.
- **[v5.0.0](https://github.com/MinhHau0747/v-bridge-releases/releases/tag/v5.0.0)** — Windows x64 Lite installer with Gemini live translation and a separate Whisper CPU package for offline use.

Open the [latest release](https://github.com/MinhHau0747/v-bridge-releases/releases/latest) for current downloads and release notes, or browse the [release history](https://github.com/MinhHau0747/v-bridge-releases/releases). To get GitHub notifications for new versions, choose **Watch → Custom → Releases** at the top of the repository.

## Credits and licensing

© 2026 dominhhau. V-Bridge is based on [Cicada](https://github.com/wquguru/cicada). The V-Bridge EULA and the Cicada Apache 2.0 license are included in the installer. The offline package includes the Whisper and PhoWhisper licenses.
