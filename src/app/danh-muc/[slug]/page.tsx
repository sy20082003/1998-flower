import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductSection from "@/components/ProductSection";
import { allProducts, products } from "@/data/products";
import { allCategories, canonicalSlug, categoryBySlug } from "@/data/categories";
import { categoryLanding } from "@/data/categoryLanding";
import { SITE, clip, priceNumber } from "@/lib/site";

interface Props {
  params: { slug: string };
}

// Build sẵn (tại build-time) toàn bộ trang cho mỗi danh mục trong menu
export async function generateStaticParams() {
  return allCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = categoryBySlug[params.slug];
  if (!category) return { title: "Không tìm thấy danh mục — 1998 Flower", robots: { index: false } };

  const list = products as Record<string, unknown[]>;
  const hasProducts = !!category.dataKey && (list[category.dataKey]?.length ?? 0) > 0;
  const canonical = canonicalSlug(category.slug); // danh mục trùng nội dung thì trỏ về trang chính
  const landing = categoryLanding[category.slug];
  const title = clip(landing?.seoTitle ?? `${category.title} | Shop Hoa Tươi 1998 Flower`, 60);
  const description = clip(
    landing?.seoDescription ??
      `Xem các mẫu ${category.title} đẹp, giá tốt tại 1998 Flower: freeship toàn TP.HCM, giao trong 60 phút. Hotline ${SITE.phoneDisplay}.`,
    155
  );
  return {
    title,
    description,
    alternates: { canonical: `/danh-muc/${canonical}` },
    // Danh mục chưa có sản phẩm: không cho Google lập chỉ mục (tránh trang rỗng bị đánh giá thấp)
    robots: hasProducts ? undefined : { index: false, follow: true },
    openGraph: { title, description, url: `/danh-muc/${canonical}`, type: "website", locale: "vi_VN", siteName: SITE.name },
  };
}

export default function CategoryPage({ params }: Props) {
  const category = categoryBySlug[params.slug];

  // Slug không tồn tại trong danh sách danh mục -> hiển thị thông báo gọn,
  // không dùng notFound() để tránh trang lỗi 404 cứng cho người dùng.
  if (!category) {
    return (
      <>
        <Header />
        <EmptyState title="Không tìm thấy danh mục" />
        <Footer />
      </>
    );
  }

  const categoryProducts =
    category.dataKey && category.dataKey in products
      ? products[category.dataKey as keyof typeof products]
      : [];

  const landing = categoryLanding[category.slug];
  const faqJsonLd = landing
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: landing.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  return (
    <>
      <Header />

      <div className="breadcrumbBar">
        <div className="breadcrumbInner">
          <Link href="/">Trang chủ</Link> <span>/</span> <span>{category.title}</span>
        </div>
      </div>

      {/* Tiêu đề chính cho Google và trình đọc màn hình, không hiện trên trang (danh mục có intro thì H1 hiện ở ProductSection) */}
      {landing && !landing.intro && <h1 className="srOnly">{landing.heading}</h1>}

      {category.slug === "hoa-khai-truong" ? (
        // Hoa Khai Trương: tách 2 mục — Kệ hoa ở trên, Giỏ hoa ở dưới
        <>
          {landing?.intro && (
            <div className="section catIntro">
              <h1 className="sectionTitle">{landing.heading}</h1>
              <p className="sectionSub">
                {landing.intro
                  .replace("{giaKe}", lowestPrice(products.openingKe))
                  .replace("{giaGio}", lowestPrice(products.openingGio))}
              </p>
              <nav className="catJump" aria-label="Chọn loại hoa khai trương">
                <a href="#ke-hoa">Xem kệ hoa ({products.openingKe.length})</a>
                <a href="#gio-hoa">Xem giỏ hoa ({products.openingGio.length})</a>
              </nav>
            </div>
          )}
          <ProductSection
            id="ke-hoa"
            renderAll
            key="ke-khai-truong"
            title="Kệ Hoa Khai Trương"
            subtitle="Kệ hoa chúc mừng khai trương sang trọng, giao tận nơi"
            products={products.openingKe}
            filterable
          />
          <ProductSection
            id="gio-hoa"
            renderAll
            key="gio-khai-truong"
            title="Giỏ Hoa Khai Trương"
            subtitle="Giỏ hoa để bàn, quầy lễ tân và quà chúc mừng khai trương"
            products={products.openingGio}
            filterable
          />
        </>
      ) : categoryProducts.length > 0 ? (
        <ProductSection
          key={category.slug}
          title={landing?.intro ? landing.heading : category.title}
          titleAs={landing?.intro ? "h1" : "h2"}
          subtitle={landing?.intro ?? category.subtitle ?? `Những mẫu hoa đẹp nhất thuộc danh mục ${category.title}`}
          products={categoryProducts}
          // Trang có intro: hiện đủ mẫu ngay để Google thấy link tới tất cả sản phẩm
          initialCount={landing?.intro ? categoryProducts.length : undefined}
          filterable
        />
      ) : (
        <EmptyState title={category.title} />
      )}

      {landing?.sections?.map((s) => {
        const List = s.ordered ? "ol" : "ul";
        return (
          <section key={s.heading} className="catText">
            <h2 className="sectionTitle">{s.heading}</h2>
            {s.text && <p>{s.text}</p>}
            <List>
              {s.items.map((it, i) => (
                <li key={i}>
                  {it.label && <strong>{it.label}: </strong>}
                  {it.slugs
                    ?.map((slug) => allProducts[slug])
                    .filter(Boolean)
                    .map((p, j) => (
                      <span key={p.slug}>
                        {j > 0 && ", "}
                        <Link href={`/san-pham/${p.slug}`}>{p.name}</Link> ({p.price})
                      </span>
                    ))}
                  {it.slugs && ". "}
                  {it.text}
                </li>
              ))}
            </List>
          </section>
        );
      })}

      {landing && (
        <section className="catFaq">
          <h2 className="sectionTitle">Câu hỏi thường gặp</h2>
          {landing.faq.map((f) => (
            <details key={f.q} className="catFaqItem">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
          {landing.cta && (
            <p className="catCta">
              <a href={SITE.social.zalo} className="btnPrimary" target="_blank" rel="noreferrer">
                {landing.cta}
              </a>
            </p>
          )}
          {faqJsonLd && (
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
          )}
        </section>
      )}

      <Footer />
    </>
  );
}

/** Giá thấp nhất trong danh sách, dạng 503.000đ */
function lowestPrice(list: { price: string }[]) {
  return Math.min(...list.map((p) => priceNumber(p.price))).toLocaleString("vi-VN") + "đ";
}

function EmptyState({ title }: { title: string }) {
  return (
    <div className="section" style={{ textAlign: "center", padding: "60px 20px" }}>
      <h2 className="sectionTitle">{title}</h2>
      <p style={{ margin: "16px 0", color: "var(--mid)" }}>
        Danh mục này hiện chưa cập nhật sản phẩm. Vui lòng gọi hotline để được tư vấn
        mẫu hoa phù hợp nhất!
      </p>
      <a href="tel:0976848744" className="btnPrimary">
        ☎ Gọi Ngay — 0976 848 744
      </a>
    </div>
  );
}
