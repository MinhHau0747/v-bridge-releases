# Privacy in V-Bridge 5.8.0 for Windows

[Tiếng Việt](README.vi.md) · [FAQ](FAQ.md) · [Private reports](SECURITY.md)

Before a call, check the service, listening source, recording switch and history setting. Obtain the participants' permission before sharing or recording audio, and use a voice sample only with the speaker's consent. On a work PC, follow your organization's rules for meeting content and external services.

## What can leave your PC?

| Feature | Data and destination |
| --- | --- |
| Gemini Live speaking | Vietnamese microphone audio goes to Gemini for translation. Instructions can contain glossary terms, names and meeting context. |
| Gemini Live listening | The selected English or German source audio and configured context go to Gemini. **Captions only still sends input audio.** Hiding captions does not stop capture; use **Stop listening**. |
| Outgoing Eco | Vietnamese audio goes to Gemini for transcription. Recognized text goes to Microsoft Translator, with Google Translate as a fallback. Google TTS receives translated text when used as the reader. |
| Incoming Eco | Whisper CPU recognizes speech on this PC. Recognized text goes to Microsoft Translator, with Google Translate as a fallback. Vietnamese speech uses local VieNeu when selected; text translation still requires internet. |
| Ling or another configured provider | The selected workflow can send microphone audio, recognized text or translated text to the configured recognition, translation and speech services. Check each selected endpoint and provider. |
| Cloud cloned voice | Synthesis can send translated text, a voice reference and consent recording to the selected provider, depending on the cloning workflow. |
| Local Whisper and voice engines | Local Whisper with Windows speech supports offline Vietnamese → English after installation. VieNeu and F5-TTS synthesize locally, but a cloud translation service used before them still receives its input. Local voice output alone does not make a workflow offline. |
| Setup and previews | The microphone level test runs locally. Translation and voice previews can use the selected service and play on the default output. |
| Meeting audio output | The meeting receives whichever audio is routed to its microphone. Check **Original voice** before speaking. |

Selecting **◉** captures an application, including related processes and potentially other tabs. It is not a single-tab privacy boundary. Selecting a playback device can include notifications and other applications. Close unrelated tabs and audio sources before a sensitive call.

Cloud services apply their own retention and account policies. V-Bridge's local cleanup does not control those policies. Check the provider's terms and your organization's requirements before sending content. Optional component downloads and update checks also use the network.

## Local storage and deletion

The default app data folder is `%LOCALAPPDATA%\Meeting Voice Bridge VI-EN`. It contains settings, saved provider keys, history and voice-related files. Keys saved by the Windows app use Windows account protection. This does not make transcripts and audio recordings encrypted: treat them as sensitive. Diagnostic logs may also exist separately at `%TEMP%\vbridge-debug.log`; inspect and redact anything you share.

- **To avoid saved Gemini turn text and recordings, turn BOTH recording and history text off.** In **Settings** (**Thiết lập**), disable saving translation text; also leave **Record** (**Ghi âm**) off. With recording enabled, a Gemini turn with recorded audio still saves its transcript even when text history is off. These switches do not disable live translation or provider processing.
- Existing history is not removed by changing the switches. Use **History → Clear history** to remove local turn entries and their associated audio.
- History entries and recordings older than 30 days are cleaned up **at app startup**. Cleanup is not a continuous deletion timer; data may remain while the app is closed or if cleanup cannot complete.
- Voice samples, saved voice choices and provider keys are separate from turn history. The 30-day history cleanup does not remove them. Use the corresponding voice/sample removal controls where available. Clearing a saved matching voice differs from deleting a cloned sample or uninstalling its engine.
- Deleting a Google replicated voice in V-Bridge attempts a provider deletion request and clears the local selection. Verify provider-side deletion with the provider; a local confirmation does not establish what the provider retained.
- To remove a saved key locally, exit the tray app, then remove the intended `ai-key-<provider>` file from the app data folder. Revoke or rotate the key with its provider when needed; deleting a local copy does not revoke it.

For full local reset instructions, including samples and downloaded components, see [deletion troubleshooting](TROUBLESHOOTING.md#delete-history-voice-samples-or-saved-keys). Backups, exported audio, diagnostic logs and copies held by providers or participants require separate handling. Uninstalling or replacing the Portable folder should not be assumed to erase app data.

## Share a useful report without sharing a meeting

Use an invented phrase and a cropped screenshot. Remove API keys, email addresses, identifying paths, meeting links, transcripts and voice samples before opening a public issue. For exposed credentials, unintended capture or other sensitive behavior, [report privately](SECURITY.md).

## Quyền riêng tư

Với Gemini Live, **Chỉ phụ đề** vẫn gửi âm thanh đến Gemini; bấm **Dừng nghe** để kết thúc. Nguồn **◉ ứng dụng** có thể gồm các tab và tiến trình liên quan; nguồn thiết bị có thể gồm âm thanh ứng dụng khác và thông báo.

Nghe Eco dùng **Whisper CPU** trên máy rồi gửi chữ cho Microsoft hoặc Google để dịch; vẫn cần mạng. Nói Eco gửi âm thanh đến Gemini để nhận dạng. Giọng đọc trên máy không làm bước dịch đám mây thành ngoại tuyến.

Muốn tránh lưu lượt Gemini có chữ và âm thanh, tắt **cả Ghi âm và Lưu nội dung dịch (chữ)** trong **Thiết lập**. Nếu chỉ tắt lưu chữ nhưng vẫn ghi âm, chữ của lượt ghi âm vẫn được lưu. Dữ liệu quá 30 ngày được dọn **khi mở ứng dụng**, không phải đúng thời điểm hết hạn. Xóa lịch sử cũ, mẫu giọng và khóa API riêng; xóa trên máy không đồng nghĩa xóa dữ liệu ở nhà cung cấp.
