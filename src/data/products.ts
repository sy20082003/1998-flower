import { colorsOf } from "./productColors";
// src/data/products.ts

export interface Product {
  slug: string;
  name: string;
  price: string;
  old?: string;
  disc?: string;
  image: string;
  category: string[];
  description?: string;
}

const saleProducts: Product[] = [
  { slug: "bien-xanh-diu-dang", name: "Biển Xanh Dịu Dàng", price: "420,000₫", old: "467,000₫", disc: "10%", image: "/products/bo/bien-xanh-diu-dang-420k.jpg", category: ["sale"] },
  { slug: "duyen-dang-sac-hong", name: "Duyên Dáng Sắc Hồng", price: "500,000₫", old: "556,000₫", disc: "10%", image: "/products/bo/duyen-dang-sac-hong-500k.jpg", category: ["sale"] },
  { slug: "dao-hong-tho-mong", name: "Đào Hồng Thơ Mộng", price: "380,000₫", old: "422,000₫", disc: "10%", image: "/products/bo/dao-hong-tho-mong-380k.jpg", category: ["sale"] },
  { slug: "lac-than-yeu-thuong",name: "Lạc Thần Yêu Thương",  price: "380,000₫", old: "418,000₫", disc: "10%", image: "/products/bo/lac-than-yeu-thuong-380k.jpg",  category: ["sale"] },
  { slug: "moc-an",           name: "Mộc An",                 price: "375,000₫", old: "400,000₫", disc: "5%", image: "/products/bo/mocan-375k.jpg",                 category: ["sale"] },
  { slug: "doa-hoa-dinh-menh",name: "Đóa Hoa Định Mệnh 🌺",   price: "400,000₫", old: "440,000₫", disc: "10%",  image: "/products/bo/doa-hong-dinh-menh-400k.jpg", category: ["sale"] },
  { slug: "khe-thuong",       name: "Khẽ Thương💗💗",        price: "400,000₫", old: "456,000₫", disc: "14%", image: "/products/bo/khe-thuong-400k.jpg",           category: ["sale"] },
  { slug: "ngot-ngao-cho-em", name: "Ngọt Ngào Cho Em",       price: "550,000₫", old: "600,000₫", disc: "9%",  image: "/products/bo/ngot-ngao-cho-em-550k.jpg",     category: ["sale"] },
  { slug: "hong-xinh-sizes",  name: "Hồng Xinh Size S",       price: "150,000₫", old: "200,000₫", disc: "30%",  image: "/products/bo/hong-xinh-sizes-150k.jpg",     category: ["sale"] },
  { slug: "sweetie-pie",      name: "Sweetie Pie💕",          price: "320,000₫", old: "385,000₫", disc: "20%", image: "/products/bo/sweetie-pie-320k.jpg",          category: ["sale"] },
  { slug: "nu-hoang-anh-do",  name: "Nữ Hoàng Ánh Đỏ",        price: "400,000₫", old: "440,000₫", disc: "10%", image: "/products/bo/nu-hoang-anh-do-400k.jpg",        category: ["sale"] },
  { slug: "kem-vali",         name: "Kem Vali 💛",            price: "450,000₫", old: "486,000₫", disc: "8%",  image: "/products/bo/kem-vali-450k.jpg",             category: ["sale", "popular"] },
];

const boProducts: Product[] = [
  { slug: "anh-hong-ruc-ro",      name: "Ánh Hồng Rực Rỡ",     price: "400,000₫",   image: "/products/bo/b-1-400.jpg",  category: ["bo"] },
  { slug: "nang-tho",             name: "Nàng Thơ",             price: "500,000₫",   image: "/products/bo/b-2-500.jpg",  category: ["bo"] },
  { slug: "nang-som-diu-dang",    name: "Nắng Sớm Dịu Dàng",    price: "200,000₫",   image: "/products/bo/b-3-200.jpg",  category: ["bo"] },
  { slug: "yeu-thuong-vung-ve",   name: "Yêu Thương Vụng Về",   price: "400,000₫",   image: "/products/bo/b-4-400.jpg",  category: ["bo"] },
  { slug: "hoang-hon-tim",        name: "Hoàng Hôn Tím",        price: "450,000₫",   image: "/products/bo/b-5-450.jpg",  category: ["bo"] },
  { slug: "em-la-mua-xuan",       name: "Em Là Mùa Xuân",       price: "350,000₫",   image: "/products/bo/b-6-350.jpg",  category: ["bo"] },
  { slug: "diu-dang-nhu-gio",     name: "Dịu Dàng Như Gió",     price: "350,000₫",   image: "/products/bo/b-7-350.jpg",  category: ["bo"] },
  { slug: "sac-mau-hanh-phuc",    name: "Sắc Màu Hạnh Phúc",    price: "400,000₫",   image: "/products/bo/b-8-400.jpg",  category: ["bo"] },
  { slug: "kieu-sa-long-lay",     name: "Kiêu Sa Lộng Lẫy",     price: "1,200,000₫", image: "/products/bo/b-9-1050.jpg", category: ["bo"] },
  { slug: "vuong-mien-tinh-yeu",  name: "Vương Miện Tình Yêu",  price: "1,250,000₫", image: "/products/bo/b-10-1250.jpg",category: ["bo"] },
  { slug: "thanh-xuan-ruc-ro",    name: "Thanh Xuân Rực Rỡ",    price: "450,000₫",   image: "/products/bo/b-11-450.jpg", category: ["bo"] },
  { slug: "chom-yeu",             name: "Chớm Yêu",             price: "370,000₫",   image: "/products/bo/b-12-370.jpg", category: ["bo"] },
  { slug: "ngay-nang-dep",        name: "Ngày Nắng Đẹp",        price: "350,000₫",   image: "/products/bo/b-13-350.jpg", category: ["bo"] },
  { slug: "doa-hong-kieu-hanh",   name: "Đóa Hồng Kiêu Hãnh",   price: "850,000₫",   image: "/products/bo/b-14-850.jpg", category: ["bo"] },
  { slug: "huong-sac-mua-yeu",    name: "Hương Sắc Mùa Yêu",    price: "500,000₫",   image: "/products/bo/b-15-500.jpg", category: ["bo"] },
  { slug: "say-dam",              name: "Say Đắm",              price: "500,000₫",   image: "/products/bo/b-16-500.jpg", category: ["bo"] },
  { slug: "loi-yeu-chua-noi",     name: "Lời Yêu Chưa Nói",     price: "650,000₫",   image: "/products/bo/b-17-650.jpg", category: ["bo"] },
];

