"use client";
import { useEffect, useState } from "react";

// Bong bóng tin nhắn nhỏ cạnh nút Zalo / Facebook / Hotline (góc phải dưới).
// - Sửa nội dung: đổi 2 dòng chữ ở dưới.
// - Khách bấm ✕ thì ẩn trong phiên đó (không hiện lại khi chuyển trang).
const KEY = "chatBubbleClosed";

export default function ChatBubble() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try { if (sessionStorage.getItem(KEY)) return; } catch {}
    const t = window.setTimeout(() => setShow(true), 2500);
    return () => window.clearTimeout(t);
  }, []);

  if (!show) return null;

  const close = () => {
    setShow(false);
    try { sessionStorage.setItem(KEY, "1"); } catch {}
  };

  return (
    <div className="chatBubble" role="status">
      <button type="button" className="chatBubbleClose" onClick={close} aria-label="Đóng tin nhắn">✕</button>
      <a href="https://zalo.me/0976848744" target="_blank" rel="noopener noreferrer" className="chatBubbleBody">
        <strong>Đặt hoa online miễn phí ship nội thành TP.HCM</strong>
        <span>Giao hoa trong 60 phút · Tặng thiệp &amp; banner · Bấm để nhắn Zalo</span>
      </a>
    </div>
  );
}
