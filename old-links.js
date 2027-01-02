// old-links.js
// Link cũ đã xóa -> trang thay thế (chuyển hướng vĩnh viễn 308), để khách và Google không gặp lỗi 404.
// Khi xóa một sản phẩm: thêm slug của nó vào đúng nhóm bên dưới.
// Lưu ý: nếu dùng lại một slug cho sản phẩm mới thì phải xóa slug đó khỏi đây.

const removedProducts = {
  'bo-hoa': [
    'little-tana', 'melodious', 'anh-binh-minh', 'hop-hoa-dang-yeu', 'naive', 'chao-em', 'caffeine', 'ngat-huong',
    'your-day', 'pink-moon', 'thien-than', 'vintage-love', 'ngat-ngay', 'ngay-tuoi-dep', 'bach-hop', 'ms-spring',
    'phep-mau', 'magic', 'trang-nha', 'tre-trung', 'rang-ngoi', 'dac-biet', 'nhu-y', 'elegant', 'huong-nang-mai',
    'malibu-sunset', 'hy-vong', 'nang-nhe-ben-em', 'nong-nan-xuan-sac', 'duyen-dang-tu-nhien', 'chanh-vang-tuoi-mat',
  ],
  'hoa-tinh-yeu': [
    'rieng-minh-em', 'khuc-tinh-ca', 'dam-me', 'touching-you', 'men-thuong', 'quyen-ru', 'red-rose', 'luon-ben-em',
    'mau-tinh-yeu', 'hoa-cho-nguoi-thuong', 'huong-tinh-say-dam', 'yeu-tu-anh-nhin',
  ],
  'gio-hoa': ['gio-hoa-ruc-ro', 'gio-vang-nang-mai', 'good-luck', 'doanh-du-dac-loi', 'hong-phat-dai-cat', 'rong-bay-phuong-mua'],
  'ke-hoa-khai-truong': ['thinh-vuong-truong-ton', 'vuong-phat-truong-ton-2'],
  'hoa-tot-nghiep': ['tot-nghiep-bo-hoa', 'tot-nghiep-gio-hoa'],
  'hoa-tang-le': [
    'tang-le-kinh-vieng', 'tang-le-vinh-biet', 'tang-le-tuong-niem', 'tang-le-tuong-niem03', 'tang-le-tuong-niem04',
    'tang-le-tuong-niem10', 'tang-le-tuong-niem11',
  ],
};

module.exports = [
  ...Object.entries(removedProducts).flatMap(([category, slugs]) =>
    slugs.map((slug) => ({ source: `/san-pham/${slug}`, destination: `/danh-muc/${category}`, permanent: true }))
  ),
  // Đường dẫn của bản website cũ
  { source: '/about', destination: '/thong-tin/gioi-thieu', permanent: true },
  { source: '/flowers', destination: '/danh-muc/bo-hoa', permanent: true },
  { source: '/flowers/:path*', destination: '/danh-muc/bo-hoa', permanent: true },
];