const boSpThemProducts: Product[] = [
  // ===== MẪU MỚI 07/12 (từ bảng giá 07.12) — nằm đầu danh sách =====
  { slug: "nang-moc-diu-dang", name: "Nắng Mộc Dịu Dàng", price: "450,000₫", image: "/products/bo/nang-moc-diu-dang.jpg", category: ["bo"] },
  { slug: "bau-troi-xanh-ngat", name: "Bầu Trời Xanh Ngát", price: "450,000₫", image: "/products/bo/bau-troi-xanh-ngat.jpg", category: ["bo"] },
  { slug: "hong-dao-ngot-ngao", name: "Hồng Đào Ngọt Ngào", price: "490,000₫", image: "/products/bo/hong-dao-ngot-ngao.jpg", category: ["bo"] },
  { slug: "nang-vang-am-ap", name: "Nắng Vàng Ấm Áp", price: "410,000₫", image: "/products/bo/nang-vang-am-ap.jpg", category: ["bo"] },
  { slug: "ngay-em-rang-ro", name: "Ngày Em Rạng Rỡ", price: "390,000₫", image: "/products/bo/ngay-em-rang-ro.jpg", category: ["bo"] },
  { slug: "hong-phan-nho-xinh", name: "Hồng Phấn Nhỏ Xinh", price: "260,000₫", image: "/products/bo/hong-phan-nho-xinh.jpg", category: ["bo"] },
  { slug: "ban-mai-diu-em", name: "Ban Mai Dịu Êm", price: "450,000₫", image: "/products/bo/ban-mai-diu-em.jpg", category: ["bo"] },
  { slug: "sac-hong-ruc-ro", name: "Sắc Hồng Rực Rỡ", price: "650,000₫", image: "/products/bo/sac-hong-ruc-ro.jpg", category: ["bo"] },
  { slug: "lily-hong-tinh-khoi", name: "Lily Hồng Tinh Khôi", price: "520,000₫", image: "/products/bo/lily-hong-tinh-khoi.jpg", category: ["bo"] },
  { slug: "mong-mo-xanh-hong", name: "Mộng Mơ Xanh Hồng", price: "520,000₫", image: "/products/bo/mong-mo-xanh-hong.jpg", category: ["bo"] },
  { slug: "dai-duong-xanh-tham", name: "Đại Dương Xanh Thẳm", price: "580,000₫", image: "/products/bo/dai-duong-xanh-tham.jpg", category: ["bo"] },
  { slug: "cam-chuong-thuong-me", name: "Cẩm Chướng Thương Mẹ", price: "460,000₫", image: "/products/bo/cam-chuong-thuong-me.jpg", category: ["bo"] },
  { slug: "nang-xanh-thanh-lich", name: "Nàng Xanh Thanh Lịch", price: "520,000₫", image: "/products/bo/nang-xanh-thanh-lich.jpg", category: ["bo"] },
  { slug: "do-tham-yeu-thuong", name: "Đỏ Thắm Yêu Thương", price: "480,000₫", image: "/products/bo/do-tham-yeu-thuong.jpg", category: ["bo"] },
  { slug: "khu-vuon-ky-niem", name: "Khu Vườn Kỷ Niệm", price: "780,000₫", image: "/products/bo/khu-vuon-ky-niem.jpg", category: ["bo"] },
  { slug: "gio-hoa-nang-vang", name: "Giỏ Hoa Nắng Vàng", price: "780,000₫", image: "/products/bo/gio-hoa-nang-vang.jpg", category: ["bo"] },
  { slug: "gio-hoa-vang-diu-ngot", name: "Giỏ Hoa Vàng Dịu Ngọt", price: "580,000₫", image: "/products/bo/gio-hoa-vang-diu-ngot.jpg", category: ["bo"] },
  { slug: "gio-hoa-hong-phan", name: "Giỏ Hoa Hồng Phấn", price: "780,000₫", image: "/products/bo/gio-hoa-hong-phan.jpg", category: ["bo"] },
  { slug: "gio-hoa-hong-thuong-uyen", name: "Giỏ Hoa Hồng Thượng Uyển", price: "1,080,000₫", image: "/products/bo/gio-hoa-hong-thuong-uyen.jpg", category: ["bo"] },
  { slug: "gio-hoa-vang-son", name: "Giỏ Hoa Vàng Son", price: "1,100,000₫", image: "/products/bo/gio-hoa-vang-son.jpg", category: ["bo"] },
  { slug: "gio-hoa-tri-an", name: "Giỏ Hoa Tri Ân", price: "710,000₫", image: "/products/bo/gio-hoa-tri-an.jpg", category: ["bo"] },
  { slug: "gio-hoa-hong-do-thinh-vuong", name: "Giỏ Hoa Hồng Đỏ Thịnh Vượng", price: "710,000₫", image: "/products/bo/gio-hoa-hong-do-thinh-vuong.jpg", category: ["bo"] },
  // ===== các mẫu cũ =====
  { slug: "nang-hong-diu-em", name: "Nắng Hồng Dịu Êm", price: "700,000₫", image: "/products/bo/nang-hong-diu-em.jpg", category: ["bo"] },
  { slug: "huong-xua-nong-nan", name: "Hương Xưa Nồng Nàn", price: "700,000₫", image: "/products/bo/huong-xua-nong-nan.jpg", category: ["bo"] },
  { slug: "tinh-ca-mua-ha", name: "Tình Ca Mùa Hạ", price: "700,000₫", image: "/products/bo/tinh-ca-mua-ha.jpg", category: ["bo"] },
  { slug: "net-duyen-tham", name: "Nét Duyên Thầm", price: "500,000₫", image: "/products/bo/net-duyen-tham.jpg", category: ["bo"] },
  { slug: "sac-yeu-vung-dai", name: "Sắc Yêu Vụng Dại", price: "500,000₫", image: "/products/bo/sac-yeu-vung-dai.jpg", category: ["bo"] },
  { slug: "diu-dang-thang-nam", name: "Dịu Dàng Tháng Năm", price: "600,000₫", image: "/products/bo/diu-dang-thang-nam.jpg", category: ["bo"] },
  { slug: "anh-mat-say-dam", name: "Ánh Mắt Say Đắm", price: "550,000₫", image: "/products/bo/anh-mat-say-dam.jpg", category: ["bo"] },
  { slug: "nu-cuoi-em-xinh", name: "Nụ Cười Em Xinh", price: "430,000₫", image: "/products/bo/nu-cuoi-em-xinh.jpg", category: ["bo"] },
  { slug: "hoa-nang-ban-mai", name: "Hoa Nắng Ban Mai", price: "400,000₫", image: "/products/bo/hoa-nang-ban-mai.jpg", category: ["bo"] },
  { slug: "loi-ngo-yeu-thuong", name: "Lời Ngỏ Yêu Thương", price: "400,000₫", image: "/products/bo/loi-ngo-yeu-thuong.jpg", category: ["bo"] },
  { slug: "khuc-hat-trai-tim", name: "Khúc Hát Trái Tim", price: "500,000₫", image: "/products/bo/khuc-hat-trai-tim.jpg", category: ["bo"] },
  { slug: "mien-ky-uc-ngot", name: "Miền Ký Ức Ngọt", price: "1,000,000₫", image: "/products/bo/mien-ky-uc-ngot.jpg", category: ["bo"] },
  { slug: "chieu-thu-vuong-van", name: "Chiều Thu Vương Vấn", price: "800,000₫", image: "/products/bo/chieu-thu-vuong-van.jpg", category: ["bo"] },
  { slug: "giac-mo-hong", name: "Giấc Mơ Hồng", price: "550,000₫", image: "/products/bo/giac-mo-hong.jpg", category: ["bo"] },
  { slug: "dieu-valse-tinh-yeu", name: "Điệu Valse Tình Yêu", price: "400,000₫", image: "/products/bo/dieu-valse-tinh-yeu.jpg", category: ["bo"] },
  { slug: "thanh-am-dieu-ky", name: "Thanh Âm Diệu Kỳ", price: "1,000,000₫", image: "/products/bo/thanh-am-dieu-ky.jpg", category: ["bo"] },
  { slug: "net-xuan-thi", name: "Nét Xuân Thì", price: "400,000₫", image: "/products/bo/net-xuan-thi.jpg", category: ["bo"] },
  { slug: "anh-sao-lap-lanh", name: "Ánh Sao Lấp Lánh", price: "350,000₫", image: "/products/bo/anh-sao-lap-lanh.jpg", category: ["bo"] },
  { slug: "doa-hong-kieu-sa", name: "Đóa Hồng Kiêu Sa", price: "400,000₫", image: "/products/bo/doa-hong-kieu-sa.jpg", category: ["bo"] },
  { slug: "yeu-thuong-tron-ven", name: "Yêu Thương Trọn Vẹn", price: "550,000₫", image: "/products/bo/yeu-thuong-tron-ven.jpg", category: ["bo"] },
  { slug: "chuyen-tinh-lang-man", name: "Chuyện Tình Lãng Mạn", price: "350,000₫", image: "/products/bo/chuyen-tinh-lang-man.jpg", category: ["bo"] },
  { slug: "sac-hoa-dieu-huyen", name: "Sắc Hoa Diệu Huyền", price: "850,000₫", image: "/products/bo/sac-hoa-dieu-huyen.jpg", category: ["bo"] },
  { slug: "mong-mo-thieu-nu", name: "Mộng Mơ Thiếu Nữ", price: "450,000₫", image: "/products/bo/mong-mo-thieu-nu.jpg", category: ["bo"] },
  { slug: "hanh-phuc-ngot-ngao", name: "Hạnh Phúc Ngọt Ngào", price: "550,000₫", image: "/products/bo/hanh-phuc-ngot-ngao.jpg", category: ["bo"] },
  { slug: "vong-tay-am-ap", name: "Vòng Tay Ấm Áp", price: "500,000₫", image: "/products/bo/vong-tay-am-ap.jpg", category: ["bo"] },
  { slug: "tron-doi-ben-nhau", name: "Trọn Đời Bên Nhau", price: "450,000₫", image: "/products/bo/tron-doi-ben-nhau.jpg", category: ["bo"] },
  { slug: "tia-nang-ngay-moi", name: "Tia Nắng Ngày Mới", price: "400,000₫", image: "/products/bo/tia-nang-ngay-moi.jpg", category: ["bo"] },
  { slug: "canh-hong-phai", name: "Cánh Hồng Phai", price: "400,000₫", image: "/products/bo/canh-hong-phai.jpg", category: ["bo"] },
  { slug: "nho-thuong-vo-bo", name: "Nhớ Thương Vô Bờ", price: "500,000₫", image: "/products/bo/nho-thuong-vo-bo.jpg", category: ["bo"] },
  { slug: "them-xuan-am", name: "Thềm Xuân Ấm", price: "500,000₫", image: "/products/bo/them-xuan-am.jpg", category: ["bo"] },
  { slug: "binh-minh-ruc-ro", name: "Bình Minh Rực Rỡ", price: "600,000₫", image: "/products/bo/binh-minh-ruc-ro.jpg", category: ["bo"] },
  { slug: "ngay-nang-trong-veo", name: "Ngày Nắng Trong Veo", price: "1,800,000₫", image: "/products/bo/ngay-nang-trong-veo.jpg", category: ["bo"] },
  { slug: "hoa-tinh-nhan", name: "Hoa Tình Nhân", price: "400,000₫", image: "/products/bo/hoa-tinh-nhan.jpg", category: ["bo"] },
  { slug: "mo-ve-em", name: "Mơ Về Em", price: "400,000₫", image: "/products/bo/mo-ve-em.jpg", category: ["bo"] },
  { slug: "ruc-ro-sac-xuan", name: "Rực Rỡ Sắc Xuân", price: "550,000₫", image: "/products/bo/ruc-ro-sac-xuan.jpg", category: ["bo"] },
  { slug: "tinh-yeu-bat-diet", name: "Tình Yêu Bất Diệt", price: "270,000₫", image: "/products/bo/tinh-yeu-bat-diet.jpg", category: ["bo"] },
  { slug: "nong-say-anh-mat", name: "Nồng Say Ánh Mắt", price: "400,000₫", image: "/products/bo/nong-say-anh-mat.jpg", category: ["bo"] },
  { slug: "xao-xuyen-con-tim", name: "Xao Xuyến Con Tim", price: "400,000₫", image: "/products/bo/xao-xuyen-con-tim.jpg", category: ["bo"] },
  { slug: "chom-no-yeu-thuong", name: "Chớm Nở Yêu Thương", price: "550,000₫", image: "/products/bo/chom-no-yeu-thuong.jpg", category: ["bo"] },
  { slug: "ngot-ngao-doi-ta", name: "Ngọt Ngào Đôi Ta", price: "550,000₫", image: "/products/bo/ngot-ngao-doi-ta.jpg", category: ["bo"] },
  { slug: "am-ap-vong-tay", name: "Ấm Áp Vòng Tay", price: "500,000₫", image: "/products/bo/am-ap-vong-tay.jpg", category: ["bo"] },
  { slug: "dieu-ky-sac-hoa", name: "Diệu Kỳ Sắc Hoa", price: "350,000₫", image: "/products/bo/dieu-ky-sac-hoa.jpg", category: ["bo"] },
  { slug: "thanh-xuan-tuoi-dep", name: "Thanh Xuân Tươi Đẹp", price: "450,000₫", image: "/products/bo/thanh-xuan-tuoi-dep.jpg", category: ["bo"] },
  { slug: "lang-man-hoang-hon", name: "Lãng Mạn Hoàng Hôn", price: "500,000₫", image: "/products/bo/lang-man-hoang-hon.jpg", category: ["bo"] },
  { slug: "tinh-khoi-ngay-moi", name: "Tinh Khôi Ngày Mới", price: "450,000₫", image: "/products/bo/tinh-khoi-ngay-moi.jpg", category: ["bo"] },
  { slug: "rang-ro-nu-cuoi", name: "Rạng Rỡ Nụ Cười", price: "400,000₫", image: "/products/bo/rang-ro-nu-cuoi.jpg", category: ["bo"] },
  { slug: "ngat-ngay-huong-sac", name: "Ngất Ngây Hương Sắc", price: "380,000₫", image: "/products/bo/ngat-ngay-huong-sac.jpg", category: ["bo"] },
  { slug: "trai-tim-ruc-lua", name: "Trái Tim Rực Lửa", price: "380,000₫", image: "/products/bo/trai-tim-ruc-lua.jpg", category: ["bo"] },
  { slug: "em-dem-yeu-thuong", name: "Êm Đềm Yêu Thương", price: "400,000₫", image: "/products/bo/em-dem-yeu-thuong.jpg", category: ["bo"] },
  { slug: "gio-hong-phan-ngot-ngao", name: "Giỏ Hồng Phấn Ngọt Ngào", price: "1,000,000₫", image: "/products/bo/gio-hong-phan-ngot-ngao.jpg", category: ["bo"] },
  { slug: "cau-vong-mua-he", name: "Cầu Vồng Mùa Hè", price: "300,000₫", image: "/products/bo/cau-vong-mua-he.jpg", category: ["bo"] },
  { slug: "hong-do-chan-thanh", name: "Hồng Đỏ Chân Thành", price: "350,000₫", image: "/products/bo/hong-do-chan-thanh.jpg", category: ["bo"] },
  { slug: "nang-vang-diu-dang", name: "Nắng Vàng Dịu Dàng", price: "400,000₫", image: "/products/bo/nang-vang-diu-dang.jpg", category: ["bo"] },
  { slug: "hong-ngot-ngao", name: "Hồng Ngọt Ngào", price: "400,000₫", image: "/products/bo/hong-ngot-ngao.jpg", category: ["bo"] },
  { slug: "bau-troi-xanh-tham", name: "Bầu Trời Xanh Thẳm", price: "550,000₫", image: "/products/bo/bau-troi-xanh-tham.jpg", category: ["bo"] },
  { slug: "rang-ro-ngay-sinh-nhat", name: "Rạng Rỡ Ngày Sinh Nhật", price: "550,000₫", image: "/products/bo/rang-ro-ngay-sinh-nhat.jpg", category: ["bo"] },
  { slug: "cam-tu-cau-hong-mo", name: "Cẩm Tú Cầu Hồng Mơ", price: "600,000₫", image: "/products/bo/cam-tu-cau-hong-mo.jpg", category: ["bo"] },
  { slug: "no-do-tinh-yeu", name: "Nơ Đỏ Tình Yêu", price: "650,000₫", image: "/products/bo/no-do-tinh-yeu.jpg", category: ["bo"] },
  { slug: "ngan-loi-yeu-thuong", name: "Ngàn Lời Yêu Thương", price: "800,000₫", image: "/products/bo/ngan-loi-yeu-thuong.jpg", category: ["bo"] },
  { slug: "trai-tim-hong-nhung", name: "Trái Tim Hồng Nhung", price: "850,000₫", image: "/products/bo/trai-tim-hong-nhung.jpg", category: ["bo"] },
  { slug: "gio-hong-tim-mong-mo", name: "Giỏ Hồng Tím Mộng Mơ", price: "600,000₫", image: "/products/bo/gio-hong-tim-mong-mo.jpg", category: ["bo"] },
];

