/* =========================================================
   data.js — Cấu hình cửa hàng + dữ liệu sản phẩm
   Sửa file này là đổi được toàn bộ nội dung của website.
   ========================================================= */

const SHOP = {
  name: 'Hoa Tươi',
  tagline: 'Điện hoa toàn quốc',
  phone: '0968 551 321',
  phoneRaw: '0968551321',
  zalo: 'https://zalo.me/0968551321',
  zaloLabel: 'zalo.me/0968551321',
  address: '136 Hồ Tùng Mậu, Phường Phú Diễn, Hà Nội',
  hours: '07:00 – 21:00 tất cả các ngày',
  facebook: '#',
  instagram: '#'
};

/* Bảng màu dùng cho hình minh hoạ sản phẩm (SVG) */
const PALETTES = [
  { bg: ['#FFF1F5', '#FFE3EC'], wrap: ['#F7B7CD', '#EE8FB4'], bloom: ['#FF8FB1', '#F2648F'], core: '#FFD166', leaf: '#7FA87F' },
  { bg: ['#FFF7EC', '#FFEBD3'], wrap: ['#FFD79A', '#F5B963'], bloom: ['#FFC145', '#F09A1E'], core: '#8A5A20', leaf: '#779A6B' },
  { bg: ['#F3F6FF', '#E4EBFF'], wrap: ['#B9C7F5', '#8FA3EA'], bloom: ['#FFFFFF', '#E7ECFB'], core: '#F2C14E', leaf: '#7C9E86' },
  { bg: ['#FFF2F2', '#FFE0E0'], wrap: ['#F6A5A5', '#E56D6D'], bloom: ['#F0524F', '#C9302E'], core: '#FFE3A3', leaf: '#6F9367' },
  { bg: ['#F6F3FF', '#E9E2FF'], wrap: ['#CBB6F0', '#A88BE0'], bloom: ['#C8A2E8', '#9E76CE'], core: '#FFE08A', leaf: '#7A9C84' },
  { bg: ['#FFF9F2', '#FDECD8'], wrap: ['#F3DCC0', '#DCBE97'], bloom: ['#FFF3E2', '#F4DCC0'], core: '#E0A94A', leaf: '#87A579' },
  { bg: ['#F1FBF5', '#DFF3E6'], wrap: ['#A9DCC0', '#79C39C'], bloom: ['#FFFFFF', '#EAF6EF'], core: '#F0C64F', leaf: '#5F9070' },
  { bg: ['#FFF4F9', '#FFE1F0'], wrap: ['#F5A9D0', '#E27BB4'], bloom: ['#FF6FA5', '#E0417F'], core: '#FFE6A1', leaf: '#749C7A' },
  { bg: ['#FFFBF0', '#FCF0CE'], wrap: ['#FCE3A0', '#EDC85F'], bloom: ['#FFE066', '#EFC030'], core: '#9A6B22', leaf: '#7FA36E' },
  { bg: ['#F5F7FA', '#E7ECF2'], wrap: ['#D5DEE8', '#B4C1D0'], bloom: ['#FFFFFF', '#EDF1F6'], core: '#EBC646', leaf: '#6E8E77' }
];

/* 4 nhóm sản phẩm */
const CATEGORIES = [
  {
    slug: 'hoa-bo',
    name: 'Hoa Bó',
    prefix: 'Bó Hoa',
    eyebrow: 'Hoa bó',
    heading: 'Hoa bó tặng người thương',
    tagline: 'Sinh nhật · Tỏ tình · Kỷ niệm',
    desc: 'Bó hoa gói giấy Hàn Quốc, thắt nơ lụa, kèm thiệp viết tay theo lời nhắn của bạn.',
    art: 'bo',
    occasions: ['Sinh nhật', 'Tỏ tình', 'Kỷ niệm', 'Cảm ơn']
  },
  {
    slug: 'gio-hoa',
    name: 'Giỏ Hoa',
    prefix: 'Giỏ Hoa',
    eyebrow: 'Giỏ hoa',
    heading: 'Giỏ hoa tươi cắm sẵn',
    tagline: 'Chúc mừng · Thăm hỏi · Để bàn',
    desc: 'Giỏ mây cắm sẵn, giữ nước tốt, đặt bàn làm việc hoặc mang tặng đều đẹp.',
    art: 'gio',
    occasions: ['Chúc mừng', 'Thăm hỏi', 'Tặng sếp', 'Để bàn']
  },
  {
    slug: 'hoa-khai-truong',
    name: 'Hoa Khai Trương',
    prefix: 'Kệ Hoa',
    eyebrow: 'Khai trương',
    heading: 'Kệ hoa chúc mừng khai trương',
    tagline: 'Khai trương · Sự kiện · Khánh thành',
    desc: 'Kệ hoa 1–2 tầng, bảng chữ in theo yêu cầu, dựng sẵn tại địa chỉ nhận.',
    art: 'ke',
    occasions: ['Khai trương', 'Khánh thành', 'Sự kiện', 'Tân gia']
  },
  {
    slug: 'hoa-vieng',
    name: 'Hoa Viếng',
    prefix: 'Hoa Viếng',
    eyebrow: 'Chia buồn',
    heading: 'Hoa viếng trang nghiêm',
    tagline: 'Chia buồn · Tang lễ',
    desc: 'Vòng hoa tông trắng – vàng trang nghiêm, băng chữ chia buồn viết theo yêu cầu.',
    art: 'vieng',
    occasions: ['Chia buồn', 'Tang lễ', 'Giỗ']
  }
];

