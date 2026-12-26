# V-Bridge FAQ

### Which Windows download should I choose?

Choose **Portable** to extract and run, **Lite** for a Start menu shortcut and uninstaller, or **Full** to include local Whisper CPU and GPU files. Lite and Portable can use the separate Whisper CPU package. [Download options](README.md#downloads-for-windows-x64)

### Is V-Bridge free? Do I need a key?

The [EULA](EULA-Bridge.txt) permits free personal and work use. Cloud services can charge separately. Gemini Live listening needs a Gemini API key. Eco listening uses local Whisper CPU and online text translation. Outgoing Gemini Eco uses a Gemini API key. Vietnamese-to-English translation with [local Whisper](README.md#use-whisper-offline) and Windows speech can run offline.

### Why can I hear the translation but nobody in the meeting can?

Check the virtual audio route in **Devices**. With VB-CABLE, send translated audio to **CABLE Input** and select **CABLE Output** as the meeting microphone. Keep meeting playback on your headphones. [First-call setup](README.md#set-up-your-first-call)

### Can I listen and speak with one headset?

On Windows build 20348 or newer, choose the meeting app marked **◉** as the listening source. Pick your headset for Vietnamese playback and hold **T** to speak. If you capture an entire device, use a separate output for translated speech to avoid feedback.

### Why is V-Bridge still running after I close it?

The default close action keeps V-Bridge in the system tray. Right-click its tray icon and choose **Exit** before updating. Change the close behavior in **Settings**. To stop two-way capture, select **Stop listening**.

### How do I verify a download?

Download [SHA256SUMS.txt](https://github.com/MinhHau0747/v-bridge-releases/releases/download/v5.8.0/SHA256SUMS.txt) for v5.8.0. In PowerShell, open the download folder and run this example for Lite. Substitute the exact filename for other packages.

```powershell
Get-FileHash .\MeetingVoiceBridge-v5-Lite-Setup-win-x64.exe -Algorithm SHA256
```

Compare all 64 characters with the entry for that filename. If they differ, do not open the file. [Report the mismatch privately](SECURITY.md).

### Tôi nên bắt đầu từ đâu?

Xem [hướng dẫn tiếng Việt](README.md#tiếng-việt). Nếu cần hỗ trợ, [gửi báo lỗi bằng tiếng Việt](CONTRIBUTING.md) và dùng câu thoại mẫu để bảo vệ [quyền riêng tư](PRIVACY.md).
