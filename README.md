# Ông chủ phố Hán ngữ

Game 2D để học tiếng Trung (HSK 1, HSK 2) cho người Việt. Bạn làm chủ cửa hàng: ra chợ sỉ học tên hàng, nghe khách gọi hàng bằng tiếng Trung, đọc giá ở quầy thu ngân, xem sổ cuối ngày, đủ uy tín thì mở khoá tiệm mới, cả phố có 16 loại cửa hàng. Có nhiệm vụ hằng ngày và 7 tình huống hội thoại.

- `index.html`: màn hình đầu, tạo nhân vật, luyện nói, nhiệm vụ
- `tiem.js`, `tiem-vui.js`, `tiem-ve.js`, `tiem.css`: màn hình ông chủ 2D (phố, chợ sỉ, bán hàng, sổ cuối ngày), hiệu ứng, hình vẽ món hàng, nhân vật và nhà cửa
- `shops.js`: cửa hàng, hàng hoá, giá, uy tín cần có để mở (`rep`)
- `story.js`: 7 tình huống hội thoại và từ vựng
- `gio.js`: trời, ánh sáng và âm thanh theo giờ thật trên máy
- `ten.js`: đổi tên người Việt sang chữ Hán theo âm Hán Việt, dùng khi tạo nhân vật
- `luu.js`: đăng nhập Google, lưu tiến trình lên tài khoản (Firestore, `gameSaves/{uid}`)
- `manifest.webmanifest`, `sw.js`: để cài lên điện thoại như một app

Chạy thử trên máy: `python -m http.server`, rồi mở http://localhost:8000
