# Privacy in V-Bridge 5.8.0 for Windows

Before a call, check the translation service, listening source, recording switch and history setting. Ask participants before sharing their audio. Use a voice sample only with the speaker’s permission.

## What can leave your PC?

| Feature | Data and destination |
| --- | --- |
| Speaking with a cloud service | The selected service processes microphone audio or text, depending on the workflow. Gemini receives microphone audio for live translation. Translation instructions can include names, glossary terms and meeting context. |
| Gemini Live listening | Gemini receives the selected English or German audio and configured context. Choosing captions only still sends the input for translation. Click **Stop listening** to end capture. Hiding captions keeps it running. |
| Eco | Outgoing speech goes to Gemini for transcription. Incoming Eco speech is transcribed on the PC with Whisper CPU. Text goes to Microsoft Translator, with Google Translate as a fallback. Google TTS receives translated text when selected. |
| Setup | The mic test runs locally. The translation preview uses the selected service and plays through the default headphones or speakers. |
| Voice output | Online synthesis can send translated text and, for a cloud voice clone, a reference sample to the selected provider. The meeting receives the audio routed to its microphone. Check **Original voice** before you speak. |
| Local translation | Local Whisper with Windows speech can translate Vietnamese to English on your PC after installation. Two-way listening uses online services separately. |

Selecting **◉** captures an application and may include other tabs or related processes. Selecting an output device can include notifications and other apps. For a sensitive call, use a dedicated app session and close unrelated tabs.

Cloud services apply their own retention and account policies. Check the provider and your organization’s rules before sending meeting content. Downloading optional components and checking for updates also require network access.

## Local storage and deletion

V-Bridge uses `%LOCALAPPDATA%\Meeting Voice Bridge VI-EN` for local settings, history and recordings. Saved API keys use Windows account protection. Treat transcripts, audio files and diagnostic logs as sensitive.

- In **Settings**, turn off history text if you do not want to save transcripts.
- Leave **Record** off to avoid saving per-turn recordings. This switch does not disable live translation.
- History and recordings have a 30-day retention period. Use **History → Clear history** to remove entries sooner. Local deletion does not erase copies held by providers or other meeting participants.

## Quyền riêng tư

Nguồn ◉ có thể thu cả các tab khác. Nguồn thiết bị có thể thu thông báo và âm thanh của ứng dụng khác. Với Gemini Live, **Chỉ phụ đề** vẫn gửi âm thanh đến Gemini. Khi nghe ở chế độ Tiết kiệm, Whisper CPU nhận dạng trên máy rồi gửi văn bản cho Microsoft hoặc Google để dịch. Khi nói ở chế độ Gemini Eco, âm thanh được gửi đến Gemini để nhận dạng. Bấm **Dừng nghe** để kết thúc. Kiểm tra **Ghi âm** và cài đặt lưu lịch sử trước khi họp.

[Report a privacy or security issue privately](SECURITY.md)