const openingProducts: Product[] = [
  { slug: "vang-danh",       name: "Vang Danh",        price: "520,000₫",                                    image: "/products/gio/td-1.jpg", category: ["opening"] },
  { slug: "vung-ben",        name: "Vững Bền",         price: "650,000₫",                                   image: "/products/gio/td-2.jpg", category: ["opening"] },
  { slug: "phon-vinh",       name: "Phồn Vinh",        price: "700,000₫",                                   image: "/products/gio/td-3.jpg", category: ["opening"] },
  { slug: "khai-hoan",       name: "Khải Hoàn",        price: "630,000₫",                                   image: "/products/gio/th-1.jpg", category: ["opening"] },
  { slug: "nhu-y-cat-tuong", name: "Như Ý Cát Tường",  price: "1,880,000₫", old: "2,100,000₫", disc: "12%", image: "/products/gio/th-2.jpg", category: ["opening"] },
  { slug: "vung-tin",        name: "Vững Tin",         price: "550,000₫",                                   image: "/products/gio/th-3.jpg", category: ["opening"] },
  { slug: "van-su-may-man",  name: "Vạn Sự May Mắn",  price: "650,000₫",                                  image: "/products/gio/tv-2.jpg", category: ["opening"] },
  { slug: "nhat-ban-van-loi",name: "Nhất Bản Vạn Lợi", price: "500,000₫",                                 image: "/products/gio/tv-3.jpg", category: ["opening"] },
];

