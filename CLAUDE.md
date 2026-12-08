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

## Giao diện (kiểu Swiss, đã chốt)
- Font Google Sans Flex (weight 100-700). Không dùng Poppins. Theme Light / Grey / Dark.
- Mobile: menu trái (mỗi cụm một hàng, các lựa chọn chia bằng `/`), logo "DAILY LOG" phải.
- Đầu mục ngày: thứ và ngày cùng cỡ, cùng baseline, "N ENTRIES" nhỏ ngay cạnh. Không đánh số 1/3, 2/3 trong từng log.
- Mỗi entry: giờ, nội dung, đường kẻ, tag, rồi khoảng trống lớn.
- Ô nhập: không gradient, có đường kẻ dưới; "ENTER ↵ TO SAVE" cùng baseline với dòng nhập, sát mép phải. Ô nhập, cụm tag và content thẳng mép trái.
- Line on/off: một nút, bấm một lần là đổi. Khi bật, đường ngăn giữa phần nhập và log đậm hơn các line thường.
- Cụm tag: chọn nhiều, lọc AND, bấm lần nữa để bỏ, tag đã chọn gắn vào entry mới.
- PC web (màn ≥641px, khi Mobile off): rộng hết trang, lưới 6 cột; time cột 1, content từ cột 3, tag và entries cột 6 căn phải. Cỡ chữ: menu/time/tag 12, thứ+ngày 32 (ngày weight 200), content 14, ô nhập 48. Không có đường ngăn giữa ô nhập và log. Còn đang chốt tiếp trên demo artifact.
- Nút "Mobile on/off" đổi giao diện trên PC (ẩn trên điện thoại). Nút "Log on/off" ẩn/hiện log (bật thì các dòng xổ dần từ trên xuống, tắt thì thu ngược lên, ô nhập lướt chứ không nhảy); khi ẩn, ô nhập nằm giữa trang theo chiều cao và dòng trạng thái ghim ở đáy màn hình.
- Footer chỉ có dòng trạng thái (bấm để đồng bộ); "Connection" chỉ hiện khi offline.
- Logging / Graph: Graph là sơ đồ kiểu Obsidian (entry và tag là chấm, kéo, zoom, bấm tag để lọc). Nội dung chấm hiện ở giữa phía trên graph; chú thích ở panel phải (điện thoại: dưới graph); không có dòng hướng dẫn. PC: Logging / Graph ở cột 3; vị trí nút Log đang để tạm góc phải, chốt trên demo.
- Đường kẻ dưới ô nhập luôn hiện, không phụ thuộc Line on/off. Câu gợi ý trong ô nhập đổi ngẫu nhiên.

## Giới hạn môi trường Claude
- Không truy cập được `script.google.com` và `github.io` từ sandbox: không tự thử endpoint hay trang Pages được, nhờ Luiz thử.
- Không tạo repo mới hay bật Pages qua API được. Push vào repo đã có thì được.
