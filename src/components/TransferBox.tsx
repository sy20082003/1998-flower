"use client";
import { useState } from "react";

type Props = {
  qr: string;
  bankName: string;
  account: string;
  holder: string;
  amount: number;
  memo: string;
};

// Khung chuyển khoản ở trang "Đặt hàng thành công": mã QR có sẵn số tiền + mã đơn, kèm nút sao chép cho khách dùng điện thoại.
export default function TransferBox({ qr, bankName, account, holder, amount, memo }: Props) {
  const [copied, setCopied] = useState("");

  async function copy(key: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Trình duyệt trong Facebook/Zalo có thể chặn clipboard: dùng cách cũ
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      if (!ok) return;
    }
    setCopied(key);
    setTimeout(() => setCopied(""), 2000);
  }

  const row = (key: string, label: string, shown: string, raw: string) => (
    <div className="transferRow">
      <span>{label}</span>
      <b>{shown}</b>
      <button type="button" onClick={() => copy(key, raw)} aria-label={`Sao chép ${label.toLowerCase()}`}>
        {copied === key ? "Đã chép" : "Sao chép"}
      </button>
    </div>
  );

  return (
    <section className="transferBox">
      <div className="transferHead">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logoweb.png" alt="Shop Hoa Tươi 1998 Flower" />
      </div>
      <h2>Quét mã để thanh toán</h2>
      <div className="transferQr">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={qr} alt={`Mã VietQR chuyển khoản ${bankName}`} width={260} height={260} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="transferQrIcon" src="/payment/vietqr-icon.png" alt="" />
      </div>
      <div className="transferBrands">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/payment/vietqr.png" alt="VietQR" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/payment/napas.png" alt="Napas" />
        {bankName === "ACB" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="transferBank" src="/payment/acb.png" alt="ACB" />
        ) : (
          <b>{bankName}</b>
        )}
      </div>
      <p className="transferHint">Mã chuẩn VietQR, quét được bằng app ngân hàng tại Việt Nam.</p>
      <a className="transferSave" href={qr} download={`QR-${memo}.png`}>Lưu ảnh QR</a>
      <p className="transferHint">
        Đang dùng điện thoại? Lưu hoặc chụp màn hình mã này, rồi mở app ngân hàng và chọn quét QR từ ảnh.
      </p>
      <div className="transferRow">
        <span>Ngân hàng</span>
        <b>{bankName}</b>
      </div>
      <div className="transferRow">
        <span>Chủ tài khoản</span>
        <b>{holder}</b>
      </div>
      {row("account", "Số tài khoản", account, account)}
      {row("amount", "Số tiền", amount.toLocaleString("en-US") + "₫", String(amount))}
      {row("memo", "Nội dung", memo, memo)}
      <p className="transferHint">Giữ nguyên nội dung chuyển khoản để shop nhận ra đơn của bạn nhanh hơn.</p>
    </section>
  );
}