const openingSpThemProducts: Product[] = [
  { slug: "van-su-hanh-thong", name: "Vạn Sự Hanh Thông", price: "1,200,000₫", image: "/products/gio/van-su-hanh-thong.jpg", category: ["opening"] },
  { slug: "phat-tai-phat-loc", name: "Phát Tài Phát Lộc", price: "1,100,000₫", image: "/products/gio/phat-tai-phat-loc.jpg", category: ["opening"] },
  { slug: "rong-bay-phuong-mua", name: "Rồng Bay Phượng Múa", price: "500,000₫", image: "/products/gio/rong-bay-phuong-mua.jpg", category: ["opening"] },
  { slug: "thinh-vuong-an-khang", name: "Thịnh Vượng An Khang", price: "650,000₫", image: "/products/gio/thinh-vuong-an-khang.jpg", category: ["opening"] },
  { slug: "kim-ngoc-man-duong", name: "Kim Ngọc Mãn Đường", price: "1,100,000₫", image: "/products/gio/kim-ngoc-man-duong.jpg", category: ["opening"] },
  { slug: "dai-cat-dai-loi", name: "Đại Cát Đại Lợi", price: "700,000₫", image: "/products/gio/dai-cat-dai-loi.jpg", category: ["opening"] },
  { slug: "phu-quy-vinh-hoa", name: "Phú Quý Vinh Hoa", price: "700,000₫", image: "/products/gio/phu-quy-vinh-hoa.jpg", category: ["opening"] },
  { slug: "cat-tuong-nhu-y", name: "Cát Tường Như Ý", price: "650,000₫", image: "/products/gio/cat-tuong-nhu-y.jpg", category: ["opening"] },
  { slug: "vuong-khi-xung-thien", name: "Vượng Khí Xung Thiên", price: "1,000,000₫", image: "/products/gio/vuong-khi-xung-thien.jpg", category: ["opening"] },
  { slug: "tai-loc-ven-toan", name: "Tài Lộc Vẹn Toàn", price: "1,250,000₫", image: "/products/gio/tai-loc-ven-toan.jpg", category: ["opening"] },
  { slug: "ma-dao-thanh-cong", name: "Mã Đáo Thành Công", price: "1,100,000₫", image: "/products/gio/ma-dao-thanh-cong.jpg", category: ["opening"] },
  { slug: "hung-thinh-phat-dat", name: "Hưng Thịnh Phát Đạt", price: "1,100,000₫", image: "/products/gio/hung-thinh-phat-dat.jpg", category: ["opening"] },
  { slug: "kim-ngan-man-oc", name: "Kim Ngân Mãn Ốc", price: "700,000₫", image: "/products/gio/kim-ngan-man-oc.jpg", category: ["opening"] },
  { slug: "chuc-mung-khai-truong", name: "Chúc Mừng Khai Trương", price: "700,000₫", image: "/products/gio/chuc-mung-khai-truong.jpg", category: ["opening"] },
  { slug: "an-khang-thinh-vuong", name: "An Khang Thịnh Vượng", price: "600,000₫", image: "/products/gio/an-khang-thinh-vuong.jpg", category: ["opening"] },
  { slug: "loc-phat-binh-an", name: "Lộc Phát Bình An", price: "1,000,000₫", image: "/products/gio/loc-phat-binh-an.jpg", category: ["opening"] },
  { slug: "phuc-loc-song-toan", name: "Phúc Lộc Song Toàn", price: "1,000,000₫", image: "/products/gio/phuc-loc-song-toan.jpg", category: ["opening"] },
  { slug: "vinh-quy-bai-to", name: "Vinh Quy Bái Tổ", price: "700,000₫", image: "/products/gio/vinh-quy-bai-to.jpg", category: ["opening"] },
  { slug: "loc-vang-tai-tan", name: "Lộc Vàng Tài Tấn", price: "700,000₫", image: "/products/gio/loc-vang-tai-tan.jpg", category: ["opening"] },
  { slug: "buon-may-ban-dat", name: "Buôn May Bán Đắt", price: "1,200,000₫", image: "/products/gio/buon-may-ban-dat.jpg", category: ["opening"] },
  { slug: "thuan-buom-xuoi-gio", name: "Thuận Buồm Xuôi Gió", price: "600,000₫", image: "/products/gio/thuan-buom-xuoi-gio.jpg", category: ["opening"] },
  { slug: "dac-loc-dac-tai", name: "Đắc Lộc Đắc Tài", price: "600,000₫", image: "/products/gio/dac-loc-dac-tai.jpg", category: ["opening"] },
  { slug: "hong-van-duong-dau", name: "Hồng Vận Đương Đầu", price: "650,000₫", image: "/products/gio/hong-van-duong-dau.jpg", category: ["opening"] },
  { slug: "kim-bang-de-danh", name: "Kim Bảng Đề Danh", price: "500,000₫", image: "/products/gio/kim-bang-de-danh.jpg", category: ["opening"] },
  { slug: "song-hy-lam-mon", name: "Song Hỷ Lâm Môn", price: "600,000₫", image: "/products/gio/song-hy-lam-mon.jpg", category: ["opening"] },
  { slug: "thanh-cong-ruc-ro", name: "Thành Công Rực Rỡ", price: "600,000₫", image: "/products/gio/thanh-cong-ruc-ro.jpg", category: ["opening"] },
  { slug: "vuong-phat-truong-ton", name: "Vượng Phát Trường Tồn", price: "850,000₫", image: "/products/gio/vuong-phat-truong-ton.jpg", category: ["opening"] },
  { slug: "dai-phu-dai-quy", name: "Đại Phú Đại Quý", price: "750,000₫", image: "/products/gio/dai-phu-dai-quy.jpg", category: ["opening"] },
  { slug: "dai-phu-dai-quy-2", name: "Đại Phú Đại Quý", price: "1,200,000₫", image: "/products/ke/khai-truong/dai-phu-dai-quy-2.jpg", category: ["opening"] },
  { slug: "tan-tai-tan-loc", name: "Tấn Tài Tấn Lộc", price: "1,650,000₫", image: "/products/ke/khai-truong/tan-tai-tan-loc.jpg", category: ["opening"] },
  { slug: "hoa-khai-phu-quy", name: "Hoa Khai Phú Quý", price: "1,650,000₫", image: "/products/ke/khai-truong/hoa-khai-phu-quy.jpg", category: ["opening"] },
  { slug: "ngu-phuc-lam-mon", name: "Ngũ Phúc Lâm Môn", price: "2,000,000₫", image: "/products/ke/khai-truong/ngu-phuc-lam-mon.jpg", category: ["opening"] },
  { slug: "thinh-dat-truong-xuan", name: "Thịnh Đạt Trường Xuân", price: "1,100,000₫", image: "/products/ke/khai-truong/thinh-dat-truong-xuan.jpg", category: ["opening"] },
  { slug: "phat-dat-bon-phuong", name: "Phát Đạt Bốn Phương", price: "1,400,000₫", image: "/products/ke/khai-truong/phat-dat-bon-phuong.jpg", category: ["opening"] },
  { slug: "vuon-tam-cao-moi", name: "Vươn Tầm Cao Mới", price: "1,200,000₫", image: "/products/ke/khai-truong/vuon-tam-cao-moi.jpg", category: ["opening"] },
  { slug: "rang-danh-su-nghiep", name: "Rạng Danh Sự Nghiệp", price: "1,200,000₫", image: "/products/ke/khai-truong/rang-danh-su-nghiep.jpg", category: ["opening"] },
  { slug: "khoi-nghiep-thanh-cong", name: "Khởi Nghiệp Thành Công", price: "1,300,000₫", image: "/products/ke/khai-truong/khoi-nghiep-thanh-cong.jpg", category: ["opening"] },
  { slug: "vung-buoc-thanh-cong", name: "Vững Bước Thành Công", price: "1,400,000₫", image: "/products/ke/khai-truong/vung-buoc-thanh-cong.jpg", category: ["opening"] },
  { slug: "chao-don-van-may", name: "Chào Đón Vận May", price: "1,200,000₫", image: "/products/ke/khai-truong/chao-don-van-may.jpg", category: ["opening"] },
  { slug: "su-nghiep-hanh-thong", name: "Sự Nghiệp Hanh Thông", price: "1,200,000₫", image: "/products/ke/khai-truong/su-nghiep-hanh-thong.jpg", category: ["opening"] },
  { slug: "truong-thinh-phat", name: "Trường Thịnh Phát", price: "1,400,000₫", image: "/products/ke/khai-truong/truong-thinh-phat.jpg", category: ["opening"] },
  { slug: "kim-tai-loc-man", name: "Kim Tài Lộc Mãn", price: "1,200,000₫", image: "/products/ke/khai-truong/kim-tai-loc-man.jpg", category: ["opening"] },
  { slug: "hung-vuong-phat-tai", name: "Hưng Vượng Phát Tài", price: "1,300,000₫", image: "/products/ke/khai-truong/hung-vuong-phat-tai.jpg", category: ["opening"] },
  { slug: "bung-sang-tuong-lai", name: "Bừng Sáng Tương Lai", price: "1,100,000₫", image: "/products/ke/khai-truong/bung-sang-tuong-lai.jpg", category: ["opening"] },
  { slug: "duong-tai-rong-mo", name: "Đường Tài Rộng Mở", price: "1,200,000₫", image: "/products/ke/khai-truong/duong-tai-rong-mo.jpg", category: ["opening"] },
  { slug: "phat-tai-nhu-y", name: "Phát Tài Như Ý", price: "1,400,000₫", image: "/products/ke/khai-truong/phat-tai-nhu-y.jpg", category: ["opening"] },
  { slug: "cat-khanh-huu-du", name: "Cát Khánh Hữu Dư", price: "1,300,000₫", image: "/products/ke/khai-truong/cat-khanh-huu-du.jpg", category: ["opening"] },
  { slug: "su-nghiep-vuon-xa", name: "Sự Nghiệp Vươn Xa", price: "1,200,000₫", image: "/products/ke/khai-truong/su-nghiep-vuon-xa.jpg", category: ["opening"] },
  { slug: "van-loc-quy-tong", name: "Vạn Lộc Quy Tông", price: "1,650,000₫", image: "/products/ke/khai-truong/van-loc-quy-tong.jpg", category: ["opening"] },
  { slug: "khai-van-hung-gia", name: "Khai Vận Hưng Gia", price: "950,000₫", image: "/products/ke/khai-truong/khai-van-hung-gia.jpg", category: ["opening"] },
  { slug: "dac-thang-vinh-quang", name: "Đắc Thắng Vinh Quang", price: "1,200,000₫", image: "/products/ke/khai-truong/dac-thang-vinh-quang.jpg", category: ["opening"] },
  { slug: "hong-phuc-te-thien", name: "Hồng Phúc Tề Thiên", price: "1,400,000₫", image: "/products/ke/khai-truong/hong-phuc-te-thien.jpg", category: ["opening"] },
];

