# Dear Diary (Daily Log PWA)

Owner: Luiz (nói tiếng Việt, trả lời tiếng Việt, ngắn gọn).

## What this is
Nhật ký công việc tối giản: nhập free-text nhanh, gắn tag, xem theo ngày. Chạy như PWA trên iPhone và Android.
- Static files: `index.html` (toàn bộ UI + JS), `manifest.webmanifest`, `sw.js`, icon PNG.
- `apps-script.gs`: bản script của Google Sheet (SECRET là chỗ giữ chỗ). Luiz tự dán vào Apps Script và deploy; app chỉ cho sửa tag khi script trả `v: 2`.
- `demo.html`: trang công khai để chia sẻ, bản chụp app v1.00 với dữ liệu mẫu trong bộ nhớ (không đọc Sheet, không lưu gì). Không tự cập nhật khi app đổi.
- Host: GitHub Pages (`main`, root) tại https://zuilopez.github.io/dear-diary/
- Dữ liệu: Google Sheet qua Apps Script Web app. Link script và secret nhập trên máy ở màn Setup. KHÔNG bao giờ ghi secret hay id Sheet vào repo này (repo công khai). Link script: từ v1.04 Luiz đồng ý điền sẵn trong `index.html` (`DEF_URL`); đổi deployment thì sửa ở đó, không chép sang chỗ khác. Chi tiết riêng tư nằm trong doc của Project "Dear Diary".

## Quy tắc làm việc
- Yêu cầu mơ hồ: nêu cách mình hiểu và hỏi Luiz chốt trước khi làm. Không tự thêm tính năng, không đổi phần anh ấy chưa nhắc.
- Luiz thường nhắn ngắn. Hỏi lại ngắn, đừng viết dài.
- Không xoá file của Luiz. Báo sau mỗi thay đổi: file nào thêm hoặc sửa, ở đâu.
- Push lên `main` làm Pages tự dựng lại (1-2 phút). Sau khi sửa, kiểm tra cú pháp JS và thử logic với endpoint giả (Playwright) trước khi push.

