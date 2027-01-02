[English](README.md) · **Tiếng Việt**

# V-Bridge 5.8.1 cho Windows x64

**Bạn nói tiếng Việt, người bên kia nghe tiếng Anh hoặc tiếng Đức.** Khi họ trả lời, bạn có thể đọc phụ đề hoặc nghe bản dịch tiếng Việt ngay trong cuộc họp.

**[Tải V-Bridge từ Microsoft Store](https://apps.microsoft.com/detail/9PM3J1706SX2)**

Bản Store miễn phí có sẵn Whisper CPU. Nếu muốn dùng GPU NVIDIA, bạn chọn bản Full trên GitHub.

**[Tải Portable · 78,8 MB](https://github.com/MinhHau0747/v-bridge-releases/releases/download/v5.8.1/V-Bridge-5.8.1-Portable-win-x64.zip)** · [Thử hội thoại mẫu](https://minhhau0747.github.io/v-bridge-releases/#demo) · [Hướng dẫn nhanh](#cuộc-gọi-đầu-tiên)

![Câu hỏi tiếng Anh, phụ đề tiếng Việt và câu trả lời mẫu](assets/two-way-580-light.png)

## Chọn bản tải

| Gói | Dung lượng | Phù hợp khi |
| --- | ---: | --- |
| [Portable ZIP](https://github.com/MinhHau0747/v-bridge-releases/releases/download/v5.8.1/V-Bridge-5.8.1-Portable-win-x64.zip) | 78,8 MB | Muốn giải nén và chạy ngay |
| [Lite](https://github.com/MinhHau0747/v-bridge-releases/releases/download/v5.8.1/MeetingVoiceBridge-v5-Lite-Setup-win-x64.exe) | 67,7 MB | Muốn có lối tắt trong Start và trình gỡ cài đặt |
| [Full](https://github.com/MinhHau0747/v-bridge-releases/releases/download/v5.8.1/MeetingVoiceBridge-v5-Setup-win-x64.exe) | 1,59 GB | Cần Whisper cho CPU và GPU NVIDIA |
| [Whisper CPU](https://github.com/MinhHau0747/v-bridge-releases/releases/download/v5.8.1/MeetingVoiceBridge-v5-Whisper-CPU-win-x64.zip) | 369,5 MB | Bổ sung dịch ngoại tuyến hoặc nghe Eco cho Lite và Portable |

[Đối chiếu SHA-256](https://github.com/MinhHau0747/v-bridge-releases/releases/download/v5.8.1/SHA256SUMS.txt) · [Ghi chú phát hành](https://github.com/MinhHau0747/v-bridge-releases/releases/tag/v5.8.1)

Bộ cài Lite và Full chưa được ký số. Windows hoặc chính sách của công ty có thể chặn bộ cài. Nếu dùng máy công ty, hãy hỏi quản trị viên. Ứng dụng miễn phí theo [thỏa thuận sử dụng](EULA-Bridge.txt). Dịch vụ AI có thể tính phí riêng.

Khi cập nhật, bấm chuột phải vào biểu tượng V-Bridge ở khay hệ thống và chọn **Thoát**. Với Portable, giải nén vào thư mục mới và bổ sung lại Whisper nếu cần. Với Lite hoặc Full, chạy bộ cài tương ứng.

## Yêu cầu hệ thống

- Windows 10 hoặc 11 x64. Bộ cài yêu cầu bản dựng 19041 trở lên. Thu riêng ứng dụng cần bản dựng 20348 trở lên.
- Mic thật và tai nghe hoặc loa. Để người khác nghe bản dịch, cần thêm mic ảo. Cài driver VB-CABLE cần quyền quản trị.
- Kết nối Internet để tải thành phần bổ sung và dùng dịch vụ trực tuyến. Gemini cần API key. Whisper có thể chạy bằng CPU. F5-TTS và tăng tốc NVIDIA cần GPU NVIDIA tương thích.

## Cuộc gọi đầu tiên

1. Giải nén toàn bộ Portable, mở `MeetingVoiceBridge-v5.exe` hoặc chạy bản đã cài từ Start. Chọn **Tiếng Việt → Bắt đầu**. Để thiết lập lại, chọn **Hướng dẫn → Mở hướng dẫn thiết lập**. Với Gemini, bấm **Lấy API key**, tạo mã rồi dán và lưu trong V-Bridge.
2. Chọn mic thật, bấm **Kiểm tra mic** và nói trong hai giây.
3. Giữ **T**, nói “Xin chào” rồi thả phím. Bản dịch thử chỉ phát qua tai nghe hoặc loa của bạn. Nếu chọn dịch vụ đám mây, dịch vụ đó vẫn nhận dữ liệu đầu vào.
4. Trong Meet, Teams hoặc Zoom, chọn mic ảo mà V-Bridge hiển thị. Với VB-CABLE, V-Bridge phát vào **CABLE Input** và ứng dụng họp nhận từ **CABLE Output**. Giữ tai nghe thật làm đầu ra. Nếu thiếu driver, mở **Thiết bị** để cài và khởi động lại Windows khi được yêu cầu.

<details>
<summary>Xem màn hình thiết lập lần đầu</summary>

![Bước kết nối dịch vụ](assets/get-started-580.png)

</details>

Chọn **VI ↔ EN** hoặc **VI ↔ DE**. Trong **Dịch hai chiều**, chọn nguồn có dấu **◉** để nghe cùng một tai nghe. Nếu thu toàn bộ thiết bị, chọn đầu ra khác cho tiếng Việt để tránh tiếng vọng. Bấm **Bắt đầu nghe**. Khi kết thúc, bấm **Dừng nghe** vì ẩn phụ đề vẫn tiếp tục thu.

## Chọn chế độ dịch

Bạn có thể chọn riêng chế độ nói và nghe.

| Chế độ | Khi bạn nói | Khi người khác trả lời |
| --- | --- | --- |
| Gemini Live | Tiếng Anh hoặc Đức | Phụ đề hoặc giọng Việt. Cần Internet và API key Gemini. |
| Tiết kiệm (Eco) | Gemini nhận dạng tiếng Việt, cần API key và Internet | Whisper CPU nhận dạng trên máy, gửi văn bản để dịch trực tuyến |
| Whisper trên máy | Việt sang Anh ngoại tuyến bằng giọng Windows, không cần API key | Chọn riêng Gemini Live hoặc Eco để nghe |

**Nghe Eco** cần bản Full hoặc gói Whisper CPU. Chọn **Tiết kiệm** trong **Dịch hai chiều**. Văn bản được gửi cho Microsoft Translator, dự phòng bằng Google Translate. Để phát giọng Việt, chuẩn bị VieNeu trước. Nếu chỉ đọc phụ đề, bạn có thể bỏ qua bước này.

**Cài Whisper cho Lite hoặc Portable** — Thoát app, giải nén gói CPU vào thư mục chứa EXE. Thư mục cài mặc định là `%LOCALAPPDATA%\Programs\Meeting Voice Bridge`. Kiểm tra thư mục `whisper` nằm cạnh EXE. Để dịch ngoại tuyến, mở **Dịch vụ và giọng** và chọn **Whisper trên máy**.

## Hình ảnh và tính năng

<details>
<summary>Phiên dịch và thanh nổi</summary>

![Giữ T để phiên dịch](assets/speak-580-light.png)

![Thanh nổi với công tắc giọng gốc](assets/bar-580.gif)

</details>

<details>
<summary>Lịch sử dịch</summary>

![Lịch sử với hội thoại minh họa](assets/history-580-light.png)

</details>

## Có gì mới trong 5.8.1?

Mở **Thiết lập → Cập nhật → Có gì mới?** để xem thay đổi của 9 phiên bản từ 5.0.0 đến 5.8.1 ngay cả khi ngoại tuyến. Ứng dụng tô nổi bật phiên bản bạn đang dùng và hiển thị nội dung theo ngôn ngữ giao diện.

![Lịch sử cập nhật trong V-Bridge 5.8.1](assets/whats-new-581.png)

[Xem changelog trên GitHub](CHANGELOG.md)

## Quyền riêng tư và hỗ trợ

Xin phép trước khi chia sẻ âm thanh hoặc dùng mẫu giọng. Nguồn ứng dụng có thể gồm các tab khác. Nguồn thiết bị có thể gồm thông báo. Dịch vụ đám mây có thể nhận âm thanh, văn bản và ngữ cảnh cuộc họp.

Để tránh lưu lịch sử từng lượt, tắt **cả hai** tùy chọn lưu văn bản trong **Thiết lập** và **Ghi âm**. Lượt đã ghi âm có thể lưu cả lời thoại dù đã tắt lưu văn bản. Khi khởi động, ứng dụng dọn các lượt và bản ghi quá 30 ngày. Để xóa sớm hơn, chọn **Lịch sử → Xóa lịch sử**.

[Hỏi đáp](FAQ.md) · [Khắc phục sự cố](TROUBLESHOOTING.md) · [Báo lỗi hoặc góp ý](https://github.com/MinhHau0747/v-bridge-releases/issues/new/choose) · [Quyền riêng tư](PRIVACY.md) · [Báo cáo bảo mật riêng tư](SECURITY.md)

## Điều khoản ứng dụng

**Dùng AI để sao chép hoặc tái tạo V-Bridge.** [Mục 3.1](EULA-Bridge.txt) yêu cầu bên phát hành cho phép trước bằng văn bản nếu dùng AI để sao chép hoặc tái tạo toàn bộ hay một phần mã, giao diện hoặc tài liệu riêng của V-Bridge. Quy định này bao gồm cả việc đưa tệp thực thi hoặc ảnh chụp màn hình cho AI nhằm mục đích đó. Bạn vẫn có thể dùng AI để tìm hiểu cách sử dụng, kiểm tra an toàn hoặc chẩn đoán lỗi khi không nhằm sao chép hay tái tạo.

Bản sửa đổi ngày 31/12/2026 được công bố sau khi phát hành 5.8.1. [EULA đi kèm gói 5.8.1](https://github.com/MinhHau0747/v-bridge-releases/blob/v5.8.1/EULA-Bridge.txt) vẫn được giữ nguyên.

Ứng dụng sử dụng [EULA riêng](EULA-Bridge.txt). [Apache-2.0](LICENSE.md) chỉ áp dụng cho văn bản gốc thuộc quyền của tác giả trong tài liệu Markdown công khai. Xem [thông báo thành phần bên thứ ba](THIRD_PARTY_NOTICES.md).