// Đã xoá 10 sản phẩm cũ dùng chung 1 ảnh placeholder (hong-ngot-ngao.jpg).
// "Đặt Nhiều Nhất" giờ lấy từ các bó hoa có ảnh thật, đa dạng giá.
const popularProducts: Product[] = [
  boProducts[8],  // Kiêu Sa Lộng Lẫy
  boProducts[9],  // Vương Miện Tình Yêu
  boProducts[13], // Đóa Hồng Kiêu Hãnh
  boProducts[15], // Say Đắm
  boProducts[16], // Lời Yêu Chưa Nói
  boProducts[0],  // Ánh Hồng Rực Rỡ
  boProducts[4],  // Hoàng Hôn Tím
  boProducts[7],  // Sắc Màu Hạnh Phúc
  boProducts[14], // Hương Sắc Mùa Yêu
  boProducts[10], // Thanh Xuân Rực Rỡ
  saleProducts.find((p) => p.slug === "kem-vali")!,          // Kem Vali (đã gắn sẵn tag popular)
  saleProducts.find((p) => p.slug === "ngot-ngao-cho-em")!,  // Ngọt Ngào Cho Em
];

// "Sản Phẩm Mới" — nơi có NHIỀU sản phẩm nhất, gồm toàn bộ 53 bó hoa vừa thêm
// (đây đúng nghĩa là hàng mới nhất của shop) + 1 sản phẩm mới có ảnh thật từ trước.
// Mẫu mới nhất (hiện đầu tiên): muốn đẩy mẫu nào lên đầu "Sản Phẩm Mới", thêm slug vào ĐẦU danh sách này.
const newestSlugs: string[] = [
  // Mẫu mới 07/12
  "nang-moc-diu-dang", "bau-troi-xanh-ngat", "hong-dao-ngot-ngao", "nang-vang-am-ap", "ngay-em-rang-ro", "hong-phan-nho-xinh", "ban-mai-diu-em", "sac-hong-ruc-ro", "lily-hong-tinh-khoi", "mong-mo-xanh-hong", "dai-duong-xanh-tham", "cam-chuong-thuong-me", "nang-xanh-thanh-lich", "do-tham-yeu-thuong", "khu-vuon-ky-niem", "gio-hoa-nang-vang", "gio-hoa-vang-diu-ngot", "gio-hoa-hong-phan", "gio-hoa-hong-thuong-uyen", "gio-hoa-vang-son", "gio-hoa-tri-an", "gio-hoa-hong-do-thinh-vuong",
  // Mẫu mới trước đó
  "gio-hong-phan-ngot-ngao", "cau-vong-mua-he", "hong-do-chan-thanh", "nang-vang-diu-dang", "hong-ngot-ngao",
  "bau-troi-xanh-tham", "rang-ro-ngay-sinh-nhat", "cam-tu-cau-hong-mo", "no-do-tinh-yeu",
  "ngan-loi-yeu-thuong", "trai-tim-hong-nhung", "gio-hong-tim-mong-mo",
];
const newProducts: Product[] = [
  ...newestSlugs.map((slug) => boSpThemProducts.find((p) => p.slug === slug)).filter((p): p is Product => Boolean(p)),
  { slug: "mau-nang-nho", name: "Màu nắng nhỏ", price: "270,000₫", image: "/products/bo/mau-nang-nho-270k.jpg", category: ["new"] },
  ...boSpThemProducts.filter((p) => !newestSlugs.includes(p.slug)),
];

