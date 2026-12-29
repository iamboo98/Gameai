# Ông chủ phố Hán ngữ

Game 2D để học tiếng Trung (HSK 1, HSK 2) cho người Việt. Bạn làm chủ một siêu thị: ra chợ sỉ học tên hàng, nghe khách gọi hàng bằng tiếng Trung, đọc giá ở quầy thu ngân, xem sổ cuối ngày, học xong từ của một chặng thì thi để mở bán khu hàng tiếp theo, tất cả 12 chặng với 96 món. Có nhiệm vụ hằng ngày và 7 tình huống hội thoại.

- `index.html`: màn hình đầu, tạo nhân vật, luyện nói, nhiệm vụ
- `tiem.js`, `tiem-vui.js`, `tiem-ve.js`, `tiem.css`: màn hình ông chủ 2D (phố, chợ sỉ, bán hàng, sổ cuối ngày), hiệu ứng, hình vẽ món hàng, nhân vật và nhà cửa
- `shops.js`: siêu thị, lộ trình 12 chặng (`LO`) với hàng hoá và giá, chuyển tiến trình của bản nhiều tiệm (`gopTiem`)
- `story.js`: 7 tình huống hội thoại và từ vựng
- `cau.js`: giải thích cấu trúc câu (tách từng từ, nhận ra mẫu câu), tự hiện khi gặp mẫu câu mới
- `kham.js`: khám phá Trung Quốc. Đi tự do trong 23 cảnh của 10 thành phố cùng gấu trúc đỏ 团团, đọc manh mối tiếng Trung để tìm 92 điều bí mật, mỗi điều có 6 câu chuyện cho HSK 1 đến HSK 6 (tiến trình ở `sv.dl`)
- `dl-noi.js`, `dl-tu.js`: nội dung và từ điển của trò khám phá, do `nd/tao.py` sinh ra. Sửa nội dung trong `nd/*.txt` rồi chạy `python nd/tao.py`, không sửa tay hai tệp này
- `kham-do.js`: đồ vật vẽ thêm vào các cảnh
- `cau-them.js`: phần giải thích từ và mẫu câu dùng chung
- `kham-ve.js`: tranh các cảnh và bản đồ của trò khám phá
- `kham-xa.js`, `kham-dh.js`, `kham-cd.js`, `kham-lj.js`, `kham-gl.js`, `kham-gz.js`, `kham-hz.js`, `kham-sh.js`, `kham-hrb.js`: từng thành phố Tây An, Đôn Hoàng, Thành Đô, Lệ Giang, Quế Lâm, Quảng Châu, Hàng Châu, Thượng Hải, Cáp Nhĩ Tân (chỉ có tranh)
- `chung.js`: khu vui chơi, 6 trò nhiều người chơi, mỗi trò một phòng; tạo phòng có số để mời bạn (Firebase Realtime Database, luật ở `luat-phong.json`)
- `gio.js`: trời, ánh sáng và âm thanh theo giờ thật trên máy
- `nhac.js`: nhạc nền không lời tự soạn và nhạc người chơi tự chọn trong máy (chỉ lưu trên máy đó, không tải lên)
- `ten.js`: đổi tên người Việt sang chữ Hán theo âm Hán Việt, dùng khi tạo nhân vật
- `luu.js`: đăng nhập Google, lưu tiến trình lên tài khoản (Firestore, `gameSaves/{uid}`)
- `manifest.webmanifest`, `sw.js`: để cài lên điện thoại như một app

Chạy thử trên máy: `python -m http.server`, rồi mở http://localhost:8000