## Giao diện (kiểu Swiss, v1 chốt 2026-12-08)
- Font Google Sans Flex. Không dùng Poppins. Theme Light / Grey / Dark; mặc định Grey (#dcdcde). Line mặc định off (v1.16 từng thử vạch giữa các log và gạch ngăn ngày, Luiz chê nhiều gạch, v1.17 bỏ).
- Menu LUÔN ở đáy màn hình (cả PC và điện thoại), sát mép dưới, log mờ dần (gradient) vào menu. Trạng thái đồng bộ là một mục trong menu; bấm để đồng bộ, "Connection" chỉ hiện khi offline. Hiện số bản ở menu, bắt đầu "v1.00"; mỗi lần sửa app tăng 0.01 (v1.01, v1.02...).
- App tự nhận web (≥641px) hay điện thoại; không có nút Mobile (bỏ từ v1.02).
- PC (từ v1.02): lưới 9 cột, menu 10 dòng cao 15px. Daily log c1 d6; version c1 d7 phải; synced c2 d10; Log on/off c3 d5 phải; Logging c4 d6; Graph c4 d7; Light c5 d6; Grey c5 d7; Dark c5 d9; Dots 1 c8 d10 phải; Dots 2 c9 d9; Line c9 d10 phải.
- Search: cột 1, ngang ô nhập nhưng kéo lên sát đầu trang (-84px); điện thoại nằm trên ô nhập. Lọc log theo chữ, không phân biệt dấu.
- Ô nhập trải hết chiều ngang (từ v1.14: cột 1 đến hết, lề trái bằng lề phải), chữ 32 (điện thoại 24). Điện thoại: nằm sát trên, không di chuyển khi bật/tắt Log.
- PC (từ v1.02): Log off thì ô nhập nằm giữa theo chiều dọc; Log on thì trượt lên (margin 90px) rồi log mới hiện; tắt thì log thu trước rồi ô nhập trượt xuống. Search và menu đứng yên.
- PC zen (từ v1.02): mở app chỉ thấy ô nhập, Log off. Menu hiện khi Enter, ngừng gõ 2,5s, hoặc bấm chỗ trống.
- Log: thứ cột 1, ngày cột 4 (32px, ngày weight 200), "N entries" cột 9 lệch xuống 4px; time cột 1, content cột 4-8 (14px), tag cột 9 căn phải (12px).
- Tag trên PC (từ v1.01): tất cả mờ; chọn tag nào thì lọc log và tag đó sáng lên cả dưới ô nhập lẫn trong log; tag mới chưa có log nào thì không lọc. Điện thoại: tag ở ô nhập rõ, tag trong log mờ. Tag đang chọn gạch chân. Lọc nhiều tag (AND).
- Nền chấm: Dots 1 (hai điểm tự di chuyển; mật độ 6.5, chấm to 6.5px, vùng loang 310%) và Dots 2 (theo chuột; mật độ 5.5, to 5px). 3 kiểu loang (mềm, khối, lan rộng) xoay vòng mỗi lần load và mỗi lần bấm Dots 1 / Dots 2 (từ v1.06). Độ rõ: light .14, grey .09, dark .18. Chú thích auto/mouse chỉ hiện khi hover. PC (từ v1.01): Dots 1 mật độ 11, to 5.5px, loang 250%; Dots 2 mật độ 9, to 5px; dark .25. Số ở trên là cho điện thoại. Từ v1.05: web vẽ tối đa 60fps (điện thoại ~20fps), bỏ bớt điểm vệt cách nhau <45px và tô chấm theo 20 nấc đậm cho nhẹ.
- Sửa tag (từ v1.03): bấm tag hoặc "+ tag" của một log (web bấm cả vào nội dung), chọn rồi Done. Web: rê vào hiện "click to edit tags". Sửa lúc mất mạng được xếp hàng (`dl_edits`) rồi gửi sau.
- Web (từ v1.03): Ctrl F / ⌘F nhảy lên ô search.
- Web (từ v1.09): Ctrl L / ⌘L bật tắt Log. Cửa sổ máy tính hẹp hơn 641px (có chuột, `hover:hover` + `pointer:fine`) vẫn giữ ô nhập ở giữa khi Log off; điện thoại (cảm ứng) giữ ô nhập sát trên như cũ.
- Web (từ v1.14): Ctrl G / ⌘G chuyển qua lại Log và Graph.
- Preview link (từ v1.07): link YouTube / mp4 / GIF / ảnh / Drive trong log hiện khung 16:9 dưới nội dung. Web: rê chuột phát (YouTube, mp4, tắt tiếng); điện thoại chỉ hiện ảnh, chạm mở link. Drive cần mở quyền xem.
- Tag lúc gõ (từ v1.07): gõ `#tag` trong câu thì tự thành tag (từ v1.14: từ đó vẫn nằm trong nội dung, chỉ bỏ dấu #); dưới ô nhập có hàng "sẽ gắn" và "gợi ý" (tối đa 6: tag khớp nội dung trước, rồi tới tag dùng nhiều nhất). Hàng này hiện ngay lúc gõ kể cả khi zen, căn phải (v1.08). Enter xong, hàng đó chuyển sang "gắn cho: <bài vừa lưu>": bấm tag là gắn vào bài đó (đi qua hàng chờ `dl_pend` / `dl_edits`), gõ bài mới hoặc bấm "xong" thì thôi. Bài vừa lưu được nhớ trên máy (`S.last`) nên hàng này không biến mất lúc đồng bộ; tag bấm trong lúc chờ được gắn vào dòng Sheet sau khi load (`syncLast`).
- Graph kiểu Obsidian; dưới chấm log chỉ hiện ngày; nội dung chấm ở giữa phía trên; chú thích panel phải (điện thoại: dưới graph).

## Giới hạn môi trường Claude
- Không truy cập được `script.google.com` và `github.io` từ sandbox: không tự thử endpoint hay trang Pages được, nhờ Luiz thử.
- Không tạo repo mới hay bật Pages qua API được. Push vào repo đã có thì được.
- Web (từ v1.12: nút Thermal báo "lỗi: ..." nếu WebGL không chạy). (từ v1.10): nút Thermal trong menu (dưới Dark) bật nền gradient động (WebGL) đè lên màu theme, mặc định TẮT. Có 7 bảng màu (Flow, Body, Red World, Embrace, Doll, Sunflower, Horizon), tự đổi mượt mỗi 15 giây, (từ v1.13: không còn chữ tên bảng khi đổi). Hạt nền đổi màu và cỡ theo bản đồ gradient. Thông số lấy từ demo của Luiz (từ v1.11: độ đậm 1, to/mềm 1.65, tốc độ 0.1 (từ v1.13), hạt nhiễu 0, chấm lệch -0.5, cỡ 1.15, đậm 1.2); chữ theo theme. Muốn đổi bảng màu/thông số: sửa `THPAL` và `TH` trong khối `Thermal` của `index.html`. Không có panel chỉnh trong app (chỉnh ở demo).

## Map và Thermal (từ v1.14, thay mô tả Thermal ở trên)
- Chỉ có trên máy tính (`moving()`: cửa sổ ≥641px VÀ có chuột). Từ v1.15 điện thoại (cả khi xoay ngang) chỉ có 3 theme Light / Grey / Dark, nền trơn hoàn toàn: không map, không Thermal, không chấm nền, không nút Dots, cho nhẹ.
- MAP = texture động (WebGL), luôn chạy dù Thermal tắt; khi đó lấy tông xám của theme (`THGREY`). THERMAL = bật màu. `mapOn()` có map, `thOn()` có màu.
- Menu texture cạnh nút Thermal: Off / Auto / 20 kiểu (`THTEX`). Auto (mặc định) đổi kiểu mỗi lần mở app hoặc bấm lại Auto. Lựa chọn lưu ở `dl_tex`. Mỗi texture là một shader riêng, chỉ build khi dùng.
- 18 bảng màu Luiz chọn (`THSET`: tên, màu, nhóm l/d, vị trí màu), tự đổi mượt mỗi 15 giây (từ v1.18, Luiz chê 30 quá lâu), độ mềm 2.5, tắt chấm nền khi Thermal bật (`TH.dots`), tốc độ 0.05; tốc độ / cỡ riêng từng texture ở `TH.ts` / `TH.sc`. Texture có màu riêng (tham số thứ 5) bắt đầu bằng bảng của nó.
- Màu chữ khi Thermal bật (`TH.tx`): bảng sáng (`l`) và tối (`d`) có bộ riêng: nhóm 1 chữ chính trắng/đen; nhóm 2 phụ và 3 mờ trắng/đen + blend mode. Menu vẽ thêm 2 bản sao `.tb` để mục mờ blend được.
- Hàm ngẫu nhiên trong shader dùng số nguyên (`m289`, `pm`, `h`), đừng đổi lại sang sin. Vẽ mỗi khung màn hình, card yếu tự xuống ~30fps (`th.slow`).
- Chấm nền (từ v1.16): mảng chấm hiện và tan dần, không còn bật tắt theo ô chữ nhật; mỗi chấm chuyển dần sang độ đậm mới (`buf`, `ease`). Đừng đưa lại kiểu bật tắt theo ô, Luiz thấy nhiễu.
- Panel chỉnh chỉ có ở demo. Luiz chỉnh ở demo rồi gửi JSON, Claude đưa vào `TH` / `THSET`.

## v1.19
- Auto (từ v1.21, Luiz chốt): texture đổi mỗi 30 giây (`TH.tsec`), màu đổi mỗi 15 giây (`TH.sec`), hai nhịp riêng, hoà dần 2,5 giây. Chọn cố định một shape thì chỉ màu đổi, mỗi 15 giây.
- Shape và màu đều random theo VÒNG (`bag()`): đi hết một vòng mới lặp, hai lần gặp lại cách nhau ít nhất nửa vòng. Vòng nhớ ở `dl_bag`.

## v1.20 (lên app 24/12/2026)
- Điện thoại chạy như web (zen khi mở, ô nhập ở giữa khi Log off, Log trượt, tag mờ/sáng, tag mới chưa có log thì không lọc) nhưng không có nền động, chỉ 3 theme.
- Hai chế độ (sửa lần 4, 24/12): NHẬP (`.zen`): chỉ có ô nhập, gạch và "Enter to save" DƯỚI gạch, canh phải, mờ; menu, search, log ẩn. XEM: bấm chỗ trống thì menu, log hiện và "Enter to save" mất. Gõ hoặc bấm vào ô nhập là về NHẬP, Enter lưu xong là về XEM.
- Câu gợi ý nằm sát gạch, 2 dòng ngắt cố định trong `PH`. Câu hỏi thì có dấu "?". Không để dòng nào chỉ có 1 chữ (mồ côi), kể cả hàng tag và log (`text-wrap`).
- Web: không có tag dưới ô nhập, không gợi ý tag; gắn bằng `#tag`. Đang lọc tag (từ Graph) thì tag đó mới hiện. Search chỉ hiện khi Ctrl F hoặc rê chuột góc trên trái; lúc NHẬP rê xuống đáy thì menu hiện. "ctrl F" sát phải gạch search, mờ. Line on: vạch 65%.
- Web: gạch dưới ô nhập và "Enter to save" chỉ hiện khi đã gõ chữ; ô trống thì không có gạch. Gạch search web chỉ hiện khi đang dùng ô search. (Điện thoại: gạch ô nhập vẫn luôn có.)
- Search điện thoại: chỉ có chữ, bấm vào mới hiện gạch.
- Điện thoại: menu 3 cột: Log on/off + Graph | Light, Grey, Dark | Daily log, số bản, sync. Không có Logging, không có Line. Bấm Graph lần nữa là về log. Bàn phím Android gửi Enter kiểu xuống dòng cũng lưu.
- Mặc định Dots 2, chấm chạy cả khi Thermal bật.
- Texture: mỗi kiểu có `TH.sc` (scale), `TH.ts` (pace), `TH.ps` (position), `TH.rt` (direction, độ), `TH.rv` (chạy ngược). Glass pace x2, Wormhole hút vào trong, Ridged và Alligator bỏ lớp nhỏ, Heat glow là 2 logo afterrock, mỗi logo 10 giây (ảnh khoảng cách `THLOGO`, texture unit 1), thêm Radio waves (theo video AE Spotify Wrapped 2026), Curtain và Mosaic (theo wechoice.vn, không có grain riêng). Grain là MỘT mức chung cho mọi texture (`TH.gr`, 0 = tắt), kéo bằng thanh Grain trên menu web, cạnh menu texture, nhớ trên máy, phủ ở lớp cuối, đủ độ nét màn hình (`#grain` trong `thDraw`). Clouds, Flare, Bokeh đã xoá vì Luiz chê, đừng đưa lại. Bảng màu có cờ thứ 5 chỉ đi với texture của nó.
- Pace chung: thanh Pace trên menu web, ngay trên Grain (`TH.pc`, 0 đến 3, 1 là chuẩn, 0 đứng yên), nhân với pace riêng của từng texture (`TH.ts`), nhớ trên máy.
- Nhịp tự đổi (v1.22, Luiz yêu cầu 25/12): thanh Style (`TH.tsec`, chỉ hiện khi Auto) và Colour (`TH.sec`, chỉ hiện khi Thermal bật) trên menu web, trên Pace; 5 đến 60 giây, mặc định 30 và 15, nhớ trên máy (`dl_tex.ts`, `dl_tex.cs`). Đã bỏ khỏi bảng chỉnh demo.
- Radio waves chỉ có một bản (lên xuống). Luiz đã thử rồi bỏ cả Radio wide (ngang) lẫn Radio round (tròn) ngày 24/12, đừng đưa lại.
- v1.22 (lên app 25/12/2026): web, Log on thì ô nhập và log lên sát trần (không còn margin 90px); search dời sang góc TRÊN PHẢI, vẫn ẩn, hiện khi Ctrl F hoặc rê chuột vào góc đó (thay mọi chỗ ghi "góc trên trái" / "cột 1" ở trên).
- Snow (v1.23, lên app 25/12/2026): theo tuyết Giáng sinh của Claude (Luiz yêu cầu 25/12), cả web lẫn điện thoại, nút Snow on/off (web: c9 d6 phải; điện thoại: dưới Graph), mặc định bật, nhớ ở `dl_snow`. Canvas `#snfx` nằm sau chữ. Web có thanh Sway (tốc độ hạt đung đưa: 0 ở giữa là chuẩn, -1 chậm 6 lần, 1 nhanh 6 lần) và Speed (tốc độ rơi, 0,2 đến 4), nhớ ở `dl_snw`. Thanh Wind (gió) Luiz đã bỏ 25/12, đừng đưa lại. Tuyết đọng trên gạch ô nhập (tối đa 30px, ô nhập chừa 36px); rê chuột thì lăn thành cục tròn trơn, to dần KHÔNG giới hạn cỡ (Luiz không muốn vẽ gì lên cục tuyết), dừng, đổi hướng hoặc ra khỏi lớp tuyết thì cục rơi xuống đáy và vỡ. KHÔNG phủ grain lên tuyết (Luiz chê dơ). Snow bật thì nền phủ trắng: theme trơn đổi `--bg`, có map thì phủ gradient trên `#snfx` (`--snv`: bảng tối phủ nhẹ để chữ difference còn đọc được).
- Ẩn ô nhập (v1.23, Luiz yêu cầu 25/12): 8 giây không gõ (`IDLE`) thì ô nhập mờ đi (`html[data-idle]`), tuyết dày lên từ đáy trang (`snowFloor`, tối đa nửa màn hình; Log on thì tối đa 36px để đọc được log). Gõ phím, bấm hoặc chạm thì hiện lại và tuyết rút xuống; rê chuột và bấm menu thì không. Không ẩn khi đang search, sửa tag hoặc mở danh sách texture. Chữ đang gõ dở vẫn giữ.
- Ghost trail (v1.23): texture theo video https://www.youtube.com/watch?v=hjg9FQm8KGs, chung 2 logo với Heat glow (`shp`). Logo đen đi qua 3 chỗ, mỗi chỗ 2 giây, để lại vệt cam rồi xanh rồi tan. Shader lần ngược thời gian theo khoảng cách (`gk`), không cộng nhiều bản sao, nên không bị lấm tấm.
- Preview (v1.23): menu texture đang mở, rê vào tên nào thì nền đổi ngay sang texture đó (`txShow`), rời ra thì về cũ (`txBack`), bấm mới chọn. Auto đứng yên trong lúc xem.
- Menu web (v1.23) chỉ hiện khi rê chuột xuống đáy, cả lúc NHẬP lẫn XEM, và lúc danh sách texture đang mở. Điện thoại giữ như cũ.
- HẠT VỤN: trong shader luôn viết `i=floor(p+U); f=p-i`, KHÔNG dùng `fract(p)` cạnh `floor(p)`: card NVIDIA làm tròn hai hàm lệch nhau, ra các điểm ảnh lẻ, mở càng lâu càng nhiều (đo trên RTX 5090: 76 hạt xuống 0). Máy ảo của Claude không hiện lỗi này.
- Demo: `python3 tools/build_demo.py OUT` dựng cả demo web (có bảng chỉnh `tools/panel.js`) lẫn demo mobile từ chính `index.html`. Sửa app rồi dựng lại, đừng sửa tay trong demo.
