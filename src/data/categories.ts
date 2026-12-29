// src/data/categories.ts
// Danh sách toàn bộ danh mục / danh mục con hiển thị trên menu điều hướng.
// Mỗi mục có 1 "slug" duy nhất -> dùng để build link "/danh-muc/[slug]"
// "dataKey" (nếu có) trỏ tới key tương ứng trong object `products` ở products.ts
// Nếu "dataKey" không có (undefined) => danh mục này CHƯA có sản phẩm,
// trang sẽ tự hiển thị thông báo "Chưa có sản phẩm" thay vì lỗi.

export interface CategoryMeta {
  slug: string;
  label: string;          // Tên hiển thị trên menu
  title: string;          // Tiêu đề lớn hiển thị trên trang danh mục
  subtitle?: string;      // Mô tả ngắn dưới tiêu đề
  dataKey?: string;       // Key tương ứng trong `products` (products.ts). Bỏ trống nếu chưa có sản phẩm.
}

export interface NavGroup {
  slug: string;            // Slug của mục cha (bấm vào tên cha cũng ra trang danh mục riêng)
  label: string;
  dataKey?: string;
  children?: CategoryMeta[];
}

export const navGroups: NavGroup[] = [
  {
    slug: "hoa-sinh-nhat",
    label: "Hoa Sinh Nhật",
    dataKey: "birthday",
    children: [
      { slug: "hoa-sinh-nhat-sang-trong", label: "Hoa Sinh Nhật Sang Trọng", title: "Hoa Sinh Nhật Sang Trọng" },
      { slug: "hoa-sinh-nhat-gia-re", label: "Hoa Sinh Nhật Giá Rẻ", title: "Hoa Sinh Nhật Giá Rẻ", dataKey: "birthdayCheap" },
      { slug: "hoa-tang-sinh-nhat-nguoi-yeu", label: "Hoa Tặng Sinh Nhật Người Yêu", title: "Hoa Tặng Sinh Nhật Người Yêu" },
      { slug: "hoa-tang-sinh-nhat-me", label: "Hoa Tặng Sinh Nhật Mẹ", title: "Hoa Tặng Sinh Nhật Mẹ" },
      { slug: "lang-hoa-tang-sinh-nhat", label: "Lẵng Hoa Tặng Sinh Nhật", title: "Lẵng Hoa Tặng Sinh Nhật" },
      { slug: "gio-hoa-sinh-nhat", label: "Giỏ Hoa Sinh Nhật", title: "Giỏ Hoa Sinh Nhật" },
    ],
  },
  {
    slug: "hoa-khai-truong",
    label: "Hoa Khai Trương",
    dataKey: "opening",
    children: [
      { slug: "hoa-khai-truong-de-ban", label: "Hoa Khai Trương Để Bàn", title: "Hoa Khai Trương Để Bàn", dataKey: "gio" },
      { slug: "ke-hoa-khai-truong", label: "Kệ Hoa Khai Trương", title: "Kệ Hoa Khai Trương", dataKey: "ke" },
    ],
  },
  
  {
    slug: "hoa-tang-le",
    label: "Hoa Tang Lễ",
    dataKey: "funeral",
    
  },
  {
    slug: "chu-de",
    label: "Chủ Đề",
    dataKey: "themeAll",
    children: [
      { slug: "hoa-chuc-mung", label: "Hoa Chúc Mừng", title: "Hoa Chúc Mừng", dataKey: "congrats", subtitle: "Bó, giỏ và kệ hoa mừng thăng chức, tân gia, kỷ niệm, sự kiện công ty" },
      { slug: "hoa-tinh-yeu", label: "Hoa Tình Yêu", title: "Hoa Tình Yêu", dataKey: "love", subtitle: "Hoa tặng người yêu, tặng vợ và mừng kỷ niệm ngày cưới" },
      { slug: "hoa-valentine", label: "Hoa Valentine", title: "Hoa Valentine", dataKey: "valentine", subtitle: "Hồng đỏ và hồng ngọt ngào cho ngày 14/2" },
      { slug: "ngay-cua-me", label: "Ngày Của Mẹ", title: "Ngày Của Mẹ", dataKey: "mother", subtitle: "Cẩm chướng, hoa hồng và giỏ hoa tông dịu dàng tặng mẹ" },
      { slug: "hoa-8-3-20-10", label: "Hoa 8-3 / 20-10", title: "Hoa 8-3 / 20-10", dataKey: "womenDay", subtitle: "Hoa tặng mẹ, tặng vợ, cô giáo và đồng nghiệp nữ" },
      { slug: "hoa-tot-nghiep", label: "Hoa Tốt Nghiệp", title: "Hoa Tốt Nghiệp", dataKey: "graduation", subtitle: "Bó hoa tươi sáng mừng lễ tốt nghiệp, kèm banner theo tên" },
      { slug: "tet-am-lich", label: "Tết Âm Lịch", title: "Tết Âm Lịch", dataKey: "tet", subtitle: "Hoa tông đỏ, vàng may mắn để chưng Tết và biếu tặng" },
    ],
  },
  {
    slug: "thiet-ke",
    label: "Thiết Kế",
    children: [
      { slug: "bo-hoa", label: "Bó Hoa", title: "Bó Hoa", dataKey: "bo" },
      { slug: "lang-hoa", label: "Lẵng Hoa", title: "Lẵng Hoa", dataKey: "gio" },
      { slug: "gio-hoa", label: "Giỏ Hoa", title: "Giỏ Hoa", dataKey: "gio" },
      { slug: "ke-hoa", label: "Kệ Hoa", title: "Kệ Hoa", dataKey: "ke" },
    ],
  },
];

