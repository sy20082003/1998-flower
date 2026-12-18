import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Đặt hàng thành công — 1998 Flower",
  robots: { index: false, follow: false },
};

type Props = { searchParams: Record<string, string | undefined> };

const vnd = (n: number) => n.toLocaleString("en-US") + "₫";

export default function OrderSuccessPage({ searchParams }: Props) {
  const ma = (searchParams.ma || "").slice(0, 20);
  const sp = (searchParams.sp || "").slice(0, 100);
  const sl = Number(searchParams.sl) || 1;
  const tong = Number(searchParams.tong) || 0;
  const transfer = searchParams.tt === "transfer";

  return (
    <>
      <Header />
      <main className="orderSuccess">
        <div className="orderSuccessIcon">🌸</div>
        <h1>Đặt hàng thành công!</h1>
        <p>Cảm ơn bạn đã đặt hoa tại {SITE.fullName}.</p>
        {ma && (
          <div className="orderSuccessBox">
            <div>Mã đơn: <b>{ma}</b></div>
            {sp && <div>Mẫu hoa: <b>{sp}</b> × {sl}</div>}
            {tong > 0 && <div>Tổng tiền: <b>{vnd(tong)}</b> (miễn phí giao hoa)</div>}
          </div>
        )}
        <p>
          Shop sẽ gọi cho bạn trong vài phút để xác nhận đơn
          {transfer ? " và gửi thông tin chuyển khoản" : ""}.
        </p>
        <p>
          Cần gấp? Gọi <a href={`tel:${SITE.phone}`}><b>{SITE.phoneDisplay}</b></a> hoặc{" "}
          <a href={SITE.social.zalo} target="_blank" rel="noopener noreferrer"><b>nhắn Zalo</b></a>.
        </p>
        <Link href="/" className="productDetailCta" style={{ display: "inline-block", marginTop: 20 }}>
          Tiếp tục xem hoa
        </Link>
      </main>
      <Footer />
    </>
  );
}
