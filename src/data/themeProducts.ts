// src/data/themeProducts.ts
// Sản phẩm của từng mục con trong menu "Chủ Đề". Mẫu đứng trước hiện trước.
// Muốn thêm/bớt mẫu: sửa danh sách slug (slug là phần sau /san-pham/ trên đường dẫn sản phẩm).
// Đã chọn theo ảnh thật: màu hoa và chữ trên banner trong ảnh hợp với dịp. Một mẫu có thể nằm ở nhiều chủ đề.

export const themeSlugs = {
  // Hoa Chúc Mừng: thăng chức, tri ân, tân gia, kỷ niệm, sự kiện công ty (bó, giỏ và kệ)
  congrats: [
    "ruc-ro-sac-xuan", "van-su-hanh-thong", "gio-hoa-tri-an", "doa-hong-kieu-hanh", "thuan-buom-xuoi-gio",
    "thinh-vuong-an-khang", "gio-hoa-vang-diu-ngot", "gio-hoa-hong-thuong-uyen", "dac-loc-dac-tai", "gio-hong-phan-ngot-ngao",
    "loi-yeu-chua-noi", "sac-hoa-dieu-huyen", "dai-duong-xanh-tham", "rang-ro-nu-cuoi", "nu-cuoi-em-xinh",
    "nang-xanh-thanh-lich", "binh-minh-ruc-ro", "hoa-tinh-nhan", "giac-mo-hong", "nang-moc-diu-dang", "gio-hoa-vang-son",
    "dai-phu-dai-quy-2", "thinh-dat-truong-xuan", "vuon-tam-cao-moi", "vung-buoc-thanh-cong",
  ],
  // Hoa Tình Yêu: hồng đỏ, hồng phấn, xanh lãng mạn; banner tỏ tình, vợ yêu, kỷ niệm ngày cưới
  love: [
    "trai-tim-hong-nhung", "tinh-yeu-bat-diet", "no-do-tinh-yeu", "khuc-hat-trai-tim", "tron-doi-ben-nhau", "hong-dao-ngot-ngao",
    "bau-troi-xanh-ngat", "do-tham-yeu-thuong", "mien-ky-uc-ngot", "ngan-loi-yeu-thuong", "hong-do-chan-thanh", "khu-vuon-ky-niem",
    "thanh-am-dieu-ky", "yeu-thuong-vung-ve", "chuyen-tinh-lang-man", "nong-say-anh-mat", "nu-hoang-anh-do", "chieu-thu-vuong-van",
    "sac-hong-ruc-ro", "mong-mo-xanh-hong", "diu-dang-thang-nam", "cam-tu-cau-hong-mo", "hong-phan-nho-xinh", "ngot-ngao-doi-ta",
    "kieu-sa-long-lay", "lang-man-hoang-hon", "tinh-ca-mua-ha", "khe-thuong", "mo-ve-em", "tia-nang-ngay-moi",
  ],
  // Hoa Valentine: ưu tiên hồng đỏ và hồng đậm
  valentine: [
    "trai-tim-hong-nhung", "no-do-tinh-yeu", "sac-hong-ruc-ro", "diu-dang-thang-nam", "tinh-yeu-bat-diet", "do-tham-yeu-thuong",
    "mien-ky-uc-ngot", "nu-hoang-anh-do", "hong-dao-ngot-ngao", "hong-do-chan-thanh", "tinh-ca-mua-ha", "kieu-sa-long-lay",
    "thanh-am-dieu-ky", "yeu-thuong-vung-ve", "sweetie-pie", "vong-tay-am-ap", "chuyen-tinh-lang-man", "mong-mo-thieu-nu",
    "hong-phan-nho-xinh", "chieu-thu-vuong-van",
  ],
  // Ngày Của Mẹ: cẩm chướng, tông hồng và vàng dịu, giỏ hoa sang
  mother: [
    "cam-chuong-thuong-me", "hong-ngot-ngao", "nang-vang-am-ap", "gio-hong-phan-ngot-ngao", "ngay-nang-dep",
    "hong-dao-ngot-ngao", "gio-hoa-vang-diu-ngot", "cam-tu-cau-hong-mo", "bien-xanh-diu-dang", "yeu-thuong-tron-ven",
    "gio-hoa-hong-thuong-uyen", "thanh-xuan-tuoi-dep", "sac-hoa-dieu-huyen", "loi-yeu-chua-noi", "lac-than-yeu-thuong",
    "duyen-dang-sac-hong", "binh-minh-ruc-ro", "am-ap-vong-tay", "ngot-ngao-cho-em", "khe-thuong", "nang-moc-diu-dang",
  ],
  // Hoa 8-3 / 20-10: đỏ và hồng ngọt ngào
  womenDay: [
    "sac-hong-ruc-ro", "no-do-tinh-yeu", "hong-dao-ngot-ngao", "diu-dang-thang-nam", "cam-chuong-thuong-me", "tinh-ca-mua-ha",
    "hong-ngot-ngao", "nu-hoang-anh-do", "cam-tu-cau-hong-mo", "mien-ky-uc-ngot", "do-tham-yeu-thuong", "chuyen-tinh-lang-man",
    "binh-minh-ruc-ro", "yeu-thuong-vung-ve", "tia-nang-ngay-moi", "sweetie-pie", "doa-hong-kieu-hanh", "hong-phan-nho-xinh",
    "kieu-sa-long-lay", "lac-than-yeu-thuong", "mong-mo-thieu-nu", "duyen-dang-sac-hong", "thanh-xuan-tuoi-dep", "em-la-mua-xuan",
    "khe-thuong", "sac-hoa-dieu-huyen", "gio-hong-phan-ngot-ngao",
  ],
  // Hoa Tốt Nghiệp: mẫu có banner tốt nghiệp đứng đầu, sau đó là tông vàng, hồng phấn, xanh tươi sáng
  graduation: [
    "ngay-em-rang-ro", "ban-mai-diu-em", "lily-hong-tinh-khoi", "dieu-ky-sac-hoa", "doa-hoa-dinh-menh", "kem-vali",
    "hong-xinh-sizes", "rang-ro-nu-cuoi", "cau-vong-mua-he", "nang-moc-diu-dang", "mong-mo-xanh-hong", "nang-vang-diu-dang",
    "tinh-khoi-ngay-moi", "moc-an", "dai-duong-xanh-tham", "hoa-nang-ban-mai", "chuyen-tinh-lang-man", "nang-xanh-thanh-lich",
    "mo-ve-em", "nu-cuoi-em-xinh", "nong-say-anh-mat", "hoa-tinh-nhan", "sac-mau-hanh-phuc", "giac-mo-hong", "sac-yeu-vung-dai",
    "loi-yeu-chua-noi",
  ],
  // Tết Âm Lịch: tông đỏ, vàng, cam may mắn
  tet: [
    "thinh-vuong-an-khang", "gio-hoa-vang-diu-ngot", "do-tham-yeu-thuong", "loi-yeu-chua-noi", "dac-loc-dac-tai", "diu-dang-thang-nam",
    "rang-ro-nu-cuoi", "hong-do-chan-thanh", "phat-tai-phat-loc", "nu-cuoi-em-xinh", "yeu-thuong-vung-ve", "kim-ngoc-man-duong",
    "hoa-tinh-nhan", "nu-hoang-anh-do", "nang-moc-diu-dang", "chom-no-yeu-thuong", "nang-vang-diu-dang", "giac-mo-hong",
    "hoa-nang-ban-mai", "moc-an",
  ],
} satisfies Record<string, string[]>;
