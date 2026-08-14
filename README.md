# Hoa Tươi — website mẫu (bản hiện đại)

Website tĩnh, không cần cài đặt gì. Mở `index.html` bằng Chrome là chạy.

```
hoa-tuoi-modern/
├── index.html          Trang chủ
├── danh-muc.html       Trang danh mục (lọc + sắp xếp + tìm theo mã)
└── assets/
    ├── css/styles.css  Toàn bộ giao diện (design tokens, sáng/tối, responsive)
    ├── js/data.js      ⭐ Thông tin cửa hàng + danh sách sản phẩm
    ├── js/art.js       Sinh hình minh hoạ hoa bằng SVG
    ├── js/main.js      Render sản phẩm, giỏ hàng, modal, hiệu ứng
    └── img/            (tuỳ chọn) ảnh thật của sản phẩm
```

## Cần đổi gì đầu tiên

Mở `assets/js/data.js`:

1. **Thông tin cửa hàng** — object `SHOP` ở đầu file: tên, hotline, link Zalo, địa chỉ, giờ mở cửa, Facebook/Instagram. Sửa ở đây là đổi trên toàn bộ website.
2. **Sản phẩm** — mảng `PRODUCTS`. Mỗi dòng gồm:
   - `code`: mã mẫu hoa (hiển thị trên ảnh, dùng để tìm kiếm)
   - `cat`: `hoa-bo` | `gio-hoa` | `hoa-khai-truong` | `hoa-vieng`
   - `price`: giá, viết số trần (`390000`)
   - `tag`: `best` (bán chạy), `new` (mẫu mới) hoặc để trống
   - `pal`: chọn bảng màu 0–9 cho hình minh hoạ
   - `flowers`: mô tả loại hoa
3. **Cảm nhận khách hàng** (`REVIEWS`) và **câu hỏi thường gặp** (`FAQS`).

## Ảnh sản phẩm

`assets/img/` đang có **80 ảnh thật**, đặt tên theo mã sản phẩm (`N145.jpg`, `N321.jpg`…) cộng thêm `hero.jpg`
cho khung ảnh lớn ở trang chủ.

Muốn đổi ảnh của một mẫu: ghi đè đúng file `assets/img/<MÃ>.jpg`, không cần sửa code.
Muốn thêm mẫu mới: thêm một dòng vào `PRODUCTS` rồi bỏ ảnh cùng tên mã vào thư mục đó.
Mã nào chưa có ảnh sẽ tự động hiện hình hoa vẽ bằng SVG thay thế, nên trang không bao giờ bị vỡ.

Tỉ lệ ảnh đẹp nhất là dọc 4:5 (ví dụ 800×1000 px).

## Những gì đã có sẵn

- Giao diện **sáng / tối** (nút mặt trời – mặt trăng trên header, lưu lại lựa chọn)
- **Giỏ đặt hàng** lưu trong trình duyệt: thêm mẫu, tăng giảm số lượng, tính tổng, bấm "Gửi đơn qua Zalo" sẽ copy sẵn nội dung đơn
- **Xem nhanh** sản phẩm bằng cửa sổ popup, có nút gọi / Zalo / thêm vào đơn
- **Trang danh mục** lọc theo nhóm, sắp xếp theo giá, tìm theo mã hoa từ ô tìm kiếm trên header
- **Form đặt nhanh** ở trang chủ: copy nội dung yêu cầu và mở Zalo
- Hiệu ứng cuộn, cánh hoa rơi, header dính, nút gọi/Zalo nổi ở góc màn hình
- Chạy tốt trên điện thoại, có menu trượt; tôn trọng chế độ giảm chuyển động của hệ điều hành

## Lưu ý

Hotline `0968 551 321` và địa chỉ `136 Hồ Tùng Mậu, Phường Phú Diễn, Hà Nội` đã là thông tin thật.
Riêng **giá sản phẩm** trong `PRODUCTS` vẫn là số ví dụ — nhớ chỉnh lại theo bảng giá của cửa hàng trước khi đưa lên mạng.
