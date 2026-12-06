"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { SITE_URL } from "@/lib/site";

interface OrderModalProps {
  productName: string;
  slug?: string;
  price?: string;
  image?: string;
  onClose: () => void;
}

const ZALO_URL = "https://zalo.me/0976848744";

export default function OrderModal({ productName, slug, price, image, onClose }: OrderModalProps) {
  const [copied, setCopied] = useState(false);
  const link = slug ? `${SITE_URL}/san-pham/${slug}` : "";
  // Tin nhắn soạn sẵn gửi cho shop: có tên, giá và link sản phẩm (Zalo tự hiện ảnh + tên khi dán link)
  const message = `Chào shop, mình muốn đặt mẫu: ${productName}${price ? ` - ${price}` : ""}${link ? `\n${link}` : ""}`;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const copyMessage = () => {
    try {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(message).then(() => setCopied(true), () => fallbackCopy());
      } else {
        fallbackCopy();
      }
    } catch {
      fallbackCopy();
    }
  };
  const fallbackCopy = () => {
    try {
      const ta = document.createElement("textarea");
      ta.value = message;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
    } catch { /* bỏ qua: khách vẫn có thể tự chép tin nhắn hiển thị bên dưới */ }
  };

  // Bấm nút: chép tin nhắn rồi mở khung chat Zalo của shop
  const openZalo = () => {
    copyMessage();
    window.open(ZALO_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="modalOverlay active"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal">
        {image ? (
          <div className="modalProduct">
            <div className="modalProductImg">
              <Image src={image} alt={productName} fill sizes="80px" style={{ objectFit: "cover" }} />
            </div>
            <div className="modalProductInfo">
              <div className="modalProductName">{productName}</div>
              {price && <div className="modalProductPrice">{price}</div>}
            </div>
          </div>
        ) : (
          <>
            <div className="modalIcon">🌸</div>
            <h3>{productName || "Đặt Hoa"}</h3>
          </>
        )}

        <button type="button" className="modalZaloBtn" onClick={openZalo}>
          💬 Nhắn Zalo đặt mẫu này
        </button>
        <p className="modalHint">
          {copied
            ? "✅ Đã sao chép thông tin mẫu hoa. Trong khung chat Zalo, bấm giữ ô nhập tin (hoặc Ctrl+V) rồi chọn Dán và gửi cho shop."
            : "Bấm nút để mở Zalo, tin nhắn có tên, giá và link mẫu hoa sẽ được sao chép sẵn để bạn dán vào."}
        </p>
        {link && <div className="modalMsg" aria-label="Tin nhắn đặt hoa">{message}</div>}

        <a href="tel:0976848744" className="modalPhone">Hotline: 0976 848 744</a>
        <a
          href={ZALO_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={copyMessage}
          style={{ display: "block", marginTop: "10px", textAlign: "center" }}
        >
          <span className="modalQrArrow">
            Nhấn vào mã QR để liên hệ đặt hoa
            <b aria-hidden="true">⬇</b>
          </span>
          <Image
            src="/zaloqrcode.png"
            alt="QR Code Zalo"
            width={130}
            height={130}
            style={{ objectFit: "contain", margin: "0 auto" }}
          />
          <span style={{ display: "block", fontSize: "13px", color: "var(--green)", marginTop: "5px" }}>
            Quét mã QR để chat Zalo với shop
          </span>
        </a>
        <button className="modalClose" onClick={onClose}>Đóng</button>
      </div>
    </div>
  );
}