/* Danh sách sản phẩm — ảnh thật nằm ở assets/img/<MÃ>.jpg
   Thêm tag: 'best' (Bán chạy) hoặc 'new' (Mẫu mới) cho mẫu muốn làm nổi bật.
   Thêm flowers: 'Hồng đỏ · Baby trắng' nếu muốn hiện mô tả loại hoa dưới tên. */
const PRODUCTS = [
  /* ---------- HOA BÓ (20 mẫu) ---------- */
  { code: 'N145', cat: 'hoa-bo', price: 390000, pal: 0, tag: '' },
  { code: 'N321', cat: 'hoa-bo', price: 450000, pal: 1, tag: '' },
  { code: 'N337', cat: 'hoa-bo', price: 460000, pal: 2, tag: '' },
  { code: 'N144', cat: 'hoa-bo', price: 500000, pal: 3, tag: '' },
  { code: 'N150', cat: 'hoa-bo', price: 500000, pal: 4, tag: '' },
  { code: 'N157', cat: 'hoa-bo', price: 500000, pal: 5, tag: '' },
  { code: 'N328', cat: 'hoa-bo', price: 500000, pal: 6, tag: '' },
  { code: 'N346', cat: 'hoa-bo', price: 520000, pal: 7, tag: '' },
  { code: 'N462', cat: 'hoa-bo', price: 520000, pal: 8, tag: '' },
  { code: 'N146', cat: 'hoa-bo', price: 550000, pal: 9, tag: '' },
  { code: 'N274', cat: 'hoa-bo', price: 550000, pal: 0, tag: '' },
  { code: 'N458', cat: 'hoa-bo', price: 550000, pal: 1, tag: '' },
  { code: 'N469', cat: 'hoa-bo', price: 550000, pal: 2, tag: '' },
  { code: 'N470', cat: 'hoa-bo', price: 550000, pal: 3, tag: '' },
  { code: 'N442', cat: 'hoa-bo', price: 560000, pal: 4, tag: '' },
  { code: 'N463', cat: 'hoa-bo', price: 560000, pal: 5, tag: '' },
  { code: 'N334', cat: 'hoa-bo', price: 580000, pal: 6, tag: '' },
  { code: 'N345', cat: 'hoa-bo', price: 580000, pal: 7, tag: '' },
  { code: 'N148', cat: 'hoa-bo', price: 600000, pal: 8, tag: '' },
  { code: 'N330', cat: 'hoa-bo', price: 600000, pal: 9, tag: '' },

  /* ---------- GIỎ HOA (20 mẫu) ---------- */
  { code: 'N176', cat: 'gio-hoa', price: 550000, pal: 3, tag: '' },
  { code: 'N178', cat: 'gio-hoa', price: 550000, pal: 4, tag: '' },
  { code: 'N175', cat: 'gio-hoa', price: 650000, pal: 5, tag: '' },
  { code: 'N177', cat: 'gio-hoa', price: 650000, pal: 6, tag: '' },
  { code: 'N216', cat: 'gio-hoa', price: 650000, pal: 7, tag: '' },
  { code: 'N228', cat: 'gio-hoa', price: 650000, pal: 8, tag: '' },
  { code: 'N239', cat: 'gio-hoa', price: 650000, pal: 9, tag: '' },
  { code: 'N355', cat: 'gio-hoa', price: 650000, pal: 0, tag: '' },
  { code: 'N356', cat: 'gio-hoa', price: 650000, pal: 1, tag: '' },
  { code: 'N200', cat: 'gio-hoa', price: 680000, pal: 2, tag: '' },
  { code: 'N357', cat: 'gio-hoa', price: 680000, pal: 3, tag: '' },
  { code: 'N368', cat: 'gio-hoa', price: 680000, pal: 4, tag: '' },
  { code: 'N360', cat: 'gio-hoa', price: 690000, pal: 5, tag: '' },
  { code: 'N361', cat: 'gio-hoa', price: 690000, pal: 6, tag: '' },
  { code: 'N179', cat: 'gio-hoa', price: 700000, pal: 7, tag: '' },
  { code: 'N231', cat: 'gio-hoa', price: 700000, pal: 8, tag: '' },
  { code: 'N445', cat: 'gio-hoa', price: 700000, pal: 9, tag: '' },
  { code: 'N237', cat: 'gio-hoa', price: 720000, pal: 0, tag: '' },
  { code: 'N364', cat: 'gio-hoa', price: 720000, pal: 1, tag: '' },
  { code: 'N434', cat: 'gio-hoa', price: 720000, pal: 2, tag: '' },

  /* ---------- HOA KHAI TRƯƠNG (20 mẫu) ---------- */
  { code: 'N161', cat: 'hoa-khai-truong', price: 900000, pal: 6, tag: '' },
  { code: 'N162', cat: 'hoa-khai-truong', price: 900000, pal: 7, tag: '' },
  { code: 'N166', cat: 'hoa-khai-truong', price: 900000, pal: 8, tag: '' },
  { code: 'N169', cat: 'hoa-khai-truong', price: 900000, pal: 9, tag: '' },
  { code: 'N382', cat: 'hoa-khai-truong', price: 900000, pal: 0, tag: '' },
  { code: 'N493', cat: 'hoa-khai-truong', price: 900000, pal: 1, tag: '' },
  { code: 'N143', cat: 'hoa-khai-truong', price: 950000, pal: 2, tag: '' },
  { code: 'N250', cat: 'hoa-khai-truong', price: 950000, pal: 3, tag: '' },
  { code: 'N371', cat: 'hoa-khai-truong', price: 950000, pal: 4, tag: '' },
  { code: 'N377', cat: 'hoa-khai-truong', price: 950000, pal: 5, tag: '' },
  { code: 'N389', cat: 'hoa-khai-truong', price: 950000, pal: 6, tag: '' },
  { code: 'N488', cat: 'hoa-khai-truong', price: 950000, pal: 7, tag: '' },
  { code: 'N374', cat: 'hoa-khai-truong', price: 960000, pal: 8, tag: '' },
  { code: 'N390', cat: 'hoa-khai-truong', price: 960000, pal: 9, tag: '' },
  { code: 'N255', cat: 'hoa-khai-truong', price: 980000, pal: 0, tag: '' },
  { code: 'N376', cat: 'hoa-khai-truong', price: 980000, pal: 1, tag: '' },
  { code: 'N380', cat: 'hoa-khai-truong', price: 980000, pal: 2, tag: '' },
  { code: 'N384', cat: 'hoa-khai-truong', price: 980000, pal: 3, tag: '' },
  { code: 'N387', cat: 'hoa-khai-truong', price: 980000, pal: 4, tag: '' },
  { code: 'N373', cat: 'hoa-khai-truong', price: 1000000, pal: 5, tag: '' },

  /* ---------- HOA VIẾNG (20 mẫu) ---------- */
  { code: 'N185', cat: 'hoa-vieng', price: 900000, pal: 9, tag: '' },
  { code: 'N186', cat: 'hoa-vieng', price: 900000, pal: 0, tag: '' },
  { code: 'N188', cat: 'hoa-vieng', price: 900000, pal: 1, tag: '' },
  { code: 'N396', cat: 'hoa-vieng', price: 900000, pal: 2, tag: '' },
  { code: 'N190', cat: 'hoa-vieng', price: 950000, pal: 3, tag: '' },
  { code: 'N393', cat: 'hoa-vieng', price: 950000, pal: 4, tag: '' },
  { code: 'N425', cat: 'hoa-vieng', price: 950000, pal: 5, tag: '' },
  { code: 'N400', cat: 'hoa-vieng', price: 980000, pal: 6, tag: '' },
  { code: 'N192', cat: 'hoa-vieng', price: 1000000, pal: 7, tag: '' },
  { code: 'N419', cat: 'hoa-vieng', price: 1000000, pal: 8, tag: '' },
  { code: 'N189', cat: 'hoa-vieng', price: 1200000, pal: 9, tag: '' },
  { code: 'N394', cat: 'hoa-vieng', price: 1200000, pal: 0, tag: '' },
  { code: 'N416', cat: 'hoa-vieng', price: 1200000, pal: 1, tag: '' },
  { code: 'N430', cat: 'hoa-vieng', price: 1200000, pal: 2, tag: '' },
  { code: 'N182', cat: 'hoa-vieng', price: 1250000, pal: 3, tag: '' },
  { code: 'N409', cat: 'hoa-vieng', price: 1250000, pal: 4, tag: '' },
  { code: 'N183', cat: 'hoa-vieng', price: 1300000, pal: 5, tag: '' },
  { code: 'N187', cat: 'hoa-vieng', price: 1300000, pal: 6, tag: '' },
  { code: 'N398', cat: 'hoa-vieng', price: 1300000, pal: 7, tag: '' },
  { code: 'N418', cat: 'hoa-vieng', price: 1300000, pal: 8, tag: '' }

];