// "Hoa Sinh Nhật" — cũng là nơi có nhiều sản phẩm nhất (đứng thứ 2 sau Sản Phẩm Mới),
// dùng chung bộ ảnh bó hoa thật vì đều là mẫu phù hợp tặng sinh nhật.
// Sắp xếp: mẫu thêm sau (theo thứ tự trong newestSlugs) lên trên, mẫu cũ xuống dưới.
const freshRank = (slug: string) => { const i = newestSlugs.indexOf(slug); return i === -1 ? 9999 : i; };
const birthdayProducts: Product[] = [...boSpThemProducts].sort((a, b) => freshRank(a.slug) - freshRank(b.slug));

const funeralProducts: Product[] = [
  // TODO: Thay ảnh/giá thật khi có. Đây là dữ liệu tạm để trang "Hoa Tang Lễ" hoạt động.
  { slug: "tang-le-tuong-niem01", name: "Hương Hồn Thanh Tịnh", price: "2,800,000₫", image: "/products/ke/tang/hoatang01-2tr8.jpg", category: ["funeral"] },
  { slug: "tang-le-tuong-niem02", name: "Lòng Thành Tiễn Biệt", price: "1,800,000₫", image: "/products/ke/tang/hoatang02-1tr8.jpg", category: ["funeral"] },
  { slug: "tang-le-tuong-niem05", name: "Nghĩa Tình Vĩnh Biệt", price: "1,150,000₫", image: "/products/ke/tang/hoatang05-1tr8.jpg", category: ["funeral"] },
  { slug: "tang-le-tuong-niem06", name: "Tiếc Thương Vô Hạn", price: "1,650,000₫", image: "/products/ke/tang/hoatang06-1tr.jpg", category: ["funeral"] },
  { slug: "tang-le-tuong-niem07", name: "Một Đời Kính Nhớ", price: "1,150,000₫", image: "/products/ke/tang/hoatang07-2tr.jpg", category: ["funeral"] },
  { slug: "tang-le-tuong-niem08", name: "Muôn Vàn Tiếc Nhớ", price: "1,800,000₫", image: "/products/ke/tang/hoatang08-1tr8.jpg", category: ["funeral"] },
  { slug: "tang-le-tuong-niem09", name: "Công Ơn Nhớ Mãi", price: "1,980,000₫", image: "/products/ke/tang/hoatang09-1tr1.jpg", category: ["funeral"] },
  { slug: "tang-le-tuong-niem12", name: "Thanh Thản Về Trời", price: "1,200,000₫", image: "/products/ke/tang/hoatang12-1tr2.jpg", category: ["funeral"] },
  { slug: "tang-le-tuong-niem13", name: "Bình Yên Nơi Xa", price: "1,200,000₫", image: "/products/ke/tang/hoatang13-1tr2.jpg", category: ["funeral"] },
];

const funeralSpThemProducts: Product[] = [
  { slug: "kinh-tien-nguoi-ve", name: "Kính Tiễn Người Về", price: "2,000,000₫", image: "/products/ke/tang/kinh-tien-nguoi-ve.jpg", category: ["funeral"] },
  { slug: "vong-hoa-tuong-niem", name: "Vòng Hoa Tưởng Niệm", price: "1,200,000₫", image: "/products/ke/tang/vong-hoa-tuong-niem.jpg", category: ["funeral"] },
  { slug: "an-nghi-ngan-thu", name: "An Nghỉ Ngàn Thu", price: "1,800,000₫", image: "/products/ke/tang/an-nghi-ngan-thu.jpg", category: ["funeral"] },
  { slug: "tien-biet-nguoi-than-yeu", name: "Tiễn Biệt Người Thân Yêu", price: "1,500,000₫", image: "/products/ke/tang/tien-biet-nguoi-than-yeu.jpg", category: ["funeral"] },
  { slug: "niem-tin-vinh-hang", name: "Niềm Tin Vĩnh Hằng", price: "1,800,000₫", image: "/products/ke/tang/niem-tin-vinh-hang.jpg", category: ["funeral"] },
  { slug: "vinh-biet-nguoi-oi", name: "Vĩnh Biệt Người Ơi", price: "1,700,000₫", image: "/products/ke/tang/vinh-biet-nguoi-oi.jpg", category: ["funeral"] },
  { slug: "long-thanh-kinh-vieng", name: "Lòng Thành Kính Viếng", price: "1,200,000₫", image: "/products/ke/tang/long-thanh-kinh-vieng.jpg", category: ["funeral"] },
  { slug: "an-giac-ngan-thu", name: "An Giấc Ngàn Thu", price: "1,200,000₫", image: "/products/ke/tang/an-giac-ngan-thu.jpg", category: ["funeral"] },
  { slug: "nho-thuong-khon-nguoi", name: "Nhớ Thương Khôn Nguôi", price: "1,300,000₫", image: "/products/ke/tang/nho-thuong-khon-nguoi.jpg", category: ["funeral"] },
  { slug: "kinh-vieng-huong-hon", name: "Kính Viếng Hương Hồn", price: "1,200,000₫", image: "/products/ke/tang/kinh-vieng-huong-hon.jpg", category: ["funeral"] },
  { slug: "tuong-nho-khon-nguoi", name: "Tưởng Nhớ Khôn Nguôi", price: "2,000,000₫", image: "/products/ke/tang/tuong-nho-khon-nguoi.jpg", category: ["funeral"] },
  { slug: "ve-noi-vinh-hang", name: "Về Nơi Vĩnh Hằng", price: "1,200,000₫", image: "/products/ke/tang/ve-noi-vinh-hang.jpg", category: ["funeral"] },
  { slug: "kinh-can-nghieng-minh", name: "Kính Cẩn Nghiêng Mình", price: "1,100,000₫", image: "/products/ke/tang/kinh-can-nghieng-minh.jpg", category: ["funeral"] },
  { slug: "tram-mac-tien-dua", name: "Trầm Mặc Tiễn Đưa", price: "1,300,000₫", image: "/products/ke/tang/tram-mac-tien-dua.jpg", category: ["funeral"] },
  { slug: "thanh-kinh-phan-uu", name: "Thành Kính Phân Ưu", price: "2,500,000₫", image: "/products/ke/tang/thanh-kinh-phan-uu.jpg", category: ["funeral"] },
  { slug: "an-lanh-mien-cuc-lac", name: "An Lành Miền Cực Lạc", price: "1,200,000₫", image: "/products/ke/tang/an-lanh-mien-cuc-lac.jpg", category: ["funeral"] },
  { slug: "vinh-hang-bat-diet", name: "Vĩnh Hằng Bất Diệt", price: "2,000,000₫", image: "/products/ke/tang/vinh-hang-bat-diet.jpg", category: ["funeral"] },
  { slug: "ngan-thu-yen-nghi", name: "Ngàn Thu Yên Nghỉ", price: "2,000,000₫", image: "/products/ke/tang/ngan-thu-yen-nghi.jpg", category: ["funeral"] },
  { slug: "nguyen-cau-sieu-thoat", name: "Nguyện Cầu Siêu Thoát", price: "1,300,000₫", image: "/products/ke/tang/nguyen-cau-sieu-thoat.jpg", category: ["funeral"] },
  { slug: "kinh-tien-nguoi-ve-2", name: "Kính Tiễn Người Về", price: "2,350,000₫", image: "/products/ke/tang/kinh-tien-nguoi-ve-2.jpg", category: ["funeral"] },
  { slug: "tuong-niem-truong-ton", name: "Tưởng Niệm Trường Tồn", price: "1,200,000₫", image: "/products/ke/tang/tuong-niem-truong-ton.jpg", category: ["funeral"] },
];

