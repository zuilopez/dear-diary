# Dear Diary (Daily Log PWA)

Owner: Luiz (nói tiếng Việt, trả lời tiếng Việt, ngắn gọn).

## What this is
Nhật ký công việc tối giản: nhập free-text nhanh, gắn tag, xem theo ngày. Chạy như PWA trên iPhone và Android.
- Static files: `index.html` (toàn bộ UI + JS), `manifest.webmanifest`, `sw.js`, icon PNG.
- Host: GitHub Pages (`main`, root) tại https://zuilopez.github.io/dear-diary/
- Dữ liệu: Google Sheet qua Apps Script Web app. Link script và secret nhập trên máy ở màn Setup. KHÔNG bao giờ ghi link script, secret hay id Sheet vào repo này (repo công khai). Chi tiết riêng tư nằm trong doc của Project "Dear Diary".

## Quy tắc làm việc
- Yêu cầu mơ hồ: nêu cách mình hiểu và hỏi Luiz chốt trước khi làm. Không tự thêm tính năng, không đổi phần anh ấy chưa nhắc.
- Luiz thường nhắn ngắn. Hỏi lại ngắn, đừng viết dài.
- Không xoá file của Luiz. Báo sau mỗi thay đổi: file nào thêm hoặc sửa, ở đâu.
- Push lên `main` làm Pages tự dựng lại (1-2 phút). Sau khi sửa, kiểm tra cú pháp JS và thử logic với endpoint giả (Playwright) trước khi push.

## Giao diện (kiểu Swiss, v1 chốt 2026-12-08)
- Font Google Sans Flex. Không dùng Poppins. Theme Light / Grey / Dark; mặc định Grey (#dcdcde). Line mặc định off.
- Menu LUÔN ở đáy màn hình (cả PC và điện thoại), log mờ dần (gradient) vào menu. Dòng trạng thái nằm dưới menu; bấm để đồng bộ, "Connection" chỉ hiện khi offline. Hiện "v1" ở menu.
- PC (≥641px, Mobile off): lưới 9 cột. Menu: Daily log/version cột 1; Logging/Graph cột 3; Log on/off cột 4; Light/Grey/Dark cột 6; Line, Dots, Mobile cột 7. synced cột 1 căn phải.
- Ô nhập cột 4 đến hết, chữ 32 (điện thoại 24), nằm sát trên và KHÔNG di chuyển khi bật/tắt Log. Log sổ từ dưới đó xuống, tắt thì thu lên.
- Log: thứ cột 1, ngày cột 4 (32px, ngày weight 200), "N entries" cột 9 lệch xuống 4px; time cột 1, content cột 4-8 (14px), tag cột 9 căn phải (12px).
- Tag ở ô nhập hiện rõ, tag đang chọn gạch chân; tag trong log mờ. Lọc nhiều tag (AND).
- Nền chấm: "Dots auto" (noise trôi + mảng reveal) hoặc "Dots mouse" (loang mềm theo con trỏ). Độ đậm: dark .32, light .5, grey .62.
- Graph kiểu Obsidian; dưới chấm log chỉ hiện ngày; nội dung chấm ở giữa phía trên; chú thích panel phải (điện thoại: dưới graph).

## Giới hạn môi trường Claude
- Không truy cập được `script.google.com` và `github.io` từ sandbox: không tự thử endpoint hay trang Pages được, nhờ Luiz thử.
- Không tạo repo mới hay bật Pages qua API được. Push vào repo đã có thì được.