/* Cảm nhận khách hàng */
const REVIEWS = [
  { name: 'Chị Ngọc Anh', role: 'Quận 3, TP.HCM', text: 'Đặt lúc 9h sáng, 10h15 hoa đã tới văn phòng bạn mình. Ảnh gửi trước giống hệt lúc nhận.', stars: 5 },
  { name: 'Anh Trung Kiên', role: 'Chủ quán cà phê', text: 'Kệ khai trương dựng sẵn, bảng chữ in đúng yêu cầu, không phải nhắc lần nào.', stars: 5 },
  { name: 'Chị Mỹ Duyên', role: 'Gò Vấp', text: 'Hoa tươi, gói kỹ, nơ đẹp. Giá hợp lý so với mấy chỗ mình từng đặt.', stars: 5 },
  { name: 'Anh Hoàng Nam', role: 'Bình Thạnh', text: 'Cần hoa viếng gấp buổi tối, gọi 15 phút là chốt xong, giao đúng giờ tang lễ.', stars: 5 },
  { name: 'Chị Thu Hà', role: 'Phú Nhuận', text: 'Nhắn Zalo là được tư vấn mẫu theo ngân sách luôn, không phải suy nghĩ nhiều.', stars: 5 }
];

/* Câu hỏi thường gặp */
const FAQS = [
  { q: 'Bao lâu thì hoa được giao tới nơi?', a: 'Nội thành: 60–90 phút kể từ khi chốt đơn. Đơn hẹn giờ vui lòng đặt trước tối thiểu 3 tiếng để chuẩn bị đúng mẫu.' },
  { q: 'Tôi có được xem ảnh hoa thật trước khi giao không?', a: 'Có. Sau khi cắm xong, chúng tôi chụp ảnh thành phẩm gửi qua Zalo để bạn duyệt, đồng ý rồi shipper mới lên đường.' },
  { q: 'Thanh toán bằng cách nào?', a: 'Chuyển khoản, ví điện tử hoặc thanh toán khi nhận hoa (nội thành). Doanh nghiệp cần hoá đơn VAT xin gửi thông tin xuất hoá đơn khi đặt.' },
  { q: 'Hoa không giống mẫu thì sao?', a: 'Chúng tôi cam kết giống 90% trở lên. Nếu lệch nhiều so với ảnh duyệt, bạn được đổi mẫu khác hoặc hoàn tiền phần chênh lệch.' },
  { q: 'Có nhận đặt hoa đi tỉnh không?', a: 'Có. Chúng tôi có đối tác tại 63 tỉnh thành, hoa được cắm tại địa phương người nhận nên vẫn tươi và giao nhanh.' },
  { q: 'Có viết thiệp / băng chữ theo yêu cầu không?', a: 'Có, hoàn toàn miễn phí. Bạn gửi nội dung khi đặt, chúng tôi in băng chữ hoặc viết tay lên thiệp.' }
];