// Đã xoá 2 sản phẩm cũ trỏ tới ảnh không tồn tại. Trang "Hoa Tốt Nghiệp" sẽ tự
// hiển thị "Chưa có sản phẩm" cho tới khi có ảnh thật để thêm vào đây.

// Tách hoa khai trương theo loại (dựa vào thư mục ảnh):
//  - gio: giỏ hoa / hoa để bàn  -> ảnh trong /products/gio/
//  - ke : kệ hoa khai trương    -> ảnh trong /products/ke/khai-truong/
const openingAll: Product[] = [...openingProducts, ...openingSpThemProducts];
const gioProducts: Product[] = openingAll.filter((p) => p.image.startsWith("/products/gio/"));
const keProducts: Product[] = openingAll.filter((p) => p.image.startsWith("/products/ke/khai-truong/"));

// Hoa sinh nhật giá rẻ: các BÓ HOA có giá từ 350,000₫ trở xuống, xếp từ giá thấp đến cao.
// Tự cập nhật: thêm bó hoa mới trong mức giá này (ảnh trong /products/bo/) là tự hiện ở đây.
// Muốn đổi mức giá, chỉ cần sửa con số bên dưới.
export const CHEAP_BIRTHDAY_LIMIT = 350000;
const priceOf = (p: Product) => Number(p.price.replace(/\D/g, "")) || 0;
const cheapBirthdayProducts: Product[] = (() => {
  const seen = new Set<string>();
  return [...boProducts, ...saleProducts, ...boSpThemProducts, ...popularProducts, ...newProducts]
    .filter((p) => {
      if (seen.has(p.slug)) return false;
      seen.add(p.slug);
      return p.image.startsWith("/products/bo/") && priceOf(p) <= CHEAP_BIRTHDAY_LIMIT;
    })
    .sort((a, b) => priceOf(a) - priceOf(b));
})();

// Hoa 8-3 / 20-10: các bó hoa hồng đỏ và hồng ngọt ngào hợp tặng Ngày Phụ nữ.
// Muốn thêm/bớt mẫu: sửa danh sách "slug" bên dưới (slug là phần sau /san-pham/ trên đường dẫn sản phẩm).
const womenDaySlugs: string[] = [
  "doa-hoa-dinh-menh",         // Đóa Hoa Định Mệnh 🌺 - 400,000₫
  "nu-hoang-anh-do",           // Nữ Hoàng Ánh Đỏ - 400,000₫
  "kieu-sa-long-lay",          // Kiêu Sa Lộng Lẫy - 1,200,000₫
  "nang-hong-diu-em",          // Nắng Hồng Dịu Êm - 700,000₫
  "diu-dang-thang-nam",        // Dịu Dàng Tháng Năm - 600,000₫
  "anh-sao-lap-lanh",          // Ánh Sao Lấp Lánh - 350,000₫
  "tron-doi-ben-nhau",         // Trọn Đời Bên Nhau - 450,000₫
  "nang-tho",                  // Nàng Thơ - 500,000₫
  "yeu-thuong-vung-ve",        // Yêu Thương Vụng Về - 400,000₫
  "chom-yeu",                  // Chớm Yêu - 370,000₫
  "huong-xua-nong-nan",        // Hương Xưa Nồng Nàn - 700,000₫
  "dao-hong-tho-mong",         // Đào Hồng Thơ Mộng - 380,000₫
  "lac-than-yeu-thuong",       // Lạc Thần Yêu Thương - 380,000₫
  "anh-hong-ruc-ro",           // Ánh Hồng Rực Rỡ - 400,000₫
  "tinh-ca-mua-ha",            // Tình Ca Mùa Hạ - 700,000₫
  "net-duyen-tham",            // Nét Duyên Thầm - 500,000₫
  "chuyen-tinh-lang-man",      // Chuyện Tình Lãng Mạn - 350,000₫
  "tia-nang-ngay-moi",         // Tia Nắng Ngày Mới - 400,000₫
  "mong-mo-thieu-nu",          // Mộng Mơ Thiếu Nữ - 450,000₫
  "em-la-mua-xuan",            // Em Là Mùa Xuân - 350,000₫
  "doa-hong-kieu-hanh",        // Đóa Hồng Kiêu Hãnh - 850,000₫
  "mien-ky-uc-ngot",           // Miền Ký Ức Ngọt - 1,000,000₫
];
const womenDayProducts: Product[] = (() => {
  const pool = [...boProducts, ...saleProducts, ...boSpThemProducts, ...popularProducts, ...newProducts];
  return womenDaySlugs
    .map((slug) => pool.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p));
})();

// Hoa Tốt Nghiệp: các bó hoa tông hồng phấn và vàng (tươi sáng, hợp tặng ngày tốt nghiệp).
// Muốn thêm/bớt mẫu: sửa danh sách "slug" bên dưới (slug là phần sau /san-pham/ trên đường dẫn sản phẩm).
const graduationSlugs: string[] = [
  "dieu-ky-sac-hoa",               // Diệu Kỳ Sắc Hoa - 350,000₫ (vàng)
  "hong-xinh-sizes",               // Hồng Xinh Size S - 150,000₫ (hồng phấn)
  "moc-an",                        // Mộc An - 375,000₫ (vàng)
  "chuyen-tinh-lang-man",          // Chuyện Tình Lãng Mạn - 350,000₫ (hồng phấn)
  "dieu-valse-tinh-yeu",           // Điệu Valse Tình Yêu - 400,000₫ (vàng)
  "ngat-ngay-huong-sac",           // Ngất Ngây Hương Sắc - 380,000₫ (hồng phấn)
  "net-xuan-thi",                  // Nét Xuân Thì - 400,000₫ (vàng)
  "dao-hong-tho-mong",             // Đào Hồng Thơ Mộng - 380,000₫ (hồng phấn)
  "hoa-nang-ban-mai",              // Hoa Nắng Ban Mai - 400,000₫ (vàng)
  "trai-tim-ruc-lua",              // Trái Tim Rực Lửa - 380,000₫ (hồng phấn)
  "hoa-tinh-nhan",                 // Hoa Tình Nhân - 400,000₫ (vàng)
  "mo-ve-em",                      // Mơ Về Em - 400,000₫ (hồng phấn)
  "loi-ngo-yeu-thuong",            // Lời Ngỏ Yêu Thương - 400,000₫ (vàng)
  "tinh-khoi-ngay-moi",            // Tinh Khôi Ngày Mới - 450,000₫ (hồng phấn)
  "rang-ro-nu-cuoi",               // Rạng Rỡ Nụ Cười - 400,000₫ (vàng)
  "chieu-thu-vuong-van",           // Chiều Thu Vương Vấn - 800,000₫ (hồng phấn)
  "nu-cuoi-em-xinh",               // Nụ Cười Em Xinh - 430,000₫ (vàng)
  "vuong-mien-tinh-yeu",           // Vương Miện Tình Yêu - 1,250,000₫ (hồng phấn)
  "thanh-xuan-ruc-ro",             // Thanh Xuân Rực Rỡ - 450,000₫ (vàng)
  "kem-vali",                      // Kem Vali 💛 - 450,000₫ (vàng)
  "hoang-hon-tim",                 // Hoàng Hôn Tím - 450,000₫ (vàng)
  "sac-yeu-vung-dai",              // Sắc Yêu Vụng Dại - 500,000₫ (vàng)
  "ruc-ro-sac-xuan",               // Rực Rỡ Sắc Xuân - 550,000₫ (vàng)
  "giac-mo-hong",                  // Giấc Mơ Hồng - 550,000₫ (vàng)
  "loi-yeu-chua-noi",              // Lời Yêu Chưa Nói - 650,000₫ (vàng)
];
const graduationProducts: Product[] = (() => {
  const pool = [...boProducts, ...saleProducts, ...boSpThemProducts, ...popularProducts, ...newProducts];
  return graduationSlugs
    .map((slug) => pool.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p));
})();

