<h1><img src="assets/v-bridge-icon.png" alt="" width="40" height="40" valign="middle"> V-Bridge 5.7.5</h1>

**Speak Vietnamese. Hear replies in Vietnamese.** V-Bridge sends your English translation to a virtual microphone and translates the other side of the call into Vietnamese captions or speech. Use it with Google Meet, Teams, Zoom or another Windows app that accepts a virtual microphone.

**[Download Portable](https://github.com/MinhHau0747/v-bridge-releases/releases/download/v5.7.5/V-Bridge-5.7.5-Portable-win-x64.zip)** · [Watch the 27-second introduction](https://raw.githubusercontent.com/MinhHau0747/v-bridge-releases/main/media/V-Bridge-5.7.5-Overview.mp4) · [Setup](#set-up-your-first-call) · [Tiếng Việt](#tiếng-việt)

![Get started with V-Bridge in three steps — connect a service, select a microphone and try translating](assets/get-started-575-dark.gif)

*Screenshots and animations use sample conversations rendered with the 5.7.5 interface. The timing is illustrative.*

## Downloads for Windows x64

| Download | Size | Choose this if you want to… |
| --- | ---: | --- |
| [Portable ZIP](https://github.com/MinhHau0747/v-bridge-releases/releases/download/v5.7.5/V-Bridge-5.7.5-Portable-win-x64.zip) | 76.6 MB | Extract and run without installing. |
| [Lite installer](https://github.com/MinhHau0747/v-bridge-releases/releases/download/v5.7.5/MeetingVoiceBridge-v5-Lite-Setup-win-x64.exe) | 77.6 MB | Get a Start menu shortcut and uninstaller. |
| [Full installer](https://github.com/MinhHau0747/v-bridge-releases/releases/download/v5.7.5/MeetingVoiceBridge-v5-Setup-win-x64.exe) | 1.60 GB | Include local Whisper for CPU and NVIDIA. |
| [Whisper CPU add-on](https://github.com/MinhHau0747/v-bridge-releases/releases/download/v5.7.5/MeetingVoiceBridge-v5-Whisper-CPU-win-x64.zip) | 369.5 MB | Add offline translation to Portable or Lite. |

[SHA-256 checksums](https://github.com/MinhHau0747/v-bridge-releases/releases/download/v5.7.5/SHA256SUMS.txt) · [Release notes](https://github.com/MinhHau0747/v-bridge-releases/releases/tag/v5.7.5)

Close V-Bridge completely before upgrading. For Portable, extract the new ZIP into a fresh folder. The optional VB-Cable driver is downloaded separately.

## What you can do

### Speak with T

Hold **T** while speaking Vietnamese, then release it. Your meeting receives the English audio. Use the three switches to monitor the translation, record a turn or send your original voice. Check the active voice in the top bar.

![Push-to-talk translation in dark mode](assets/speak-575.gif)

### Follow the conversation

![Two-way conversation in V-Bridge](assets/two-way-575.gif)

Open **Two-way translation**, select an English source, then choose captions or one of seven Vietnamese voices. Click **Start listening**. Keep using **T** while listening. The two directions have separate voice choices.

- To use one headset, select the **◉ meeting app** as your source on Windows build 20348 or newer. Refresh the source list after restarting the meeting app.
- With device capture, choose a different output for translated audio to avoid feedback.
- Keep names and terms consistent with QA, development and business presets or a saved glossary.
- Open floating captions to follow replies above another window. **Stop listening** ends the session. Hiding captions keeps it running.

| English · light | Vietnamese · dark |
| --- | --- |
| ![English two-way controls](assets/two-way-575-light.png) | ![Vietnamese two-way controls](assets/two-way-575.png) |

### Keep the meeting in view

The floating bar shows microphone status, the talk button and a separate original-voice switch. Expand it to return to the main window.

![Floating bar demonstration](assets/bar-575.gif)

| Vietnamese · light | English · dark |
| --- | --- |
| ![Translate in Vietnamese](assets/speak-575-light.png) | ![Translate in English](assets/speak-575.png) |

### Voice and performance

Gemini Live needs an API key and internet access. Other service options include Ling and OpenRouter. Optional voice engines include VieNeu and F5-TTS. F5-TTS needs a compatible NVIDIA GPU and additional downloads. Use voice samples only with consent.

Version 5.7.5 prepares incoming connections, adapts the playback buffer and keeps captions in fixed areas. Response time depends on the network, speech and provider. The Windows host uses software rendering to reduce NVIDIA Overlay prompts while keeping WebGL animation and GPU compute available.

## Tiếng Việt

1. Tải **Portable**, giải nén toàn bộ rồi mở `MeetingVoiceBridge-v5.exe`. Chọn giao diện tiếng Việt.
2. Vào **Thiết bị** để chọn mic và đường âm thanh ảo. Trong ứng dụng họp, chọn **CABLE Output** làm micro nếu bạn dùng VB-Cable.
3. Nhập khóa Gemini ở **Dịch vụ và giọng**. Giữ **T** để nói tiếng Việt và gửi bản dịch tiếng Anh vào cuộc họp.
4. Vào **Dịch hai chiều**, chọn ứng dụng họp có dấu ◉, chọn tai nghe hoặc chỉ phụ đề rồi bấm **Bắt đầu nghe**. Bấm **Dừng nghe** khi xong.

Xin phép trước khi chia sẻ âm thanh. Gemini có thể tính phí. Nguồn ứng dụng có thể gồm nhiều tab. Nguồn thiết bị gồm tất cả âm thanh trên thiết bị đó. Nếu muốn dịch Việt sang Anh ngoại tuyến, dùng bản Full hoặc cài thêm Whisper CPU.

## Set up your first call

1. Extract the portable ZIP to a fixed folder, such as `Documents\V-Bridge`, and open `MeetingVoiceBridge-v5.exe`. If you installed Lite instead, open **V-Bridge** from the Start menu. The first time, choose the interface language: English or Vietnamese. You can change it later in the "Settings" tab.
2. In the "Devices" tab, select your physical microphone and virtual audio device. If you use VB-Cable, click "Install VB-Cable" in this tab: V-Bridge downloads it from VB-Audio. Windows may ask for administrator permission to install the driver, and you need to restart Windows before the CABLE devices appear. Leave "Only voices near the mic" on and pick where you are meeting from.
3. In the "Service and voice" tab, save your Gemini API key. Gemini requires an internet connection. Optionally open "Glossary and style" to add your terms and the names Gemini should recognize.
4. In your meeting app, choose **CABLE Output** as the microphone if you use VB-Cable, and keep your headphones or speakers as the meeting output. Test the routing before joining a customer call.
5. Press and hold **T** to speak, or choose **T** as a toggle. Wait for the recording indicator before speaking.
6. Optionally, in the "Settings" tab, turn on start with Windows and choose whether the close button keeps V-Bridge in the system tray.

## Use Whisper offline

The full installer already includes Whisper. For Lite or Portable:

1. Close V-Bridge and extract the Whisper CPU ZIP into the folder containing the V-Bridge executable. The default install folder is `%LOCALAPPDATA%\Programs\Meeting Voice Bridge`.
2. Check that the extracted `whisper` folder is next to the executable.
3. Reopen V-Bridge and switch the translation service to local Whisper. Whisper takes a few seconds to start the first time. This mode uses a Windows English voice and works without a Gemini API key.

## Your data

Your settings, history, and recordings stay on your PC in `%LOCALAPPDATA%\Meeting Voice Bridge VI-EN`, and your Gemini API key is stored there encrypted for your Windows account. History text and recordings are deleted after 30 days. You can stop saving history text in "Settings", delete all history from the "History" tab, and leave recording off. With Gemini, your microphone audio is sent to Google for translation.


With Gemini listening, English audio and configured context may be sent to Google. App capture can include other tabs and child processes. Device capture includes notifications and other applications. Get permission before sharing audio. Check your recording and history settings before joining a call.

## How it works

- **Speak** — microphone → V-Bridge → English audio → virtual microphone → meeting.
- **Listen** — meeting app or playback device → Gemini → Vietnamese captions or headphones.
- **Offline** — local Whisper and Windows speech support Vietnamese-to-English turns. Two-way listening requires Gemini.

## What's new

- **[v5.7.5](https://github.com/MinhHau0747/v-bridge-releases/releases/tag/v5.7.5)** — Two-way translation, per-app listening, floating captions, project glossaries, new voice controls and improved layout at high display scaling.
- **[v5.3.0](https://github.com/MinhHau0747/v-bridge-releases/releases/tag/v5.3.0)**
  - **Only your voice near the mic:** colleagues talking around you are no longer translated. Pick Quiet, Office or Noisy, or fine-tune the level, and Windows noise reduction turns on when your microphone has it.
  - **Voices:** "My voice" keeps the preset voice closest to your pitch, plus an experimental Google replicated voice and Ling cloned voice.
  - **Ling is back** as a translation service.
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
