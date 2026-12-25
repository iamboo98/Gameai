# Ông chủ phố Hán ngữ

Game 3D thành phố mở để học tiếng Trung (HSK 1, HSK 2) cho người Việt. Bạn làm chủ cửa hàng: ra chợ sỉ học tên hàng, nghe khách gọi hàng bằng tiếng Trung, đọc giá ở quầy thu ngân, xem sổ cuối ngày, đủ uy tín thì thi giấy phép để mở thêm tiệm. Có nhiệm vụ hằng ngày và 7 tình huống hội thoại.

- `index.html`: giao diện, điều khiển, kinh doanh, nhiệm vụ
- `tiem.js`, `tiem-vui.js`, `tiem-ve.js`, `tiem.css`: màn hình ông chủ 2D (phố, chợ sỉ, bán hàng, sổ cuối ngày), hiệu ứng, hình vẽ món hàng, nhân vật và nhà cửa
- `shops.js`: cửa hàng, hàng hoá, giá
- `story.js`: 7 tình huống hội thoại và từ vựng
- `world.js`: thành phố, nhân vật, ánh sáng (three.js)
- `gio.js`: trời, ánh sáng và âm thanh theo giờ thật trên máy
- `ten.js`: đổi tên người Việt sang chữ Hán theo âm Hán Việt, dùng khi tạo nhân vật
- `luu.js`: đăng nhập Google, lưu tiến trình lên tài khoản (Firestore, `gameSaves/{uid}`)
- `manifest.webmanifest`, `sw.js`: để cài lên điện thoại như một app

Chạy thử trên máy: `python -m http.server`, rồi mở http://localhost:8000
