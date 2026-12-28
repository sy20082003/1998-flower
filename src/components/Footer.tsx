import { INFO_PAGES } from "@/data/infoPages";
import Link from "next/link";
import ChatBubble from "@/components/ChatBubble";
import { AREAS } from "@/data/areas";

export default function Footer() {
  return (
    <>
      <div className="benefits">
        <div className="benefitsInner">
          <div className="benefitItem"><span className="benefitIcon">⚡</span> Giao hoa trong 60 phút</div>
          <div className="benefitItem"><span className="benefitIcon">🌸</span> Hoa tươi nhập về trong ngày</div>
          <div className="benefitItem"><span className="benefitIcon">🎨</span> Thiết kế theo yêu cầu</div>
          <div className="benefitItem"><span className="benefitIcon">💳</span> Thanh toán chuyển khoản QR</div>
          <div className="benefitItem"><span className="benefitIcon">📍</span> ĐC: 272 Nguyễn Sơn, Phú Thọ Hòa, Tân Phú, TP.HCM</div>
        </div>
      </div>

      <footer className="siteFooter">
        <div className="footerGrid">
          <div className="footerCol">
            <div className="footerLogo">1998 Flower</div>
            <p>Giao hoa nhanh chóng tại TP HCM.</p>
            <p style={{ marginTop: 10 }}><strong>Hotline:</strong> <a href="tel:0976848744">0976 848 744</a></p>
            <p><strong>Email:</strong> hoatuoitanphu1998flower@gmail.com</p>
          </div>
          <div className="footerCol">
            <h4>Chăm Sóc Khách Hàng</h4>
            {INFO_PAGES.map((p) => (
              <Link key={p.slug} href={`/thong-tin/${p.slug}`}>{p.label}</Link>
            ))}
          </div>
          <div className="footerCol">
            <h4>Theo Dõi Chúng Tôi</h4>
            <div className="socialLinks">
              <a className="socialLink" href="https://www.facebook.com/hoatuoi1998flower" target="_blank" rel="noreferrer">Facebook</a>
              <a className="socialLink" href="https://www.instagram.com/_1998flower" target="_blank" rel="noreferrer">Instagram</a>
              <a className="socialLink" href="https://www.tiktok.com/@1998flower_tanphu" target="_blank" rel="noreferrer">Tiktok</a>
              <a className="socialLink" href="https://zalo.me/0976848744" target="_blank" rel="noreferrer">Zalo</a>
            </div>
          </div>
          <div className="footerCol">
            <h4>Cửa Hàng</h4>
            <p><strong>Địa Chỉ Cửa Hàng:</strong><br />272 Nguyễn Sơn, Phú Thọ Hòa, Tân Phú, TP.HCM</p>
            <p style={{ marginTop: 10 }}><strong>Giờ mở cửa:</strong><br />6h – 22h, tất cả các ngày trong tuần</p>
            <h4 style={{ marginTop: 16 }}>Khu Vực Giao Hoa</h4>
            {AREAS.map((a) => (
              <Link key={a.slug} href={`/${a.slug}`}>
                Hoa tươi {a.name} ({a.fee === 0 ? "freeship" : `ship ${a.fee / 1000}K`})
              </Link>
            ))}
          </div>
        </div>
        <div className="footerBottom">
          © {new Date().getFullYear()} shophoa1998flower.com — Hoa Tươi Tân Phú 1998 Flower.
        </div>
      </footer>

      {/* Sticky hotline buttons */}
      <div className="stickyHotline">
        <ChatBubble />
        <a href="https://zalo.me/0976848744" className="floatBtn floatZalo" target="_blank" rel="noreferrer" aria-label="Nhắn Zalo cho shop">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icons/zalo.png" alt="" width={40} height={40} />
          <span className="floatTip" aria-hidden="true">Zalo: 0976 848 744</span>
        </a>
        <a href="https://www.facebook.com/hoatuoi1998flower" className="floatBtn floatFb" target="_blank" rel="noreferrer" aria-label="Facebook của shop">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icons/facebook.png" alt="" width={52} height={52} />
          <span className="floatTip" aria-hidden="true">facebook.com/hoatuoi1998flower</span>
        </a>
        <a href="tel:0976848744" className="floatBtn floatCall" aria-label="Gọi hotline 0976 848 744">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
            <path d="M6.6 2.5c.5-.2 1.1 0 1.4.5l1.9 3.3c.3.5.2 1.1-.2 1.5L8.2 9.4c1.2 2.8 3.5 5.100 6.400 6.400l1.500-1.500c.4-.4 1-.5 1.500-.2l3.300 1.900c.5.3.7.9.5 1.400l-1 2.900c-.2.7-.9 1.200-1.600 1.200C10.300 21.500 2.500 13.700 2.500 5.200c0-.700.500-1.400 1.200-1.600z" />
          </svg>
          <span className="floatTip" aria-hidden="true">Gọi: 0976 848 744</span>
        </a>
      </div>
    </>
  );
}
