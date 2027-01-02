// src/data/categoryLanding.ts
// Nội dung "trang đích" riêng cho một số danh mục (dùng cho quảng cáo Google Ads + SEO).
// Danh mục nào có mục ở đây sẽ hiện thêm: tiêu đề SEO riêng và phần Hỏi đáp.
// Danh mục không có mục ở đây vẫn hiển thị như cũ.

export interface CategoryLanding {
  seoTitle: string;        // ~60 ký tự
  seoDescription: string;  // ~155 ký tự
  heading: string;         // Tiêu đề H1 (ẩn, dành cho Google)
  faq: { q: string; a: string }[];
  // ----- Không bắt buộc -----
  intro?: string;          // Có intro: H1 hiện trên trang (thay tên danh mục) và intro nằm ngay dưới, trên danh sách sản phẩm
  sections?: LandingSection[]; // Nội dung dưới danh sách sản phẩm, trên phần Hỏi đáp
  cta?: string;            // Chữ trên nút Zalo cuối trang
}

export interface LandingSection {
  heading: string;
  text?: string;
  ordered?: boolean;       // true: danh sách đánh số (các bước)
  // slugs: mẫu hoa gợi ý, tên và giá tự lấy từ products.ts nên đổi giá không phải sửa ở đây
  items: { label?: string; slugs?: string[]; text?: string }[];
}

