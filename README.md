# Ông chủ phố Hán ngữ

Game 3D thành phố mở để học tiếng Trung (HSK 1, HSK 2) cho người Việt. Bạn làm chủ cửa hàng: nhập hàng, đặt giá, nghe khách gọi hàng bằng tiếng Trung, tính tiền, thối tiền, có lãi thì mua thêm cửa hàng. Có nhiệm vụ hằng ngày và 7 tình huống hội thoại.

- `index.html`: giao diện, điều khiển, kinh doanh, nhiệm vụ
- `tiem.js`, `tiem-vui.js`, `tiem-ve.js`, `tiem.css`: màn hình ông chủ 2D (đi chợ nhập hàng, bán hàng), hình vẽ món hàng và nhân vật
- `shops.js`: cửa hàng, hàng hoá, giá
- `story.js`: 7 tình huống hội thoại và từ vựng
- `world.js`: thành phố, nhân vật, ánh sáng (three.js)
- `manifest.webmanifest`, `sw.js`: để cài lên điện thoại như một app

Chạy thử trên máy: `python -m http.server`, rồi mở http://localhost:8000
