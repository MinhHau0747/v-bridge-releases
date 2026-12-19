<h1><img src="assets/v-bridge-icon.png" alt="" width="40" height="40" valign="middle"> V-Bridge 5.7.6</h1>

[![Version 5.7.6](https://img.shields.io/badge/version-5.7.6-7655ce)](CHANGELOG.md)
[![Windows x64](https://img.shields.io/badge/Windows-x64-0078D4)](#downloads-for-windows-x64)
[![Free to use](https://img.shields.io/badge/free_to_use-238636)](EULA-Bridge.txt)
[![App proprietary](https://img.shields.io/badge/app-proprietary-995411)](EULA-Bridge.txt)
[![Documentation Apache-2.0](https://img.shields.io/badge/docs-Apache--2.0-2664ad)](LICENSE.md)
[![GitHub release downloads](https://img.shields.io/github/downloads/MinhHau0747/v-bridge-releases/total?label=downloads)](https://github.com/MinhHau0747/v-bridge-releases/releases)

**Speak Vietnamese. Hear replies in Vietnamese.** V-Bridge sends your English translation to a virtual microphone and translates the other side of the call into Vietnamese captions or speech. Use it with Google Meet, Teams, Zoom or another Windows app that accepts a virtual microphone.

**[Apache-2.0](LICENSE.md) applies only to the original public documentation text.** The Windows app is proprietary and covered by the [V-Bridge EULA](EULA-Bridge.txt).

**[Download Portable](https://github.com/MinhHau0747/v-bridge-releases/releases/download/v5.7.6/V-Bridge-5.7.6-Portable-win-x64.zip)** · [Watch the 27-second introduction](https://raw.githubusercontent.com/MinhHau0747/v-bridge-releases/main/media/V-Bridge-5.7.5-Overview.mp4) · [Setup](#set-up-your-first-call) · [Tiếng Việt](#tiếng-việt)

![Get started with V-Bridge in three steps — connect a service, select a microphone and try translating](assets/get-started-575-dark.gif)

*The overview and animations show v5.7.5. The history examples below use fictional conversations in v5.7.6.*

[FAQ](FAQ.md) · [Privacy](PRIVACY.md) · [App EULA](EULA-Bridge.txt) · [Docs license](LICENSE.md) · [Changelog](CHANGELOG.md) · [Report a bug](CONTRIBUTING.md) · [Security](SECURITY.md)

## Downloads for Windows x64

| Download | Size | Choose this if you want to… |
| --- | ---: | --- |
| [Portable ZIP](https://github.com/MinhHau0747/v-bridge-releases/releases/download/v5.7.6/V-Bridge-5.7.6-Portable-win-x64.zip) | 78.7 MB | Extract and run without installing. |
| [Lite installer](https://github.com/MinhHau0747/v-bridge-releases/releases/download/v5.7.6/MeetingVoiceBridge-v5-Lite-Setup-win-x64.exe) | 67.6 MB | Get a Start menu shortcut and uninstaller. |
| [Full installer](https://github.com/MinhHau0747/v-bridge-releases/releases/download/v5.7.6/MeetingVoiceBridge-v5-Setup-win-x64.exe) | 1.59 GB | Include local Whisper for CPU and NVIDIA. |
| [Whisper CPU add-on](https://github.com/MinhHau0747/v-bridge-releases/releases/download/v5.7.6/MeetingVoiceBridge-v5-Whisper-CPU-win-x64.zip) | 369.5 MB | Add offline translation to Portable or Lite. |

[SHA-256 checksums](https://github.com/MinhHau0747/v-bridge-releases/releases/download/v5.7.6/SHA256SUMS.txt) · [Release notes](https://github.com/MinhHau0747/v-bridge-releases/releases/tag/v5.7.6)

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

V-Bridge prepares incoming connections, adapts the playback buffer and keeps captions in fixed areas. Response time depends on the network, speech and provider. The Windows host uses software rendering to reduce NVIDIA Overlay prompts while keeping WebGL animation and GPU compute available.

### Memory and appearance

New installations start in dark mode. Your saved theme is kept when you upgrade. In **Settings**, you can turn off animations or change how long V-Bridge waits before releasing the main interface while minimized or in the tray. Choose 30 seconds, 1 minute (default) or 5 minutes. Restoring the window reloads the interface.

### History

| Dark | Light |
| --- | --- |
| ![History with sample translations in dark mode](assets/history-dark.png) | ![History with sample translations in light mode](assets/history.png) |

## Tiếng Việt

[Apache-2.0](LICENSE.md) chỉ áp dụng cho phần văn bản tài liệu công khai thuộc quyền của tác giả. Ứng dụng V-Bridge vẫn theo [thỏa thuận sử dụng riêng](EULA-Bridge.txt).

Bản 5.7.6 dùng nền tối khi cài mới và giữ lựa chọn giao diện đã lưu khi cập nhật. Trong **Thiết lập**, bạn có thể tắt hiệu ứng và chọn thời gian tiết kiệm RAM khi chạy nền (30 giây, 1 phút hoặc 5 phút).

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

## Languages

![C# 84.27%, HTML 8.26%, Python 3.84%, Inno Setup 2.38%, JavaScript 0.87%, Shell 0.38%](assets/languages.png)

GitHub Linguist breakdown by file size for the private V-Bridge 5.7.6 source repository. This public repository hosts downloads and documentation.

## How it works

- **Speak** — microphone → V-Bridge → English audio → virtual microphone → meeting.
- **Listen** — meeting app or playback device → Gemini → Vietnamese captions or headphones.
- **Offline** — local Whisper and Windows speech support Vietnamese-to-English turns. Two-way listening requires Gemini.

## What's new

- **[v5.7.6](https://github.com/MinhHau0747/v-bridge-releases/releases/tag/v5.7.6)** — Dark theme on first launch, optional animations, automatic memory savings when minimized and new release packaging checks.

[Read the full changelog](CHANGELOG.md)

Open the [latest release](https://github.com/MinhHau0747/v-bridge-releases/releases/latest) for current downloads and release notes, or browse the [release history](https://github.com/MinhHau0747/v-bridge-releases/releases). To get GitHub notifications for new versions, choose **Watch → Custom → Releases** at the top of the repository.

## Credits and licensing

© 2026 dominhhau.

- **Documentation.** The author licenses the original text they own in the public Markdown guides under the [Apache License, Version 2.0](LICENSE.md). This grant excludes the application, source code, binaries, branding, screenshots, animations, videos, license texts and third-party material.
- **Application.** The [original EULA](EULA-Bridge.txt) governs the proprietary portions of V-Bridge. The documentation license grants no additional rights to the app.
- **Third-party components.** V-Bridge is based on [Cicada](https://github.com/wquguru/cicada). The V-Bridge EULA and the Cicada Apache 2.0 license are included in the installer. The offline package includes the Whisper and PhoWhisper licenses.

[Third-party notices](THIRD_PARTY_NOTICES.md)

## Help and community

[Common questions](FAQ.md) · [Feedback and contributions](CONTRIBUTING.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Privacy](PRIVACY.md) · [Report a vulnerability privately](SECURITY.md)
