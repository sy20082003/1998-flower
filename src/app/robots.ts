import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Trang nội bộ (sổ đơn hàng, quản lý thiệp), thiệp riêng của khách và kết quả tìm kiếm không cần Google lập chỉ mục
        disallow: ["/donhang", "/donhang/", "/thiep/", "/quan-ly-thiep", "/quan-ly-don", "/dat-hang-thanh-cong", "/api/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
