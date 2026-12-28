// src/data/infoPages.ts
// Nội dung các trang thông tin / chính sách ở chân trang (đường dẫn /thong-tin/<slug>).
// Sửa chữ ở đây là trang tự cập nhật. Mỗi mục: tiêu đề + các đoạn (heading tùy chọn + nội dung).

export interface InfoSection {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface InfoPage {
  slug: string;
  label: string;          // Tên hiện ở chân trang
  title: string;          // Tiêu đề H1
  description: string;    // Mô tả SEO (~155 ký tự)
  sections: InfoSection[];
}

const CONTACT_BULLETS = [
  "Hotline / Zalo: 0976 848 744",
  "Email: hoatuoitanphu1998flower@gmail.com",
  "Địa chỉ: 272 Nguyễn Sơn, Phú Thọ Hòa, Tân Phú, TP.HCM",
  "Giờ mở cửa: 6h – 22h, tất cả các ngày trong tuần",
];

export const INFO_PAGES: InfoPage[] = [
  {
    slug: "gioi-thieu",
    label: "Giới Thiệu",
    title: "Giới Thiệu Shop Hoa Tươi 1998 Flower",
    description:
      "1998 Flower là tiệm hoa tươi tại 272 Nguyễn Sơn, Tân Phú, TP.HCM. Hoa nhập trong ngày, thiết kế theo yêu cầu, freeship toàn TP.HCM, giao trong 60 phút.",
    sections: [
      {
        paragraphs: [
          "1998 Flower là tiệm hoa tươi tại 272 Nguyễn Sơn, Phú Thọ Hòa, Tân Phú, TP.HCM. Shop nhận cắm và giao hoa sinh nhật, hoa khai trương, hoa tang lễ, hoa chúc mừng và hoa theo yêu cầu riêng của khách.",
          "Hoa được nhập về trong ngày và cắm theo mẫu khách chọn. Trước khi giao, shop chụp ảnh hoa thực tế gửi khách duyệt, chưa ưng chỗ nào có thể chỉnh lại.",
        ],
      },
      {
        heading: "Vì sao khách chọn 1998 Flower",
        bullets: [
          "Freeship toàn TP.HCM, giao trong 60 phút",
          "Hoa tươi nhập về trong ngày",
          "Gửi ảnh hoa thực tế trước khi giao",
          "Tặng kèm thiệp, banner và túi giấy",
          "Thiết kế theo yêu cầu, tư vấn mẫu theo ngân sách",
          "Mở cửa 6h – 22h tất cả các ngày trong tuần",
        ],
      },
    ],
  },
  {
    slug: "lien-he",
    label: "Liên Hệ",
    title: "Liên Hệ 1998 Flower",
    description:
      "Liên hệ đặt hoa 1998 Flower: hotline/Zalo 0976 848 744, 272 Nguyễn Sơn, Phú Thọ Hòa, Tân Phú, TP.HCM. Mở cửa 6h – 22h mỗi ngày.",
    sections: [
      {
        paragraphs: ["Cách nhanh nhất để đặt hoa là gọi điện hoặc nhắn Zalo cho shop. Bạn có thể ghé trực tiếp cửa hàng để xem hoa và chọn mẫu."],
        bullets: CONTACT_BULLETS,
      },
    ],
  },
  {
    slug: "chinh-sach-van-chuyen",
    label: "Chính Sách Vận Chuyển",
    title: "Chính Sách Vận Chuyển",
    description:
      "Chính sách giao hoa của 1998 Flower: freeship toàn TP.HCM, giao trong 60 phút, gửi ảnh hoa thực tế trước khi giao. Hotline 0976 848 744.",
    sections: [
      {
        heading: "Phí giao hàng",
        paragraphs: ["Shop miễn phí giao hàng (freeship) toàn TP.HCM. Bạn chỉ thanh toán tiền hoa."],
      },
      {
        heading: "Thời gian giao hàng",
        paragraphs: [
          "Đơn hàng được giao trong 60 phút kể từ khi shop xác nhận đơn (với đơn chuyển khoản: kể từ khi shop nhận được tiền).",
          "Nếu cần nhận hoa đúng giờ (ví dụ đúng lúc tiệc sinh nhật, lễ khai trương, lễ viếng), bạn báo giờ muốn nhận khi đặt hàng. Vào dịp lễ, Tết, đơn hàng nhiều, bạn nên đặt sớm hơn để shop sắp xếp kịp. Nếu có thay đổi về thời gian, shop sẽ báo bạn trước khi chốt đơn.",
        ],
      },
      {
        heading: "Quy trình giao hoa",
        bullets: [
          "Bạn chọn mẫu, gửi địa chỉ, giờ nhận và lời chúc qua điện thoại, Zalo hoặc Facebook.",
          "Shop xác nhận đơn. Bạn chuyển khoản trước hoặc trả tiền mặt khi nhận hoa (COD).",
          "Shop cắm hoa và gửi ảnh thực tế để bạn duyệt.",
          "Shop giao hoa tận nơi và báo lại khi người nhận đã nhận hoa.",
        ],
      },
      {
        heading: "Khi không liên lạc được người nhận",
        paragraphs: [
          "Shop sẽ gọi cho bạn để thống nhất cách xử lý (gửi lại bảo vệ, lễ tân, người thân hoặc hẹn giao lại).",
        ],
      },
    ],
  },
  {
    slug: "cau-hoi-thuong-gap",
    label: "Câu Hỏi Thường Gặp",
    title: "Câu Hỏi Thường Gặp",
    description:
      "Giải đáp thắc mắc khi đặt hoa tại 1998 Flower: thời gian giao, phí ship, thanh toán, ảnh hoa thực tế, thay đổi mẫu hoa. Hotline 0976 848 744.",
    sections: [
      { heading: "Đặt hoa như thế nào?", paragraphs: ["Bạn chọn mẫu trên website rồi gọi hoặc nhắn Zalo 0976 848 744, gửi tên mẫu, địa chỉ, giờ nhận và lời chúc. Shop sẽ xác nhận và báo giá cuối cùng."] },
      { heading: "Bao lâu thì nhận được hoa?", paragraphs: ["Shop giao trong 60 phút sau khi xác nhận đơn. Nếu cần hoa đúng giờ, bạn báo giờ muốn nhận khi đặt."] },
      { heading: "Có mất phí giao hàng không?", paragraphs: ["Không. Shop freeship toàn TP.HCM, bạn chỉ trả tiền hoa."] },
      { heading: "Thanh toán bằng cách nào?", paragraphs: ["Shop nhận tiền mặt khi giao hoa (COD) và chuyển khoản. Bạn chọn cách thanh toán khi đặt hàng trên website."] },
      { heading: "Hoa nhận được có giống ảnh trên web không?", paragraphs: ["Shop cắm theo mẫu bạn chọn và gửi ảnh hoa thực tế để bạn duyệt trước khi giao. Do hoa tươi theo mùa, một số loại hoa có thể được thay bằng loại tương đương về màu sắc và giá trị; shop sẽ báo bạn trước."] },
      { heading: "Có ghi thiệp, băng chữ theo yêu cầu không?", paragraphs: ["Có. Mỗi đơn hoa được tặng kèm thiệp và banner ghi lời chúc hoặc lời chia buồn theo nội dung bạn gửi."] },
    ],
  },
  {
    slug: "bao-mat-thong-tin",
    label: "Bảo Mật Thông Tin",
    title: "Chính Sách Bảo Mật Thông Tin",
    description:
      "1998 Flower chỉ dùng thông tin khách hàng (tên, số điện thoại, địa chỉ nhận hoa) để xử lý và giao đơn hàng, không bán hay chia sẻ cho bên thứ ba.",
    sections: [
      {
        heading: "Thông tin shop thu thập",
        paragraphs: ["Khi đặt hoa, bạn cung cấp cho shop: họ tên, số điện thoại, địa chỉ và thông tin người nhận, nội dung thiệp/banner."],
      },
      {
        heading: "Mục đích sử dụng",
        bullets: [
          "Xác nhận, cắm và giao đơn hàng.",
          "Liên hệ khi cần xác nhận lại thông tin hoặc báo tình trạng đơn.",
          "Hỗ trợ khi bạn cần đổi trả hoặc khiếu nại.",
        ],
      },
      {
        heading: "Cam kết bảo mật",
        paragraphs: [
          "Shop không bán, trao đổi hay chia sẻ thông tin của bạn cho bên thứ ba, trừ đơn vị giao hàng (chỉ để giao hoa) hoặc khi cơ quan nhà nước có thẩm quyền yêu cầu theo quy định pháp luật.",
          "Website có thể dùng cookie và công cụ đo lường (như Google Analytics, Google Ads) để thống kê lượt truy cập và cải thiện quảng cáo. Các công cụ này không thu thập họ tên hay số điện thoại của bạn.",
          "Bạn có thể yêu cầu shop xóa thông tin của mình bất cứ lúc nào bằng cách liên hệ hotline 0976 848 744 hoặc email hoatuoitanphu1998flower@gmail.com.",
        ],
      },
    ],
  },
  {
    slug: "chinh-sach-hoan-tien",
    label: "Chính Sách Hoàn Tiền",
    title: "Chính Sách Đổi Trả và Hoàn Tiền",
    description:
      "Chính sách đổi trả, hoàn tiền của 1998 Flower khi hoa giao không đúng mẫu đã duyệt, bị hư hỏng hoặc giao trễ. Hotline 0976 848 744.",
    sections: [
      {
        heading: "Trường hợp được đổi hoa hoặc hoàn tiền",
        bullets: [
          "Hoa giao không đúng mẫu bạn đã duyệt qua ảnh.",
          "Hoa bị dập, hư hỏng trong quá trình giao.",
          "Shop giao trễ so với giờ đã cam kết khi chốt đơn.",
          "Shop không thể thực hiện đơn hàng sau khi bạn đã thanh toán.",
        ],
      },
      {
        heading: "Cách yêu cầu",
        paragraphs: [
          "Bạn liên hệ hotline/Zalo 0976 848 744 trong ngày nhận hoa, gửi kèm ảnh hoa thực tế. Shop sẽ kiểm tra và đề xuất cắm lại, giao lại hoặc hoàn tiền.",
          "Tiền hoàn được chuyển khoản về tài khoản bạn đã dùng để thanh toán, sau khi hai bên thống nhất.",
        ],
      },
      {
        heading: "Trường hợp không áp dụng",
        bullets: [
          "Hoa đã được giao đúng mẫu đã duyệt và đúng giờ.",
          "Không giao được do thông tin người nhận sai hoặc người nhận từ chối nhận mà không có lý do từ phía shop.",
          "Hoa héo tự nhiên sau nhiều ngày sử dụng.",
        ],
      },
    ],
  },
  {
    slug: "xu-ly-khieu-nai",
    label: "Xử Lý Khiếu Nại",
    title: "Chính Sách Xử Lý Khiếu Nại",
    description:
      "Cách gửi khiếu nại tới 1998 Flower về chất lượng hoa, thời gian giao hoặc thái độ phục vụ. Hotline/Zalo 0976 848 744.",
    sections: [
      {
        heading: "Gửi khiếu nại",
        paragraphs: ["Nếu chưa hài lòng về chất lượng hoa, thời gian giao hoặc thái độ phục vụ, bạn liên hệ shop qua một trong các cách sau:"],
        bullets: CONTACT_BULLETS,
      },
      {
        heading: "Quy trình xử lý",
        bullets: [
          "Bạn gửi mã/ảnh đơn hàng, ảnh hoa và nội dung khiếu nại.",
          "Shop tiếp nhận và phản hồi trong ngày.",
          "Shop kiểm tra, đề xuất hướng xử lý (cắm lại, giao lại, hoàn tiền) theo Chính sách đổi trả và hoàn tiền.",
          "Hai bên thống nhất và shop thực hiện ngay sau đó.",
        ],
      },
    ],
  },
];

export const infoPageBySlug: Record<string, InfoPage> = Object.fromEntries(INFO_PAGES.map((p) => [p.slug, p]));