// Gộp tất cả (cha + con) thành 1 danh sách phẳng, dùng để:
// - generateStaticParams (build sẵn toàn bộ trang danh mục)
// - tra cứu nhanh theo slug trong trang [slug]/page.tsx
export const allCategories: CategoryMeta[] = [];

navGroups.forEach((group) => {
  allCategories.push({
    slug: group.slug,
    label: group.label,
    title: group.label,
    dataKey: group.dataKey, // <-- Đã xóa chữ v ở đây, sạch sẽ và an toàn!
  });
  
  group.children?.forEach((child) => {
    allCategories.push({
      ...child,
      // Nếu danh mục con không tự khai báo dataKey riêng,
      // dùng tạm dataKey của danh mục cha (nếu cha có sản phẩm).
      dataKey: child.dataKey ?? group.dataKey,
    });
  });
});

export const categoryBySlug: Record<string, CategoryMeta> = {};
allCategories.forEach((c) => {
  categoryBySlug[c.slug] = c;
});

// ---------------------------------------------------------------------------------------
// SEO: nhiều danh mục đang dùng CHUNG một danh sách sản phẩm (vd 6 trang sinh nhật cùng 53 mẫu).
// Google coi các trang giống nhau là nội dung trùng lặp nên chỉ cần 1 trang "chính" cho mỗi danh sách:
// các trang còn lại trỏ canonical về trang chính và không đưa vào sitemap.
// Khi nào bạn có nội dung/sản phẩm riêng cho một danh mục (gán dataKey riêng), nó tự thành trang chính của mình.
// ---------------------------------------------------------------------------------------
const PREFERRED_CANONICAL: Record<string, string> = {
  birthday: "hoa-sinh-nhat",
  gio: "gio-hoa",
  ke: "ke-hoa-khai-truong",
};

/** Slug của trang chính (canonical) cho một danh mục */
export function canonicalSlug(slug: string): string {
  const c = categoryBySlug[slug];
  if (!c || !c.dataKey) return slug;
  const preferred = PREFERRED_CANONICAL[c.dataKey];
  if (preferred && categoryBySlug[preferred]) return preferred;
  const first = allCategories.find((x) => x.dataKey === c.dataKey);
  return first ? first.slug : slug;
}
