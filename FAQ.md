# Frequently asked questions

[Tiếng Việt](README.vi.md) · [Setup](README.md#set-up-your-first-call) · [Troubleshooting](TROUBLESHOOTING.md)

## Where can I see what changed?

Starting with 5.8.1, open **Settings → Updates → What's New** (Vietnamese: **Thiết lập → Cập nhật → Có gì mới?**). This offline list covers releases up to your installed version. Use **Check for updates** or the [GitHub releases page](https://github.com/MinhHau0747/v-bridge-releases/releases) for newer builds.

## Which Windows download should I choose?

Choose **Portable** to extract and run, **Lite** for a Start menu shortcut and uninstaller, or **Full** to include local Whisper CPU and NVIDIA GPU files. Lite and Portable can use the separate Whisper CPU add-on. VieNeu and F5-TTS require additional downloads; Full does not include every optional voice engine. See [Windows x64 downloads](README.md#downloads-for-windows-x64).

## Is V-Bridge free? What could cost money?

The [app agreement](EULA-Bridge.txt) permits free personal and work use. Cloud translation and voice providers have separate accounts, quotas, billing and eligibility rules. A working API key does not guarantee free usage. Check the selected provider's current terms and usage dashboard before a long call, especially for cloud cloned voices. V-Bridge does not set those prices. VB-CABLE and optional components also have their own terms; see [third-party notices](THIRD_PARTY_NOTICES.md).

## Can I use AI to analyze V-Bridge?

The purpose matters. Under [Section 3.1 of the app EULA](EULA-Bridge.txt), you need the publisher’s prior written permission to use a local or online AI tool to copy or recreate all or part of V-Bridge’s proprietary code, interface or documentation.

- **Recreating the app** includes giving an AI tool the installer, executable, app folder, resources, screenshots or screen recordings to analyze for that purpose.
- **Getting help** with setup, a safety check or troubleshooting falls outside this restriction when the goal is unrelated to copying or recreation. Remove personal data, credentials and meeting content before sharing anything.

Mandatory legal rights and the rights described in Section 4 are preserved. The [public documentation license](LICENSE.md) remains separate.

**Tiếng Việt** · Cần được bên phát hành cho phép trước bằng văn bản nếu dùng AI để sao chép hoặc tái tạo Phần Bridge. Mục 3.1 không hạn chế việc dùng AI để hỗ trợ sử dụng, kiểm tra an toàn hoặc chẩn đoán lỗi nếu không nhằm sao chép hoặc tái tạo.

## Can I use it without an API key or internet?

**Vietnamese → English with local Whisper and Windows speech** can run without a cloud key or internet after the required files and Windows voice are installed. Follow [Use Whisper offline](README.md#use-whisper-offline). Incoming listening is configured separately.

**Incoming Eco listening** does not require a Gemini key: Whisper CPU recognizes English or German locally, then sends text for online translation. It still needs internet. **Outgoing Gemini Eco** sends Vietnamese audio to Gemini for transcription and requires a Gemini key and internet. Gemini Live and other cloud services need their corresponding credentials.

## Which translation mode should I use?

| Task | Options and requirements |
| --- | --- |
| Speak Vietnamese; send English to a call | Gemini Live, Eco, local Whisper, Ling or the configured AI provider workflow. Voice choices vary by service. |
| Speak Vietnamese; send German | Gemini Live or Eco. Choose a German voice; the English cloning workflow is unavailable for this direction. |
| Understand English or German replies in Vietnamese | Gemini Live listening, or Eco listening with Whisper CPU and online text translation. Select captions or Vietnamese speech. |
| Keep outgoing Vietnamese → English offline | Local Whisper plus Windows speech. This does not make two-way listening offline. |

The outgoing and incoming services and voices are separate choices. Changing one does not configure the other.

## What does incoming Eco need?

Install **Whisper CPU**, even if your PC already has Whisper GPU files. Eco listening uses the CPU recognizer. It translates text through Microsoft, with Google as a fallback, so internet is required. For **spoken Vietnamese output**, install and prepare **VieNeu** as well. Captions only do not need VieNeu. If recognition falls behind, close heavy applications and try captions first.

## Which optional voice engines are available?

- **Windows speech:** local English output for local Whisper and supported service workflows.
- **Gemini voices:** built-in voices, Match Speaker and a saved matching voice. A saved match selects a built-in voice; it is not a full clone.
- **Google replicated voices:** cloud cloning with eligible paid access. Availability depends on the account and selected mode.
- **VieNeu:** local CPU and compatible NVIDIA GPU modes; used for incoming Vietnamese speech and the app's English clone workflow.
- **F5-TTS:** an additional local English clone option requiring a compatible NVIDIA GPU and separate installation.
- **Ling/Ming voice:** an online voice option for the Ling workflow.
- **Google TTS:** the default outgoing Eco reader. A prepared local clone is another English Eco option.

Use samples only with the speaker's permission. German output uses its German voice selection; the English cloned voice paths do not apply to outgoing German.

## Do I need a GPU?

No GPU is needed for cloud translation or Whisper CPU. Whisper GPU and GPU voice modes need compatible NVIDIA hardware and drivers. Incoming Eco still uses Whisper CPU. VieNeu offers CPU choices; F5-TTS requires a compatible NVIDIA GPU. Real-time speed depends on the engine and hardware.

## Why can I hear the translation but nobody in the meeting can?

With **VB-CABLE**, send V-Bridge's translated output to **CABLE Input**, then select **CABLE Output** as the meeting microphone. Keep the meeting speaker on your headphones. Local monitoring alone does not route speech into the meeting. See [first-call setup](README.md#set-up-your-first-call) and [audio troubleshooting](TROUBLESHOOTING.md#the-meeting-cannot-hear-my-translation).

## Does it work with Google Meet and Chrome?

Select **CABLE Output** as Meet's microphone after configuring V-Bridge's output. For listening, **◉ Chrome** captures the application and related processes: it can include other tabs. It does not select one browser tab. See [Meet and Chrome](TROUBLESHOOTING.md#google-meet-chrome-and-application-capture).

## Can I listen and speak with one headset?

On Windows build 20348 or newer, select the meeting application marked **◉** for listening and your headset for Vietnamese playback. Hold **T** to speak while listening. If you capture an entire playback device, use a different device for the translated speech or select captions only to avoid feedback.

## Does turning off history stop all transcript saving?

For Gemini turns, **recorded audio can still be saved with its transcript when text history is off**. Turn **both** recording and history text off to avoid those saved turns. Clear existing entries in **History → Clear history**. The 30-day cleanup runs at app startup; files are not guaranteed to disappear at the exact expiry time. See [privacy and deletion](PRIVACY.md#local-storage-and-deletion).

## Where are settings, and why does the app stay open?

Open **Settings**, labelled **Thiết lập** in Vietnamese. The default close action keeps V-Bridge in the system tray. Right-click its tray icon and choose **Exit** before updating. Change close behavior in Settings. Use **Stop listening** to end incoming capture; hiding captions does not stop it.

## Can I use it on a work PC?

Check your organization's rules for drivers, cloud processing of meeting audio and voice samples. Free work use under the app agreement does not provide employer approval or provider access. See [work PC guidance](TROUBLESHOOTING.md#work-pcs-and-network-restrictions).

## How do I update safely or get help?

Use [official releases](https://github.com/MinhHau0747/v-bridge-releases/releases), verify checksums and exit the tray app before replacing files. See [safe updates](TROUBLESHOOTING.md#verify-downloads-and-update-safely). Use the [bug report form](https://github.com/MinhHau0747/v-bridge-releases/issues/new?template=bug_report.yml) for ordinary problems; report exposed keys or unintended capture [privately](SECURITY.md).

**Tiếng Việt** · Bắt đầu tại [README tiếng Việt](README.vi.md). Bạn có thể báo lỗi bằng tiếng Việt. Settings là **Thiết lập**. Với Gemini, muốn tránh lưu lượt có chữ và âm thanh, tắt cả **Ghi âm** và **Lưu nội dung dịch (chữ)**; xóa lịch sử cũ riêng.
