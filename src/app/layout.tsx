import type { Metadata } from "next";
import Script from "next/script";
import Snowfall from "@/components/Snowfall";
import "./globals.css";
import { allProducts } from "@/data/products";
import { SITE, SITE_URL, abs, priceNumber } from "@/lib/site";

// Google Analytics 4 (gtag.js)
const GA_ID = "G-Z4YRFJKB9W";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Hoa Tươi 1998 Flower - Shop Hoa Tươi Tân Phú, Giao Hoa Trong Ngày",
  description:
    "Shop hoa tươi 1998 Flower đặt hoa online giao nhanh tận nơi trong nội thành. Freeship Tân Phú, Tân Bình, Bình Tân. Hotline: 0976 848 744",
  keywords: "hoa tươi, shop hoa tphcm, hoa sinh nhật, hoa khai trương, hoa tang lễ, lan hồ điệp, giao hoa nhanh, hoa tân phú",
  alternates: { canonical: "/" },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
    shortcut: "/icon.png",
  },
  openGraph: {
    title: "Hoa Tươi 1998 Flower - Shop Hoa Tươi Tân Phú, Giao Hoa Trong Ngày",
    description: "Đặt hoa online giao nhanh tận nơi. Freeship Tân Phú, Tân Bình, Bình Tân. Hotline: 0976 848 744",
    url: SITE_URL,
    siteName: "Hoa Tươi 1998 Flower",
    locale: "vi_VN",
    type: "website",
    images: [{ url: "/og-default.jpg", width: 1200, height: 630, alt: "1998 Flower - Shop Hoa Tươi Tân Phú" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hoa Tươi 1998 Flower - Shop Hoa Tươi Tân Phú, Giao Hoa Trong Ngày",
    description: "Đặt hoa online giao nhanh tận nơi. Freeship Tân Phú, Tân Bình, Bình Tân.",
    images: ["/og-default.jpg"],
  },
};

// Dữ liệu có cấu trúc (JSON-LD) loại Florist (một dạng LocalBusiness) giúp Google hiểu đây là tiệm hoa ở Tân Phú.
// Giờ mở cửa / tọa độ / bản đồ chỉ được đưa vào khi đã điền trong src/lib/site.ts.
const allPrices = Object.values(allProducts).map((p) => priceNumber(p.price)).filter(Boolean);
const florist: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "Florist",
  "@id": `${SITE_URL}/#florist`,
  name: SITE.fullName,
  alternateName: SITE.name,
  url: SITE_URL,
  image: [abs("/og-default.jpg")],
  logo: abs("/logoweb.png"),
  telephone: SITE.phoneIntl,
  email: SITE.email,
  priceRange: `${Math.min(...allPrices).toLocaleString("vi-VN")}₫ - ${Math.max(...allPrices).toLocaleString("vi-VN")}₫`,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${SITE.address.street}, ${SITE.address.ward}`,
    addressLocality: SITE.address.district,
    addressRegion: SITE.address.city,
    addressCountry: "VN",
  },
  areaServed: SITE.serviceAreas.map((name) => ({ "@type": "AdministrativeArea", name })),
  sameAs: [SITE.social.facebook, SITE.social.instagram, SITE.social.tiktok, SITE.social.zalo],
  ...(SITE.geo ? { geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng } } : {}),
  ...(SITE.mapUrl ? { hasMap: SITE.mapUrl } : {}),
  ...(SITE.openingHours
    ? {
        openingHoursSpecification: SITE.openingHours.map((h) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: h.days,
          opens: h.opens,
          closes: h.closes,
        })),
      }
    : {}),
};

// Tên trang web hiển thị trên Google (site name): "Hoa Tươi 1998 Flower" thay vì tên miền.
const webSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Hoa Tươi 1998 Flower",
  alternateName: ["1998 Flower", "Hoa Tươi 1998 Flower Tân Phú"],
  url: `${SITE_URL}/`,
  inLanguage: "vi-VN",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <head>
        {/* Tải sớm 2 file chữ chính (Be Vietnam Pro 400: ký tự thường + dấu tiếng Việt) */}
        <link rel="preload" href="/fonts/be-vietnam-pro-vietnamese-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/be-vietnam-pro-latin-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(florist) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webSite) }} />
      </head>
      <body>
        {children}
        <Snowfall />

        {/* Google tag (gtag.js) - tải sau khi trang đã tương tác để không làm chậm trang */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