const newBasketSlugs = ["gio-hoa-nang-vang", "gio-hoa-vang-diu-ngot", "gio-hoa-hong-phan", "gio-hoa-hong-thuong-uyen", "gio-hoa-vang-son", "gio-hoa-tri-an", "gio-hoa-hong-do-thinh-vuong"];
const newBasketProducts: Product[] = boSpThemProducts.filter((p) => newBasketSlugs.includes(p.slug));
const newBouquetProducts: Product[] = newProducts.filter((p) => !newBasketSlugs.includes(p.slug) && newestSlugs.includes(p.slug));

// Xếp xen kẽ màu: các mẫu liền nhau không cùng tông màu chính (giữ nguyên thứ tự ưu tiên trong từng màu).
// "avoid" = màu của mẫu đứng ngay trước (để nối các nhóm với nhau mà vẫn xen kẽ).
const interleaveByColor = (items: Product[], avoid = ""): Product[] => {
  const groups = new Map<string, Product[]>();
  items.forEach((p) => {
    const c = colorsOf(p.slug)[0] ?? "none";
    if (!groups.has(c)) groups.set(c, []);
    groups.get(c)!.push(p);
  });
  const out: Product[] = [];
  let last = avoid;
  while (out.length < items.length) {
    const left = [...groups.entries()].filter(([, a]) => a.length);
    const pick = left.filter(([c]) => c !== last).sort((a, b) => b[1].length - a[1].length)[0] ?? left[0];
    out.push(pick[1].shift()!);
    last = pick[0];
  }
  return out;
};
// Nối nhiều nhóm theo thứ tự ưu tiên: nhóm đứng trước nằm trên, mỗi nhóm xen kẽ màu.
const chainByColor = (tiers: Product[][]): Product[] => {
  const out: Product[] = [];
  tiers.forEach((t) => {
    const last = out.length ? colorsOf(out[out.length - 1].slug)[0] ?? "" : "";
    out.push(...interleaveByColor(t, last));
  });
  return out;
};
const isBasket = (p: Product) => p.image.startsWith("/products/gio/");
const extraBaskets: Product[] = boSpThemProducts.filter((p) => ["gio-hong-phan-ngot-ngao", "gio-hong-tim-mong-mo"].includes(p.slug));
// Giỏ khai trương: giỏ mới nhất (07/12) -> giỏ thêm sau -> giỏ cũ (xen kẽ màu).
const openingGio: Product[] = chainByColor([newBasketProducts, openingSpThemProducts.filter(isBasket), openingProducts.filter(isBasket)]);
const openingKe: Product[] = openingAll.filter((p) => !isBasket(p));
// Hoa khai trương: KỆ nằm trên, GIỎ nằm dưới (trang danh mục tách thành 2 mục riêng).
const openingOrdered: Product[] = [...openingKe, ...openingGio];
const gioOrdered: Product[] = chainByColor([newBasketProducts, extraBaskets, openingSpThemProducts.filter(isBasket), openingProducts.filter(isBasket)]);

export const products = {
  sale: saleProducts,
  popular: popularProducts,
  newProducts,
  birthday: birthdayProducts,
  birthdayCheap: cheapBirthdayProducts,
  womenDay: womenDayProducts,
  opening: openingOrdered,
  openingKe,
  openingGio,
  // Giỏ hoa: mẫu giỏ mới nằm đầu danh sách
  gio: gioOrdered,
  ke: keProducts,
  funeral: [...funeralProducts, ...funeralSpThemProducts],
  graduation: graduationProducts,
  // Bó hoa: mẫu bó mới nằm đầu danh sách (bỏ trùng, không lẫn giỏ hoa mới)
  // Thứ tự: mẫu mới nhất -> các đợt thêm sau -> bó cũ (boProducts, sale) ở phía sau
  bo: [...new Set([
    ...newBouquetProducts,
    ...boSpThemProducts.filter((p) => !newBasketSlugs.includes(p.slug) && !boProducts.includes(p) && !saleProducts.includes(p)),
    ...boProducts,
    ...saleProducts,
  ])],
};

export const allProducts: Record<string, Product> = {};
// Thứ tự: "Sản Phẩm Mới" nạp trước -> kết quả tìm kiếm cũng hiện mẫu mới lên đầu.
[products.newProducts, ...Object.values(products)].forEach(arr => arr.forEach(p => { if (!allProducts[p.slug]) allProducts[p.slug] = p; }));

// ===== KHUYẾN MÃI TOÀN SHOP: giảm đều 5% cho tất cả sản phẩm =====
// - Muốn đổi mức giảm: sửa SITE_DISCOUNT (0.05 = 5%). Đặt 0 để tắt khuyến mãi (khi đó các mẫu sale cũ trả về giá gạch cũ).
// - Giá ở các danh sách phía trên là GIÁ NIÊM YẾT; giá khách thấy = niêm yết × (1 - giảm), làm tròn xuống nghìn đồng.
// - Mọi mẫu đều hiện: giá niêm yết gạch ngang + giá mới + nhãn "Giảm 5%".
export const SITE_DISCOUNT = 0.05;
const fmtVnd = (n: number) => n.toLocaleString("en-US") + "₫";
// Phụ thu cộng thẳng vào GIÁ NIÊM YẾT của mọi sản phẩm (đã bao gồm freeship). Sửa số này để đổi / đặt 0 để tắt.
export const PRICE_RAISE = 30000;
if (PRICE_RAISE > 0) {
  const raised = new Set<Product>();
  Object.values(products).forEach((arr) =>
    arr.forEach((p) => {
      if (raised.has(p)) return;
      raised.add(p);
      const n = priceOf(p);
      if (!n) return;
      p.price = fmtVnd(n + PRICE_RAISE);
      if (p.old) { const o = Number(p.old.replace(/\D/g, "")); if (o) p.old = fmtVnd(o + PRICE_RAISE); }
    })
  );
}
if (SITE_DISCOUNT > 0) {
  const done = new Set<Product>();
  Object.values(products).forEach((arr) =>
    arr.forEach((p) => {
      if (done.has(p)) return;
      done.add(p);
      const base = priceOf(p);
      if (!base) return;
      p.old = fmtVnd(base);
      p.price = fmtVnd(Math.floor((base * (1 - SITE_DISCOUNT)) / 1000) * 1000);
      p.disc = Math.round(SITE_DISCOUNT * 100) + "%";
    })
  );
}
