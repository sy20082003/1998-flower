// src/data/categoryLanding.ts
// Nội dung "trang đích" riêng cho một số danh mục (dùng cho quảng cáo Google Ads + SEO).
// Danh mục nào có mục ở đây sẽ hiện thêm: tiêu đề SEO riêng, khối cam kết, nút Gọi/Zalo và Hỏi đáp.
// Danh mục không có mục ở đây vẫn hiển thị như cũ.

export interface CategoryLanding {
  seoTitle: string;        // ~60 ký tự
  seoDescription: string;  // ~155 ký tự
  heading: string;         // Tiêu đề H1 trên trang
  intro: string;           // 1–2 câu giới thiệu
  promises: string[];      // Các cam kết ngắn (hiện dạng huy hiệu)
  faq: { q: string; a: string }[];
}

export const categoryLanding: Record<string, CategoryLanding> = {
  "hoa-tang-le": {
    seoTitle: "Hoa Tang Lễ, Vòng Hoa Viếng – Freeship, Giao 60 Phút",
    seoDescription:
      "Kệ hoa tang lễ, vòng hoa viếng trang trọng. Freeship toàn TP.HCM, giao trong 60 phút. Mở 6h–22h. Gọi/Zalo 0976 848 744.",
    heading: "Hoa Tang Lễ – Kệ Hoa Viếng, Vòng Hoa Chia Buồn",
    intro:
      "Kệ hoa viếng trang trọng, cắm từ hoa tươi trong ngày. Nhận đơn gấp, giao tận nhà tang lễ hoặc tư gia trong 60 phút, miễn phí giao hàng.",
    promises: [
      "🚚 Freeship toàn TP.HCM",
      "⚡ Giao trong 60 phút",
      "🕕 Nhận đơn 6h–22h mỗi ngày",
      "📷 Gửi ảnh hoa thực tế trước khi giao",
      "🎗️ Kèm băng chữ ghi lời chia buồn",
    ],
    faq: [
      {
        q: "Đặt kệ hoa viếng bao lâu thì giao tới?",
        a: "Shop giao trong 60 phút kể từ khi chốt đơn. Bạn gọi hoặc nhắn Zalo 0976 848 744, gửi địa chỉ nhà tang lễ hoặc tư gia, shop cắm và giao ngay.",
      },
      {
        q: "Có tính phí giao hàng không?",
        a: "Không. Shop freeship toàn TP.HCM, bạn chỉ trả tiền hoa.",
      },
      {
        q: "Ghi chữ trên băng chia buồn như thế nào?",
        a: "Khi đặt, bạn gửi tên người/đơn vị gửi viếng và lời chia buồn, shop in lên băng chữ đi kèm kệ hoa. Shop sẽ gửi ảnh hoa thực tế để bạn duyệt trước khi giao.",
      },
    ],
  },
};