export const categoryLanding: Record<string, CategoryLanding> = {
  "hoa-tang-le": {
    seoTitle: "Hoa Tang Lễ, Vòng Hoa Viếng – Freeship, Giao 60 Phút",
    seoDescription:
      "Kệ hoa tang lễ, vòng hoa viếng trang trọng. Freeship, giao trong 60 phút. Mở 6h–22h. Gọi/Zalo 0976 848 744.",
    heading: "Hoa Tang Lễ – Kệ Hoa Viếng, Vòng Hoa Chia Buồn",
    faq: [
      {
        q: "Đặt kệ hoa viếng bao lâu thì giao tới?",
        a: "Shop giao trong 60 phút kể từ khi chốt đơn. Bạn gọi hoặc nhắn Zalo 0976 848 744, gửi địa chỉ nhà tang lễ hoặc tư gia, shop cắm và giao ngay.",
      },
      {
        q: "Có tính phí giao hàng không?",
        a: "Shop freeship trong bán kính 10km tính từ tiệm. Xa hơn, bạn gọi 0976 848 744 để shop báo trước khi chốt đơn.",
      },
      {
        q: "Ghi chữ trên băng chia buồn như thế nào?",
        a: "Khi đặt, bạn gửi tên người/đơn vị gửi viếng và lời chia buồn, shop in lên băng chữ đi kèm kệ hoa. Shop sẽ gửi ảnh hoa thực tế để bạn duyệt trước khi giao.",
      },
    ],
  },
  // {giaKe}, {giaGio} trong intro: tự thay bằng giá thấp nhất của kệ / giỏ khai trương
  "hoa-khai-truong": {
    seoTitle: "Hoa Khai Trương: Kệ, Giỏ Hoa Freeship | 1998 Flower",
    seoDescription:
      "Kệ hoa, giỏ hoa khai trương kèm banner ghi tên người tặng. Freeship, gửi ảnh hoa thật trước khi giao. Gọi/Zalo 0976 848 744.",
    heading: "Hoa khai trương: kệ hoa và giỏ hoa giao tận nơi",
    intro:
      "Giỏ hoa từ {giaGio}, kệ hoa từ {giaKe}, đã gồm banner ghi tên người tặng. Bạn gửi địa chỉ và giờ cắt băng, shop cắm xong chụp ảnh thật cho bạn duyệt rồi mới giao.",
    sections: [
      {
        heading: "Nên tặng kệ hoa hay giỏ hoa?",
        items: [
          { label: "Kệ hoa", text: "Dáng đứng cao, đặt trước cửa hoặc hai bên lối vào, khách đi ngang đọc được tên người tặng. Hợp khi mặt bằng có vỉa hè hoặc sảnh." },
          { label: "Giỏ hoa", text: "Đặt trên quầy thu ngân, bàn lễ tân hoặc bàn tiếp khách. Hợp với quán nhỏ, văn phòng trong tòa nhà, hoặc khi bạn tự mang hoa đến." },
        ],
      },
      {
        heading: "Chọn hoa khai trương theo ngân sách",
        items: [
          { label: "Giỏ để bàn, dưới 700.000đ", slugs: ["kim-bang-de-danh", "thinh-vuong-an-khang", "chuc-mung-khai-truong"] },
          { label: "Giỏ cỡ lớn", slugs: ["van-su-hanh-thong", "tai-loc-ven-toan", "nhu-y-cat-tuong"] },
          { label: "Kệ dưới 1.200.000đ", slugs: ["khai-van-hung-gia", "thinh-dat-truong-xuan", "rang-danh-su-nghiep"] },
          { label: "Kệ cao cấp", slugs: ["tan-tai-tan-loc", "hoa-khai-phu-quy", "ngu-phuc-lam-mon"] },
        ],
      },
      {
        heading: "Ghi gì trên banner khai trương?",
        text: "Dòng trên ghi tên người tặng, dòng dưới ghi lời chúc. Câu ngắn thì chữ to, đứng xa vẫn đọc được. Vài mẫu để bạn thay tên vào:",
        items: [
          { text: "“Công ty [tên] – Mừng khai trương hồng phát”" },
          { text: "“Gia đình [tên] – Chúc quán đông khách”" },
          { text: "“Nhóm bạn lớp [tên] – Mừng [tên chủ tiệm] mở tiệm mới”" },
        ],
      },
    ],
    faq: [
      {
        q: "Đặt hoa khai trương bao lâu thì giao tới?",
        a: "Shop giao trong 60 phút kể từ khi xác nhận đơn và nhận thanh toán. Nếu cần hoa có mặt trước giờ cắt băng, bạn báo giờ muốn nhận khi đặt để shop sắp xếp.",
      },
      { q: "Giao kệ hoa có tính thêm phí không?", a: "Shop freeship cả kệ hoa và giỏ hoa trong bán kính 10km tính từ tiệm. Xa hơn, bạn gọi 0976 848 744 để shop báo trước khi chốt đơn." },
      { q: "Banner ghi tên có tính tiền riêng không?", a: "Không. Mỗi đơn được tặng kèm thiệp và banner, ghi theo nội dung bạn gửi." },
      {
        q: "Muốn đổi màu hoa cho hợp màu thương hiệu thì sao?",
        a: "Bạn gửi màu hoặc logo qua Zalo, shop tư vấn loại hoa theo mùa gần với màu đó và báo giá trước khi cắm.",
      },
      {
        q: "Hoa giao không giống ảnh đã duyệt thì xử lý thế nào?",
        a: "Bạn nhắn Zalo kèm ảnh trong ngày nhận hoa. Shop kiểm tra rồi cắm lại, giao lại hoặc hoàn tiền.",
      },
    ],
    cta: "Nhắn Zalo đặt hoa khai trương",
  },
  // Ngày Mùng 1 trong intro là của năm 2027: cập nhật lại mỗi năm
  "tet-am-lich": {
    seoTitle: "Hoa Tết Tông Đỏ Vàng, Freeship | 1998 Flower",
    seoDescription:
      "Đặt hoa Tết tông đỏ, vàng để chưng nhà hoặc biếu tặng. Freeship, tặng thiệp, gửi ảnh hoa thật trước khi giao. Gọi 0976 848 744.",
    heading: "Hoa Tết chưng nhà và biếu tặng tại TP.HCM",
    intro:
      "Mùng 1 Tết Đinh Mùi rơi vào thứ Bảy, 6/2/2027. Shop có các mẫu hoa tông đỏ và vàng để bạn chưng phòng khách hoặc gửi biếu gia đình, đối tác. Chọn mẫu bên dưới rồi nhắn Zalo 0976 848 744 để giữ ngày giao.",
    sections: [
      {
        heading: "Chọn hoa Tết theo người nhận",
        items: [
          { label: "Chưng ở nhà", slugs: ["gio-hoa-vang-diu-ngot"], text: "Hoa cắm sẵn trong giỏ, bạn đặt lên bàn khách là xong." },
          {
            label: "Biếu đối tác, khách hàng",
            slugs: ["phat-tai-phat-loc", "thinh-vuong-an-khang", "dac-loc-dac-tai"],
            text: "Tên mẫu hợp lời chúc đầu năm. Bạn gửi tên công ty và lời chúc, shop ghi lên thiệp và banner tặng kèm.",
          },
          { label: "Có ngân sách riêng", text: "Báo số tiền và màu bạn thích qua Zalo, shop tư vấn mẫu theo ngân sách đó." },
        ],
      },
      {
        heading: "Đặt hoa Tết tại 1998 Flower",
        ordered: true,
        items: [
          { text: "Gửi tên mẫu, địa chỉ, giờ nhận và lời chúc qua Zalo hoặc điện thoại." },
          { text: "Shop xác nhận đơn, bạn chuyển khoản." },
          { text: "Shop cắm hoa và gửi ảnh thật để bạn duyệt." },
          { text: "Shop giao tận nơi và báo lại khi người nhận đã cầm hoa." },
        ],
      },
    ],
    faq: [
      {
        q: "Nên đặt hoa Tết trước bao lâu?",
        a: "Bạn nên đặt ngay khi đã chốt ngày nhận. Những ngày cận Tết đơn nhiều, đặt sớm giúp shop sắp xếp kịp giờ giao.",
      },
      { q: "Giao hoa Tết có mất phí không?", a: "Shop freeship trong bán kính 10km tính từ tiệm. Xa hơn, bạn gọi 0976 848 744 để shop báo trước khi chốt đơn." },
      {
        q: "Hoa có giống ảnh trên web không?",
        a: "Shop cắm theo mẫu bạn chọn và gửi ảnh thật để bạn duyệt trước khi giao. Loại hoa nào hết mùa, shop báo trước và thay bằng loại tương đương về màu sắc và giá trị.",
      },
      { q: "Có ghi lời chúc Tết được không?", a: "Được. Mỗi đơn được tặng thiệp và banner ghi theo nội dung bạn gửi." },
    ],
    cta: "Nhắn Zalo giữ ngày giao",
  },
  // Thứ trong tuần ở intro là của năm 2027: cập nhật lại mỗi năm
  "hoa-valentine": {
    seoTitle: "Hoa Valentine 14/2: Hoa Hồng, Freeship | 1998 Flower",
    seoDescription:
      "Hoa Valentine tông đỏ và hồng cho ngày 14/2. Freeship, tặng thiệp ghi lời nhắn, gửi ảnh hoa thật trước khi giao. Gọi 0976 848 744.",
    heading: "Hoa Valentine 14/2 giao tận nơi tại TP.HCM",
    intro:
      "Valentine 2027 rơi vào Chủ nhật, nên bạn nhớ hỏi trước người ấy sẽ ở nhà hay đi đâu. Chọn mẫu tông đỏ hoặc hồng bên dưới, rồi gửi địa chỉ, giờ nhận và lời nhắn qua Zalo 0976 848 744.",
    sections: [
      {
        heading: "Chọn hoa Valentine theo ngân sách",
        items: [
          { label: "Dưới 400.000đ", slugs: ["tinh-yeu-bat-diet", "hong-do-chan-thanh"] },
          { label: "Từ 400.000đ đến 600.000đ", slugs: ["nu-hoang-anh-do", "do-tham-yeu-thuong", "hong-dao-ngot-ngao"] },
          { label: "Trên 600.000đ", slugs: ["no-do-tinh-yeu", "trai-tim-hong-nhung", "mien-ky-uc-ngot"] },
        ],
      },
      {
        heading: "Viết gì lên thiệp?",
        text: "Mỗi đơn có thiệp tặng kèm. Nếu chưa biết viết gì, bạn có thể dùng một trong ba câu này:",
        items: [
          { text: "“Valentine này anh có hoa, tối nay em có rảnh không?”" },
          { text: "“Cảm ơn em vì một năm vừa rồi. Năm nay mình đi tiếp nhé.”" },
          { text: "“Hoa này không cần dịp gì, nhưng hôm nay tiện có dịp.”" },
        ],
      },
    ],
    faq: [
      {
        q: "Đặt hoa Valentine trong ngày 14/2 có kịp không?",
        a: "Ngày lễ đơn nhiều nên bạn nên đặt trước và báo giờ muốn nhận. Nếu đặt đúng ngày 14/2, hãy gọi 0976 848 744 để shop báo giờ giao trước khi chốt đơn.",
      },
      { q: "Giao hoa có mất phí không?", a: "Shop freeship trong bán kính 10km tính từ tiệm. Xa hơn, bạn gọi 0976 848 744 để shop báo trước khi chốt đơn." },
      { q: "Tôi có được xem hoa trước khi giao không?", a: "Có. Shop cắm xong sẽ gửi ảnh thật để bạn duyệt rồi mới giao." },
      {
        q: "Người nhận không nghe máy thì sao?",
        a: "Shop gọi lại cho bạn để thống nhất: gửi bảo vệ, lễ tân, người thân hoặc hẹn giao lại.",
      },
    ],
    cta: "Đặt hoa cho ngày 14/2",
  },
};
